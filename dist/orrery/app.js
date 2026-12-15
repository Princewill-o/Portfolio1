(() => {
  const O = window.ORRERY, W = window.OrreryWorld;
  const app = document.getElementById('app');
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ext = (url, label, cls = '') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const bySlug = s => O.products.find(p => p.slug === s);
  const gbp = n => '£' + (Number.isInteger(n) ? n : n.toFixed(2));
  const minPrice = p => p.tiers ? Math.min(...p.tiers.filter(t => !t.per).map(t => t.price)) : null;
  const arrow = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const check = '<svg class="ic ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const status = p => p.kind === 'tool' ? (p.unlock ? `Free preview · ${gbp(p.unlock.price)} letter` : 'Free tool') : p.kind === 'soon' ? 'Coming soon · waitlist' : `from ${gbp(minPrice(p))}`;
  const stripeUrl = (link, ref) => link + (link.includes('?') ? '&' : '?') + 'client_reference_id=' + encodeURIComponent(ref);

  // ── Routing: /orrery, /orrery/<slug>, /get/<KEYWORD> ──────────────────────
  const path = location.pathname.replace(/\/+$/, '');
  const m = path.match(/^\/(?:orrery|get)\/([^/]+)$/); const key = m ? decodeURIComponent(m[1]).toLowerCase() : '';
  const product = key && O.products.find(p => p.slug === key || p.keyword.toLowerCase() === key || (p.aliases || []).some(a => a.toLowerCase() === key));
  if (product && location.pathname !== `/orrery/${product.slug}`) history.replaceState(null, '', `/orrery/${product.slug}${location.search}${location.hash}`);

  const card = p => `<a class="card" href="/orrery/${p.slug}" style="--hue:${p.hue};--tint:${p.tint}">
      <span class="card-art" data-thumb="${p.slug}"></span>
      <span class="card-body"><span class="chip">${esc(p.keyword)}</span><strong>${esc(p.name)}</strong><span class="card-line">${esc(p.tagline)}</span>
      <span class="card-foot"><span>${esc(status(p))}</span>${arrow}</span></span></a>`;

  const reviews = slug => {
    const list = O.reviews.filter(r => !slug || r.product === slug); if (!list.length) return '';
    const avg = list.reduce((s, r) => s + (r.rating || 5), 0) / list.length;
    return `<section class="wrap block" aria-labelledby="rev-h"><p class="eyebrow">Reviews</p><h2 id="rev-h">People who used it</h2>
      <p class="rating"><span class="stars" aria-hidden="true">★★★★★</span> <strong>${avg.toFixed(1)}</strong> from ${list.length} ${list.length > 1 ? 'reviews' : 'review'}</p>
      <div class="reviews">${list.map(r => `<figure class="review"><blockquote>“${esc(r.quote)}”</blockquote><figcaption><span class="avatar" aria-hidden="true">${esc(r.name[0])}</span><span><strong>${esc(r.name)}</strong><small>${esc(r.role || '')}${r.source ? ' · via ' + esc(r.source) : ''}</small></span></figcaption></figure>`).join('')}</div></section>`;
  };

  const faq = items => `<section class="wrap block" aria-labelledby="faq-h"><p class="eyebrow">Questions</p><h2 id="faq-h">Good to know</h2>
    <div class="faq">${items.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div></section>`;

  const final = (h, p) => `<section class="wrap"><div class="final"><h2>${h}</h2><p>${p}</p><div class="cta-row">${ext(O.bookUrl, `Book a free call ${arrow}`, 'btn btn-light')}<a class="btn btn-outline-light" href="/orrery#all">See everything</a></div></div></section>`;

  // ── Hub ───────────────────────────────────────────────────────────────────
  function hub() {
    const stops = [{ slug: 'orrery', scene: 'orrery', hue: '#B08A2E', name: O.brand }, ...O.products];
    const panel = (s, i) => i === 0
      ? `<div class="panel" data-i="0"><p class="eyebrow">By ${esc(O.by)}</p><h1>Orrery</h1><p class="lead">${esc(O.tagline)}</p><p class="hint">Scroll to fly through ${O.products.length} products ↓</p></div>`
      : `<div class="panel" data-i="${i}" style="--hue:${s.hue}"><p class="eyebrow">${esc(O.groups.find(g => g.id === s.group).title)} · ${i} of ${O.products.length}</p>
          <h2>${esc(s.name)}</h2><p class="tag">${esc(s.tagline)}</p><p>${esc(s.hook)}</p>
          <div class="cta-row"><a class="btn" href="/orrery/${s.slug}">${s.kind === 'tool' ? 'Use it now' : s.kind === 'soon' ? 'Join the waitlist' : 'See prices'} ${arrow}</a><span class="price-tag">${esc(status(s))}</span></div></div>`;
    app.innerHTML = `
      <section class="flight" style="height:${stops.length * 125 + 40}vh" aria-label="A scroll-through tour of every Orrery product">
        <div class="flight-stage">${stops.map(panel).join('')}
          <ol class="dots" aria-hidden="true">${stops.map((s, i) => `<li data-i="${i}" style="--hue:${s.hue}"></li>`).join('')}</ol></div>
      </section>
      <section id="all" class="wrap block">
        <p class="eyebrow">Everything in the Orrery</p><h2>Pick what you need</h2>
        ${O.groups.map(g => `<div class="group"><h3>${esc(g.title)}</h3><p class="sub">${esc(g.line)}</p><div class="cards">${O.products.filter(p => p.group === g.id).map(card).join('')}</div></div>`).join('')}
      </section>
      ${reviews()}
      ${faq(O.faq)}
      ${final('Not sure which one?', 'Book a free call and I’ll point you to the right tool. No pressure.')}`;
    const panels = [...app.querySelectorAll('.panel')], dots = [...app.querySelectorAll('.dots li')];
    W.mountFlight(app.querySelector('.flight'), stops, i => { panels.forEach(p => p.classList.toggle('on', +p.dataset.i === i)); dots.forEach(d => d.classList.toggle('on', +d.dataset.i === i)); });
  }

  // ── Product page ──────────────────────────────────────────────────────────
  function page(p) {
    document.title = `${p.name}: ${p.tagline} | Orrery`;
    document.querySelector('meta[name="description"]').content = p.hook;
    const g = O.groups.find(x => x.id === p.group), next = p.next && bySlug(p.next);
    const cta = p.kind === 'tool' ? 'Start now: it’s free' : p.kind === 'soon' ? 'Join the waitlist' : `See packages · from ${gbp(minPrice(p))}`;
    let start = '';
    if (p.kind === 'service') start = `
      ${p.tool ? `<div id="tool" class="tool-host" data-tool="${p.tool}"></div><h3 class="or">Or have it done for you</h3>` : ''}
      <div class="tiers t${p.tiers.length}">${p.tiers.map((t, i) => `<article class="tier ${t.popular ? 'pop' : ''}">${t.popular ? '<span class="badge">Most popular</span>' : ''}
        <h3>${esc(t.label)}</h3><p class="muted">${esc(t.detail.replace(' DRAFT price', ''))}</p>
        <p class="price">${t.from ? '<small>from</small>' : ''}<strong>${gbp(t.price)}</strong>${t.per ? `<small>/${t.per}</small>` : ''}</p>
        <ul class="feats">${t.features.map(f => `<li>${check}${esc(f)}</li>`).join('')}</ul>
        ${t.stripe.link ? ext(stripeUrl(t.stripe.link, `${p.slug}-${i}`), `${t.per ? 'Subscribe' : 'Pay & start'} · ${gbp(t.price)} ${arrow}`, `btn ${t.popular ? '' : 'btn-ghost'}`) : ext(O.bookUrl, `Book a free call ${arrow}`, `btn ${t.popular ? '' : 'btn-ghost'}`)}
      </article>`).join('')}</div>
      ${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}<p class="note">Secure checkout by Stripe. After paying you’ll get a receipt and a link to book your kickoff call.</p>`;
    if (p.kind === 'tool') start = `<div id="tool" class="tool-host" data-tool="${p.tool}"></div>${p.disclaimer ? `<p class="note">${esc(p.disclaimer)}</p>` : ''}`;
    if (p.kind === 'soon') start = `<form class="waitlist" data-keyword="${esc(p.keyword)}" novalidate><label for="wl">Be first in line for ${esc(p.name)}</label>
      <div class="row"><input id="wl" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@email.com" required maxlength="254"><button class="btn" type="submit">Join the waitlist</button></div>
      <input class="hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="msg" role="status">Free. One email when it launches. Nothing else.</p></form>`;

    app.innerHTML = `
      <nav class="wrap crumb" aria-label="Breadcrumb"><a href="/orrery">Orrery</a><span aria-hidden="true">/</span><span>${esc(g.title)}</span></nav>
      <section class="hero-scroll" style="--hue:${p.hue};--tint:${p.tint}">
        <div class="hero-stage"><div class="hero-scene"></div>
          <div class="hero-copy">
            <p class="pill"><span class="kw">${esc(p.keyword)}</span>${p.kind === 'tool' ? 'Works right now' : p.kind === 'soon' ? 'Coming soon' : 'Available now'}</p>
            <h1>${esc(p.name)}</h1><p class="tag">${esc(p.tagline)}</p><p class="lead">${esc(p.hook)}</p>
            <div class="cta-row"><a class="btn" href="#start">${esc(cta)} ${arrow}</a></div>
            <ol class="beats">${p.steps.map((s, i) => `<li data-b="${i}"><span>${i + 1}</span>${esc(s)}</li>`).join('')}</ol>
          </div>
          <p class="scroll-hint" aria-hidden="true">Scroll to watch it work ↓</p>
        </div>
      </section>
      <section class="wrap block why" style="--hue:${p.hue};--tint:${p.tint}">
        <p class="eyebrow">Why ${esc(p.name)}</p><h2>${esc(p.tagline)}</h2>
        <div class="points">${p.points.map((x, i) => `<div class="point"><span class="n">0${i + 1}</span><p>${esc(x)}</p></div>`).join('')}</div>
      </section>
      <section id="start" class="wrap block" style="--hue:${p.hue};--tint:${p.tint}">
        <p class="eyebrow">${p.kind === 'tool' ? 'Use it' : p.kind === 'soon' ? 'Waitlist' : 'Pricing'}</p>
        <h2>${p.kind === 'tool' ? `Try ${esc(p.name)} now` : p.kind === 'soon' ? 'Get early access' : 'Pick your package'}</h2>
        ${start}
      </section>
      ${p.work ? `<section class="wrap block"><p class="eyebrow">Proof</p><h2>Recent work</h2><div class="proof">
        <div class="reel"><button class="reel-poster" type="button" data-src="${esc(p.reel.src)}" aria-label="Play the 15-second studio reel"><img src="${esc(p.reel.poster)}" alt="" width="720" height="1280" loading="lazy"><span class="play">▶</span></button></div>
        <div class="gallery">${p.work.map(w => `<a class="shot" href="${esc(w.href)}"><img src="${esc(w.img)}" alt="${esc(w.name)} website concept" width="1280" height="820" loading="lazy"><span><strong>${esc(w.name)}</strong><small>${esc(w.kind)} · Concept</small></span></a>`).join('')}</div></div></section>` : ''}
      ${reviews(p.slug)}
      ${next ? `<section class="wrap block"><a class="next" href="/orrery/${next.slug}" style="--hue:${next.hue};--tint:${next.tint}"><span class="eyebrow">Next in the Orrery</span><strong>${esc(next.name)}</strong><span>${esc(p.nextWhy)}</span><span class="go">${esc(status(next))} ${arrow}</span></a></section>` : ''}
      ${faq(O.faq.slice(1, 4))}
      ${final(p.kind === 'soon' ? 'Want something that works today?' : 'Rather talk it through?', p.kind === 'soon' ? 'Ferryman, Amicus, Tocsin and Vellum all work right now.' : 'Book a free call. I’ll tell you honestly what you need.')}
      ${p.kind === 'service' ? `<div class="sticky"><span>from <strong>${gbp(minPrice(p))}</strong></span><a class="btn" href="#start" tabindex="-1">See packages</a></div>` : ''}`;

    const beats = [...app.querySelectorAll('.beats li')];
    W.mountHero(app.querySelector('.hero-scroll'), p, b => beats.forEach((li, i) => { li.classList.toggle('on', i <= b); li.classList.toggle('cur', i === b); }));
    if (p.tool && window.OrreryTools) window.OrreryTools.mount(app.querySelector('#tool'), p, O);
    const sticky = app.querySelector('.sticky'), startEl = app.querySelector('#start');
    if (sticky) addEventListener('scroll', () => { const r = startEl.getBoundingClientRect(); sticky.classList.toggle('show', scrollY > app.querySelector('.hero-scroll').offsetHeight && (r.top > innerHeight || r.bottom < 0)); }, { passive: true });
  }

  product ? page(product) : hub();
  if (key && !product) app.insertAdjacentHTML('afterbegin', `<p class="wrap notice">Couldn’t find “${esc(key)}”, so here’s everything.</p>`);

  // Thumbnails, reel and waitlist (shared)
  document.querySelectorAll('[data-thumb]').forEach(el => { const p = bySlug(el.dataset.thumb); W.thumb(el, p); });
  document.querySelectorAll('.reel-poster').forEach(b => b.addEventListener('click', () => {
    const v = Object.assign(document.createElement('video'), { src: b.dataset.src, controls: true, playsInline: true, autoplay: true, muted: true, loop: true });
    v.setAttribute('playsinline', ''); v.className = 'reel-video'; b.replaceWith(v); v.play().catch(() => {}); }));
  document.querySelectorAll('.waitlist').forEach(form => {
    const msg = form.querySelector('.msg'), btn = form.querySelector('button');
    const fallback = k => `Sign-ups aren’t switched on yet. DM <b>${esc(k)}</b> to ${ext(O.instagram, esc(O.instagramHandle), 'inline')} and you’re on the list.`;
    form.addEventListener('submit', async e => {
      e.preventDefault(); const email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Please enter a valid email.'; msg.className = 'msg err'; form.email.focus(); return; }
      btn.disabled = true; btn.textContent = 'Adding you…';
      try { const r = await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ keyword: form.dataset.keyword, email, company: form.company.value }) });
        if (r.ok) { form.innerHTML = `<p class="done">${check} You’re on the list. I’ll email you the moment it launches.</p>`; return; }
        if (r.status === 503) { msg.innerHTML = fallback(form.dataset.keyword); return; }
        const d = await r.json().catch(() => ({})); msg.textContent = d.error || 'Something went wrong. Please try again.'; msg.className = 'msg err';
      } catch { msg.innerHTML = fallback(form.dataset.keyword); }
      finally { if (btn.isConnected) { btn.disabled = false; btn.textContent = 'Join the waitlist'; } }
    });
  });
})();
