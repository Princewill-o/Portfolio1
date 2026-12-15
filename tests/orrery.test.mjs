import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import ai, { validate, delayBand } from '../api/ai.js';

const load = (...files) => { const ctx = { window: {}, matchMedia: () => ({ matches: false }) }; vm.createContext(ctx); for (const f of files) vm.runInContext(readFileSync(f, 'utf8'), ctx); return ctx.window; };
const O = JSON.parse(JSON.stringify(load('dist/orrery/products.js').ORRERY));

test('every keyword and alias is unique, so each comment word opens exactly one page', () => {
  const words = O.products.flatMap(p => [p.slug.toUpperCase(), p.keyword, ...(p.aliases || [])]);
  const keys = O.products.flatMap(p => [p.keyword, ...(p.aliases || [])]);
  assert.equal(new Set(keys).size, keys.length);
  for (const w of words) assert.match(w, /^[A-Z0-9-]{2,20}$/);
  for (const old of ['CV', 'QUICKTEST', 'REFUND', 'APPEAL', 'CANCEL', 'LESSONS', 'ROOM']) assert(keys.includes(old), `old keyword ${old} still works`);
  assert(!O.products.some(p => /chairside/i.test(p.slug + p.name)));
});

test('privacy and terms pages exist and the footer links to them', () => {
  const html = readFileSync('dist/orrery/index.html', 'utf8'), js = readFileSync('dist/orrery/app.js', 'utf8');
  assert(html.includes('/orrery/privacy') && html.includes('/orrery/terms'));
  assert(js.includes("key === 'privacy' || key === 'terms'") && js.includes('Information Commissioner'));
  assert(!/iso\.js|world\.js/.test(html), 'no 3D scene scripts');
});

test('Orrery is free tools only: nothing sells, no payment copy anywhere', () => {
  for (const p of O.products) {
    assert(['tool', 'soon'].includes(p.kind), p.slug);
    assert(!p.tiers && !p.unlock, `${p.slug} must not sell anything`);
    assert(p.name && p.title && p.h1 && p.line && p.bullets.length === 3 && Array.isArray(p.steps), p.slug);
    if (p.kind === 'tool') assert.equal(p.steps.length, 3, p.slug);
    for (const r of p.related || []) assert(O.products.some(x => x.slug === r), `${p.slug} related ${r}`);
  }
  assert(!O.products.some(p => /murmuration|kiln|chairside/i.test(p.slug)));
  for (const f of ['dist/orrery/index.html', 'dist/orrery/app.js', 'dist/orrery/products.js', 'dist/orrery/tools.js'])
    assert(!/Stripe|Buy now|Subscribe|from £|calendly/i.test(readFileSync(f, 'utf8')), `${f} still mentions payments`);
  for (const r of O.reviews) { assert(r.name && r.quote); assert(!/sample/i.test(r.name + r.quote)); }
});

test('the free tools are free: no paywall in the config', () => {
  for (const p of O.products.filter(p => p.kind === 'tool')) assert(!p.tiers && !p.unlock, p.slug);
});

test('Tocsin builds a valid calendar file with alarms', () => {
  const T = load('dist/orrery/tools.js').OrreryTools;
  const ics = T._ics([{ id: 'a1', name: 'Netflix', price: '10.99', cycle: 'monthly', date: '2027-01-05', before: '3' }, { id: 'b2', name: 'Trial; test, x', price: '', cycle: 'once', date: '2027-02-01', before: '1' }]);
  assert(ics.startsWith('BEGIN:VCALENDAR\r\n') && ics.trimEnd().endsWith('END:VCALENDAR'));
  assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 2);
  assert(ics.includes('RRULE:FREQ=MONTHLY') && ics.includes('TRIGGER:-P3D') && ics.includes('TRIGGER:-P1D'));
  assert(ics.includes(String.raw`Trial\; test\, x`));
  for (const line of ics.split('\r\n')) assert(line.length <= 75, line);
});

test('Ferryman works out the delay and band itself', () => {
  const v = validate('ferryman', { date: '2026-12-10', from: 'A', to: 'B', scheduled: '23:50', actual: '00:31' });
  assert.equal(v.input.delay, '41'); assert.equal(delayBand(41), '30–59 minutes'); assert.match(delayBand(9), /not eligible/);
  assert(validate('ferryman', { date: 'x', from: 'A', to: 'B', scheduled: '10:00', actual: '09:00' }).error);
});

test('inputs are validated before any AI call', () => {
  assert(validate('amicus', { story: 'short' }).error);
  assert(validate('vellum', { text: 'too short' }).error);
  assert(validate('vellum', {}, { mime: 'image/png', data: 'x' }).error, 'vellum only takes PDFs');
  assert(validate('amicus', { story: 'x'.repeat(40) }, { mime: 'application/pdf', data: 'x' }).error, 'amicus only takes photos');
});

const res = () => ({ headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(b) { this.body = JSON.parse(b); } });
const req = body => ({ method: 'POST', headers: { 'x-forwarded-for': '10.0.0.' + Math.floor(Math.random() * 250) }, body });
const letter = 'Dear Sir or Madam,\n' + 'I am writing to appeal. '.repeat(40);
const gemini = (out, calls = []) => async (url, opts) => { calls.push(url); 
  return { ok: true, status: 200, json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify(out) }] } }] }) }; };
const story = { tool: 'amicus', input: { type: 'council', story: 'I parked legally after restrictions ended at 6:30pm and was ticketed.' } };

test('AI says "not switched on" honestly when no key is set', async () => { const r = res(); await ai(req(story), r, {}); assert.equal(r.statusCode, 503); });

test('Amicus returns the full letter, free', async () => {
  const out = { title: 'Appeal', letter, grounds: ['g'], evidence_to_attach: [], next_steps: [], deadline_note: 'd' };
  const r = res(); await ai(req(story), r, { GEMINI_API_KEY: 'k' }, gemini(out)); assert.equal(r.statusCode, 200); assert.equal(r.body.letter, letter); assert(!r.body.locked);
});

test('Ferryman and Vellum return structured results; a missing model falls back', async () => {
  let n = 0; const f = async (url) => { n++; if (url.includes('gemini-flash-latest')) return { ok: false, status: 404 }; return gemini({ claim_text: 'c', checklist: [], tips: [] })(url); };
  const r = res(); await ai(req({ tool: 'ferryman', input: { date: '2026-12-10', from: 'A', to: 'B', scheduled: '18:05', actual: '18:41' } }), r, { GEMINI_API_KEY: 'k' }, f);
  assert.equal(r.statusCode, 200); assert.equal(r.body.delay_minutes, 36); assert.equal(r.body.band, '30–59 minutes'); assert.equal(n, 2);
  const v = res(); await ai(req({ tool: 'vellum', input: { text: 'Experience. '.repeat(40) } }), v, { GEMINI_API_KEY: 'k' }, gemini({ score: 140, verdict: 'v', headline_fix: 'h', strengths: [], fixes: [], rewrites: [], ats_notes: [] }));
  assert.equal(v.body.score, 100);
});

test('vercel routes /orrery, product slugs and old /get keyword links', () => {
  const c = JSON.parse(readFileSync('vercel.json', 'utf8'));
  for (const s of ['/orrery', '/orrery/:slug([A-Za-z0-9-]+)', '/get', '/get/:keyword([A-Za-z0-9-]+)']) assert(c.rewrites.some(r => r.source === s && r.destination === '/orrery/index.html'), s);
  assert.equal(c.functions['api/ai.js'].maxDuration, 60);
});
