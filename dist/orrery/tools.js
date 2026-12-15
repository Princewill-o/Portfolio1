/* Orrery tools: Amicus (appeal letters), Ferryman (Delay Repay claims), Vellum (CV review), Tocsin (renewal alarms).
   Each one is a short form → one tap → a result you can copy, download or act on. */
(() => {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ok = '<svg class="ic ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
  const today = () => new Date().toISOString().slice(0, 10);
  const list = a => `<ul class="res-list">${(a || []).map(x => `<li>${ok}<span>${esc(x)}</span></li>`).join('')}</ul>`;
  const download = (name, text, type = 'text/plain') => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
  const copyBtn = (id, label = 'Copy') => `<button class="btn btn-ghost btn-sm" type="button" data-copy="${id}">${label}</button>`;
  function wireCopy(root) { root.querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => { const t = root.querySelector('#' + b.dataset.copy).innerText; try { await navigator.clipboard.writeText(t); b.textContent = 'Copied ✓'; } catch { b.textContent = 'Select and copy'; } setTimeout(() => b.textContent = 'Copy', 2000); }); }

  async function callAI(body) {
    const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(Error(d.error || 'Something went wrong. Please try again.'), { status: r.status }); return d;
  }
  function busy(form, on, label) { const b = form.querySelector('button[type=submit]'); b.disabled = on; if (on) { b.dataset.l = b.textContent; b.innerHTML = `<span class="spin" aria-hidden="true"></span>${label}`; } else b.textContent = b.dataset.l || b.textContent; }
  const errBox = (el, e) => { el.innerHTML = `<p class="msg err" role="alert">${esc(e.message)}${e.status === 503 ? ' You can DM <a class="inline" href="https://www.instagram.com/princewilllo/" target="_blank" rel="noopener noreferrer">@princewilllo</a> in the meantime.' : ''}</p>`; };

  // Shrink a photo before upload so it fits the 4 MB limit and uploads fast on mobile data
  const shrink = file => new Promise((res, rej) => { const img = new Image(); img.onload = () => { const s = Math.min(1, 1600 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res({ mime: 'image/jpeg', data: c.toDataURL('image/jpeg', .82).split(',')[1] }); URL.revokeObjectURL(img.src); }; img.onerror = rej; img.src = URL.createObjectURL(file); });
  const asB64 = file => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res({ mime: file.type, data: String(r.result).split(',')[1] }); r.onerror = rej; r.readAsDataURL(file); });

  // ── AMICUS ────────────────────────────────────────────────────────────────
  function amicus(host, p, O) {
    const reasons = ['The signs were unclear, hidden or missing', 'I had a valid ticket, permit or Blue Badge', 'I was loading or unloading', 'The payment machine or app wasn’t working', 'A medical or other emergency', 'The details on the ticket are wrong', 'I wasn’t the driver / the car was sold or stolen'];
    host.innerHTML = `<form class="tool-form" novalidate>
      <fieldset class="seg"><legend>What kind of ticket?</legend>
        ${[['council', 'Council PCN', 'Says “Penalty Charge Notice”, from a council'], ['private', 'Private parking charge', 'From a car park company'], ['unsure', 'Not sure', 'Amicus will work it out']].map(([v, l, h], i) => `<label><input type="radio" name="type" value="${v}" ${i === 2 ? 'checked' : ''}><span><strong>${l}</strong><small>${h}</small></span></label>`).join('')}</fieldset>
      <label>What happened? <small>In your own words. The more detail, the better the letter.</small><textarea name="story" rows="5" required maxlength="3000" placeholder="e.g. I parked at 6:40pm, the sign said restrictions end at 6:30pm, but the warden ticketed me at 6:45pm…"></textarea></label>
      <fieldset class="checks"><legend>Do any of these apply? <small>(optional)</small></legend>${reasons.map(r => `<label><input type="checkbox" name="reasons" value="${esc(r)}"><span>${esc(r)}</span></label>`).join('')}</fieldset>
      <details class="more"><summary>Add ticket details (optional)</summary><div class="grid2">
        <label>Ticket / PCN number<input name="ref" maxlength="40" autocomplete="off"></label><label>Date of ticket<input name="date" type="date" max="${today()}"></label>
        <label>Location<input name="location" maxlength="120" placeholder="Street or car park"></label><label>Contravention on the ticket<input name="contravention" maxlength="160" placeholder="e.g. Parked in a restricted street"></label>
        <label class="full">Photo of the ticket<input name="photo" type="file" accept="image/*"></label></div></details>
      <button class="btn btn-wide" type="submit">Write my appeal</button>
      <p class="fine">Your answers are sent to Google’s Gemini AI to write the letter and aren’t stored here. Not legal advice.</p>
    </form><div class="tool-out" aria-live="polite"></div>`;
    const form = host.querySelector('form'), out = host.querySelector('.tool-out');
    const saved = store.get('amicus'); if (saved) { form.story.value = saved.story || ''; ['ref', 'date', 'location', 'contravention'].forEach(k => form[k].value = saved[k] || ''); form.querySelectorAll('[name=type]').forEach(r => r.checked = r.value === (saved.type || 'unsure')); form.querySelectorAll('[name=reasons]').forEach(c => c.checked = (saved.reasons || []).includes(c.value)); }
    const collect = () => ({ type: form.type.value, story: form.story.value.trim(), ref: form.ref.value.trim(), date: form.date.value, location: form.location.value.trim(), contravention: form.contravention.value.trim(), reasons: [...form.querySelectorAll('[name=reasons]:checked')].map(c => c.value) });
    const show = d => {
      if (d.locked) {
        const link = p.unlock.stripe.link;
        out.innerHTML = `<article class="result"><p class="eyebrow">Preview</p><h3>${esc(d.title || 'Your appeal')}</h3>
          <div class="letter locked"><pre>${esc(d.preview)}</pre><div class="fade"></div></div>
          <p><strong>Grounds Amicus used:</strong></p>${list(d.grounds)}
          <div class="unlock">${link ? `<a class="btn btn-wide" href="${esc(link + (link.includes('?') ? '&' : '?') + 'client_reference_id=amicus')}">Unlock the full letter · £${p.unlock.price.toFixed(2)}</a>` : `<a class="btn btn-wide" href="${esc(O.bookUrl)}" target="_blank" rel="noopener noreferrer">Ask for the full letter</a>`}
          <p class="fine">Secure checkout by Stripe. You’ll come straight back here and the full letter appears, ready to copy or download.</p></div>
          <p class="fine">${esc(d.deadline_note || '')}</p></article>`;
        return;
      }
      out.innerHTML = `<article class="result"><p class="eyebrow">${d.beta ? 'Free during beta' : 'Your appeal'}</p><h3>${esc(d.title || 'Your appeal letter')}</h3>
        <div class="letter"><pre id="am-letter">${esc(d.letter)}</pre></div>
        <div class="cta-row">${copyBtn('am-letter', 'Copy letter')}<button class="btn btn-sm" type="button" id="am-dl">Download</button></div>
        <div class="grid2 res-cols"><div><h4>Grounds used</h4>${list(d.grounds)}</div><div><h4>Attach this evidence</h4>${list(d.evidence_to_attach)}</div></div>
        <h4>What to do next</h4><ol class="res-steps">${(d.next_steps || []).map(s => `<li>${esc(s)}</li>`).join('')}</ol><p class="callout">${esc(d.deadline_note || '')}</p>
        <p class="fine">Fill in anything in [square brackets] before you send it.</p></article>`;
      wireCopy(out); out.querySelector('#am-dl').onclick = () => download('appeal-letter.txt', d.letter);
    };
    const run = async (sessionId) => {
      const input = sessionId ? store.get('amicus') : collect(); if (!input) return;
      if (!sessionId && input.story.length < 15) { out.innerHTML = '<p class="msg err" role="alert">Tell Amicus what happened in a sentence or two.</p>'; form.story.focus(); return; }
      store.set('amicus', input); busy(form, true, sessionId ? 'Unlocking your letter…' : 'Writing your appeal…'); out.innerHTML = '<div class="skeleton"></div>';
      try { const f = form.photo.files[0]; const file = !sessionId && f ? await shrink(f) : undefined;
        const d = await callAI({ tool: 'amicus', input, file, sessionId }); show(d); out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (e) { errBox(out, e); } finally { busy(form, false); }
    };
    form.onsubmit = e => { e.preventDefault(); run(); };
    const sid = new URLSearchParams(location.search).get('session_id'); if (sid) { history.replaceState(null, '', location.pathname + '#start'); run(sid); }
  }

  // ── FERRYMAN ──────────────────────────────────────────────────────────────
  function ferryman(host) {
    const ops = ['Avanti West Coast', 'c2c', 'Chiltern Railways', 'CrossCountry', 'East Midlands Railway', 'Elizabeth line', 'Gatwick Express', 'Grand Central', 'Great Northern', 'Great Western Railway', 'Greater Anglia', 'Heathrow Express', 'Hull Trains', 'London Northwestern Railway', 'London Overground', 'LNER', 'Lumo', 'Merseyrail', 'Northern', 'ScotRail', 'Southeastern', 'Southern', 'South Western Railway', 'Thameslink', 'TransPennine Express', 'Transport for Wales', 'West Midlands Railway', 'Not sure'];
    host.innerHTML = `<form class="tool-form" novalidate><div class="grid2">
      <label>Train company that ran the delayed train<select name="operator" required><option value="">Choose the train company…</option>${ops.map(o => `<option>${o}</option>`).join('')}</select></label>
      <label>Date of journey<input name="date" type="date" max="${today()}" required></label>
      <label>From station<input name="from" required maxlength="60" placeholder="e.g. London Waterloo"></label>
      <label>To station<input name="to" required maxlength="60" placeholder="e.g. Kingston"></label>
      <label>Due to arrive<input name="scheduled" type="time" required></label>
      <label>Actually arrived<input name="actual" type="time" required></label>
      <label>Ticket type<select name="ticket"><option>Single</option><option>Return</option><option>Season ticket</option><option>Advance</option><option>Pay as you go / contactless</option></select></label>
      <label>Price paid (£) <small>optional</small><input name="price" inputmode="decimal" maxlength="8" placeholder="e.g. 12.40"></label>
      <label class="full">Anything else? <small>optional</small><input name="notes" maxlength="200" placeholder="e.g. train cancelled, took the next one"></label></div>
      <p class="delay-live" aria-live="polite"></p>
      <button class="btn btn-wide" type="submit">Write my claim</button>
      <p class="fine">Your journey details go to Google’s Gemini AI to write the claim. Nothing is stored here.</p></form><div class="tool-out" aria-live="polite"></div>`;
    const form = host.querySelector('form'), out = host.querySelector('.tool-out'), live = host.querySelector('.delay-live');
    const delay = () => { const [a, b] = [form.scheduled.value, form.actual.value]; if (!a || !b) return null; const [sh, sm] = a.split(':').map(Number), [ah, am] = b.split(':').map(Number); let d = ah * 60 + am - (sh * 60 + sm); if (d < -720) d += 1440; return d; };
    const upd = () => { const d = delay(); live.innerHTML = d == null ? '' : d < 15 ? `Delay: <strong>${d} min</strong>. Most companies pay from 15 minutes, so this one may not qualify.` : `Delay: <strong>${d} min</strong>. That looks claimable.`; };
    form.scheduled.oninput = form.actual.oninput = upd;
    form.onsubmit = async e => { e.preventDefault();
      const input = Object.fromEntries(['operator', 'date', 'from', 'to', 'scheduled', 'actual', 'ticket', 'price', 'notes'].map(k => [k, form[k].value.trim()]));
      if (!input.date || !input.from || !input.to || !input.scheduled || !input.actual) { out.innerHTML = '<p class="msg err" role="alert">Fill in the date, both stations and both arrival times.</p>'; return; }
      if (!input.operator) input.operator = 'Not sure';
      busy(form, true, 'Writing your claim…'); out.innerHTML = '<div class="skeleton"></div>';
      try { const d = await callAI({ tool: 'ferryman', input });
        const q = encodeURIComponent(`${input.operator === 'Not sure' ? '' : input.operator} Delay Repay claim`.trim());
        out.innerHTML = `<article class="result"><p class="eyebrow">Your claim</p><h3>${d.delay_minutes} minutes late · ${esc(d.band)} band</h3>
          <div class="letter"><pre id="fm-claim">${esc(d.claim_text)}</pre></div>
          <div class="cta-row">${copyBtn('fm-claim', 'Copy claim')}<a class="btn btn-sm" href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener noreferrer">Find the ${esc(input.operator === 'Not sure' ? 'train company’s' : input.operator)} claim form ↗</a></div>
          <p class="callout">Delay Repay pays a percentage of your ticket price that goes up with each band (15–29, 30–59, 60–119, 120+ minutes). Each company sets its own rates, and most want claims within 28 days.</p>
          <div class="grid2 res-cols"><div><h4>Have these ready</h4>${list(d.checklist)}</div><div><h4>Tips</h4>${list(d.tips)}</div></div></article>`;
        wireCopy(out); out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (e) { errBox(out, e); } finally { busy(form, false); } };
  }

  // ── VELLUM ────────────────────────────────────────────────────────────────
  function vellum(host) {
    host.innerHTML = `<form class="tool-form" novalidate>
      <label>Role you’re going for<input name="role" maxlength="120" placeholder="e.g. Graduate Software Engineer"></label>
      <div class="tabs" role="tablist"><button type="button" role="tab" aria-selected="true" data-t="paste">Paste text</button><button type="button" role="tab" aria-selected="false" data-t="pdf">Upload PDF</button></div>
      <label data-p="paste">Your CV<textarea name="text" rows="9" maxlength="20000" placeholder="Paste your whole CV here…"></textarea></label>
      <label data-p="pdf" hidden>CV as a PDF (under 4 MB)<input name="pdf" type="file" accept="application/pdf"></label>
      <button class="btn btn-wide" type="submit">Review my CV, free</button>
      <p class="fine">Your CV is sent to Google’s Gemini AI to review and isn’t stored here.</p></form><div class="tool-out" aria-live="polite"></div>`;
    const form = host.querySelector('form'), out = host.querySelector('.tool-out'); let mode = 'paste';
    host.querySelectorAll('[role=tab]').forEach(t => t.onclick = () => { mode = t.dataset.t; host.querySelectorAll('[role=tab]').forEach(x => x.setAttribute('aria-selected', x === t)); host.querySelectorAll('[data-p]').forEach(p => p.hidden = p.dataset.p !== mode); });
    form.onsubmit = async e => { e.preventDefault();
      const input = { role: form.role.value.trim(), text: mode === 'paste' ? form.text.value.trim() : '' }; let file;
      if (mode === 'pdf') { const f = form.pdf.files[0]; if (!f) { out.innerHTML = '<p class="msg err" role="alert">Choose your CV PDF first.</p>'; return; } if (f.size > 4e6) { out.innerHTML = '<p class="msg err" role="alert">That PDF is over 4 MB. Try pasting the text instead.</p>'; return; } file = await asB64(f); }
      else if (input.text.length < 200) { out.innerHTML = '<p class="msg err" role="alert">Paste your full CV (at least a few lines).</p>'; return; }
      busy(form, true, 'Reading your CV…'); out.innerHTML = '<div class="skeleton"></div>';
      try { const d = await callAI({ tool: 'vellum', input, file }); const col = d.score >= 75 ? 'var(--good)' : d.score >= 55 ? 'var(--warn)' : 'var(--bad)';
        out.innerHTML = `<article class="result"><div class="score" style="--s:${d.score};--c:${col}"><span><strong>${d.score}</strong>/100</span></div>
          <p class="verdict">${esc(d.verdict)}</p><p class="callout"><strong>Biggest win:</strong> ${esc(d.headline_fix)}</p>
          <h4>Fix these first</h4><ol class="fixes">${(d.fixes || []).map(f => `<li><span class="pri ${esc(f.priority)}">${esc(f.priority)}</span><strong>${esc(f.issue)}</strong><p>${esc(f.fix)}</p></li>`).join('')}</ol>
          <h4>Before → after</h4><div class="rewrites">${(d.rewrites || []).map(r => `<div><p class="before">${esc(r.before)}</p><p class="after">${esc(r.after)}</p></div>`).join('')}</div>
          <div class="grid2 res-cols"><div><h4>Already working</h4>${list(d.strengths)}</div><div><h4>How hiring software reads it</h4>${list(d.ats_notes)}</div></div>
          <p class="callout">Want it done properly? The <strong>CV rewrite + LinkedIn</strong> package below turns all of this into a finished CV.</p></article>`;
        out.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (e) { errBox(out, e); } finally { busy(form, false); } };
  }

  // ── TOCSIN (entirely in the browser: nothing is sent anywhere) ───────────
  function tocsin(host) {
    const presets = ['Netflix', 'Spotify', 'Amazon Prime', 'Disney+', 'Apple / iCloud', 'YouTube Premium', 'Gym', 'Phone contract', 'Broadband', 'Car insurance', 'Free trial'];
    let items = store.get('tocsin') || [];
    host.innerHTML = `<div class="tocsin">
      <form class="tool-form" novalidate><div class="chips">${presets.map(p => `<button type="button" class="chip-btn" data-n="${esc(p)}">+ ${esc(p)}</button>`).join('')}</div>
      <div class="grid2"><label>Name<input name="name" required maxlength="40" placeholder="e.g. Netflix"></label><label>Price (£)<input name="price" inputmode="decimal" maxlength="8" placeholder="e.g. 10.99"></label>
      <label>Renews every<select name="cycle"><option value="monthly">Month</option><option value="yearly">Year</option><option value="once">Once (free trial / contract end)</option></select></label>
      <label>Next renewal date<input name="date" type="date" required min="${today()}"></label>
      <label>Remind me<select name="before"><option value="1">1 day before</option><option value="3" selected>3 days before</option><option value="7">1 week before</option><option value="14">2 weeks before</option></select></label></div>
      <button class="btn btn-wide" type="submit">Add to my list</button></form>
      <div class="tocsin-list" aria-live="polite"></div></div>`;
    const form = host.querySelector('form'), box = host.querySelector('.tocsin-list');
    host.querySelectorAll('.chip-btn').forEach(b => b.onclick = () => { form.name.value = b.dataset.n === 'Free trial' ? '' : b.dataset.n; if (b.dataset.n === 'Free trial') { form.cycle.value = 'once'; form.name.placeholder = 'Which trial?'; } form.name.focus(); });
    const monthly = i => i.cycle === 'monthly' ? +i.price || 0 : i.cycle === 'yearly' ? (+i.price || 0) / 12 : 0;
    const render = () => {
      store.set('tocsin', items); const m = items.reduce((s, i) => s + monthly(i), 0);
      if (!items.length) { box.innerHTML = '<p class="fine">Add your first subscription above. Your list stays on this device.</p>'; return; }
      box.innerHTML = `<div class="totals"><div><small>Each month</small><strong>£${m.toFixed(2)}</strong></div><div><small>Each year</small><strong>£${(m * 12).toFixed(2)}</strong></div><div><small>Alarms</small><strong>${items.length}</strong></div></div>
        <ul class="subs">${items.slice().sort((a, b) => a.date.localeCompare(b.date)).map(i => { const days = Math.ceil((new Date(i.date) - new Date(today())) / 864e5);
          return `<li><span><strong>${esc(i.name)}</strong><small>${i.price ? '£' + esc(i.price) : 'No price'} · ${i.cycle === 'once' ? 'ends' : 'renews'} ${new Date(i.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</small></span><span class="due ${days <= +i.before ? 'soon' : ''}">${days} days</span><button type="button" class="x" data-id="${i.id}" aria-label="Remove ${esc(i.name)}">×</button></li>`; }).join('')}</ul>
        <button class="btn btn-wide" type="button" id="ics">Add all alarms to my calendar</button>
        <p class="fine">Downloads a calendar file. Open it on your phone and tap “Add all”. Works with Apple, Google and Outlook calendars.</p>`;
      box.querySelectorAll('.x').forEach(b => b.onclick = () => { items = items.filter(i => i.id !== b.dataset.id); render(); });
      box.querySelector('#ics').onclick = () => download('tocsin-alarms.ics', ics(items), 'text/calendar');
    };
    form.onsubmit = e => { e.preventDefault(); const name = form.name.value.trim(), date = form.date.value;
      if (!name || !date) { box.insertAdjacentHTML('afterbegin', '<p class="msg err" role="alert">Add a name and the next renewal date.</p>'); return; }
      items.push({ id: Math.random().toString(36).slice(2), name, price: form.price.value.trim().replace(/[^0-9.]/g, ''), cycle: form.cycle.value, date, before: form.before.value }); form.reset(); form.before.value = '3'; render(); };
    render();
  }
  function ics(items) {
    const d = s => s.replace(/-/g, ''), stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const fold = l => l.length < 74 ? l : l.match(/.{1,73}/g).join('\r\n ');
    const escI = s => String(s).replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
    const ev = items.map(i => { const next = new Date(i.date); next.setDate(next.getDate() + 1); const end = next.toISOString().slice(0, 10);
      return ['BEGIN:VEVENT', `UID:${i.id}@orrery.prwl.co.uk`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d(i.date)}`, `DTEND;VALUE=DATE:${d(end)}`,
        fold(`SUMMARY:${escI(`${i.name} ${i.cycle === 'once' ? 'ends' : 'renews'} today${i.price ? ` (£${i.price})` : ''}`)}`),
        fold(`DESCRIPTION:${escI('Cancel or switch before you are charged, if you don’t need it. Set by Tocsin · prwl.co.uk/orrery/tocsin')}`),
        i.cycle === 'monthly' ? 'RRULE:FREQ=MONTHLY' : i.cycle === 'yearly' ? 'RRULE:FREQ=YEARLY' : null,
        'BEGIN:VALARM', 'ACTION:DISPLAY', fold(`DESCRIPTION:${escI(`${i.name} ${i.cycle === 'once' ? 'ends' : 'renews'} in ${i.before} day${i.before > 1 ? 's' : ''}`)}`), `TRIGGER:-P${i.before}D`, 'END:VALARM', 'END:VEVENT'].filter(Boolean).join('\r\n'); });
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Orrery//Tocsin//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Tocsin renewals', ...ev, 'END:VCALENDAR'].join('\r\n') + '\r\n';
  }

  window.OrreryTools = { mount(host, p, O) { ({ amicus, ferryman, vellum, tocsin })[p.tool](host, p, O); }, _ics: ics };
})();
