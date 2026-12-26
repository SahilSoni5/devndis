import { Link, useParams } from 'react-router-dom'
import { Capabilities, Reveal } from '../Sections.jsx'
import { ProjectVisual } from '../Visuals.jsx'
import { SERVICES } from '../pagesContent.js'
import { PageHero, SectionHead, Faq, Cta, Arrow } from '../PageParts.jsx'
import NotFound from './NotFound.jsx'

export function Services() {
  return (
    <>
      <PageHero kicker="Services" title={<>One studio. <span className="grad-text">Eight ways</span> to help.</>} lead="Pick one service or combine a few. Design and development sit at the same table, so nothing gets lost in between.">
        <Link className="btn red" to="/quote">Get a quote <Arrow /></Link>
      </PageHero>
      <Capabilities />
      <Cta />
    </>
  )
}

export function Service() {
  const { slug } = useParams()
  const i = SERVICES.findIndex(s => s.slug === slug)
  if (i < 0) return <NotFound />
  const s = SERVICES[i]
  const related = SERVICES.filter(x => x.team === s.team && x !== s)
  return (
    <>
      <PageHero kicker={s.team === 'Design' ? 'Design' : 'Development'} accent={s.accent} title={s.title} lead={s.tagline} crumb={{ to: '/services', label: 'All services' }} visual={<ProjectVisual kind={s.visual} />}>
        <Link className="btn red" to={`/quote?service=${s.slug}`}>Get a quote <Arrow /></Link>
      </PageHero>
      <section className="sec tight" data-accent={s.accent}>
        <div className="wrap">
          <SectionHead kicker="What’s included" title="What you get." lead={s.intro} />
          <div className="cards two">
            {s.includes.map(([t, b], k) => (
              <Reveal key={t} delay={(k % 2) * .08}><article className="card flat"><span className="mono">0{k + 1}</span><div><h3>{t}</h3><p>{b}</p></div></article></Reveal>
            ))}
          </div>
          <div className="pills svc-tools">{s.tools.map(t => <span className="pill" key={t}>{t}</span>)}</div>
        </div>
      </section>
      <Faq items={s.faq} />
      <section className="sec tight">
        <div className="wrap">
          <div className="kicker mono">Works well with</div>
          <div className="direct">{related.map(r => <Link key={r.slug} to={`/services/${r.slug}`}>{r.title}<span aria-hidden="true">→</span></Link>)}</div>
        </div>
      </section>
      <Cta />
    </>
  )
}
