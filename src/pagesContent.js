// Copy for the inner pages. Edit text here; the layouts in src/pages pick it up.
// Keep this file free of JSX: the build also reads it to write page titles and the sitemap.

export const EMAIL = 'devndis.work@gmail.com'
export const WHATSAPP = '919619021701'

// `visual` picks the illustration (see Visuals.jsx).
export const SERVICES = [
  {
    slug: 'designing', title: 'Designing', team: 'Design', accent: 'red', visual: 'design',
    tagline: 'Designs that don’t just look good — they communicate, connect and convert.',
    intro: 'Your brand is often the first thing people meet. We design identities and marketing material that say what you do clearly, and look like they belong to the same company everywhere they appear.',
    includes: [
      ['Brand identity', 'Logo, colour, type and the rules that hold them together.'],
      ['Marketing collateral', 'Brochures, decks, cards, banners and packaging artwork.'],
      ['Visual direction', 'Mood, imagery and layout style, agreed before production starts.'],
      ['Brand guidelines', 'A practical guide so anyone on your team can stay on brand.'],
    ],
    tools: ['Branding', 'Visual identity', 'Marketing collateral', 'Guidelines'],
    faq: [
      ['Can you refresh a brand instead of replacing it?', 'Yes. If parts of your current identity are working, we keep them and fix what isn’t.'],
      ['What do you need from us to begin?', 'A short description of the business, who you sell to, and a few examples of design you like or dislike.'],
    ],
  },
  {
    slug: 'ui-ux-web-design', title: 'UI/UX & Web design', team: 'Design', accent: 'orange', visual: 'web',
    tagline: 'Interfaces and websites designed to be clear, considered and easy to use.',
    intro: 'We plan how people move through your product before we decide how it looks. You see wireframes first, then a clickable prototype, so problems get solved while they are still cheap to change.',
    includes: [
      ['User flows', 'The steps people take, mapped and simplified.'],
      ['Wireframes', 'Layout and content structure before any styling.'],
      ['Interface design', 'Finished screens for phone, tablet and desktop.'],
      ['Clickable prototype', 'Something you can test and share before development.'],
    ],
    tools: ['UI/UX', 'Web design', 'Wireframes', 'Prototyping'],
    faq: [
      ['Can you design only, without building?', 'Yes. We can hand over organised design files to your own developers.'],
      ['Can you redesign an existing product?', 'Yes. We start by looking at what confuses people today, then redesign around that.'],
    ],
  },
  {
    slug: 'ai-content', title: 'AI Content', team: 'Design', accent: 'pink', visual: 'aicontent',
    tagline: 'AI-powered content that’s smart, engaging and tailored to your audience.',
    intro: 'AI makes it possible to produce more content. It takes direction and editing to make it worth reading. We use AI tools for speed, and people for the ideas, the voice and the final check.',
    includes: [
      ['Content direction', 'Themes, tone and formats that fit your audience.'],
      ['AI-assisted visuals', 'Campaign images and creatives in your brand style.'],
      ['Copywriting', 'Captions, web copy and ad copy, edited by a person.'],
      ['Prompt library', 'Reusable prompts so your team can keep going.'],
    ],
    tools: ['AI content', 'Creatives', 'Copy', 'Campaigns'],
    faq: [
      ['Will it sound like us?', 'That is the point of the first step. We agree the voice with you using samples before producing in volume.'],
      ['Does a person review it?', 'Yes. Everything is checked and edited before it reaches you.'],
    ],
  },
  {
    slug: 'social-media-content', title: 'Social media content', team: 'Design', accent: 'pink', visual: 'social',
    tagline: 'Scroll-stopping content that builds brand presence and drives real engagement.',
    intro: 'Posting often is not the same as being remembered. We create content that looks like one brand, suits each platform, and gives people a reason to stop scrolling.',
    includes: [
      ['Content calendar', 'A clear plan of what goes out and why.'],
      ['Post and carousel design', 'On-brand templates and finished artwork.'],
      ['Short-form video', 'Edits and motion graphics for reels and shorts.'],
      ['Profile clean-up', 'Bios, covers and highlights that match your brand.'],
    ],
    tools: ['Instagram', 'LinkedIn', 'YouTube'],
    faq: [
      ['Which platforms do you cover?', 'Mainly Instagram, LinkedIn and YouTube. We help you choose the ones that suit your audience.'],
      ['Can we post it ourselves?', 'Yes. We can hand over ready-to-post files and captions.'],
    ],
  },
  {
    slug: 'web-development', title: 'Web development', team: 'Dev', accent: 'blue', visual: 'web',
    tagline: 'Fast, responsive and modern websites that look great and convert better.',
    intro: 'We build websites that load quickly, work on every screen size and are easy for you to update. Designers and developers work side by side, so what you approved is what goes live.',
    includes: [
      ['Business websites', 'Multi-page sites that explain what you do and bring in enquiries.'],
      ['Landing pages', 'Focused pages for a launch, campaign or product.'],
      ['E-commerce', 'Online stores with products, cart and checkout.'],
      ['CMS setup', 'Edit your own text and images without a developer.'],
    ],
    tools: ['Responsive design', 'CMS', 'E-commerce', 'Landing pages'],
    faq: [
      ['Will it work on phones?', 'Yes. Every page is designed and tested for phone, tablet and desktop.'],
      ['Can you help with domain and hosting?', 'Yes. We can guide you through both and put the site live.'],
    ],
  },
  {
    slug: 'software-development', title: 'Software development', team: 'Dev', accent: 'blue', visual: 'software',
    tagline: 'Custom software built for performance, scalability and real-world impact.',
    intro: 'When off-the-shelf tools don’t fit, we build one that does. We start with the smallest version that is useful, put it in front of real users, and grow it from there.',
    includes: [
      ['Web apps', 'Dashboards, portals and internal tools.'],
      ['SaaS platforms', 'Accounts, roles, billing and admin.'],
      ['APIs', 'Clean connections between your systems.'],
      ['Enterprise solutions', 'Software shaped around how your teams already work.'],
    ],
    tools: ['Web apps', 'SaaS platforms', 'APIs', 'Enterprise solutions'],
    faq: [
      ['We only have an idea. Is that enough?', 'Yes. We can turn it into a scope and a prototype before anyone commits to a full build.'],
      ['Can you take over an existing codebase?', 'Often, yes. We review the code first and tell you honestly what we find.'],
    ],
  },
  {
    slug: 'workflow', title: 'Workflow', team: 'Dev', accent: 'orange', visual: 'ai',
    tagline: 'Connected systems that keep the business moving. Less chaos, more clarity.',
    intro: 'Most teams lose time copying things between tools that don’t talk to each other. We map how work really moves through your business, then connect the systems so it moves on its own.',
    includes: [
      ['Workflow mapping', 'See every step, handover and bottleneck.'],
      ['Integrations', 'Connect your forms, sheets, CRM, email and chat.'],
      ['Operations dashboards', 'One place to see what is happening.'],
      ['Handover notes', 'Clear documentation, so it isn’t a black box.'],
    ],
    tools: ['Workflows', 'Integrations', 'Ops', 'n8n'],
    faq: [
      ['Do we have to change the tools we use?', 'Usually not. We try to connect what you already have first.'],
      ['How is this different from AI automation?', 'Workflow connects your systems with clear rules. AI automation adds steps that need reading, writing or judgement.'],
    ],
  },
  {
    slug: 'ai-automation', title: 'AI automation', team: 'Dev', accent: 'blue', visual: 'ai',
    tagline: 'Automate workflows, save time and scale growth with intelligent AI solutions.',
    intro: 'We find the repetitive work that needs some understanding, such as answering common questions, sorting enquiries or drafting replies, and build AI that handles it while your team stays in control.',
    includes: [
      ['Chatbots', 'Answer common questions on your site or WhatsApp.'],
      ['AI workflows', 'Read, sort, summarise and route incoming work.'],
      ['Document handling', 'Pull useful details out of files and emails.'],
      ['Human approval steps', 'Your team signs off wherever it matters.'],
    ],
    tools: ['AI workflows', 'Automation', 'Chatbots', 'Integrations'],
    faq: [
      ['What should we automate first?', 'Something frequent, repetitive and low-risk. We help you pick it.'],
      ['What if the AI gets something wrong?', 'It can happen, so we add checks, approvals and a clear route to a person.'],
    ],
  },
]

