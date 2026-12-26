import { useSearchParams } from 'react-router-dom'
import InquiryForm from '../InquiryForm.jsx'
import { Reveal } from '../Sections.jsx'
import { SOCIALS } from '../content.js'
import { SERVICES, INTERN_TRACKS, INTERN_FAQ } from '../pagesContent.js'
import { PageHero, SectionHead, Faq } from '../PageParts.jsx'

const NAME = { name: 'name', label: 'Your name', required: true, half: true, autoComplete: 'name' }
const MAIL = { name: 'email', label: 'Email', type: 'email', required: true, half: true, autoComplete: 'email' }
const PHONE = { name: 'phone', label: 'Phone or WhatsApp', type: 'tel', half: true, autoComplete: 'tel' }
const COMPANY = { name: 'company', label: 'Company or brand', half: true, autoComplete: 'organization' }

const FormSection = ({ aside, children }) => (
  <section className="sec tight"><div className="wrap form-grid"><Reveal>{aside}</Reveal><Reveal delay={.1}>{children}</Reveal></div></section>
)

export function Contact() {
  return (
    <>
      <PageHero kicker="Contact" title={<>Let&apos;s <span className="grad-text">talk.</span></>} lead="Have a question, an idea or half an idea? Send it over. We reply in under 24 hours." />
      <FormSection aside={<>
        <div className="kicker mono">Reach us directly</div>
        <div className="direct">{SOCIALS.map(s => <a key={s.label} href={s.href} target={s.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{s.label}<span aria-hidden="true">↗</span></a>)}</div>
        <p className="mono aside-note">Mumbai, India</p>
      </>}>
        <InquiryForm kind="contact" subject="Website enquiry" note="We reply in under 24 hours." fields={[NAME, MAIL, PHONE, COMPANY, { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'What’s on your mind?' }]} />
      </FormSection>
    </>
  )
}

export function Quote() {
  const [q] = useSearchParams()
  const chosen = SERVICES.find(s => s.slug === q.get('service'))?.title
  return (
    <>
      <PageHero kicker="Get a quote" accent="yellow" title={<>Tell us what you want to <span className="grad-text">build.</span></>} lead="Every project is different, so we price each one on its own. Answer a few questions and we’ll come back with next steps." />
      <FormSection aside={<>
        <div className="kicker mono">What happens next</div>
        <ol className="next"><li>We read your message and reply in under 24 hours.</li><li>We ask anything we still need to know.</li><li>You get a clear scope and a quote.</li></ol>
      </>}>
        <InquiryForm key={chosen} kind="quote" subject="Quote request" note="Rough answers are fine." fields={[NAME, MAIL, PHONE, COMPANY,
          { name: 'service', label: 'What do you need?', required: true, half: true, value: chosen, options: [...SERVICES.map(s => s.title), 'A few of these', 'Not sure yet'] },
          { name: 'timeline', label: 'When do you need it?', half: true, options: ['As soon as possible', 'Within a month', '1–3 months', 'I’m flexible'] },
          { name: 'budget', label: 'Budget you have in mind', placeholder: 'A rough figure or range helps' },
          { name: 'details', label: 'About the project', type: 'textarea', required: true, placeholder: 'What is it, who is it for, and what should it achieve?' },
        ]} />
      </FormSection>
    </>
  )
}

export function Internship() {
  return (
    <>
      <PageHero kicker="Internships" accent="pink" title={<>Learn by <span className="grad-text">making real things.</span></>} lead="Work next to designers and developers, on real projects, with real feedback.">
        <a className="btn red" href="#apply">Apply now <span className="arr" aria-hidden="true">→</span></a>
      </PageHero>
      <section className="sec tight">
        <div className="wrap">
          <SectionHead kicker="Where you could fit" title="Pick your side." lead="Or don’t. If you like both design and code, you’ll feel at home here." />
          <div className="cards two">
            {INTERN_TRACKS.map((t, i) => <Reveal key={t.title} delay={(i % 2) * .08}><article className="card flat" data-accent={t.accent}><div className="pills">{t.tags.map(x => <span className="pill" key={x}>{x}</span>)}</div><div><h3>{t.title}</h3><p>{t.body}</p></div></article></Reveal>)}
          </div>
        </div>
      </section>
      <Faq items={INTERN_FAQ} title="Before you apply." />
      <div id="apply">
        <FormSection aside={<><div className="kicker mono">Apply</div><h2 className="h2 sm">Show us what you make.</h2><p className="lead aside-note">Links work best. Check that we can open them without asking for access.</p></>}>
          <InquiryForm kind="internship" subject="Internship application" note="No attachments needed." fields={[NAME, MAIL, PHONE,
            { name: 'track', label: 'Area', required: true, half: true, options: [...INTERN_TRACKS.map(t => t.title), 'More than one'] },
            { name: 'link', label: 'Portfolio, GitHub, LinkedIn or CV link', type: 'url', required: true, placeholder: 'https://' },
            { name: 'start', label: 'When could you start?' },
            { name: 'about', label: 'About you', type: 'textarea', required: true, placeholder: 'What have you made, and what do you want to learn?' },
          ]} />
        </FormSection>
      </div>
    </>
  )
}
