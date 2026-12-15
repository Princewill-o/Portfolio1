// ─────────────────────────────────────────────────────────────────────────────
// ORRERY: free everyday tools by Princewill Okube.
// THE one file to edit: names, wording, reviews, FAQs.
//
// Links: https://www.prwl.co.uk/orrery/<slug>  ·  keyword links /get/<KEYWORD> still work
// kind    'tool' (free, works now) · 'soon' (waitlist, free to join)
// reviews Real client words only, with permission. Hidden until there is one.
// ─────────────────────────────────────────────────────────────────────────────
window.ORRERY = {
  brand: 'Orrery',
  maker: { name: 'Princewill Okube', photo: '/assets/princewill-linkedin.jpg', portfolio: 'https://www.prwl.co.uk/',
    bio: 'I’m a London software engineer (CS graduate, AI MSc at Queen Mary) with a Google internship behind me. I build small, focused tools for problems that I and the people around me actually have, and keep them free to use.',
    credentials: ['Google internship', 'Powerlist UK Top 150 Leader 25/26', 'Creations app live on the App Store'] },
  contactEmail: '', // e.g. 'hello@prwl.co.uk', shown on the contact and privacy pages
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

    {
      slug: 'vellum', name: 'Vellum', keyword: 'VELLUM', aliases: ['CV'], kind: 'tool', tool: 'vellum', icon: 'file',
      title: 'Instant CV review',
      h1: 'Find out why your CV isn’t getting interviews',
      line: 'Paste your CV and the role you want. Vellum scores it, shows the biggest fix and rewrites weak lines for you.',
      bullets: ['A score out of 100 for your target role', 'The five fixes that matter most, in order', 'Before-and-after rewrites of your own bullet points'],
      meta: ['Free', 'No sign-up', 'UK CV conventions'],
      steps: [['Add your CV', 'Paste the text or upload the PDF, and add the role you’re targeting.'], ['See what to fix', 'A score, the biggest win, and specific fixes in priority order.'], ['Improve and re-check', 'Make the changes and run it again to see your score go up.']],
      example: null,
      notes: ['The review is generated by AI from your CV. It never invents achievements; where a number would help, it leaves a [placeholder] for you.'],
      sources: [],
      faq: [['Is it really free?', 'Yes. Run it as many times as you like.'], ['Is my CV stored?', 'No. Your CV is sent to Google’s Gemini AI to generate the review and isn’t stored by Orrery.'], ['What file types work?', 'Paste the text, or upload a PDF under 4 MB.']],
      related: ['amicus', 'tocsin']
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
    ['Who runs Orrery?', 'Orrery is run by Princewill Okube, a software engineer in London. Every tool is designed and built by him.'],
    ['Are the tools really free?', 'Yes. Amicus, Ferryman, Tocsin and Vellum are free, with no sign-up and no card.'],
    ['Why are they free?', 'They’re small tools I built for real problems, and they cost very little to run.'],
    ['What happens to my information?', 'Amicus, Ferryman and the Vellum review send what you type to Google’s Gemini AI to write your result. Orrery doesn’t store it. Tocsin never leaves your device. See the privacy notice for details.']
  ]
};
