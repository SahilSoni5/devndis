import { Link } from 'react-router-dom'
import { Values, Reveal } from '../Sections.jsx'
import { TEAM } from '../pagesContent.js'
import { PageHero, SectionHead, Cta, Arrow } from '../PageParts.jsx'

const SIDES = [
  { accent: 'red', title: 'The design side', body: 'Shapes the idea: brand, interface, content and the feeling people leave with.' },
  { accent: 'blue', title: 'The development side', body: 'Makes it real: websites, software, connected systems and automation.' },
]

export default function About() {
  return (
    <>
      <PageHero kicker="About" title={<>Designers and developers, <span className="grad-text">under one roof.</span></>} lead="DEVNDIS is a Mumbai studio. The name is the idea: Dev and Dis, development and design, working as one team." />
      <section className="sec tight">
        <div className="wrap">
          <SectionHead kicker="Why we exist" title="No more handovers." lead="Projects often go wrong in the gap between the people who design and the people who build. We closed the gap. The same team shapes the idea, designs it, builds it and automates the busywork around it." />
          <div className="cards two">
            {SIDES.map((s, i) => <Reveal key={s.title} delay={i * .08}><article className="card flat" data-accent={s.accent}><span className="mono">{i ? 'Dev' : 'Dis'}</span><div><h3>{s.title}</h3><p>{s.body}</p></div></article></Reveal>)}
          </div>
        </div>
      </section>
      {TEAM.length > 0 && (
        <section className="sec tight">
          <div className="wrap">
            <SectionHead kicker="People" title="The team." />
            <div className="cards three">
              {TEAM.map(p => <article className="card flat" key={p.name}>{p.photo && <img className="team-photo" src={p.photo} alt={p.name} loading="lazy" />}<div><span className="mono">{p.role}</span><h3>{p.name}</h3><p>{p.bio}</p></div></article>)}
            </div>
          </div>
        </section>
      )}
      <Values />
      <section className="sec tight">
        <div className="wrap split-cta">
          <h2 className="h2 sm">Want to learn with us?</h2>
          <Link className="btn ghost" to="/internship">See internships <Arrow /></Link>
        </div>
      </section>
      <Cta />
    </>
  )
}
