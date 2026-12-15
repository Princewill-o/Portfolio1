// POST /api/ai  { tool: 'amicus'|'ferryman'|'vellum', input: {...}, file?: {mime, data(base64)}, sessionId? }
// Runs the Orrery AI workflows on Google Gemini and returns structured JSON.
// Vercel env vars:
//   GEMINI_API_KEY      required (Google AI Studio). Without it every tool answers 503 honestly.
//   GEMINI_MODEL        optional, default "gemini-flash-latest" (falls back automatically)
//   AMICUS_PAID         optional. Set to 1 to put full Amicus letters behind a Stripe payment (off by default: Amicus is free).
//   STRIPE_SECRET_KEY   needed only with AMICUS_PAID=1. A restricted key with read access to Checkout Sessions is enough.
//   AMICUS_PRICE_PENCE  optional, default 399. Minimum paid amount that unlocks a letter.
const hits = new Map();
const MODELS = env => [...new Set([env.GEMINI_MODEL, 'gemini-flash-latest', 'gemini-2.5-flash'].filter(Boolean))];

const S = (type, extra = {}) => ({ type, ...extra });
const STR = S('STRING'), ARR = items => S('ARRAY', { items }), OBJ = (properties, required) => S('OBJECT', { properties, required: required || Object.keys(properties) });

export const TOOLS = {
  amicus: {
    schema: OBJ({ title: STR, letter: STR, grounds: ARR(STR), evidence_to_attach: ARR(STR), next_steps: ARR(STR), deadline_note: STR }),
    system: `You are Amicus, a careful UK parking-appeal writer. Write a formal, polite, firm appeal letter (England & Wales unless the user says otherwise) using ONLY the facts the user gives.
Rules:
- Never invent facts, evidence, times, registration numbers, ticket numbers, names, addresses, laws or case citations. Where a detail is missing, write a clear placeholder in square brackets, e.g. [Your full name], [PCN number], [Vehicle registration].
- Council Penalty Charge Notices (PCNs): frame the appeal as a formal representation. Use only grounds that fit the facts, such as: the contravention did not occur; the penalty exceeded the amount applicable; procedural impropriety by the authority; the traffic order is invalid; the vehicle was taken without consent; the PCN was already paid; or compelling/mitigating reasons for discretion.
- Private parking charge notices: address the parking operator. Use points that fit the facts, such as unclear or missing signage, a valid ticket/permit, grace periods, a broken payment machine, or that the keeper is not liable unless the operator followed the Protection of Freedoms Act 2012 Schedule 4 requirements. Mention that if rejected, the driver may go to the independent appeals service named on the rejection letter.
- If the user is unsure which type they have, explain the difference in next_steps and write the letter so it works for the type that best fits the details.
- Keep the letter under 350 words. No threats, no exaggeration, no legal advice disclaimers inside the letter itself.
- grounds: the 1–3 grounds you used, in plain English. evidence_to_attach: what the user should attach, only things relevant to their story. next_steps: 3–5 short steps. deadline_note: one sentence reminding them to check the deadline printed on their notice and appeal before it.`,
    prompt: i => `Ticket type: ${i.type || 'not sure'}\nTicket/PCN reference: ${i.ref || '[not given]'}\nDate: ${i.date || '[not given]'}\nLocation: ${i.location || '[not given]'}\nWhat the ticket says the contravention was: ${i.contravention || '[not given]'}\nWhat happened, in the driver's words: ${i.story}\nThings the driver says apply: ${(i.reasons || []).join('; ') || 'none ticked'}${'\n'}If a photo of the ticket is attached, read only the details clearly visible on it.`
  },
  ferryman: {
    schema: OBJ({ claim_text: STR, checklist: ARR(STR), tips: ARR(STR) }),
    system: `You are Ferryman. You help UK rail passengers write a Delay Repay compensation claim. Use ONLY the details given.
- claim_text: 60–120 words, first person, factual and polite, ready to paste into the "describe your journey / reason for claim" box of a train company's Delay Repay form. Include the date, stations, scheduled and actual arrival times and the delay in minutes as given. No invented times, train numbers or reasons.
- checklist: 4–6 short items the passenger should have ready (e.g. photo of the ticket or booking confirmation, the train company that ran the delayed train, how they want to be paid). Remind them that the claim goes to the company that ran the delayed train.
- tips: 2–3 short, accurate tips (e.g. claim within the company's deadline, usually 28 days; you can ask for money rather than vouchers; delay is measured at your final destination). Never state exact compensation amounts or percentages.`,
    prompt: i => `Train company: ${i.operator || '[not sure]'}\nDate: ${i.date}\nFrom: ${i.from}\nTo: ${i.to}\nScheduled arrival: ${i.scheduled}\nActual arrival: ${i.actual}\nDelay at destination: ${i.delay} minutes\nTicket type: ${i.ticket || '[not given]'}\nPrice paid: ${i.price ? '£' + i.price : '[not given]'}\nExtra details: ${i.notes || 'none'}`
  },
  vellum: {
    schema: OBJ({ score: S('INTEGER'), verdict: STR, headline_fix: STR, strengths: ARR(STR),
      fixes: ARR(OBJ({ priority: S('STRING', { enum: ['High', 'Medium', 'Low'] }), issue: STR, fix: STR })),
      rewrites: ARR(OBJ({ before: STR, after: STR })), ats_notes: ARR(STR) }),
    system: `You are Vellum, a blunt but kind UK CV reviewer who has screened thousands of graduate and early-career CVs.
- Score the CV 0–100 for how likely it is to get an interview for the target role (50 = average, 80+ = strong). Be honest.
- verdict: two sentences. headline_fix: the single most valuable change.
- strengths: exactly 3. fixes: exactly 5, most important first, each concrete and specific to THIS CV (quote the section).
- rewrites: 3 before/after pairs using bullet points that are actually in the CV. Never invent achievements, employers or numbers; where a metric would help, use a placeholder like [X%] or [number].
- ats_notes: 2–4 notes on how applicant-tracking systems will read it (headings, keywords from the target role, layout).
- UK spelling. Plain English.`,
    prompt: i => `Target role: ${i.role || 'not given (review for general graduate roles)'}\n${i.text ? `CV text:\n"""\n${String(i.text).slice(0, 20000)}\n"""` : 'The CV is attached as a file.'}`
  }
};

