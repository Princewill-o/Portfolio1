// ─────────────────────────────────────────────────────────────────────────────
// ORRERY: everyday tools and done-for-you services by Princewill Okube.
// THE one file to edit: names, wording, prices, Stripe links, reviews, FAQs.
//
// Links: https://www.prwl.co.uk/orrery/<slug>  ·  keyword links /get/<KEYWORD> still work
// kind    'tool' (free, works now) · 'service' (done for you, Stripe checkout) · 'soon' (waitlist, never takes money)
// stripe  Paste each Stripe Payment Link into `link`. Empty → button books a free call instead.
// DRAFT   prices Claude suggested. Confirm before going live.
// reviews Real client words only, with permission. Hidden until there is one.
// ─────────────────────────────────────────────────────────────────────────────
window.ORRERY = {
  brand: 'Orrery',
  maker: { name: 'Princewill Okube', photo: '/assets/princewill-linkedin.jpg', portfolio: 'https://www.prwl.co.uk/',
    bio: 'I’m a London software engineer (CS graduate, AI MSc at Queen Mary) with a Google internship behind me. I build small, focused tools for problems that I and the people around me actually have, and I do the done-for-you work myself.',
    credentials: ['Google internship', 'Powerlist UK Top 150 Leader 25/26', 'Creations app live on the App Store'] },
  contactEmail: '', // e.g. 'hello@prwl.co.uk', shown on the contact and privacy pages
  bookUrl: 'https://calendly.com/lumen_ai/lumen-project-booking',
  instagram: 'https://www.instagram.com/princewilllo/', instagramHandle: '@princewilllo',
  tiktok: 'https://www.tiktok.com/@princewillcodes', tiktokHandle: '@princewillcodes',
  reviews: [], // { name, role, product:'vellum', rating:5, quote, source, date }

  products: [
    // ── FREE TOOLS ───────────────────────────────────────────────────────────
    {
      slug: 'amicus', name: 'Amicus', keyword: 'AMICUS', aliases: ['APPEAL', 'PCN', 'TICKET'], kind: 'tool', tool: 'amicus', icon: 'ticket',
      title: 'Parking ticket appeal letters',
      h1: 'Write a strong parking ticket appeal in two minutes',
      line: 'Tell Amicus what happened. It turns your side of the story into a clear, formal appeal you can send today.',
      bullets: ['Works for council PCNs and private parking charges', 'Uses the appeal grounds that fit your situation', 'Tells you what evidence to attach and what to do next'],
      meta: ['Free', 'No sign-up', 'About 2 minutes'],
      steps: [['Describe what happened', 'In your own words. Add the ticket details or a photo if you have them.'], ['Get your letter', 'A formal appeal with the grounds that fit your case, plus an evidence checklist.'], ['Send it before the deadline', 'Paste it into the council’s or parking company’s appeal form, or post it.']],
      example: { label: 'Example appeal (shortened)', text: 'Dear Sir or Madam,\n\nRe: Penalty Charge Notice [PCN number] — [Vehicle registration]\n\nI am writing to make a formal representation against this PCN on the ground that the contravention did not occur. The restriction on Clarence Street applies until 6:30pm; I parked at 6:40pm, and the notice was issued at 6:45pm…' },
      notes: ['Amicus writes from the facts you give it. It isn’t legal advice and can’t promise a ticket will be cancelled.', 'Don’t pay a ticket you’re appealing. Paying is usually treated as accepting it.', 'Check the deadline printed on your notice. Appealing early can keep the discount open.'],
      sources: [['Citizens Advice: appealing a parking ticket', 'https://www.citizensadvice.org.uk/law-and-courts/parking-tickets/appealing-a-parking-ticket/']],
      faq: [['Is it really free?', 'Yes. There’s no account, no card and no catch.'], ['Council or private ticket?', 'A council ticket usually says “Penalty Charge Notice”. A ticket from a car park company usually says “Parking Charge Notice”. If you’re not sure, choose “Not sure” and Amicus will explain.'], ['Will my ticket be cancelled?', 'Nobody can promise that. A clear, well-grounded appeal gives you the best chance.']],
      related: ['ferryman', 'tocsin']
    },
    {
      slug: 'ferryman', name: 'Ferryman', keyword: 'FERRYMAN', aliases: ['REFUND', 'DELAY', 'TRAIN'], kind: 'tool', tool: 'ferryman', icon: 'train',
      title: 'Train delay compensation claims',
      h1: 'Claim your train delay compensation without the faff',
      line: 'Enter your journey. Ferryman works out your delay, writes the claim and tells you exactly where to send it.',
      bullets: ['Works out your delay and Delay Repay band', 'Writes a claim you can paste into any train company’s form', 'A checklist so the claim goes through first time'],
      meta: ['Free', 'No sign-up', 'Under a minute'],
      steps: [['Enter your journey', 'Stations, date, and when you were due and actually arrived.'], ['Get your claim', 'Your delay band, a ready-to-paste claim and what to have ready.'], ['Submit it', 'Use the Delay Repay form of the company that ran the delayed train, usually within 28 days.']],
      example: { label: 'Example claim', text: 'On 10 December I travelled from London Waterloo to Kingston. My train was due to arrive at 18:05 but I arrived at 18:41, 36 minutes late. I would like to claim Delay Repay compensation for this delay and request payment by bank transfer.' },
      notes: ['Compensation and deadlines are set by each train company. Ferryman never guesses an amount.', 'Some companies now pay automatically if you booked with them. Check your email first.'],
      sources: [],
      faq: [['How much will I get?', 'It depends on the train company, your ticket and the length of the delay. It’s a percentage of your fare that rises with each band.'], ['Is my data stored?', 'No. Your journey is sent to the AI to write the claim and isn’t saved by Orrery.']],
      related: ['tocsin', 'amicus']
    },
    {
      slug: 'tocsin', name: 'Tocsin', keyword: 'TOCSIN', aliases: ['CANCEL', 'RENEW', 'SUBS'], kind: 'tool', tool: 'tocsin', icon: 'bell',
      title: 'Subscription and renewal reminders',
      h1: 'Never get charged for something you forgot about',
      line: 'List your subscriptions, free trials and contracts. Tocsin adds a reminder to your own calendar before each one renews.',
      bullets: ['See what you really spend each month and year', 'Reminders in Apple, Google or Outlook Calendar', 'Private: your list never leaves your device'],
      meta: ['Free', 'No sign-up', 'Nothing uploaded'],
      steps: [['Add your subscriptions', 'Name, price and next renewal date. Free trials too.'], ['See your real spend', 'Monthly and yearly totals, soonest renewals first.'], ['Add the reminders', 'One tap downloads them into the calendar you already use.']],
      example: null,
      notes: ['Tocsin works entirely in your browser. Nothing you type is sent to Orrery or anyone else.'],
      sources: [],
      faq: [['Where is my list saved?', 'Only in this browser on this device. Clear your browser data and it’s gone.'], ['Which calendars work?', 'Anything that opens a standard calendar (.ics) file: Apple Calendar, Google Calendar and Outlook.']],
      related: ['ferryman', 'amicus']
    },

    // ── SERVICES (done for you) ──────────────────────────────────────────────
    {
      slug: 'vellum', name: 'Vellum', keyword: 'VELLUM', aliases: ['CV'], kind: 'service', tool: 'vellum', icon: 'file',
      title: 'CV review and rewriting',
      h1: 'Find out why your CV isn’t getting interviews',
      line: 'Get a free instant review with a score and specific fixes. Or have your CV and LinkedIn rewritten for the role you want.',
      bullets: ['Free AI review: score, top fixes and example rewrites', 'Human rewrite tailored to your target role', 'Interview prep built around your actual CV'],
      meta: ['Free review', 'Rewrites from £25', 'UK CV conventions'],
      steps: [['Get your free review', 'Paste your CV or upload the PDF and add the role you’re targeting.'], ['See what to fix', 'A score, the biggest win, and line-by-line fixes.'], ['Fix it, or hand it over', 'Use the fixes yourself, or choose a package and I’ll do it.']],
      example: null,
      tiers: [ // DRAFT prices
        { label: 'CV review', price: 25, detail: 'Written, line-by-line feedback within 48 hours.', features: ['Every section marked up', 'Applicant-tracking (ATS) check', 'Priority list of changes'], stripe: { link: '' } },
        { label: 'CV rewrite + LinkedIn', price: 49, popular: true, detail: 'A full rewrite for your target role.', features: ['Rewritten CV (Word and PDF)', 'LinkedIn headline and About', 'One round of edits'], stripe: { link: '' } },
        { label: 'Interview prep', price: 35, detail: 'A 45-minute mock interview, online.', features: ['Questions for your actual role', 'Answers built from your CV', 'Written feedback after'], stripe: { link: '' } }
      ],
      notes: ['The free review is generated by AI. Paid packages are done by me personally.'],
      sources: [],
      faq: [['Who does the rewrite?', 'I do, personally. Nothing is outsourced.'], ['How do I send my CV after paying?', 'You’ll get a receipt and a link to book a short call, where you can share your CV and the roles you want.'], ['Is my CV stored?', 'The free review sends your CV to Google’s Gemini AI to generate feedback. Orrery doesn’t store it.']],
      related: ['murmuration', 'kiln']
    },
    {
      slug: 'murmuration', name: 'Murmuration', keyword: 'MURMURATION', aliases: ['APPLY', 'MURMUR'], kind: 'service', icon: 'send',
      title: 'Job applications done for you',
      h1: 'Hundreds of tailored job applications, sent for you',
      line: 'Tell me the roles, salary and locations you want. I apply on your behalf, with a CV tailored to each role, and send you the full list.',
      bullets: ['A tailored CV for every role', 'Roles matched to your salary and location', 'A full list of every application made'],
      meta: ['From £15', '12p per application at 250', 'You approve the brief first'],
      steps: [['Choose a package', 'Pay securely. Tell us your target roles at checkout.'], ['Agree the brief', 'A 10-minute call to confirm roles, salary, locations and deal-breakers.'], ['Applications go out', 'You get the full list of where we applied.']],
      tiers: [
        { label: '100 applications', price: 15, detail: 'A focused start.', features: ['Tailored CV per role', 'Full application list'], stripe: { link: '' } },
        { label: '250 applications', price: 30, popular: true, detail: 'Build momentum.', features: ['Everything in 100', 'Wider role and location mix'], stripe: { link: '' } },
        { label: '500 applications', price: 55, detail: 'Widen your search.', features: ['Everything in 250', 'More sectors'], stripe: { link: '' } },
        { label: '750 applications', price: 75, detail: 'Maximum coverage.', features: ['Everything in 500', 'Largest reach'], stripe: { link: '' } }
      ],
      notes: ['No interview or job offer is guaranteed. You stay in control of which roles are in scope.'],
      sources: [],
      faq: [['Do you need my login details?', 'No. We never ask for your passwords.'], ['Can I exclude companies?', 'Yes. Agree deal-breakers on the brief call.']],
      related: ['vellum', 'kiln']
    },
    {
      slug: 'kiln', name: 'Kiln', keyword: 'KILN', aliases: ['WEBSITE', 'SITE'], kind: 'service', icon: 'globe',
      title: 'Websites for small businesses',
      h1: 'A website that brings you customers, not just visitors',
      line: 'Clean, fast websites for small businesses and personal brands, designed mobile-first, with bookings, enquiries or a shop built in.',
      bullets: ['Designed for phones first, where your customers are', 'Booking, enquiry forms or a shop built in', 'Optional monthly care: hosting, updates and fixes'],
      meta: ['From £150', 'Free 30-min call', 'Your own domain'],
      steps: [['Free 30-minute call', 'We agree what you need, the timeline and a fixed quote.'], ['Design and build', 'Send your logo, photos and words. Review the design and ask for changes.'], ['Launch', 'Live on your own domain, with optional monthly care.']],
      tiers: [ // Real prices from the studio page; Site care is DRAFT
        { label: 'Landing page', price: 150, from: true, detail: 'One page for a service, launch or your personal brand.', features: ['One focused page', 'Contact or booking button', 'Mobile-first design'], stripe: { link: '' } },
        { label: 'Business website', price: 350, from: true, popular: true, detail: 'Room for everything you do.', features: ['Multiple pages', 'Enquiry form to your inbox', 'Google-ready basics'], stripe: { link: '' } },
        { label: 'Custom + AI', price: 650, from: true, detail: 'Bookings, a shop, a portal or an AI assistant.', features: ['Custom features', 'Integrations', 'AI assistant option'], stripe: { link: '' } },
        { label: 'Site care', price: 25, per: 'month', detail: 'Hosting, updates and small fixes.', features: ['Hosting and SSL kept running', 'Small updates each month', 'Cancel any time'], stripe: { link: '' } }
      ],
      notes: ['Website prices are starting points. Your fixed quote is agreed on the free call before any extra cost.'],
      work: [
        { name: 'Fieldwork Architecture', kind: 'Business website', img: '/design/concepts/web-design.webp', href: '/design/examples/web-design.html' },
        { name: 'Reform House', kind: 'Bookings', img: '/design/concepts/booking-sites.webp', href: '/design/examples/booking-sites.html' },
        { name: 'After Dark Run Club', kind: 'Landing page', img: '/design/concepts/landing-pages.webp', href: '/design/examples/landing-pages.html' },
        { name: 'Morrow Objects', kind: 'Online shop', img: '/design/concepts/online-shops.webp', href: '/design/examples/online-shops.html' },
        { name: 'Switchyard', kind: 'Automation & AI', img: '/design/concepts/automation.webp', href: '/design/examples/automation.html' },
        { name: 'Brightline Electrical', kind: 'Local SEO', img: '/design/concepts/local-seo.webp', href: '/design/examples/local-seo.html' }
      ],
      sources: [],
      faq: [['Do I own the website?', 'Yes. It’s built on your domain and handed over to you.'], ['What if I need changes later?', 'Site care covers small monthly updates, or ask for a quote for anything bigger.']],
      related: ['vellum', 'murmuration']
    },

    // ── COMING SOON (waitlist, never takes money) ────────────────────────────
    { slug: 'kestrel', name: 'Kestrel', keyword: 'KESTREL', aliases: ['QUICKTEST', 'TEST', 'DRIVING'], kind: 'soon', icon: 'car', title: 'Earlier driving test dates',
      h1: 'Earlier driving test dates, the rule-following way', line: 'Kestrel is being built to help learners find earlier test dates without bots or risky booking tricks that could cost you your booking.',
      bullets: ['Designed to keep your DVSA booking safe', 'Alerts for the test centres you choose', 'Early access for the waitlist'], meta: ['Coming soon', 'Free to join'], steps: [], related: ['clutch'] },
    { slug: 'clutch', name: 'Clutch', keyword: 'CLUTCH', aliases: ['LESSONS', 'INSTRUCTOR'], kind: 'soon', icon: 'wheel', title: 'Driving instructors with space',
      h1: 'Find a driving instructor who can start this week', line: 'Clutch will match learners with local instructors who have free slots.',
      bullets: ['Instructors near you with real availability', 'For learners and instructors', 'Early access for the waitlist'], meta: ['Coming soon', 'Free to join'], steps: [], related: ['kestrel'] },
    { slug: 'magpie', name: 'Magpie', keyword: 'MAGPIE', aliases: ['ROOM', 'FLAT'], kind: 'soon', icon: 'home', title: 'Room-hunting alerts',
      h1: 'See new London rooms before everyone else', line: 'Magpie is being built to help renters spot new rooms sooner and contact landlords faster.',
      bullets: ['Your budget and areas', 'One-tap message to the landlord', 'Early access for the waitlist'], meta: ['Coming soon', 'Free to join'], steps: [], related: ['tocsin'] }
  ],

  faq: [
    ['Who runs Orrery?', 'Orrery is run by Princewill Okube, a software engineer in London. The tools are designed and built by him, and the services are done by him personally.'],
    ['Are the tools really free?', 'Yes. Amicus, Ferryman, Tocsin and the Vellum CV review are free, with no sign-up. Orrery is funded by its paid services.'],
    ['How do payments work?', 'Through Stripe’s secure checkout, by card, Apple Pay or Google Pay. Your card details go straight to Stripe and are never seen or stored by Orrery.'],
    ['What happens to my information?', 'Amicus, Ferryman and the Vellum review send what you type to Google’s Gemini AI to write your result. Orrery doesn’t store it. Tocsin never leaves your device. See the privacy notice for details.']
  ]
};