export const PROCESS = [
  { n: '01', title: 'Discover', accent: 'red', body: 'We listen first. What are you trying to achieve, who is it for, and what is in the way?', you: 'Goals, background, examples you like', get: 'A clear scope and quote' },
  { n: '02', title: 'Design', accent: 'orange', body: 'We shape structure and look together, starting rough and getting sharper with your feedback.', you: 'Honest feedback', get: 'Approved designs or a prototype' },
  { n: '03', title: 'Build', accent: 'yellow', body: 'Designers and developers work side by side, and you see progress as it happens.', you: 'Content and access where needed', get: 'A working version to try' },
  { n: '04', title: 'Launch', accent: 'pink', body: 'We test on real devices, fix what we find and put it live with you.', you: 'Final sign-off', get: 'Your project, live' },
  { n: '05', title: 'Support', accent: 'blue', body: 'After launch we show you how everything works and agree how you’d like ongoing help to run.', you: 'Questions, ideas, next goals', get: 'A handover and a plan for what’s next' },
]

// Add people here and a "The team" section appears on the About page.
// Example: { name: 'Full name', role: 'Designer', bio: 'One line.', photo: '/team/name.jpg' }
export const TEAM = []

export const INTERN_TRACKS = [
  { title: 'Design', accent: 'red', body: 'Branding, interface design and marketing creatives.', tags: ['UI/UX', 'Branding', 'Creatives'] },
  { title: 'Web & software development', accent: 'blue', body: 'Websites, web apps and the details that make them feel good.', tags: ['Frontend', 'Backend', 'APIs'] },
  { title: 'AI & automation', accent: 'orange', body: 'Workflows, chatbots and useful AI experiments.', tags: ['n8n', 'Chatbots', 'Integrations'] },
  { title: 'Content & social media', accent: 'pink', body: 'Ideas, captions, posts and short-form video.', tags: ['Instagram', 'LinkedIn', 'Video'] },
]

