// POST /api/waitlist  { keyword, email, company(honeypot) }
// Emails Princewill one line per sign-up through Resend.
// Needs env vars on Vercel: RESEND_API_KEY, WAITLIST_TO_EMAIL, WAITLIST_FROM_EMAIL.
// Until they are set it answers 503 and the page tells people to DM the keyword instead,
// so nobody is told they signed up when they didn't.
const hits = new Map();

function send(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  if (req.body !== undefined && req.body !== null) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  let size = 0; const parts = [];
  for await (const part of req) { size += part.length; if (size > 4000) throw Object.assign(Error('Too large'), { status: 413 }); parts.push(part); }
  return JSON.parse(Buffer.concat(parts).toString('utf8') || '{}');
}

export default async function handler(req, res, env = process.env, fetcher = fetch) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST.' });
  const to = env.WAITLIST_TO_EMAIL || env.CHAT_OWNER_EMAIL, from = env.WAITLIST_FROM_EMAIL || env.CHAT_FROM_EMAIL;
  if (!env.RESEND_API_KEY || !to || !from) return send(res, 503, { error: 'Waitlist sign-ups are not connected yet.' });

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'local').split(',')[0].trim();
  const now = Date.now(), h = hits.get(ip);
  if (h && h.until > now && h.count >= 10) return send(res, 429, { error: 'Too many sign-ups. Please try again later.' });
  hits.set(ip, h && h.until > now ? { count: h.count + 1, until: h.until } : { count: 1, until: now + 3600000 });

  let data;
  try { data = await readBody(req); } catch (e) { return send(res, e.status || 400, { error: 'Invalid request.' }); }
  if (data.company) return send(res, 200, { ok: true }); // honeypot: quietly ignore bots
  const email = String(data.email || '').trim().toLowerCase();
  const keyword = String(data.keyword || '').trim().toUpperCase();
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || email.length > 254) return send(res, 400, { error: 'Please enter a valid email.' });
  if (!/^[A-Z0-9-]{2,20}$/.test(keyword)) return send(res, 400, { error: 'Unknown app.' });

  try {
    const r = await fetcher('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Waitlist · ${keyword} · ${email}`,
        text: `New waitlist sign-up\n\nApp: ${keyword}\nEmail: ${email}\nTime: ${new Date(now).toISOString()}\n\nTip: search your inbox for "Waitlist · ${keyword}" to see everyone waiting for it.` }),
      signal: AbortSignal.timeout(10000)
    });
    if (!r.ok) throw Error('Provider ' + r.status);
    return send(res, 200, { ok: true });
  } catch {
    return send(res, 502, { error: 'Could not add you just now. Please try again in a minute.' });
  }
}
