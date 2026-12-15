// ─────────────────────────────────────────────────────────────────────────────
// PRWL keyword hub: the ONE file to edit.
// Promise: "Get hired. Get booked." Two linked paths + the Quick apps family.
//
// keyword  What people comment/DM. Link: https://www.prwl.co.uk/get/KEYWORD
// path     'hired' | 'booked' | 'app'
// status   'live' (prices + pay) | 'waitlist' | 'download'
// payUrl   Paste your PayPal (or Stripe) link. Empty → button books a free call.
// next     Keyword of the natural next step, so every page leads to another.
// reviews  ONLY real client words, with their permission. The section stays
//          hidden until you add at least one.
// DRAFT    marks prices/promises Claude suggested. Confirm before merging.
// See KEYWORDS-AND-PAYMENTS.md for setup.
// ─────────────────────────────────────────────────────────────────────────────
window.PRWL = {
  bookUrl: 'https://calendly.com/lumen_ai/lumen-project-booking',
  instagram: 'https://www.instagram.com/princewilllo/',
  instagramHandle: '@princewilllo',
  tiktok: 'https://www.tiktok.com/@princewillcodes',
  tiktokHandle: '@princewillcodes',
  photo: '/assets/princewill-linkedin.jpg',

  // Real, verifiable proof only.
  credentials: [
    'Google internship',
    'Powerlist UK Top 150 Leader 25/26',
    'App live on the App Store',
    'CS graduate · AI MSc at QMUL'
  ],

  paths: [
    { id: 'hired', title: 'Get hired', line: 'For job seekers and graduates who are tired of sending applications into silence.',
      steps: ['CV', 'APPLY', 'WEBSITE'] },
    { id: 'booked', title: 'Get booked', line: 'For small businesses and creators who need a site that brings in enquiries.',
      steps: ['WEBSITE'] }
  ],

  // Real reviews go here, e.g.
  // { name: 'Amara O.', role: 'Graduate, Data Analyst', offer: 'CV', rating: 5,
  //   quote: 'Exactly what they said…', source: 'Instagram DM', date: '2026-12' },
  reviews: [],

  reel: { src: '/assets/videos/prwl-design-reel.mp4', poster: '/assets/prwl-design-poster.jpg',
          title: '15 seconds of PRWL Design', caption: 'Real website concepts I designed and built.' },

  work: [
    { name: 'Fieldwork Architecture', kind: 'Business website', img: '/design/concepts/web-design.webp', href: '/design/examples/web-design.html' },
    { name: 'Reform House', kind: 'Bookings', img: '/design/concepts/booking-sites.webp', href: '/design/examples/booking-sites.html' },
    { name: 'After Dark Run Club', kind: 'Landing page', img: '/design/concepts/landing-pages.webp', href: '/design/examples/landing-pages.html' },
    { name: 'Morrow Objects', kind: 'Online shop', img: '/design/concepts/online-shops.webp', href: '/design/examples/online-shops.html' },
    { name: 'Switchyard', kind: 'Automation & AI', img: '/design/concepts/automation.webp', href: '/design/examples/automation.html' },
    { name: 'Brightline Electrical', kind: 'Local SEO', img: '/design/concepts/local-seo.webp', href: '/design/examples/local-seo.html' }
  ],

  offers: [
    // ── GET HIRED ───────────────────────────────────────────────────────────
    {
      keyword: 'CV', path: 'hired', status: 'live',
      name: 'CV, LinkedIn & interview help',
      line: 'A CV and profile that get you interviews, not silence.',
      visual: 'cv',
      tiers: [ // DRAFT prices
        { label: 'CV review', price: '£25', detail: 'Know exactly what to fix.',
          features: ['Line-by-line written feedback', 'ATS (applicant-tracking) check', 'Back within 48 hours'], payUrl: '' },
        { label: 'CV rewrite + LinkedIn', price: '£49', popular: true, detail: 'The full glow-up.',
          features: ['Full CV rewrite for your target role', 'LinkedIn headline and About section', 'One round of edits'], payUrl: '' },
        { label: 'Interview prep', price: '£35', detail: 'Walk in ready.',
          features: ['45-minute mock interview', 'Answers for your actual CV and role', 'Written feedback after'], payUrl: '' }
      ],
      steps: ['Pick a package and pay securely.', 'Book your slot and send your CV and target roles.', 'Get your feedback, rewrite or session.', 'Take it straight into Quick Interview.'],
      next: 'APPLY', nextWhy: 'CV sorted? Now put it in front of hundreds of employers.'
    },
    {
      keyword: 'APPLY', path: 'hired', status: 'live',
      name: 'Quick Interview',
      line: 'We apply to jobs for you, with a CV tailored to every role.',
      visual: 'apply', more: '/quickinterview.html',
      tiers: [
        { label: '100 applications', price: '£15', detail: 'A focused start.', features: ['Tailored CV per role', 'Roles matched to your search', 'Full list of where we applied'], payUrl: '' },
        { label: '250 applications', price: '£30', popular: true, detail: 'Build momentum.', features: ['Everything in 100', 'Wider role and location mix', '12p per application'], payUrl: '' },
        { label: '500 applications', price: '£55', detail: 'Widen your search.', features: ['Everything in 250', 'More sectors and locations'], payUrl: '' },
        { label: '750 applications', price: '£75', detail: 'Our largest package.', features: ['Everything in 500', 'Maximum coverage'], payUrl: '' }
      ],
      note: 'No interview or job offer is guaranteed. Quick Interview supports the application process.',
      steps: ['Pick a package and pay securely.', 'Book a short call so I know the roles, salary and locations you want.', 'Applications go out with a CV tailored to each role.', 'You get the full list of where we applied.'],
      next: 'WEBSITE', nextWhy: 'Stand out from every other applicant with your own portfolio page.'
    },

    // ── GET BOOKED (and the portfolio page that finishes "Get hired") ───────
    {
      keyword: 'WEBSITE', path: 'booked', status: 'live',
      name: 'Websites by PRWL Design',
      line: 'A site that looks right on every phone and makes it easy to book you.',
      visual: 'website',
      tiers: [ // Real PRWL Design prices
        { label: 'Landing page', price: '£150', from: true, detail: 'One focused page. Perfect as a personal portfolio too.',
          features: ['One page for a service, launch or your personal brand', 'Contact or booking button', 'Mobile-first design'], payUrl: '' },
        { label: 'Business website', price: '£350', from: true, popular: true, detail: 'Room for everything you do.',
          features: ['Multiple pages: services, work, contact', 'Enquiry form to your inbox', 'Google-ready page titles'], payUrl: '' },
        { label: 'Custom + AI', price: '£650', from: true, detail: 'For bigger ideas.',
          features: ['More pages and custom interactions', 'Bookings, shop or client portal', 'AI assistant that answers from your content'], payUrl: '' }
      ],
      note: 'Prices are starting points. Your final quote is agreed on a free 30-minute call before you pay anything extra.',
      steps: ['Book a free 30-minute call, or pay to start.', 'Send your logo, photos and wording.', 'Review your design and ask for changes.', 'Launch on your own domain.'],
      next: 'CV', nextWhy: 'Job hunting too? Your site plus a sharp CV is a complete personal brand.'
    },

    // ── THE QUICK APPS (waitlist until each one launches) ───────────────────
    { keyword: 'QUICKTEST', path: 'app', status: 'waitlist', icon: 'car', name: 'QuickTest',
      line: 'Finds earlier driving test dates near you, so you pass sooner.',
      steps: ['Join the waitlist with your email.', 'Get the download link first when it launches.', 'Book your test on the official DVSA site, then let QuickTest watch for earlier slots.'] },
    { keyword: 'REFUND', path: 'app', status: 'waitlist', icon: 'train', name: 'QuickRefund',
      line: 'Train late? Claim your delay refund in about 30 seconds.',
      steps: ['Join the waitlist with your email.', 'Get early access when QuickRefund launches.'] },
    { keyword: 'APPEAL', path: 'app', status: 'waitlist', icon: 'ticket', name: 'QuickAppeal',
      line: 'Snap your parking ticket and get a written appeal back.',
      steps: ['Join the waitlist with your email.', 'Get early access when QuickAppeal launches.'] },
    { keyword: 'CANCEL', path: 'app', status: 'waitlist', icon: 'bell', name: 'QuickCancel',
      line: 'A heads-up before free trials, contracts and bills renew.',
      steps: ['Join the waitlist with your email.', 'Get early access when QuickCancel launches.'] },
    { keyword: 'LESSONS', path: 'app', status: 'waitlist', icon: 'wheel', name: 'QuickLessons',
      line: 'Find a driving instructor who can actually start this week.',
      steps: ['Join the waitlist with your email.', 'Get early access when QuickLessons launches.'] },
    { keyword: 'ROOM', path: 'app', status: 'waitlist', icon: 'home', name: 'QuickRoom',
      line: 'See new London rooms first and message the landlord in one tap.',
      steps: ['Join the waitlist with your email.', 'Get early access when QuickRoom launches.'] },
    { keyword: 'CREATIONS', path: 'app', status: 'download', image: '/creations/app-icon.jpg', name: 'Creations',
      line: 'Bible and sermon notes in one app. Out now on the App Store.',
      downloadUrl: 'https://apps.apple.com/gb/app/creations/id6840187104',
      steps: ['Download it free from the App Store.', 'Open it in church and start taking sermon notes.'] }
  ],

  faq: [
    { q: 'Do I have to book a call first?', a: 'No. Pick a package and pay, and you book your kickoff call straight after. If you’d rather talk first, the call is free.' },
    { q: 'How do I pay?', a: 'Through PayPal’s secure checkout. You can use a card, Apple Pay or PayPal. You don’t need a PayPal account, and I never see your card details.' },
    { q: 'Which one should I start with?', a: 'Looking for a job? Start with your CV, then Quick Interview. Running a business? Start with a website. Not sure? Book the free call.' },
    { q: 'Are the apps out yet?', a: 'Creations is live on the App Store. The other Quick apps are in build. Join a waitlist and you’ll get them first, with no payment until they launch.' }
  ]
};
