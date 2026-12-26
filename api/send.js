// Vercel function: POST /api/send. Checks a form submission, then hands it to our Google Apps Script,
// which emails it to the studio from its own Gmail account (see google-script/form-mailer.gs).
// Setting (Vercel > Project > Settings > Environment Variables):
//   GOOGLE_SCRIPT_URL  the script's web app URL, ending in /exec. Keep it private.
const SUBJECTS = { contact: 'Website enquiry', quote: 'Quote request', internship: 'Internship application' }
const LABELS = {
  name: 'Name', email: 'Email', phone: 'Phone or WhatsApp', company: 'Company or brand', service: 'Service', timeline: 'Timeline',
  budget: 'Budget', track: 'Area', link: 'Link', start: 'Can start', message: 'Message', details: 'About the project', about: 'About them',
}
const LONG = ['message', 'details', 'about']
const NEEDS = { contact: ['message'], quote: ['service', 'details'], internship: ['track', 'link', 'about'] }

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

export async function POST(request) {
  // Only accept submissions from our own pages.
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host')
  let from
  try { from = new URL(request.headers.get('origin')).host } catch { from = null }
  if (!from || from !== host) return reply(403, { error: 'forbidden' })

  let data
  try {
    const raw = await request.text()
    if (raw.length > 12000) return reply(413, { error: 'too_large' })
    data = JSON.parse(raw)
  } catch { return reply(400, { error: 'bad_request' }) }
  if (!data || typeof data !== 'object' || !Object.hasOwn(SUBJECTS, data.kind)) return reply(400, { error: 'bad_request' })

  // Hidden field that people never see. Bots fill it in, so pretend it worked and drop it.
  if (data.website) return reply(200, { ok: true })

  const v = {}
  for (const k of Object.keys(LABELS)) {
    if (typeof data[k] !== 'string') continue
    const s = LONG.includes(k) ? data[k].trim().slice(0, 1200) : data[k].replace(/\s+/g, ' ').trim().slice(0, 200)
    if (s) v[k] = s
  }
  if (['name', 'email', ...NEEDS[data.kind]].some(k => !v[k]) || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(v.email)) return reply(400, { error: 'invalid' })

  const url = process.env.GOOGLE_SCRIPT_URL
  if (!url?.startsWith('https://script.google.com/')) { console.error('GOOGLE_SCRIPT_URL is missing or not a script.google.com address'); return reply(503, { error: 'not_configured' }) }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        replyTo: v.email,
        subject: `${SUBJECTS[data.kind]}: ${v.name}`,
        text: Object.keys(LABELS).filter(k => v[k]).map(k => LONG.includes(k) ? `\n${LABELS[k]}:\n${v[k]}` : `${LABELS[k]}: ${v[k]}`).join('\n'),
      }),
      signal: AbortSignal.timeout(25000),
    })
    // Google answers script errors with an HTML page and status 200, so only our own JSON counts as sent.
    const out = await res.text()
    let ok = false
    try { ok = res.ok && JSON.parse(out).ok === true } catch { /* not JSON */ }
    if (ok) return reply(200, { ok: true })
    console.error('Google script did not confirm the email:', res.status)
  } catch (e) { console.error('Could not reach the Google script:', e.name) }
  return reply(502, { error: 'send_failed' })
}
