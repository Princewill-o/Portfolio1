// ─────────────────────────────────────────────────────────────────────────────
// PRWL keyword hub — the ONE file to edit.
//
// • keyword   What people comment/DM. Link format: https://www.prwl.co.uk/get/KEYWORD
// • status    'live'     → shows prices and Pay buttons
//             'waitlist' → shows a "Join the waitlist" form (no payment taken)
//             'demo'     → shows a "Book a demo" button
//             'download' → shows a download button
// • payUrl    Paste your PayPal (or Stripe) payment link for each tier.
//             Left empty, the button falls back to "Book a call to start".
// • Prices marked DRAFT were suggested by Claude — confirm them before merging.
// See KEYWORDS-AND-PAYMENTS.md in the repo root for the full setup.
// ─────────────────────────────────────────────────────────────────────────────
window.PRWL = {
  bookUrl: 'https://calendly.com/lumen_ai/lumen-project-booking',
  instagram: 'https://www.instagram.com/princewilllo/',
  instagramHandle: '@princewilllo',
  tiktok: 'https://www.tiktok.com/@princewillcodes',
  tiktokHandle: '@princewillcodes',

  offers: [
    // ── Services you can pay for today ──────────────────────────────────────
    {
      keyword: 'WEBSITE', kind: 'service', status: 'live',
      name: 'Websites for businesses',
      line: 'A clean, fast website that turns visitors into bookings.',
      tiers: [ // DRAFT prices
        { label: 'One-page site', detail: 'Landing page, contact form, mobile-ready, live in 7 days', price: '£199', payUrl: '' },
        { label: 'Business site', detail: 'Up to 5 pages, booking link, Google-ready basics', price: '£449', payUrl: '' },
        { label: 'Website + AI assistant', detail: 'Business site plus an AI chat that answers questions and books', price: '£699', payUrl: '' }
      ],
      steps: [
        'Pick a package and pay securely.',
        'Book your 15-minute kickoff call with the link you get after paying.',
        'Send your logo, photos and any wording you already have.',
        'Review your first draft within 7 days, then we launch it.'
      ]
    },
    {
      keyword: 'CV', kind: 'service', status: 'live',
      name: 'CV, LinkedIn & interview help',
      line: 'A CV and profile that actually get you interviews.',
      tiers: [ // DRAFT prices
        { label: 'CV review', detail: 'Written feedback and clear fixes within 48 hours', price: '£25', payUrl: '' },
        { label: 'CV rewrite + LinkedIn', detail: 'Full rewrite tailored to your target role, plus profile', price: '£49', payUrl: '' },
        { label: 'Interview prep session', detail: '45-minute mock interview with feedback', price: '£35', payUrl: '' }
      ],
      steps: [
        'Pick what you need and pay securely.',
        'Book your slot with the link you get after paying.',
        'Send your current CV and the roles you are going for.',
        'Get your feedback, rewrite or session within 48 hours.'
      ]
    },
    {
      keyword: 'APPLY', kind: 'service', status: 'live',
      name: 'Quick Interview',
      line: 'We apply to jobs for you, with a tailored CV for every role.',
      more: '/quickinterview.html',
      tiers: [
        { label: '100 applications', detail: 'A focused start', price: '£15', payUrl: '' },
        { label: '250 applications', detail: 'Build momentum', price: '£30', payUrl: '' },
        { label: '500 applications', detail: 'Widen your search', price: '£55', payUrl: '' },
        { label: '750 applications', detail: 'Our largest package', price: '£75', payUrl: '' }
      ],
      steps: [
        'Pick a package and pay securely.',
        'Book a short call so I know the roles, salary and locations you want.',
        'Your applications go out with a CV tailored to each role.',
        'You get a list of everywhere we applied. No interview or job offer is guaranteed.'
      ]
    },

    // ── Business demo ───────────────────────────────────────────────────────
    {
      keyword: 'CHAIRSIDE', kind: 'business', status: 'demo',
      name: 'Chairside — AI front desk',
      line: 'For UK dental and GP practices: never miss a patient call again.',
      steps: [
        'Book a 15-minute demo.',
        'See the AI answer, book and route calls for a practice like yours.',
        'Try it free for a week before choosing a plan.'
      ]
    },

    // ── Apps (waitlist until each one launches) ─────────────────────────────
    {
      keyword: 'QUICKTEST', kind: 'app', status: 'waitlist',
      name: 'QuickTest',
      line: 'Finds earlier driving test dates near you, so you pass sooner.',
      steps: [
        'Join the waitlist with your email.',
        'When QuickTest launches you get the download link first.',
        'Book your test on the official DVSA site as normal, then let QuickTest watch for earlier slots.'
      ]
    },
    {
      keyword: 'REFUND', kind: 'app', status: 'waitlist',
      name: 'QuickRefund',
      line: 'Train late? Claim your delay refund in about 30 seconds.',
      steps: ['Join the waitlist with your email.', 'Get early access when QuickRefund launches.']
    },
    {
      keyword: 'APPEAL', kind: 'app', status: 'waitlist',
      name: 'QuickAppeal',
      line: 'Snap your parking ticket. Get a written appeal back.',
      steps: ['Join the waitlist with your email.', 'Get early access when QuickAppeal launches.']
    },
    {
      keyword: 'CANCEL', kind: 'app', status: 'waitlist',
      name: 'QuickCancel',
      line: 'A heads-up before free trials, contracts and bills renew.',
      steps: ['Join the waitlist with your email.', 'Get early access when QuickCancel launches.']
    },
    {
      keyword: 'LESSONS', kind: 'app', status: 'waitlist',
      name: 'QuickLessons',
      line: 'Find a driving instructor who can actually start this week.',
      steps: ['Join the waitlist with your email.', 'Get early access when QuickLessons launches.']
    },
    {
      keyword: 'ROOM', kind: 'app', status: 'waitlist',
      name: 'QuickRoom',
      line: 'See new London rooms first and message the landlord in one tap.',
      steps: ['Join the waitlist with your email.', 'Get early access when QuickRoom launches.']
    },

    // ── Already live ────────────────────────────────────────────────────────
    {
      keyword: 'CREATIONS', kind: 'app', status: 'download',
      name: 'Creations',
      line: 'Bible and sermon notes in one app. Out now on the App Store.',
      downloadUrl: 'https://apps.apple.com/gb/app/creations/id6840187104',
      steps: ['Download it free from the App Store.', 'Open it in church and start taking sermon notes.']
    }
  ]
};
