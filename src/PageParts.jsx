// Building blocks shared by the inner pages.
import { Link } from 'react-router-dom'
import { Reveal, Split } from './Sections.jsx'
import Magnetic from './Magnetic.jsx'

export const Arrow = () => <span className="arr" aria-hidden="true">→</span>

export function PageHero({ kicker, title, lead, accent = 'red', crumb, children, visual }) {
  return (
    <section className={'phero' + (visual ? ' has-vis' : '')} data-accent={accent}>
      <div className="phero-grid" aria-hidden="true" />
      <div className="wrap phero-in">
        <div>
          {crumb && <nav className="crumb mono" aria-label="Breadcrumb"><Link to={crumb.to}>← {crumb.label}</Link></nav>}
          <div className="kicker mono">{kicker}</div>
          <Split as="h1" className="h1">{title}</Split>
          {lead && <Reveal delay={.15}><p className="lead">{lead}</p></Reveal>}
          {children && <Reveal delay={.25} className="phero-cta">{children}</Reveal>}
        </div>
        {visual && <Reveal delay={.2} className="phero-vis proj-vis" aria-hidden="true">{visual}</Reveal>}
      </div>
    </section>
  )
}

export function SectionHead({ kicker, title, lead, id }) {
  return (
    <div className="sec-head">
      <Reveal><div className="kicker mono">{kicker}</div><Split as="h2" className="h2" id={id}>{title}</Split></Reveal>
      {lead && <Reveal delay={.1}><p className="lead">{lead}</p></Reveal>}
    </div>
  )
}

export function Faq({ items, title = 'Good questions.' }) {
  return (
    <section className="sec tight">
      <div className="wrap faq-grid">
        <Reveal><div className="kicker mono">FAQ</div><h2 className="h2 sm">{title}</h2></Reveal>
        <Reveal delay={.1}>
          {items.map(([q, a]) => <details className="faq" key={q}><summary>{q}<i aria-hidden="true" /></summary><p>{a}</p></details>)}
        </Reveal>
      </div>
    </section>
  )
}

export function Cta({ title = <>Let&apos;s build something <span className="grad-text">unforgettable.</span></>, to = '/quote', label = 'Get a quote' }) {
  return (
    <section className="sec contact cta">
      <div className="wrap">
        <Reveal><h2 className="h-contact">{title}</h2></Reveal>
        <Reveal delay={.1} className="cta-row">
          <Magnetic><Link className="btn red" to={to}>{label} <Arrow /></Link></Magnetic>
          {to !== '/contact' && <Link className="btn ghost" to="/contact">Contact us</Link>}
        </Reveal>
      </div>
    </section>
  )
}

export function Legal({ title, updated, sections }) {
  return (
    <>
      <PageHero kicker="Legal" title={title} lead={`Last updated: ${updated}`} accent="blue" />
      <section className="sec tight">
        <div className="wrap legal">
          {sections.map(([h, ps]) => <section key={h}><h2>{h}</h2>{ps.map(p => <p key={p}>{p}</p>)}</section>)}
        </div>
      </section>
    </>
  )
}