export const INTERN_FAQ = [
  ['Do I need experience?', 'No. Show us something you made, even a small personal project, and tell us what you learned.'],
  ['Is it remote or in Mumbai? How long is it? Is it paid?', 'It depends on the role. We share location, duration and stipend details with you before you commit to anything.'],
  ['What should I send?', 'A link to your portfolio, GitHub, Behance, LinkedIn or CV, and a few lines about yourself.'],
]

export const LEGAL_UPDATED = '26 December 2026'

export const PRIVACY = [
  ['Who we are', ['DEVNDIS is a design and development studio based in Mumbai, India. This policy explains what happens to your information when you use this website.']],
  ['What you send us', ['Our contact, quote and internship forms ask for details such as your name, email address, phone number and a description of what you need.', 'When you press Send, your message is emailed to us. This website does not keep its own copy in a database. If you choose WhatsApp, it opens a chat with the message filled in, and we only receive it if you press send there.']],
  ['How we use it', ['We use the details you send to reply to you, prepare a quote, consider an internship application, or carry out work you have asked for. We do not sell your information.']],
  ['Other services', ['Our forms are delivered through Google and arrive in our Gmail inbox. WhatsApp messages go through WhatsApp. These companies may process your message outside India and keep records under their own privacy policies.', 'This site loads its fonts from Google Fonts, so your browser shares basic technical details, such as your IP address, with Google. Our hosting provider may also keep standard server logs.']],
  ['Cookies', ['This website does not set advertising or analytics cookies.']],
  ['How long we keep it', ['We keep messages for as long as we need them to reply, to do the work, or to meet legal and accounting duties. After that we delete them.']],
  ['Your choices', [`You can ask to see, correct or delete the information we hold about you. Email ${EMAIL} and we will help.`]],
  ['Changes', ['If this policy changes, we will update this page and the date at the top.']],
]

export const TERMS = [
  ['About these terms', ['These terms cover your use of this website. Project work is covered by the separate written proposal or agreement we make with you. If the two differ, that agreement applies.']],
  ['Using this website', ['You may browse and share this website freely. Please don’t try to break it, disrupt it, or use it for anything unlawful.']],
  ['Our content', ['The text, design, graphics and code on this website belong to DEVNDIS unless we say otherwise. Please ask before reusing them. Other names and trademarks belong to their owners.']],
  ['Quotes and enquiries', ['Sending us an enquiry does not create a contract. A quote only becomes binding once both sides have agreed to it in writing.']],
  ['Internship applications', ['Sending an application does not guarantee an interview, an internship or a job.']],
  ['Links to other sites', ['We link to other websites such as Instagram, LinkedIn and WhatsApp. We do not control them and are not responsible for their content.']],
  ['Accuracy and liability', ['We try to keep this website accurate and available, but we can’t promise it always will be. As far as the law allows, we are not liable for losses caused by relying on it.']],
  ['Governing law', ['These terms are governed by the laws of India, and the courts of Mumbai have jurisdiction.']],
  ['Contact', [`Questions about these terms? Email ${EMAIL}.`]],
]
