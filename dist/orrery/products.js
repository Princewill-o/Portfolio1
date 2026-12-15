// ─────────────────────────────────────────────────────────────────────────────
// ORRERY: services and tools by Princewill Okube. THE one file to edit.
//
// Links: https://www.prwl.co.uk/orrery/<slug>  ·  keyword links /get/<KEYWORD> still work
// kind     'service' (done for you, Stripe checkout) · 'tool' (works now, AI or in-browser)
//          'soon' (waitlist only, never takes money)
// stripe   Paste each Stripe Payment Link URL into `link`. Empty → button books a free call.
//          All links come from ONE Stripe account, so every payment lands in one place.
// DRAFT    prices/promises Claude suggested. Confirm before you go live.
// reviews  Real client words only, with permission. Hidden until there is one.
// ─────────────────────────────────────────────────────────────────────────────
window.ORRERY = {
  brand: 'Orrery',
  by: 'Princewill Okube',
  tagline: 'Small tools and sharp services that fix one real problem each.',
  bookUrl: 'https://calendly.com/lumen_ai/lumen-project-booking',
  instagram: 'https://www.instagram.com/princewilllo/', instagramHandle: '@princewilllo',
  tiktok: 'https://www.tiktok.com/@princewillcodes', tiktokHandle: '@princewillcodes',
  portfolio: 'https://www.prwl.co.uk/',

  groups: [
    { id: 'hired',    title: 'Get hired',     line: 'From a sharper CV to hundreds of applications to a page that makes you memorable.' },
    { id: 'booked',   title: 'Get booked',    line: 'Websites that turn visitors into enquiries, and keep working after launch.' },
    { id: 'everyday', title: 'Everyday fixes', line: 'Free and low-cost tools for the admin that steals your money and time.' }
  ],

  reviews: [], // { name, role, product:'vellum', rating:5, quote, source, date }

  products: [
    // ── GET HIRED ────────────────────────────────────────────────────────────
    {
      slug: 'vellum', name: 'Vellum', keyword: 'VELLUM', aliases: ['CV'], group: 'hired', kind: 'service', tool: 'vellum',
      scene: 'vellum', hue: '#3D5A80', tint: '#B9C8DA',
      tagline: 'Your CV, made impossible to skip.',
      hook: 'Recruiters spend seconds on a CV. Vellum shows you exactly what they see, then fixes it.',
      points: ['Free instant AI review with a score out of 100', 'Line-by-line fixes, not vague advice', 'Human rewrite when you want it done properly'],
      steps: ['Paste your CV or upload the PDF.', 'Get your score and the top fixes in under a minute.', 'Fix it yourself, or let me rewrite it for you.'],
      tiers: [ // DRAFT prices
        { label: 'CV review', price: 25, detail: 'Written, line-by-line feedback within 48 hours.', features: ['Every section marked up', 'ATS (applicant-tracking) check', 'Clear priority list'], stripe: { link: '' } },
        { label: 'CV rewrite + LinkedIn', price: 49, popular: true, detail: 'The full rewrite for your target role.', features: ['Rewritten CV (Word + PDF)', 'LinkedIn headline and About', 'One round of edits'], stripe: { link: '' } },
        { label: 'Interview prep', price: 35, detail: 'A 45-minute mock interview.', features: ['Questions for your actual role', 'Answers built from your CV', 'Written feedback after'], stripe: { link: '' } }
      ],
      next: 'murmuration', nextWhy: 'CV ready? Put it in front of hundreds of employers.'
    },
    {
      slug: 'murmuration', name: 'Murmuration', keyword: 'MURMURATION', aliases: ['APPLY', 'MURMUR'], group: 'hired', kind: 'service',
      scene: 'murmuration', hue: '#B07A2A', tint: '#E6CFA6',
      tagline: 'Hundreds of applications, moving as one.',
      hook: 'Job hunting is a numbers game you don’t have time to play. Murmuration applies for you, each with a CV tailored to the role.',
      points: ['A tailored CV for every single role', 'Roles matched to your salary and location', 'A full list of everywhere we applied'],
      steps: ['Pick a package and tell us the roles you want at checkout.', 'Book a 10-minute call so the search is spot on.', 'Applications go out. You get the full list.'],
      tiers: [
        { label: '100 applications', price: 15, detail: 'A focused start.', features: ['Tailored CV per role', 'Full application list'], stripe: { link: '' } },
        { label: '250 applications', price: 30, popular: true, detail: 'Build momentum.', features: ['Everything in 100', 'Wider role and location mix', '12p per application'], stripe: { link: '' } },
        { label: '500 applications', price: 55, detail: 'Widen your search.', features: ['Everything in 250', 'More sectors'], stripe: { link: '' } },
        { label: '750 applications', price: 75, detail: 'Maximum coverage.', features: ['Everything in 500', 'Largest reach'], stripe: { link: '' } }
      ],
      note: 'No interview or job offer is guaranteed. Murmuration supports the application process; you stay in control of every role.',
      next: 'kiln', nextWhy: 'Make employers remember you: your own portfolio page.'
    },

    // ── GET BOOKED ───────────────────────────────────────────────────────────
    {
      slug: 'kiln', name: 'Kiln', keyword: 'KILN', aliases: ['WEBSITE', 'SITE'], group: 'booked', kind: 'service',
      scene: 'kiln', hue: '#B5532F', tint: '#E8B9A0',
      tagline: 'Websites, fired properly.',
      hook: 'Most small-business sites look fine and do nothing. Kiln sites are built to make the phone ring.',
      points: ['Designed mobile-first: where your customers are', 'Booking, enquiries or a shop built in', 'Optional AI assistant that answers from your content'],
      steps: ['Book a free 30-minute call, or pay to reserve your slot.', 'Send your logo, photos and words.', 'Approve the design. We launch on your domain.'],
      tiers: [ // Real prices from the studio page
        { label: 'Landing page', price: 150, from: true, detail: 'One page for a service, a launch, or your personal portfolio.', features: ['One focused page', 'Contact or booking button', 'Mobile-first design'], stripe: { link: '' } },
        { label: 'Business website', price: 350, from: true, popular: true, detail: 'Room for everything you do.', features: ['Multiple pages', 'Enquiry form to your inbox', 'Google-ready basics'], stripe: { link: '' } },
        { label: 'Custom + AI', price: 650, from: true, detail: 'Bookings, a shop, a portal or an AI assistant.', features: ['Custom features', 'Integrations', 'AI assistant option'], stripe: { link: '' } },
        { label: 'Site care', price: 25, per: 'month', detail: 'Hosting, updates and fixes, every month. DRAFT price', features: ['Hosting and SSL kept running', 'Small updates each month', 'Cancel any time'], stripe: { link: '' } }
      ],
      note: 'Website prices are starting points: your quote is agreed on the free call before you pay anything extra.',
      work: [
        { name: 'Fieldwork Architecture', kind: 'Business website', img: '/design/concepts/web-design.webp', href: '/design/examples/web-design.html' },
        { name: 'Reform House', kind: 'Bookings', img: '/design/concepts/booking-sites.webp', href: '/design/examples/booking-sites.html' },
        { name: 'After Dark Run Club', kind: 'Landing page', img: '/design/concepts/landing-pages.webp', href: '/design/examples/landing-pages.html' },
        { name: 'Morrow Objects', kind: 'Online shop', img: '/design/concepts/online-shops.webp', href: '/design/examples/online-shops.html' },
        { name: 'Switchyard', kind: 'Automation & AI', img: '/design/concepts/automation.webp', href: '/design/examples/automation.html' },
        { name: 'Brightline Electrical', kind: 'Local SEO', img: '/design/concepts/local-seo.webp', href: '/design/examples/local-seo.html' }
      ],
      reel: { src: '/assets/videos/prwl-design-reel.mp4', poster: '/assets/prwl-design-poster.jpg' },
      next: 'vellum', nextWhy: 'Job hunting too? A site plus a sharp CV is a complete personal brand.'
    },

    // ── EVERYDAY FIXES (working tools) ───────────────────────────────────────
    {
      slug: 'amicus', name: 'Amicus', keyword: 'AMICUS', aliases: ['APPEAL', 'PCN', 'TICKET'], group: 'everyday', kind: 'tool', tool: 'amicus',
      scene: 'amicus', hue: '#6E4A7E', tint: '#CDB8D6',
      tagline: 'A friend in the appeals office.',
      hook: 'A parking ticket can cost £100 or more, and most people just pay it. Amicus turns your side of the story into a clear, formal appeal in two minutes.',
      points: ['Works for council PCNs and private parking charges', 'Built on the grounds that appeals can actually use', 'Free preview before you pay anything'],
      steps: ['Tell Amicus what happened. Add a photo of the ticket if you like.', 'Read a free preview of your appeal.', 'Unlock the full letter and send it before the deadline.'],
      unlock: { price: 3.99, stripe: { link: '' } }, // DRAFT price
      disclaimer: 'Amicus writes a letter from the facts you give. It is not legal advice and can’t guarantee a ticket is cancelled. Always appeal before the deadline on your notice.',
      next: 'ferryman', nextWhy: 'Train let you down too? Claim your delay refund free.'
    },
    {
      slug: 'ferryman', name: 'Ferryman', keyword: 'FERRYMAN', aliases: ['REFUND', 'DELAY', 'TRAIN'], group: 'everyday', kind: 'tool', tool: 'ferryman',
      scene: 'ferryman', hue: '#2F6B55', tint: '#A9CBB9',
      tagline: 'Always get paid for the journey.',
      hook: 'UK train companies owe you money when you’re delayed, but many people never claim. Ferryman writes your claim and tells you exactly where to send it.',
      points: ['Free: no account, no fee', 'Works out your delay for you', 'A ready-to-paste claim and the right place to send it'],
      steps: ['Enter your journey and how late you arrived.', 'Ferryman writes your claim and checklist.', 'Paste it into the train company’s Delay Repay form.'],
      next: 'tocsin', nextWhy: 'Stop paying for things you forgot about, too.'
    },
    {
      slug: 'tocsin', name: 'Tocsin', keyword: 'TOCSIN', aliases: ['CANCEL', 'RENEW', 'SUBS'], group: 'everyday', kind: 'tool', tool: 'tocsin',
      scene: 'tocsin', hue: '#9A7A22', tint: '#E3D19B',
      tagline: 'The bell rings before you’re charged.',
      hook: 'Free trials quietly become payments and contracts quietly roll over. Tocsin puts an alarm in your own calendar before each one renews.',
      points: ['Free, private and works offline: nothing leaves your phone', 'See your true monthly spend', 'Alarms in the calendar you already use'],
      steps: ['Add your subscriptions and renewal dates.', 'See what you really spend each month.', 'Download your alarms into your calendar.'],
      next: 'amicus', nextWhy: 'Got a parking ticket you think is unfair?'
    },

    // ── COMING SOON (waitlist, never takes money) ────────────────────────────
    {
      slug: 'kestrel', name: 'Kestrel', keyword: 'KESTREL', aliases: ['QUICKTEST', 'TEST', 'DRIVING'], group: 'everyday', kind: 'soon',
      scene: 'kestrel', hue: '#2E7A74', tint: '#A6D0CB',
      tagline: 'Hovers. Waits. Swoops on an earlier test.',
      hook: 'Waiting months for a driving test means months of extra lessons. Kestrel is being built to help you find earlier dates the safe, rule-following way.',
      points: ['Designed to keep your DVSA booking safe', 'Alerts for the test centres you choose', 'Early access for the waitlist'],
      steps: ['Join the waitlist.', 'Get early access when Kestrel launches.', 'Book your test on the official DVSA site as normal.']
    },
    {
      slug: 'clutch', name: 'Clutch', keyword: 'CLUTCH', aliases: ['LESSONS', 'INSTRUCTOR'], group: 'everyday', kind: 'soon',
      scene: 'clutch', hue: '#A8423A', tint: '#E3B2A9',
      tagline: 'An instructor who can start this week.',
      hook: 'Finding a driving instructor with space can take longer than learning to drive. Clutch matches learners with instructors who have free slots.',
      points: ['Instructors near you with real availability', 'Learners and instructors both welcome', 'Early access for the waitlist'],
      steps: ['Join the waitlist as a learner or instructor.', 'Get early access when Clutch launches.']
    },
    {
      slug: 'magpie', name: 'Magpie', keyword: 'MAGPIE', aliases: ['ROOM', 'FLAT'], group: 'everyday', kind: 'soon',
      scene: 'magpie', hue: '#2A3A5C', tint: '#AEB9CF',
      tagline: 'Spot the good room first.',
      hook: 'In London the good rooms go within hours. Magpie is being built to help renters see new rooms sooner and message landlords faster.',
      points: ['Your budget, your areas', 'One-tap message to the landlord', 'Early access for the waitlist'],
      steps: ['Join the waitlist.', 'Get early access when Magpie launches.']
    }
  ],

  faq: [
    { q: 'Who is behind Orrery?', a: 'Princewill Okube, a London software engineer and creator. Every product here is designed and built by him.' },
    { q: 'How do payments work?', a: 'Through Stripe’s secure checkout: card, Apple Pay or Google Pay. Card details go straight to Stripe and are never seen or stored here.' },
    { q: 'What happens to what I type into the tools?', a: 'Amicus, Ferryman and Vellum send your text to Google’s Gemini AI to write your result. It isn’t stored here. Tocsin never leaves your device.' },
    { q: 'Can I talk to a person?', a: 'Yes. Book a free call any time, or DM @princewilllo on Instagram.' }
  ]
};
