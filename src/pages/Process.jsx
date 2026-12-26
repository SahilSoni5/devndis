import { Reveal } from '../Sections.jsx'
import { PROCESS } from '../pagesContent.js'
import { PageHero, Cta } from '../PageParts.jsx'

export default function Process() {
  return (
    <>
      <PageHero kicker="How we work" accent="blue" title={<>From first call to <span className="grad-text">launch day.</span></>} lead="Five steps. You always know where the project is, what happens next and what we need from you." />
      <section className="sec tight">
        <div className="wrap">
          <ol className="steps">
            {PROCESS.map(p => (
              <li key={p.n} data-accent={p.accent}>
                <Reveal className="step">
                  <span className="step-n" aria-hidden="true">{p.n}</span>
                  <div><h2>{p.title}</h2><p>{p.body}</p></div>
                  <dl><dt className="mono">You bring</dt><dd>{p.you}</dd><dt className="mono">You get</dt><dd>{p.get}</dd></dl>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Cta title={<>Ready for <span className="grad-text">step one?</span></>} />
    </>
  )
}
