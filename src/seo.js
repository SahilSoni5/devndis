// Title and description for every page. Used in the browser (Seo.jsx) and at build time (vite.config.js).
import { SERVICES } from './pagesContent.js'

export const SITE = 'https://www.devndis.com'

export const PAGES = {
  '/': { title: 'DEVNDIS — Think it. Build it. Automate it. Create it.', description: 'DEVNDIS is a Mumbai-based design and development studio. Design, web and software development, AI automation, AI content and social media, under one roof.' },
  '/services': { title: 'Services — DEVNDIS', description: 'Branding, UI/UX, websites, software, workflows, AI automation and content. See everything DEVNDIS designs and builds.' },
  ...Object.fromEntries(SERVICES.map(s => [`/services/${s.slug}`, { title: `${s.title} — DEVNDIS`, description: `${s.tagline} See what’s included and get a quote from DEVNDIS, Mumbai.` }])),
  '/about': { title: 'About — DEVNDIS', description: 'Designers and developers under one roof in Mumbai. Meet DEVNDIS and the four rules we never break.' },
  '/process': { title: 'How we work — DEVNDIS', description: 'Discover, design, build, launch, support. What happens at each step of a DEVNDIS project, and what we need from you.' },
  '/design-lab': { title: 'Design Lab — DEVNDIS', description: 'An interactive demo: change the design tokens and watch the component and its CSS update together.' },
  '/quote': { title: 'Get a quote — DEVNDIS', description: 'Tell DEVNDIS what you need, your budget and your timeline, and get a quote for your project.' },
  '/internship': { title: 'Internships — DEVNDIS', description: 'Learn by working on real design, development, AI and content projects. Apply for an internship at DEVNDIS.' },
  '/contact': { title: 'Contact — DEVNDIS', description: 'Talk to DEVNDIS by email, WhatsApp, Instagram or LinkedIn, or send us a message.' },
  '/privacy': { title: 'Privacy Policy — DEVNDIS', description: 'What happens to your information when you use the DEVNDIS website.' },
  '/terms': { title: 'Terms of Use — DEVNDIS', description: 'The terms for using the DEVNDIS website.' },
}

export const NOT_FOUND = { title: 'Page not found — DEVNDIS', description: 'This page doesn’t exist.', noindex: true }

export const metaFor = (path) => PAGES[path] || NOT_FOUND
export const urlFor = (path) => SITE + path
