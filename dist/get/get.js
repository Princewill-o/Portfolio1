(() => {
  const P = window.PRWL;
  const app = document.getElementById('app');
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ext = (url, label, cls) => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const link = k => `/get/${encodeURIComponent(k)}`;

  // Keyword from /get/KEYWORD, ?k=KEYWORD or #KEYWORD (case-insensitive)
  const raw = (location.pathname.match(/^\/get\/([^/?#]+)/)?.[1]
    || new URLSearchParams(location.search).get('k')
    || location.hash.slice(1) || '').trim();
  const asked = decodeURIComponent(raw).toUpperCase().replace(/[^A-Z0-9-]/g, '');
  const offer = P.offers.find(o => o.keyword === asked);

  const steps = o => `<section class="how"><h3>How it works</h3><ol>${o.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>`;

  function action(o) {
    if (o.status === 'live') {
      const anyPay = o.tiers.some(t => t.payUrl);
      return `<div class="tiers">${o.tiers.map(t => `
        <article class="tier">
          <div><h4>${esc(t.label)}</h4><p>${esc(t.detail)}</p></div>
          <div class="tier-buy"><strong>${esc(t.price)}</strong>
          ${t.payUrl ? ext(t.payUrl, `Pay ${esc(t.price)} ↗`, 'btn') : ext(P.bookUrl, 'Book a call to start ↗', 'btn secondary')}</div>
        </article>`).join('')}</div>
        ${anyPay ? `<p class="after">Paid already? ${ext(P.bookUrl, 'Book your kickoff call ↗', 'inline')}</p>` : ''}
        ${o.more ? `<p class="after"><a class="inline" href="${esc(o.more)}">More about ${esc(o.name)} →</a></p>` : ''}`;
    }
    if (o.status === 'waitlist') {
      return `<form class="waitlist" data-keyword="${esc(o.keyword)}" novalidate>
        <label for="wl-email">Get early access</label>
        <div class="wl-row"><input id="wl-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@email.com" required maxlength="254">
        <button class="btn" type="submit">Join the waitlist</button></div>
        <input class="hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="wl-msg" role="status">No payment now. One email when it launches, nothing else.</p>
      </form>`;
    }
    if (o.status === 'demo') return `<div class="cta-row">${ext(P.bookUrl, 'Book a 15-min demo ↗', 'btn')}</div>`;
    if (o.status === 'download') return `<div class="cta-row">${ext(o.downloadUrl, 'Download free ↗', 'btn')}</div>`;
    return '';
  }

  const badge = o => ({ live: 'Available now', waitlist: 'Coming soon', demo: 'For practices', download: 'Out now' }[o.status]);

  function card(o) {
    const price = o.status === 'live' ? `from ${esc(o.tiers.map(t => t.price).sort((a, b) => parseFloat(a.slice(1)) - parseFloat(b.slice(1)))[0])}` : esc(badge(o));
    return `<a class="card ${o.keyword === asked ? 'is-current' : ''}" href="${link(o.keyword)}">
      <span class="chip">${esc(o.keyword)}</span>
      <strong>${esc(o.name)}</strong>
      <span class="line">${esc(o.line)}</span>
      <span class="meta">${price} <b>→</b></span></a>`;
  }

  const group = (title, items) => items.length ? `<section class="group"><h2>${title}</h2><div class="grid">${items.map(card).join('')}</div></section>` : '';
  const others = P.offers.filter(o => o !== offer);
  const lists = group('Work with me', others.filter(o => o.kind !== 'app'))
              + group('Apps', others.filter(o => o.kind === 'app'));

  if (offer) {
    document.title = `${offer.name} | Princewill Okube`;
    app.innerHTML = `
      <section class="hero">
        <p class="kicker">YOU ASKED FOR <span class="chip">${esc(offer.keyword)}</span> · ${esc(badge(offer))}</p>
        <h1>${esc(offer.name)}</h1>
        <p class="intro">${esc(offer.line)}</p>
        ${action(offer)}
        ${steps(offer)}
      </section>
      <p class="more-title">Something else? Everything I offer is below.</p>
      ${lists}`;
  } else {
    app.innerHTML = `
      <section class="hero">
        <p class="kicker">PRINCEWILL · LONDON</p>
        <h1>Pick what you need.<br><em>Start in a minute.</em></h1>
        <p class="intro">${asked ? `I couldn’t find “${esc(asked)}”, but here’s everything.` : 'Saw a video? Tap the matching keyword below.'}</p>
      </section>
      ${lists}`;
  }

  document.querySelectorAll('.waitlist').forEach(form => {
    const msg = form.querySelector('.wl-msg'), btn = form.querySelector('button');
    const fallback = k => `Sign-ups aren’t switched on yet. DM <b>${esc(k)}</b> to ${ext(P.instagram, esc(P.instagramHandle), 'inline')} on Instagram and you’re on the list.`;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Please enter a valid email.'; msg.className = 'wl-msg err'; return; }
      btn.disabled = true; msg.textContent = 'Adding you…'; msg.className = 'wl-msg';
      try {
        const r = await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ keyword: form.dataset.keyword, email, company: form.company.value }) });
        if (r.ok) { form.innerHTML = `<p class="wl-done">You’re on the list ✓<br><span>I’ll email you the moment it launches.</span></p>`; return; }
        if (r.status === 503) { msg.innerHTML = fallback(form.dataset.keyword); msg.className = 'wl-msg'; return; }
        const d = await r.json().catch(() => ({}));
        msg.textContent = d.error || 'Something went wrong. Please try again.'; msg.className = 'wl-msg err';
      } catch { msg.innerHTML = fallback(form.dataset.keyword); }
      finally { btn.disabled = false; }
    });
  });
})();
