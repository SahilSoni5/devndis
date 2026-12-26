import { useEffect } from 'react'
import { metaFor, urlFor } from './seo.js'

const set = (sel, attr, value) => document.head.querySelector(sel)?.setAttribute(attr, value)

// Keeps the tab title and meta tags right while moving between pages.
// Link previews don't run JavaScript, so vite.config.js also writes these tags into each built page.
export default function Seo({ path }) {
  useEffect(() => {
    const m = metaFor(path)
    document.title = m.title
    set('meta[name="description"]', 'content', m.description)
    set('meta[name="robots"]', 'content', m.noindex ? 'noindex' : 'index, follow')
    set('link[rel="canonical"]', 'href', urlFor(path))
    set('meta[property="og:url"]', 'content', urlFor(path))
    for (const p of ['meta[property="og:', 'meta[name="twitter:']) {
      set(p + 'title"]', 'content', m.title)
      set(p + 'description"]', 'content', m.description)
    }
  }, [path])
  return null
}
