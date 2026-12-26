import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { EMAIL, WHATSAPP } from './pagesContent.js'

// "Send" posts to /api/send, which emails the studio. WhatsApp opens a chat with the message filled in.
// If sending fails, the visitor can still send the same message from their own email app, WhatsApp or by copying it.
export default function InquiryForm({ kind, subject, fields, note }) {
  const uid = useId()
  const [state, setState] = useState({ step: 'idle' }) // idle | sending | sent | failed | whatsapp
  const [copied, setCopied] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (state.step === 'sending') return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const text = fields.map(f => [f.label, String(data[f.name] || '').trim()]).filter(([, v]) => v).map(([l, v]) => `${l}: ${v}`).join('\n')
    const title = `${subject} — ${data.name.trim()}`
    const message = { text, mailto: `mailto:${EMAIL}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}` }
    setCopied(false)
    if (e.nativeEvent.submitter?.value === 'whatsapp') {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(title + '\n\n' + text)}`, '_blank', 'noopener')
      return setState({ step: 'whatsapp', ...message })
    }
    setState({ step: 'sending' })
    try {
      const res = await fetch('/api/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, kind }), signal: AbortSignal.timeout(30000) })
      if (!res.ok || !(await res.json()).ok) throw new Error('not sent')
      form.reset()
      setState({ step: 'sent' })
    } catch { setState({ step: 'failed', ...message }) }
  }
  const copy = async () => { try { await navigator.clipboard.writeText(state.text); setCopied(true) } catch { setCopied(false) } }

  return (
    <form className="form" onSubmit={submit}>
      {fields.map(f => {
        const id = uid + f.name
        const common = { id, name: f.name, required: f.required, placeholder: f.placeholder, autoComplete: f.autoComplete }
        return (
          <div className={'field' + (f.half ? ' half' : '')} key={f.name}>
            <label htmlFor={id}>{f.label}{!f.required && <span> (optional)</span>}</label>
            {f.type === 'textarea' ? <textarea rows="5" maxLength={1200} {...common} />
              : f.options ? <select {...common} defaultValue={f.value || ''}><option value="" disabled>Choose one</option>{f.options.map(o => <option key={o}>{o}</option>)}</select>
              : <input type={f.type || 'text'} maxLength={200} {...common} />}
          </div>
        )
      })}
      <div className="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="form-actions">
        <button className="btn red" type="submit" value="email" disabled={state.step === 'sending'}>{state.step === 'sending' ? 'Sending…' : <>Send <span className="arr" aria-hidden="true">→</span></>}</button>
        <button className="btn ghost" type="submit" value="whatsapp" disabled={state.step === 'sending'}>Send on WhatsApp</button>
      </div>
      <p className="form-note">{note} See our <Link to="/privacy">Privacy Policy</Link>.</p>
      <div role="status">
        {state.step === 'sent' && <div className="form-done ok"><b>Sent. Thank you!</b><p>We’ll reply to the email address you gave us.</p></div>}
        {(state.step === 'failed' || state.step === 'whatsapp') && (
          <div className="form-done">
            <b>{state.step === 'failed' ? 'That didn’t send. Your message is still here.' : 'Almost done: press send in WhatsApp.'}</b>
            <p>{state.step === 'failed' ? 'Try again, use WhatsApp, or send it from your own email.' : 'Nothing opened? Send it from your own email instead.'}</p>
            <div className="form-actions">
              <a className="btn ghost sm" href={state.mailto}>Open email app</a>
              <button className="btn ghost sm" type="button" onClick={copy}>{copied ? 'Copied' : 'Copy message'}</button>
            </div>
          </div>
        )}
      </div>
    </form>
  )
}
