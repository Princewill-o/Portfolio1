# Keywords, DMs & payments: setup guide

Each video ends with **"Comment WORD"** (Instagram) or **"DM me WORD"** (TikTok).
The automation replies with **one link**: `https://www.prwl.co.uk/get/WORD`.
That page shows the price, a pay button (or a waitlist), and how it works.

---

## 1. Your keywords

| Keyword | Link to send | What the page does |
|---|---|---|
| `WEBSITE` | prwl.co.uk/get/WEBSITE | 3 website packages with pay buttons |
| `CV` | prwl.co.uk/get/CV | CV review, rewrite + LinkedIn, interview prep |
| `APPLY` | prwl.co.uk/get/APPLY | Quick Interview packages (£15 / £30 / £55 / £75) |
| `CHAIRSIDE` | prwl.co.uk/get/CHAIRSIDE | Book a demo (dental and GP practices) |
| `QUICKTEST` | prwl.co.uk/get/QUICKTEST | Waitlist |
| `REFUND` | prwl.co.uk/get/REFUND | Waitlist |
| `APPEAL` | prwl.co.uk/get/APPEAL | Waitlist |
| `CANCEL` | prwl.co.uk/get/CANCEL | Waitlist |
| `LESSONS` | prwl.co.uk/get/LESSONS | Waitlist |
| `ROOM` | prwl.co.uk/get/ROOM | Waitlist |
| `CREATIONS` | prwl.co.uk/get/CREATIONS | App Store download |
| — | prwl.co.uk/get | Everything (put this in your bio) |

Keywords aren't case-sensitive in the link, so `/get/quicktest` works too. Any unknown word shows the full list.

**Everything is edited in one file: `dist/get/offers.js`.**
That covers prices, wording, steps, payment links, and moving an app from `waitlist` to `live` or `download` when it ships.

> ⚠️ **Website and CV prices are DRAFTS** that Claude suggested (£199 / £449 / £699 and £25 / £49 / £35).
> Change them in `offers.js` before you merge. Quick Interview prices match your existing page.

---

## 2. Payments with PayPal → your bank

You set this up yourself. Nobody else should type your bank details.

1. **Get a PayPal Business account.** Go to paypal.com/uk/business. You can upgrade a personal account for free.
2. **Link your UK bank account.** In PayPal, open **Wallet → Link a bank** and enter your sort code and account number. PayPal confirms it.
3. **Create one payment link per package.** In your PayPal Business dashboard, go to **Pay & Get Paid → Create Payment Links and Buttons**. Set the name (e.g. "Business website – Princewill"), a fixed price in **GBP**, and the quantity. Then click **Build it** and copy the link.
   - That's 10 links in total: 3 for website, 3 for CV, 4 for Quick Interview.
   - Customers can pay by card, Apple Pay or PayPal. They don't need a PayPal account.
4. **Paste each link into `offers.js`.** Put it in the matching `payUrl: ''`, e.g.
   `{ label: 'One-page site', ..., price: '£199', payUrl: 'https://www.paypal.com/ncp/payment/XXXX' }`
   A tier with a `payUrl` shows **"Pay £199"**. A tier without one shows **"Book a call to start"**, so nothing breaks while you're setting up.
5. **Move money to your bank.** PayPal → **Wallet → Transfer money → Transfer to your bank**. You can also set automatic transfers if PayPal offers them on your account.
6. **Check PayPal's UK fees page** for the current rate before you set prices. A small fee comes off each sale.

**After someone pays:** the page tells them to book their kickoff call (your Calendly). You also get a PayPal email showing who paid for what.

> Switching to Stripe later? Create Stripe Payment Links and paste them into the same `payUrl` fields. Nothing else changes.

---

## 3. Instagram: comment a keyword → automatic DM (ManyChat)

1. Make sure Instagram **@princewilllo** is a **Professional (Creator or Business)** account.
2. Sign up at **manychat.com** and connect Instagram. It uses Meta's official login, so it's safe.
3. In Settings, set Live Chat behaviour to **"Conversation should be opened explicitly"**.
4. For **each keyword**, go to **Automation → New Automation → start from scratch**.
   - **Trigger 1:** *User comments on your Post or Reel*. Choose any post (or a specific one), keyword **is** `WEBSITE`.
   - **Trigger 2:** *User sends a message*, keyword `WEBSITE`, so DMs work too.
   - Turn on a **public reply** to the comment, e.g. "Sent it to your DMs 👀".
   - **DM message:** use the text below, with a **button** linking to `https://www.prwl.co.uk/get/WEBSITE`.
