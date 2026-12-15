# Orrery: setup guide

**Orrery** is a set of free everyday tools at `prwl.co.uk/orrery`, linked from the "Orrery" tile on your portfolio's login screen.
Nothing on Orrery takes payment. Everything is edited in **one file: `dist/orrery/products.js`**.

## 1. What's in it

| Tool | Link | Comment / DM keywords | What it does |
|---|---|---|---|
| **Amicus** | /orrery/amicus | AMICUS, APPEAL, PCN, TICKET | Writes a parking ticket appeal letter (council or private) |
| **Ferryman** | /orrery/ferryman | FERRYMAN, REFUND, DELAY, TRAIN | Works out your Delay Repay band and writes the claim |
| **Tocsin** | /orrery/tocsin | TOCSIN, CANCEL, RENEW, SUBS | Renewal reminders in your own calendar; nothing leaves the device |
| **Vellum** | /orrery/vellum | VELLUM, CV | Instant CV review: score, top fixes, before/after rewrites |
| Kestrel | /orrery/kestrel | KESTREL, QUICKTEST | Waitlist: earlier driving tests (no booking bots) |
| Clutch | /orrery/clutch | CLUTCH, LESSONS | Waitlist: instructors with free slots |
| Magpie | /orrery/magpie | MAGPIE, ROOM | Waitlist: room-hunting alerts (no scraping) |

Any keyword works as a link, e.g. `prwl.co.uk/get/APPEAL` opens Amicus. Privacy notice: `/orrery/privacy`. Terms: `/orrery/terms`.

## 2. Switch on the AI (5 minutes)
1. Go to **aistudio.google.com** → *Get API key* → create a key.
   **Turn on billing for that Google project.** On Google's free tier, prompts can be used to improve Google's products, and people are typing in their CVs and parking stories. At this scale the paid tier costs pennies.
2. In **Vercel → Portfolio1 → Settings → Environment Variables**, add `GEMINI_API_KEY`. `GEMINI_MODEL` is optional; the default is Google's latest Flash model, with automatic fallbacks.
3. Redeploy. Until the key is set, Amicus, Ferryman and Vellum say plainly that the AI isn't switched on. Tocsin works without it.

## 3. Comment → DM automation
- **Instagram (ManyChat):** one automation per keyword. Trigger: *comment contains* KEYWORD (and *DM contains* KEYWORD). Reply with a button to `https://www.prwl.co.uk/orrery/<slug>`.
- **TikTok:** comment-to-DM isn't generally available in the UK, so say "**DM me** APPEAL" and set up TikTok Business keyword auto-replies.
- **DM copy:** lead with the outcome. For example: "Here's Amicus 👇 Tell it what happened and get your appeal letter in 2 minutes. Free, no sign-up."
- **Bio link:** `prwl.co.uk/orrery`.

## 4. Waitlist emails (optional)
Add `RESEND_API_KEY`, `WAITLIST_TO_EMAIL` and `WAITLIST_FROM_EMAIL` in Vercel. Until then, the waitlist form asks people to message you the keyword on Instagram, and never claims they signed up.

## 5. Before you launch: trust basics
- **Fill in `contactEmail`** in `products.js`. A real contact address is one of the first things people check. Until you do, the privacy page points to your Instagram.
- **Review the draft Privacy notice and Terms.** They're written to match how the site actually works, but they aren't legal advice.
- **ICO data protection fee:** people paste their CVs and personal details into the tools. Check at ico.org.uk whether you need to pay the data protection fee.

## 6. Reviews
Real ones only, with permission. Add them to `reviews: []` in `products.js`:
`{ name: 'Amara O.', role: 'Graduate', product: 'vellum', rating: 5, quote: 'Their exact words', source: 'Instagram DM' }`
The reviews section appears automatically. The tests fail if sample text is left in.

---
Run `npm test` before pushing. The tests check keywords, routes and the AI endpoint, and that nothing on Orrery sells or mentions payments.
