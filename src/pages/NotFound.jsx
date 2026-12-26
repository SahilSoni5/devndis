import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { NOT_FOUND } from '../seo.js'

export default function NotFound() {
  useEffect(() => { document.title = NOT_FOUND.title }, [])
  return (
    <section className="nf">
      <div className="phero-grid" aria-hidden="true" />
      <div className="wrap">
        <div className="nf-code" aria-hidden="true">4<i><b /><b /></i>4</div>
        <h1 className="h2 sm">This page isn&apos;t <span className="grad-text">built yet.</span></h1>
        <p className="lead">Or it moved, or the link has a typo. Everything else is still here.</p>
        <div className="cta-row"><Link className="btn red" to="/">Back home</Link><Link className="btn ghost" to="/services">See services</Link></div>
      </div>
    </section>
  )
}