5. Test it from a friend's account before you post.

**Plan note:** ManyChat's free plan is very limited: about 25 contacts a month and 4 live automations. You have 11 keywords. Start free with your top 4 (`WEBSITE`, `CV`, `APPLY`, `QUICKTEST`), then upgrade to **Essential** (roughly $14–17 a month) once videos get traction. Cheaper alternatives with the same feature include InstantDM and LinkDM.

### DM text to paste

| Keyword | DM message (button: "Open it") |
|---|---|
| WEBSITE | Here you go 👇 Website packages, prices and how it works. Pick one and you can start today. |
| CV | Here you go 👇 CV review, rewrite or interview prep. Prices and how it works are all on this page. |
| APPLY | Here's Quick Interview 👇 We apply to jobs for you with a tailored CV for each role. Packages from £15. |
| CHAIRSIDE | Here's Chairside 👇 The AI front desk for dental and GP practices. Book a 15-min demo on this page. |
| QUICKTEST | QuickTest is coming soon 🚗 Pop your email in here and you'll get it first. |
| REFUND | QuickRefund is coming soon 🚆 Join the waitlist here and get early access. |
| APPEAL | QuickAppeal is coming soon 🅿️ Join the waitlist here and get early access. |
| CANCEL | QuickCancel is coming soon 💸 Join the waitlist here and get early access. |
| LESSONS | QuickLessons is coming soon 🚗 Join the waitlist here and get early access. |
| ROOM | QuickRoom is coming soon 🏠 Join the waitlist here and get early access. |
| CREATIONS | Here's Creations 📖 Free on the App Store. |

**Waitlist tip:** in ManyChat's waitlist flows, add an **"Ask for email"** step before the button. Then the waitlist lives in ManyChat as well, tagged by app.

---

## 4. TikTok: "DM me the keyword"

Comment-to-DM is **not generally available on TikTok**. TikTok limits it to a few regions in beta, and UK accounts may not be able to connect it at all. So on TikTok, say **"DM me QUICKTEST"**, not "comment".

1. Switch **@princewillcodes** to a **Business account** (Settings → Account).
2. Go to **Settings → Business Suite (or Creator tools) → Messages / Direct messages → Automatic messages → Keyword replies**.
3. Add one keyword reply per word, using the same text and link as the Instagram table.
4. Put `prwl.co.uk/get` in your TikTok bio, and pin a comment like "DM me the word or tap the link in my bio".

(The exact menu names move around between app versions. Look for "Keyword replies" under Messages.)

---

## 5. Waitlist emails (optional, 10 min)

Until this is set up, the waitlist form tells people to **DM you the keyword instead**. It never pretends they've signed up.

To turn on emailed sign-ups:

1. Create a free account at **resend.com**, add and verify your domain `prwl.co.uk`, and create an API key.
2. In **Vercel → Portfolio1 → Settings → Environment Variables**, add:
   - `RESEND_API_KEY` = your key
   - `WAITLIST_TO_EMAIL` = the inbox where sign-ups should arrive
   - `WAITLIST_FROM_EMAIL` = `Princewill <waitlist@prwl.co.uk>`
3. Redeploy. Each sign-up then arrives as an email titled `Waitlist · QUICKTEST · their@email.com`. Search your inbox for `Waitlist · QUICKTEST` to see everyone waiting.

---

## 6. What to say in videos

- **Instagram:** "Comment **WEBSITE** and I'll send you the prices and how to start."
- **TikTok:** "DM me **WEBSITE**, or tap the link in my bio."
- **App teasers:** "It's not out yet. Comment **QUICKTEST** to get it first."

## 7. Adding a new keyword later

Copy any block in `dist/get/offers.js`, change `keyword`, `name`, `line`, `status` and `steps`, then push. The link `prwl.co.uk/get/NEWWORD` works straight away. Then add the matching ManyChat and TikTok reply.

Run `npm test` before pushing. The tests check for duplicate keywords and make sure apps that aren't built can never take payment.
