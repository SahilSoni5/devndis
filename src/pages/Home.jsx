import { Link } from 'react-router-dom'
import Hero from '../Hero.jsx'
import { Marquee, Capabilities, Work, Values, Reveal } from '../Sections.jsx'
import { Cta, SectionHead, Arrow } from '../PageParts.jsx'

const EXPLORE = [
  { to: '/process', accent: 'blue', tag: 'How we work', title: 'Five steps, no mystery', body: 'Discover, design, build, launch, support. See what happens at each one.' },
  { to: '/about', accent: 'yellow', tag: 'About', title: 'Two sides, one team', body: 'Why designers and developers share a roof here.' },
  { to: '/internship', accent: 'pink', tag: 'Join us', title: 'Learn by making real things', body: 'Join us in design, development, AI or content.' },
]

const More = ({ to, children }) => <Link className="btn ghost sm more" to={to}>{children} <Arrow /></Link>

export default function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <Marquee />
      <Capabilities more={<More to="/services">All services</More>} />
      <Work />
      <Values more={<More to="/about">About us</More>} />
      <section className="sec" aria-labelledby="ex-h">
        <div className="wrap">
          <SectionHead id="ex-h" kicker="Look around" title={<>There&apos;s more <span className="grad-text">inside.</span></>} lead="How a project runs, who we are, and how to join us." />
          <div className="cards three">
            {EXPLORE.map((c, i) => (
              <Reveal key={c.to} delay={i * .08}>
                <Link className="card" data-accent={c.accent} to={c.to}>
                  <span className="mono">{c.tag}</span>
                  <div><h3>{c.title}</h3><p>{c.body}</p></div>
                  <span className="card-go"><Arrow /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  )
}
