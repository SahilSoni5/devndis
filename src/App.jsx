import { useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import DesignLab from './DesignLab.jsx'
import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import Seo from './Seo.jsx'
import { Cta, Legal } from './PageParts.jsx'
import { LEGAL_UPDATED, PRIVACY, TERMS } from './pagesContent.js'
import Home from './pages/Home.jsx'
import { Services, Service } from './pages/Services.jsx'
import About from './pages/About.jsx'
import Process from './pages/Process.jsx'
import { Contact, Quote, Internship } from './pages/Forms.jsx'
import NotFound from './pages/NotFound.jsx'

function Intro({ done }) {
  return (
    <motion.div className="intro" exit={{ y: '-100%' }} transition={{ duration: .9, ease: [0.76, 0, 0.24, 1] }} aria-hidden="true">
      <div className="intro-word">
        <motion.img
          src="/logo-white.png"
          alt=""
          className="intro-logo"
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: .8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <div className="intro-bar"><motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, ease: 'easeInOut' }} onAnimationComplete={done} /></div>
    </motion.div>
  )
}

// New page: start at the top and move keyboard focus there. Back/forward: leave the scroll to the browser.
function PageChange() {
  const { pathname, hash } = useLocation()
  const type = useNavigationType()
  const first = useRef(true)
  useEffect(() => {
    const initial = first.current
    first.current = false
    if (hash) { document.getElementById(hash.slice(1))?.scrollIntoView(); return }
    if (initial) return
    if (type !== 'POP') scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash]) // eslint-disable-line react-hooks/exhaustive-deps
  return null
}

export default function App() {
  const reduced = useReducedMotion()
  const path = useLocation().pathname.replace(/\/+$/, '') || '/'
  const [intro, setIntro] = useState(!reduced && path === '/')
  const [hide, setHide] = useState(false)
  useEffect(() => {
    let last = scrollY
    const on = () => { const y = scrollY; setHide(y > last && y > 500); last = y }
    addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (reduced || !matchMedia('(hover: hover)').matches) return
    const g = document.querySelector('.cursor-glow')
    const m = (e) => { g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; g.style.opacity = 1 }
    addEventListener('pointermove', m, { passive: true }); return () => removeEventListener('pointermove', m)
  }, [reduced])
  useEffect(() => { const t = setTimeout(() => setIntro(false), 2800); return () => clearTimeout(t) }, []) // safety net if the intro animation stalls
  useEffect(() => { document.body.style.overflow = intro ? 'hidden' : '' }, [intro])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <AnimatePresence>{intro && <Intro done={() => setIntro(false)} />}</AnimatePresence>
      <div className="cursor-glow" aria-hidden="true" />
      <Seo path={path} />
      <PageChange />
      <Nav hidden={hide} ready={!intro} />
      <main id="main" tabIndex={-1} key={path}>
        <Routes>
          <Route path="/" element={<Home ready={!intro} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<Service />} />
          <Route path="/about" element={<About />} />
          <Route path="/process" element={<Process />} />
          <Route path="/design-lab" element={<div className="lab-page"><DesignLab as="h1" /><Cta /></div>} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/internship" element={<Internship />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal title="Privacy Policy" updated={LEGAL_UPDATED} sections={PRIVACY} />} />
          <Route path="/terms" element={<Legal title="Terms of Use" updated={LEGAL_UPDATED} sections={TERMS} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
