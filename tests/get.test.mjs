import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import waitlist from '../api/waitlist.js';

const ctx = { window: {} };
vm.runInNewContext(readFileSync('dist/get/offers.js', 'utf8'), ctx);
const { offers, bookUrl } = JSON.parse(JSON.stringify(ctx.window.PRWL));

test('every offer has a unique, comment-friendly keyword and usable content', () => {
  const keys = offers.map(o => o.keyword);
  assert.equal(new Set(keys).size, keys.length, 'duplicate keyword');
  for (const o of offers) {
    assert.match(o.keyword, /^[A-Z0-9-]{2,20}$/, o.keyword);
    assert(['live', 'waitlist', 'demo', 'download'].includes(o.status), o.keyword);
    assert(o.name && o.line && o.steps?.length, o.keyword);
  }
  assert.match(bookUrl, /^https:\/\//);
});

test('only live services can take payment; apps that are not built never do', () => {
  for (const o of offers) {
    if (o.status === 'live') {
      assert(o.tiers.length > 0, o.keyword);
      for (const t of o.tiers) { assert.match(t.price, /^£\d+$/); if (t.payUrl) assert.match(t.payUrl, /^https:\/\//); }
    } else assert(!o.tiers, `${o.keyword} is ${o.status} and must not show prices`);
  }
  for (const k of ['QUICKTEST', 'REFUND', 'APPEAL', 'CANCEL', 'LESSONS', 'ROOM'])
    assert.equal(offers.find(o => o.keyword === k)?.status, 'waitlist', k);
});

test('every page links to a real next step, and reviews are well-formed', () => {
  const ctx2 = { window: {} };
  vm.runInNewContext(readFileSync('dist/get/offers.js', 'utf8'), ctx2);
  const P = JSON.parse(JSON.stringify(ctx2.window.PRWL));
  for (const o of offers) if (o.next) assert(offers.some(x => x.keyword === o.next), `${o.keyword} → ${o.next}`);
  for (const p of P.paths) for (const k of p.steps) assert(offers.some(x => x.keyword === k), k);
  for (const r of P.reviews) { assert(r.name && r.quote, 'review needs name and quote'); assert(!/sample/i.test(r.quote + r.name), 'sample review left in'); if (r.offer) assert(offers.some(x => x.keyword === r.offer)); }
  assert(!offers.some(o => o.keyword === 'CHAIRSIDE'));
});

test('website prices match the PRWL Design pricing page', () => {
  const design = readFileSync('dist/design/index.html', 'utf8');
  for (const t of offers.find(o => o.keyword === 'WEBSITE').tiers) assert(design.includes(t.price.replace('£', '£')) || design.includes(t.price), t.price);
});

test('Quick Interview prices match the Quick Interview page', () => {
  const qi = offers.find(o => o.keyword === 'APPLY');
  assert.deepEqual(qi.tiers.map(t => t.price), ['£15', '£30', '£55', '£75']);
});

test('vercel serves the hub for /get and /get/KEYWORD', () => {
  const c = JSON.parse(readFileSync('vercel.json', 'utf8'));
  assert(c.rewrites.some(r => r.source === '/get' && r.destination === '/get/index.html'));
  assert(c.rewrites.some(r => r.source.startsWith('/get/:keyword') && r.destination === '/get/index.html'));
});

function fakeRes() {
  const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(b) { this.body = JSON.parse(b); } };
  return res;
}
const req = body => ({ method: 'POST', headers: {}, socket: { remoteAddress: '1.2.3.' + Math.random() }, body });

test('waitlist says "not connected" instead of pretending to sign people up', async () => {
  const res = fakeRes();
  await waitlist(req({ keyword: 'QUICKTEST', email: 'a@b.co' }), res, {});
  assert.equal(res.statusCode, 503);
});

test('waitlist emails the owner when configured, and validates input', async () => {
  const env = { RESEND_API_KEY: 'k', WAITLIST_TO_EMAIL: 'me@x.co', WAITLIST_FROM_EMAIL: 'Site <hi@x.co>' };
  let sent;
  const fetcher = async (url, opts) => { sent = JSON.parse(opts.body); return { ok: true }; };
  let res = fakeRes();
  await waitlist(req({ keyword: 'quicktest', email: 'Person@Mail.com' }), res, env, fetcher);
  assert.equal(res.statusCode, 200);
  assert.equal(sent.subject, 'Waitlist · QUICKTEST · person@mail.com');
  res = fakeRes();
  await waitlist(req({ keyword: 'QUICKTEST', email: 'nope' }), res, env, fetcher);
  assert.equal(res.statusCode, 400);
  sent = null; res = fakeRes();
  await waitlist(req({ keyword: 'QUICKTEST', email: 'bot@x.co', company: 'spam' }), res, env, fetcher);
  assert.equal(res.statusCode, 200); assert.equal(sent, null);
});
