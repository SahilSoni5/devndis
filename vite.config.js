import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { PAGES, NOT_FOUND, urlFor } from './src/seo.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// After the build, writes one HTML file per page with its own title, description and link preview,
// plus 404.html, sitemap.xml and robots.txt.
function staticPages() {
  let out
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(c) { out = join(c.root, c.build.outDir) },
    async closeBundle() {
      const base = await readFile(join(out, 'index.html'), 'utf8')
      const render = (path, m) => {
        const swap = (html, re, value) => {
          if (!re.test(html)) throw new Error(`index.html is missing a tag matching ${re}`)
          return html.replace(re, (_, a, b) => a + esc(value) + b)
        }
        let h = swap(base, /(<title>)[^<]*(<\/title>)/, m.title)
        h = swap(h, /(<meta name="description" content=")[^"]*(")/, m.description)
        h = swap(h, /(<meta name="robots" content=")[^"]*(")/, m.noindex ? 'noindex' : 'index, follow')
        for (const p of ['property="og:', 'name="twitter:']) {
          h = swap(h, new RegExp(`(<meta ${p}title" content=")[^"]*(")`), m.title)
          h = swap(h, new RegExp(`(<meta ${p}description" content=")[^"]*(")`), m.description)
        }
        h = swap(h, /(<link rel="canonical" href=")[^"]*(")/, urlFor(path))
        return swap(h, /(<meta property="og:url" content=")[^"]*(")/, urlFor(path))
      }
      const write = async (file, text) => { const f = join(out, file); await mkdir(dirname(f), { recursive: true }); await writeFile(f, text) }
      await Promise.all(Object.entries(PAGES).map(([p, m]) => write(join(p, 'index.html'), render(p, m))))
      await write('404.html', render('/404', NOT_FOUND))
      await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(PAGES).map(p => `  <url><loc>${urlFor(p)}</loc></url>`).join('\n')}\n</urlset>\n`)
      await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${urlFor('/sitemap.xml')}\n`)
    },
  }
}

// Vercel runs api/send.js in production. This runs the same file under `npm run dev`.
function devApi() {
  return {
    name: 'dev-api',
    apply: 'serve',
    configureServer(server) {
      const env = loadEnv('development', server.config.root, ['GOOGLE_SCRIPT_'])
      for (const [k, v] of Object.entries(env)) process.env[k] ??= v
      server.middlewares.use('/api/send', async (req, res) => {
        try {
          if (req.method !== 'POST') { res.statusCode = 405; return res.end() }
          const chunks = []
          for await (const c of req) chunks.push(c)
          const { POST } = await server.ssrLoadModule('/api/send.js')
          const out = await POST(new Request(`http://${req.headers.host}/api/send`, { method: 'POST', headers: { origin: req.headers.origin || '', 'x-forwarded-host': req.headers.host }, body: Buffer.concat(chunks) }))
          res.statusCode = out.status
          res.setHeader('Content-Type', 'application/json')
          res.end(await out.text())
        } catch (e) { console.error(e); res.statusCode = 500; res.end('{}') }
      })
    },
  }
}

export default defineConfig({ plugins: [react(), staticPages(), devApi()], server: { port: 5173 } })
