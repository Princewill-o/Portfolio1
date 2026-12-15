(() => {
  const P = window.PRWL;
  const app = document.getElementById('app');
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ext = (url, label, cls = '') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const go = k => `/get/${encodeURIComponent(k)}`;
  const byKey = k => P.offers.find(o => o.keyword === k);
  const num = p => parseFloat(String(p).replace(/[^0-9.]/g, ''));
  const fromPrice = o => o.tiers ? o.tiers.slice().sort((a, b) => num(a.price) - num(b.price))[0].price : '';

  // ── Icons (24px stroke, drawn for this page) ───────────────────────────
  const I = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8-4.3-4.1 5.9-.8z" fill="currentColor" stroke="none"/>',
    car: '<path d="M4 15.5V12l2-5h12l2 5v3.5M3.5 15.5h17v2.5h-17zM7 18v1.5M17 18v1.5M4.5 12h15"/><circle cx="7.5" cy="14.3" r=".6" fill="currentColor"/><circle cx="16.5" cy="14.3" r=".6" fill="currentColor"/>',
    train: '<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9 20l-1.5 1.5M15 20l1.5 1.5M8.5 16.5 7 20h10l-1.5-3.5"/><circle cx="9" cy="13.8" r=".6" fill="currentColor"/><circle cx="15" cy="13.8" r=".6" fill="currentColor"/>',
    ticket: '<path d="M4 7.5h16v3a1.8 1.8 0 000 3.5v3H4v-3a1.8 1.8 0 000-3.5z"/><path d="M14 7.5v9.5" stroke-dasharray="1.5 2"/>',
    bell: '<path d="M6.5 16.5V11a5.5 5.5 0 0111 0v5.5l1.5 1.5H5z"/><path d="M10 20.5h4"/>',
    wheel: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><path d="M3.8 10.5h6.3M13.9 10.5h6.3M12 14v6.5"/>',
    home: '<path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
    cal: '<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    card: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M3.5 10h17M7 14.5h3"/>',
    chat: '<path d="M5 6h14v10H10l-4 3.5V16H5z"/>',
    rocket: '<path d="M12 3.5c3.5 2 5 5.5 4.5 10l-2.5 2.5h-4L7.5 13.5C7 9 8.5 5.5 12 3.5z"/><circle cx="12" cy="9.5" r="1.6"/><path d="M8 16l-2 4 4-1.5M16 16l2 4-4-1.5"/>'
  };
  const icon = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${I[n] || ''}</svg>`;

  const cvArt = `<svg viewBox="0 0 320 240" class="art" role="img" aria-label="Illustration of a CV being improved">
    <rect x="70" y="22" width="150" height="196" rx="12" class="a-paper"/>
    <circle cx="104" cy="60" r="14" class="a-soft"/><rect x="128" y="50" width="70" height="8" rx="4" class="a-ink"/><rect x="128" y="64" width="46" height="6" rx="3" class="a-soft"/>
    <rect x="92" y="94" width="106" height="6" rx="3" class="a-soft"/><rect x="92" y="108" width="92" height="6" rx="3" class="a-soft"/>
    <rect x="92" y="132" width="106" height="6" rx="3" class="a-soft"/><rect x="92" y="146" width="80" height="6" rx="3" class="a-soft"/>
    <rect x="92" y="170" width="106" height="6" rx="3" class="a-soft"/><rect x="92" y="184" width="60" height="6" rx="3" class="a-soft"/>
    <circle cx="232" cy="150" r="34" class="a-accent"/><path d="M216 151l11 11 21-23" class="a-tick"/>
  </svg>`;

  const visual = o => {
    if (o.visual === 'cv') return cvArt;
    if (o.visual === 'apply') return `<img class="art" src="/assets/quickinterview-illustration.svg" alt="Illustration of tailored applications" width="440" height="300">`;
    if (o.visual === 'website') return `<img class="shot" src="${esc(P.work[0].img)}" alt="${esc(P.work[0].name)} website concept by PRWL Design" width="1280" height="820">`;
    if (o.image) return `<img class="app-icon big" src="${esc(o.image)}" alt="${esc(o.name)} app icon" width="160" height="160">`;
    return `<span class="app-icon big">${icon(o.icon, 'ic-lg')}</span>`;
  };

  // ── Pieces ─────────────────────────────────────────────────────────────
  function tierCard(t, o) {
    const pay = t.payUrl
      ? ext(t.payUrl, `${o.keyword === 'WEBSITE' ? 'Start' : 'Get started'} · ${esc(t.price)} ${icon('arrow')}`, `btn ${t.popular ? '' : 'btn-ghost'}`)
      : ext(P.bookUrl, `Book a free call ${icon('arrow')}`, `btn ${t.popular ? '' : 'btn-ghost'}`);
    return `<article class="tier ${t.popular ? 'is-popular' : ''}">
      ${t.popular ? '<span class="badge">Most popular</span>' : ''}
      <h3>${esc(t.label)}</h3><p class="tier-detail">${esc(t.detail)}</p>
      <p class="price">${t.from ? '<small>from</small>' : ''}<strong>${esc(t.price)}</strong></p>
      <ul class="feats">${(t.features || []).map(f => `<li>${icon('check', 'ic ic-ok')}${esc(f)}</li>`).join('')}</ul>
      ${pay}
    </article>`;
  }

  const process = (o) => `<section class="block" aria-labelledby="how-h">
    <p class="eyebrow">The process</p><h2 id="how-h">How it works</h2>
    <ol class="steps">${o.steps.map((s, i) => `<li><span class="step-n">${i + 1}</span><p>${esc(s)}</p></li>`).join('')}</ol></section>`;

  const reviewsFor = k => P.reviews.filter(r => !k || r.offer === k);
  function reviews(k) {
    const list = reviewsFor(k);
    if (!list.length) return '';
    const avg = list.reduce((s, r) => s + (r.rating || 5), 0) / list.length;
    return `<section class="block" aria-labelledby="rev-h">
      <p class="eyebrow">Reviews</p><h2 id="rev-h">What clients say</h2>
      <p class="rating"><span class="stars" aria-hidden="true">${icon('star')}${icon('star')}${icon('star')}${icon('star')}${icon('star')}</span>
      <strong>${avg.toFixed(1)}</strong> from ${list.length} ${list.length === 1 ? 'review' : 'reviews'}</p>
      <div class="reviews">${list.map(r => `<figure class="review">
        <blockquote>“${esc(r.quote)}”</blockquote>
        <figcaption>${r.photo ? `<img src="${esc(r.photo)}" alt="" width="40" height="40" loading="lazy">` : `<span class="avatar" aria-hidden="true">${esc(r.name.trim()[0])}</span>`}
        <span><strong>${esc(r.name)}</strong><small>${esc(r.role || '')}${r.offer && !k ? ` · ${esc(byKey(r.offer)?.name || '')}` : ''}${r.source ? ` · via ${esc(r.source)}` : ''}</small></span></figcaption>
      </figure>`).join('')}</div></section>`;
  }

  function reel() {
    const r = P.reel;
    return `<div class="reel"><button class="reel-poster" type="button" data-src="${esc(r.src)}" aria-label="Play: ${esc(r.title)}">
        <img src="${esc(r.poster)}" alt="" width="720" height="1280" loading="lazy">
        <span class="reel-play">${icon('play', 'ic-lg')}</span></button>
      <p class="reel-cap"><strong>${esc(r.title)}</strong><span>${esc(r.caption)}</span></p></div>`;
  }

  const work = () => `<div class="gallery">${P.work.map(w => `<a class="shot-card" href="${esc(w.href)}">
      <img src="${esc(w.img)}" alt="${esc(w.name)} website concept" width="1280" height="820" loading="lazy">
      <span><strong>${esc(w.name)}</strong><small>${esc(w.kind)} · Concept</small></span></a>`).join('')}</div>`;

  const appTile = o => `<a class="app-tile" href="${go(o.keyword)}">
      ${o.image ? `<img class="app-icon" src="${esc(o.image)}" alt="" width="56" height="56" loading="lazy">` : `<span class="app-icon">${icon(o.icon, 'ic-lg')}</span>`}
      <span><strong>${esc(o.name)}</strong><small>${esc(o.line)}</small></span>
      <span class="status st-${o.status}">${o.status === 'download' ? 'Out now' : 'Waitlist'}</span></a>`;

  const faq = () => `<section class="block" aria-labelledby="faq-h"><p class="eyebrow">Questions</p><h2 id="faq-h">Good to know</h2>
    <div class="faq">${P.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div></section>`;

  const finalCta = (title, sub) => `<section class="final"><h2>${title}</h2><p>${sub}</p>
    <div class="cta-row">${ext(P.bookUrl, `Book a free call ${icon('arrow')}`, 'btn btn-light')}<a class="btn btn-outline-light" href="/get">See everything</a></div></section>`;

  // ── Hub: /get ──────────────────────────────────────────────────────────
  function hub(missing) {
    const hired = P.paths.find(p => p.id === 'hired'), booked = P.paths.find(p => p.id === 'booked');
    const web = byKey('WEBSITE');
    const ladder = hired.steps.map((k, i) => { const o = byKey(k);
      const label = k === 'WEBSITE' ? 'Your own portfolio page' : o.name;
      const price = k === 'WEBSITE' ? `from ${o.tiers[0].price}` : `from ${fromPrice(o)}`;
      return `<li><a href="${go(k)}"><span class="step-n">${i + 1}</span><span><strong>${esc(label)}</strong><small>${esc(price)}</small></span>${icon('arrow')}</a></li>`; }).join('');
    const webRows = web.tiers.map(t => `<li><a href="${go('WEBSITE')}"><span><strong>${esc(t.label)}</strong><small>${esc(t.detail)}</small></span><b>from ${esc(t.price)}</b>${icon('arrow')}</a></li>`).join('');
    const apps = P.offers.filter(o => o.path === 'app');
    return `
    ${missing ? `<p class="notice">I couldn’t find “${esc(missing)}”, so here’s everything.</p>` : ''}
    <section class="hero hero-hub">
      <div class="hero-copy">
        <p class="pill"><span class="dot"></span>Princewill · London · AI + design</p>
        <h1>Get hired.<br><em>Get booked.</em></h1>
        <p class="lead">I use AI and design to help people land jobs and help small businesses win customers. Pick your path below.</p>
        <div class="cta-row"><a class="btn" href="#paths">Find your path ${icon('arrow')}</a>${ext(P.bookUrl, 'Book a free call', 'btn btn-ghost')}</div>
      </div>
      <aside class="me">
        <img src="${esc(P.photo)}" alt="Princewill Okube" width="400" height="400">
        <ul>${P.credentials.map(c => `<li>${icon('check', 'ic ic-ok')}${esc(c)}</li>`).join('')}</ul>
      </aside>
    </section>

    <section id="paths" class="paths" aria-label="Choose your path">
      <article class="path path-hired">
        <p class="eyebrow">Path 1</p><h2>${esc(hired.title)}</h2><p>${esc(hired.line)}</p>
        <ol class="ladder">${ladder}</ol>
        <p class="path-foot">Each step leads into the next: sharper CV → more applications → a page that makes you memorable.</p>
      </article>
      <article class="path path-booked">
        <p class="eyebrow">Path 2</p><h2>${esc(booked.title)}</h2><p>${esc(booked.line)}</p>
        <ul class="ladder rows">${webRows}</ul>
        <p class="path-foot">Every site comes from the same studio that builds the portfolio pages in Path 1.</p>
      </article>
    </section>

    <section class="block" aria-labelledby="work-h">
      <p class="eyebrow">Proof</p><h2 id="work-h">See the work</h2>
      <p class="sub">Website concepts I’ve designed and built. Tap any one to open the live example.</p>
      <div class="proof">${reel()}${work()}</div>
    </section>

    <section class="block" aria-labelledby="proc-h">
      <p class="eyebrow">The process</p><h2 id="proc-h">Simple from start to finish</h2>
      <ol class="steps steps-icons">
        <li>${icon('card', 'ic-lg')}<p><strong>Pick & pay</strong>Clear prices, secure checkout. Or start with a free call.</p></li>
        <li>${icon('cal', 'ic-lg')}<p><strong>Kickoff call</strong>We agree exactly what you need and when.</p></li>
        <li>${icon('chat', 'ic-lg')}<p><strong>Updates as I work</strong>You see progress and ask for changes.</p></li>
        <li>${icon('rocket', 'ic-lg')}<p><strong>Delivered</strong>Your CV, applications or site, ready to use.</p></li>
      </ol>
    </section>

    ${reviews()}

    <section class="block" id="apps" aria-labelledby="apps-h">
      <p class="eyebrow">The Quick apps</p><h2 id="apps-h">Everyday problems, fixed fast</h2>
      <p class="sub">Small apps from the same family as Quick Interview, built in public on ${ext(P.tiktok, esc(P.tiktokHandle), 'inline')}.</p>
      <div class="apps">${apps.map(appTile).join('')}</div>
    </section>

    ${faq()}
    ${finalCta('Not sure where to start?', 'Book a free call and I’ll point you to the right path. No pressure.')}`;
  }

  // ── Offer page: /get/KEYWORD ───────────────────────────────────────────
  function offerPage(o) {
    const path = P.paths.find(p => p.steps.includes(o.keyword) && p.id === o.path) || P.paths.find(p => p.id === o.path);
    const stepIdx = path ? path.steps.indexOf(o.keyword) : -1;
    const crumb = o.path === 'app' ? 'The Quick apps' : `${path.title}${path.steps.length > 1 && stepIdx > -1 ? ` · Step ${stepIdx + 1} of ${path.steps.length}` : ''}`;
    const next = o.next && byKey(o.next);
    let action = '';
    if (o.status === 'live') action = `<div class="cta-row"><a class="btn" href="#pricing">See packages · from ${esc(fromPrice(o))} ${icon('arrow')}</a>${ext(P.bookUrl, 'Free call first', 'btn btn-ghost')}</div>`;
    if (o.status === 'waitlist') action = `<form class="waitlist" data-keyword="${esc(o.keyword)}" novalidate>
        <label for="wl-email">Get it first. Join the waitlist</label>
        <div class="wl-row"><input id="wl-email" name="email" type="email" inputmode="email" autocomplete="email" placeholder="you@email.com" required maxlength="254">
        <button class="btn" type="submit">Join the waitlist</button></div>
        <input class="hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="wl-msg" role="status">No payment now. One email when it launches, nothing else.</p></form>`;
    if (o.status === 'download') action = `<div class="cta-row">${ext(o.downloadUrl, `Download free ${icon('arrow')}`, 'btn')}</div>`;

    document.title = `${o.name} | Princewill Okube`;
    return `
    <nav class="crumb" aria-label="Breadcrumb"><a href="/get">All</a><span aria-hidden="true">/</span><span>${esc(crumb)}</span></nav>
    <section class="hero hero-offer">
      <div class="hero-copy">
        <p class="pill"><span class="kw">${esc(o.keyword)}</span>${o.status === 'live' ? 'Available now' : o.status === 'download' ? 'Out now' : 'Coming soon'}</p>
        <h1>${esc(o.name)}</h1>
        <p class="lead">${esc(o.line)}</p>
        ${action}
        ${o.more ? `<p class="small"><a class="inline" href="${esc(o.more)}">More about ${esc(o.name)} →</a></p>` : ''}
      </div>
      <div class="hero-visual">${visual(o)}</div>
    </section>

    ${o.tiers ? `<section id="pricing" class="block" aria-labelledby="price-h">
      <p class="eyebrow">Pricing</p><h2 id="price-h">Pick your package</h2>
      <div class="tiers t${o.tiers.length}">${o.tiers.map(t => tierCard(t, o)).join('')}</div>
      ${o.note ? `<p class="note">${esc(o.note)}</p>` : ''}
      ${o.tiers.some(t => t.payUrl) ? `<p class="note">Paid already? ${ext(P.bookUrl, 'Book your kickoff call →', 'inline')}</p>` : ''}
    </section>` : ''}

    ${process(o)}
    ${reviews(o.keyword)}
    ${o.keyword === 'WEBSITE' ? `<section class="block" aria-labelledby="work-h"><p class="eyebrow">Proof</p><h2 id="work-h">Recent concepts</h2><div class="proof">${reel()}${work()}</div></section>` : ''}

    ${next ? `<section class="block"><a class="next" href="${go(next.keyword)}">
      <span class="eyebrow">Next step</span><strong>${esc(next.keyword === 'WEBSITE' && o.path === 'hired' ? 'Your own portfolio page' : next.name)}</strong>
      <span>${esc(o.nextWhy)}</span><span class="next-go">from ${esc(next.keyword === 'WEBSITE' ? next.tiers[0].price : fromPrice(next))} ${icon('arrow')}</span></a></section>` : ''}

    ${o.path === 'app' ? `<section class="block"><p class="eyebrow">The Quick apps</p><h2>More from the family</h2>
      <div class="apps">${P.offers.filter(x => x.path === 'app' && x !== o).map(appTile).join('')}</div></section>` : ''}

    ${o.status === 'live' ? `<div class="sticky-cta" aria-hidden="true"><span>from <strong>${esc(fromPrice(o))}</strong></span><a class="btn" href="#pricing" tabindex="-1">See packages</a></div>` : ''}
    ${finalCta(o.path === 'app' ? 'Need something done for you?' : 'Questions before you start?', o.path === 'app' ? 'Get hired or get booked: see the services.' : 'Book a free call. I’ll tell you honestly what you need.')}`;
  }

  // ── Route ──────────────────────────────────────────────────────────────
  const raw = (location.pathname.match(/^\/get\/([^/?#]+)/)?.[1] || new URLSearchParams(location.search).get('k') || location.hash.replace(/^#(paths|apps|pricing)$/, '').slice(1) || '').trim();
  const asked = decodeURIComponent(raw).toUpperCase().replace(/[^A-Z0-9-]/g, '');
  const offer = byKey(asked);
  app.innerHTML = offer ? offerPage(offer) : hub(asked);

  // Video: swap poster for an inline player on tap (works in Instagram/TikTok browsers)
  document.querySelectorAll('.reel-poster').forEach(b => b.addEventListener('click', () => {
    const v = document.createElement('video');
    Object.assign(v, { src: b.dataset.src, controls: true, playsInline: true, autoplay: true, muted: true, loop: true, poster: b.querySelector('img').src });
    v.setAttribute('playsinline', ''); v.className = 'reel-video'; v.setAttribute('aria-label', b.getAttribute('aria-label').replace('Play: ', ''));
    b.replaceWith(v); v.play().catch(() => {});
  }));

  // Sticky CTA: show after the hero, hide once pricing is on screen
  const sticky = document.querySelector('.sticky-cta'), pricing = document.getElementById('pricing'), hero = document.querySelector('.hero');
  if (sticky && pricing && 'IntersectionObserver' in window) {
    let pastHero = false, atPricing = false;
    const set = () => sticky.classList.toggle('show', pastHero && !atPricing);
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; set(); }).observe(hero);
    new IntersectionObserver(([e]) => { atPricing = e.isIntersecting; set(); }, { rootMargin: '0px 0px -30% 0px' }).observe(pricing);
  }

  // Waitlist
  document.querySelectorAll('.waitlist').forEach(form => {
    const msg = form.querySelector('.wl-msg'), btn = form.querySelector('button');
    const fallback = k => `Sign-ups aren’t switched on yet. DM <b>${esc(k)}</b> to ${ext(P.instagram, esc(P.instagramHandle), 'inline')} on Instagram and you’re on the list.`;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Please enter a valid email.'; msg.className = 'wl-msg err'; form.email.focus(); return; }
      btn.disabled = true; btn.textContent = 'Adding you…'; msg.className = 'wl-msg';
      try {
        const r = await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ keyword: form.dataset.keyword, email, company: form.company.value }) });
        if (r.ok) { form.innerHTML = `<p class="wl-done">${icon('check', 'ic ic-ok')} You’re on the list.<span>I’ll email you the moment it launches.</span></p>`; return; }
        if (r.status === 503) { msg.innerHTML = fallback(form.dataset.keyword); return; }
        const d = await r.json().catch(() => ({}));
        msg.textContent = d.error || 'Something went wrong. Please try again.'; msg.className = 'wl-msg err';
      } catch { msg.innerHTML = fallback(form.dataset.keyword); }
      finally { if (btn.isConnected) { btn.disabled = false; btn.textContent = 'Join the waitlist'; } }
    });
  });
})();