export function delayBand(min) {
  if (!(min >= 15)) return 'under 15 minutes (usually not eligible)';
  if (min < 30) return '15–29 minutes'; if (min < 60) return '30–59 minutes'; if (min < 120) return '60–119 minutes'; return '120 minutes or more';
}

function send(res, status, data) { res.statusCode = status; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(data)); }
async function readBody(req) {
  if (req.body !== undefined && req.body !== null) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  let size = 0; const parts = []; for await (const p of req) { size += p.length; if (size > 5_500_000) throw Object.assign(Error('too large'), { status: 413 }); parts.push(p); }
  return JSON.parse(Buffer.concat(parts).toString('utf8') || '{}');
}
const clean = (v, n = 4000) => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').slice(0, n);

export function validate(tool, input = {}, file) {
  const i = {};
  for (const [k, v] of Object.entries(input)) i[k] = Array.isArray(v) ? v.slice(0, 12).map(x => clean(x, 200)) : clean(v, k === 'text' ? 20000 : k === 'story' ? 3000 : 300);
  if (file) {
    const ok = tool === 'vellum' ? ['application/pdf'] : ['image/jpeg', 'image/png', 'image/webp'];
    if (!ok.includes(file.mime) || typeof file.data !== 'string' || file.data.length > 5_400_000) return { error: tool === 'vellum' ? 'Upload a PDF under 4 MB.' : 'Use a JPG or PNG photo under 4 MB.' };
  }
  if (tool === 'amicus' && (i.story || '').length < 15) return { error: 'Tell Amicus what happened in a sentence or two.' };
  if (tool === 'ferryman') {
    for (const k of ['date', 'from', 'to', 'scheduled', 'actual']) if (!i[k]) return { error: 'Fill in the date, stations and both arrival times.' };
    const [sh, sm] = i.scheduled.split(':').map(Number), [ah, am] = i.actual.split(':').map(Number);
    let d = (ah * 60 + am) - (sh * 60 + sm); if (d < -720) d += 1440; i.delay = String(d);
    if (!(d >= 0) || d > 1440) return { error: 'Check the arrival times. Actual should be after scheduled.' };
  }
  if (tool === 'vellum' && !file && (i.text || '').length < 200) return { error: 'Paste your full CV (at least a few lines) or upload the PDF.' };
  return { input: i };
}

