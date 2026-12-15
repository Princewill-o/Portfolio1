# Orrery: setup guide

**Orrery** is your services and tools brand: `prwl.co.uk/orrery`, linked from the "Orrery" tile on your portfolio's login screen.
Everything is edited in **one file: `dist/orrery/products.js`**. That covers names, hooks, prices, Stripe links and reviews.

## 1. What's in it

| Product | Link | Comment / DM keywords | What happens | Money |
|---|---|---|---|---|
| **Vellum** | /orrery/vellum | VELLUM, CV | Free instant AI CV review → paid human packages | £25 / £49 / £35 (DRAFT) |
| **Murmuration** | /orrery/murmuration | MURMURATION, APPLY | Job applications done for you | £15 / £30 / £55 / £75 |
| **Kiln** | /orrery/kiln | KILN, WEBSITE | Websites + monthly site care | from £150 / £350 / £650 + £25/month care (DRAFT) |
| **Amicus** | /orrery/amicus | AMICUS, APPEAL, PCN | AI parking-appeal letter | Free (optional paid unlock, off by default) |
| **Ferryman** | /orrery/ferryman | FERRYMAN, REFUND, DELAY | AI Delay Repay claim writer | Free (lead magnet) |
| **Tocsin** | /orrery/tocsin | TOCSIN, CANCEL | Renewal alarms in your own calendar; nothing leaves the phone | Free |
| **Kestrel** | /orrery/kestrel | KESTREL, QUICKTEST | Waitlist only (no booking bots, see below) | none |
| **Clutch** | /orrery/clutch | CLUTCH, LESSONS | Waitlist only | none |
| **Magpie** | /orrery/magpie | MAGPIE, ROOM | Waitlist only | none |

Any keyword works as a link: `prwl.co.uk/get/APPEAL` opens Amicus. Old keywords still work too.
**Why Kestrel and Magpie aren't automated:** DVSA's terms ban automated access to test booking and it actively blocks bots (users' bookings can be cancelled), and property sites ban scraping. They stay waitlists until there's a compliant way to build them.

## 2. Switch on the AI (5 minutes)

1. Go to **aistudio.google.com** → *Get API key* → create a key.
   **Turn on billing for that Google project.** On Google's free tier, prompts can be used to improve Google's products, and you're handling people's CVs and parking stories. The paid tier costs pennies per use at this scale.
2. In **Vercel → Portfolio1 → Settings → Environment Variables**, add `GEMINI_API_KEY`.
3. Optional: `GEMINI_MODEL`. The default is Google's "latest Flash" alias, with automatic fallbacks.
4. Redeploy. Until the key is set, the tools say plainly that the AI isn't switched on. They never fake a result.

## 3. Stripe: every payment into one account

**Option A (recommended): connect the Stripe connector in Claude, then ask me.** I'll create every product and price (including the monthly Site care subscription) and all the Payment Links in your one Stripe account, then paste the links into `products.js` for you.

**Option B: do it yourself in the Stripe Dashboard.**
1. Create or log in to your Stripe account, finish verification, and **add your UK bank account in the payout settings**. Do this yourself and never share bank details.
2. Create a **Payment Link** for each package (Product catalogue → add product → create payment link):
   - Vellum ×3, Murmuration ×4, Kiln ×3 (one-off), **Kiln Site care (recurring, monthly)**, **Amicus letter (£3.99)**.
   - **Murmuration links:** add custom fields for *Target roles*, *Locations* and *Salary*, so the brief arrives with the payment.
   - **All service links:** set the confirmation message to "Thanks! Book your kickoff call: <your Calendly link>".
3. Paste each link into the matching `stripe: { link: '' }` in `products.js`. Buttons switch from "Book a free call" to "Pay & start".
4. **Amicus is free.** Which? and Citizens Advice already offer free appeal help, so charging for letters would lose to them. Amicus is there to bring people in.
   To put letters behind a payment later anyway, set `AMICUS_PAID=1` and `STRIPE_SECRET_KEY` (a restricted key with *Checkout Sessions: Read*) in Vercel, and add an Amicus payment link that redirects to `https://www.prwl.co.uk/orrery/amicus?session_id={CHECKOUT_SESSION_ID}`.

Every link comes from the same Stripe account, so all payments, subscriptions and payouts land in one place.

## 4. Comment → DM automation

- **Instagram (ManyChat):** one automation per keyword. Trigger: *comment contains* KEYWORD (plus *DM contains* KEYWORD). Reply with a button to `https://www.prwl.co.uk/orrery/<slug>`.
- **TikTok:** comment-to-DM isn't generally available in the UK, so say "**DM me** AMICUS" and set up TikTok Business keyword auto-replies.
- **DM copy that works:** "Here's Amicus 👇 Tell it what happened and get your appeal letter in 2 minutes. Free preview." Lead with the outcome, then say it's free or cheap, then the link.
- **Bio link:** `prwl.co.uk/orrery`.
- **Start with the free tools** (Ferryman, Tocsin, Amicus preview). Free things get the most comments, and every page links on to the paid services.

## 5. Waitlist emails (optional)
Add `RESEND_API_KEY`, `WAITLIST_TO_EMAIL` and `WAITLIST_FROM_EMAIL` in Vercel. Until then, the waitlist form tells people to DM you the keyword, and never claims they signed up.

## 6. Confirm before going live (DRAFTS)
- Vellum £25 / £49 / £35 and "within 48 hours"
- Kiln Site care £25/month
- All hooks and claims on each page

## 7. Reviews
Real ones only, with permission. Add them to `reviews: []` in `products.js` like this:
`{ name: 'Amara O.', role: 'Graduate', product: 'vellum', rating: 5, quote: 'Their exact words', source: 'Instagram DM' }`
The reviews section appears automatically. The tests fail if sample text is left in.

## 8. Later: its own address
When Orrery earns its keep, add a domain in Vercel (e.g. `orrery.prwl.co.uk` or a new domain) and point it at the `/orrery` path. Every page and keyword link keeps working.

---
Run `npm test` before pushing. The tests check keywords, prices, routes, the AI endpoint, the Stripe check, and that unbuilt products can never take money.
## 9. Before you launch: trust basics
- **Fill in `contactEmail`** in `products.js`. A real contact address is one of the first things people check.
- **Review the draft Privacy notice and Terms** (`/orrery/privacy`, `/orrery/terms`). They're written to match how the site actually works, but they aren't legal advice.
- **ICO data protection fee:** if you handle customers' personal data (CVs, emails), check whether you need to pay the ICO fee at ico.org.uk. Most small businesses do, unless an exemption applies.
- **Stripe business profile:** make it match what you sell (description, website, and a statement descriptor customers will recognise, e.g. ORRERY). A mismatch causes disputes and account reviews.