export async function callGemini(env, fetcher, tool, input, file) {
  const T = TOOLS[tool];
  const parts = [{ text: T.prompt(input) }]; if (file) parts.push({ inline_data: { mime_type: file.mime, data: file.data } });
  const body = { systemInstruction: { parts: [{ text: T.system }] }, contents: [{ role: 'user', parts }],
    generationConfig: { responseMimeType: 'application/json', responseSchema: T.schema, temperature: tool === 'vellum' ? .4 : .3, maxOutputTokens: 4096 } };
  let lastErr;
  for (const model of MODELS(env)) {
    const r = await fetcher(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY }, body: JSON.stringify(body), signal: AbortSignal.timeout(55000) });
    if (r.status === 404) { lastErr = Error('model not found: ' + model); continue; }
    if (r.status === 429) throw Object.assign(Error('busy'), { status: 429 });
    if (!r.ok) throw Error('gemini ' + r.status);
    const d = await r.json(); const text = d.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
    if (!text) throw Error('empty');
    return JSON.parse(text.replace(/^```json\s*|```$/g, ''));
  }
  throw lastErr || Error('no model');
}

export async function verifyPaid(env, fetcher, sessionId) {
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId || '')) return false;
  const r = await fetcher('https://api.stripe.com/v1/checkout/sessions/' + sessionId, { headers: { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY }, signal: AbortSignal.timeout(10000) });
  if (!r.ok) return false;
  const s = await r.json(); const min = Number(env.AMICUS_PRICE_PENCE || 399);
  const fresh = Date.now() / 1000 - (s.created || 0) < 7 * 86400;
  return s.payment_status === 'paid' && (s.amount_total || 0) >= min && fresh && (!s.client_reference_id || String(s.client_reference_id).startsWith('amicus'));
}

export function preview(letter) {
  const cut = Math.max(160, Math.floor(letter.length * .35)); const i = letter.indexOf('\n', cut);
  return letter.slice(0, i > 0 && i < cut + 200 ? i : cut).trimEnd();
}

export default async function handler(req, res, env = process.env, fetcher = fetch) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' });
  if (!env.GEMINI_API_KEY) return send(res, 503, { error: 'The AI isn’t switched on yet. Please try again soon.' });
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'local').split(',')[0].trim();
  const now = Date.now(), h = hits.get(ip);
  if (h && h.until > now && h.count >= 20) return send(res, 429, { error: 'You’ve used the tools a lot in the last hour. Please try again later.' });
  hits.set(ip, h && h.until > now ? { count: h.count + 1, until: h.until } : { count: 1, until: now + 3600000 });
  if (hits.size > 5000) for (const [k, v] of hits) if (v.until < now) hits.delete(k);

  let data; try { data = await readBody(req); } catch (e) { return send(res, e.status || 400, { error: 'That file is too large. Keep it under 4 MB.' }); }
  const tool = String(data.tool || ''); if (!TOOLS[tool]) return send(res, 400, { error: 'Unknown tool.' });
  const v = validate(tool, data.input || {}, data.file); if (v.error) return send(res, 400, { error: v.error });

  let paid = false, beta = false;
  if (tool === 'amicus') { if (env.AMICUS_PAID !== '1' || !env.STRIPE_SECRET_KEY) beta = true; else if (data.sessionId) { try { paid = await verifyPaid(env, fetcher, data.sessionId); } catch { paid = false; } if (!paid) return send(res, 402, { error: 'We couldn’t confirm that payment. If you were charged, DM @princewilllo with your receipt.' }); } }

  try {
    const out = await callGemini(env, fetcher, tool, v.input, data.file);
    if (tool === 'ferryman') { out.delay_minutes = Number(v.input.delay); out.band = delayBand(out.delay_minutes); }
    if (tool === 'vellum') out.score = Math.max(0, Math.min(100, Math.round(out.score || 0)));
    if (tool === 'amicus' && !paid && !beta) return send(res, 200, { locked: true, title: out.title, preview: preview(out.letter || ''), grounds: out.grounds, deadline_note: out.deadline_note });
    return send(res, 200, { ...out, beta });
  } catch (e) {
    if (e.status === 429) return send(res, 429, { error: 'The AI is busy right now. Please try again in a minute.' });
    return send(res, 502, { error: 'Something went wrong writing that. Please try again.' });
  }
}
