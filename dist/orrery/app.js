(() => {
  const O = window.ORRERY;
  const app = document.getElementById('app');
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ext = (url, label, cls = '') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  const bySlug = s => O.products.find(p => p.slug === s);
  const gbp = n => '£' + (Number.isInteger(n) ? n : n.toFixed(2));
  const fromPrice = p => p.tiers ? Math.min(...p.tiers.filter(t => !t.per).map(t => t.price)) : null;
  const stripeUrl = (link, ref) => link + (link.includes('?') ? '&' : '?') + 'client_reference_id=' + encodeURIComponent(ref);

  // Line icons (24px grid, 1.75 stroke)
  const P = {
    ticket: '<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
    train: '<rect x="6" y="3" width="12" height="13" rx="3"/><path d="M6 10h12M9 20l-2 2M15 20l2 2M8.5 16 7.5 19h9l-1-3"/><circle cx="9" cy="13" r=".8" fill="currentColor"/><circle cx="15" cy="13" r=".8" fill="currentColor"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
    file: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 15h5M10 18h3"/>',
    send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    car: '<path d="M5 16v-3l2-5h10l2 5v3M4 16h16v3H4zM5 13h14"/>',
    wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M3.5 10.5h6.5M14 10.5h6.5M12 14v7"/>',
    home: '<path d="M4 11 12 4l8 7M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
    check: '<path d="M5 12.5 9.5 17 19 7.5"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h3"/>', ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5H5V6h5"/>'
  };
  const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;
  const badge = (p, ctx) => ctx === 'tools' && p.tool ? '<span class="tag tag-free">Free review</span>' : p.kind === 'tool' ? '<span class="tag tag-free">Free</span>' : p.kind === 'soon' ? '<span class="tag">Coming soon</span>' : `<span class="tag tag-price">From ${gbp(fromPrice(p))}</span>`;

  // ── Routing ───────────────────────────────────────────────────────────────
  const path = location.pathname.replace(/\/+$/, '');
  const m = path.match(/^\/(?:orrery|get)\/([^/]+)$/); const key = m ? decodeURIComponent(m[1]).toLowerCase() : '';
  const product = key && O.products.find(p => p.slug === key || p.keyword.toLowerCase() === key || (p.aliases || []).some(a => a.toLowerCase() === key));
  if (product && location.pathname !== `/orrery/${product.slug}`) history.replaceState(null, '', `/orrery/${product.slug}${location.search}${location.hash}`);

  const card = (p, ctx) => `<a class="pcard" href="/orrery/${p.slug}">
      <span class="pcard-top"><span class="pic">${ic(p.icon)}</span>${badge(p, ctx)}</span>
      <strong>${esc(p.title)}</strong><span class="pcard-line">${esc(p.line)}</span>
      <span class="pcard-foot"><span class="pname">${esc(p.name)}</span><span class="go">${p.kind === 'tool' || (ctx === 'tools' && p.tool) ? (p.kind === 'tool' ? 'Use it free' : 'Get free review') : p.kind === 'soon' ? 'Join waitlist' : 'See pricing'} ${ic('arrow')}</span></span></a>`;

  const faq = (items, title = 'Frequently asked questions') => `<section class="section"><div class="wrap narrow"><h2>${title}</h2>
    <div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>`;

  const reviews = slug => { const list = O.reviews.filter(r => !slug || r.product === slug); if (!list.length) return '';
    return `<section class="section"><div class="wrap"><h2>What people say</h2><div class="reviews">${list.map(r => `<figure class="review"><div class="stars" aria-label="${r.rating || 5} out of 5">${'★'.repeat(r.rating || 5)}</div><blockquote>“${esc(r.quote)}”</blockquote><figcaption><strong>${esc(r.name)}</strong>${r.role ? ` · ${esc(r.role)}` : ''}${r.source ? `<small>via ${esc(r.source)}</small>` : ''}</figcaption></figure>`).join('')}</div></div></section>`; };

  const maker = () => `<section class="section alt"><div class="wrap maker">
      <img src="${esc(O.maker.photo)}" alt="${esc(O.maker.name)}" width="400" height="400" loading="lazy">
      <div><p class="eyebrow">Who’s behind Orrery</p><h2>Built and run by one person you can actually reach</h2><p>${esc(O.maker.bio)}</p>
      <ul class="creds">${O.maker.credentials.map(c => `<li>${ic('check', 'ic ok')}${esc(c)}</li>`).join('')}</ul>
      <div class="row">${ext(O.maker.portfolio, `About Princewill ${ic('ext')}`, 'btn btn-secondary')}${ext(O.instagram, `Message on Instagram ${ic('ext')}`, 'btn btn-ghost')}</div></div></div></section>`;

  const finalCta = () => `<section class="section"><div class="wrap"><div class="cta-band"><div><h2>Not sure what you need?</h2><p>Book a free 15-minute call. I’ll tell you honestly whether I can help.</p></div>${ext(O.bookUrl, `Book a free call ${ic('arrow')}`, 'btn btn-light')}</div></div></section>`;

  // ── Home ──────────────────────────────────────────────────────────────────
  function home() {
    const tools = O.products.filter(p => p.kind === 'tool').concat(bySlug('vellum')), services = O.products.filter(p => p.kind === 'service'), soon = O.products.filter(p => p.kind === 'soon');
    app.innerHTML = `
    <section class="hero"><div class="wrap hero-grid">
      <div>
        <p class="eyebrow">Orrery · Tools and services</p>
        <h1>Sort the admin that costs you money</h1>
        <p class="lead">Free tools for parking tickets, train delays and surprise renewals, plus done-for-you help with CVs, job applications and websites.</p>
        <div class="row"><a class="btn btn-primary" href="#tools">Browse free tools ${ic('arrow')}</a><a class="btn btn-secondary" href="#services">See services</a></div>
        <ul class="trust">
          <li>${ic('user')}No account needed for free tools</li><li>${ic('lock')}Payments by Stripe</li><li>${ic('shield')}Your answers aren’t stored</li></ul>
      </div>
      <figure class="preview" aria-label="Example: an appeal letter written by Amicus">
        <div class="preview-bar"><span class="pic sm">${ic('ticket')}</span><strong>Amicus</strong><span class="tag tag-free">Example result</span></div>
        <div class="preview-body"><p class="pv-label">Appeal against PCN [PCN number]</p>
          <p>Dear Sir or Madam,</p><p>I am writing to make a formal representation against this PCN on the ground that the contravention did not occur. The restriction applies until 6:30pm; I parked at 6:40pm…</p>
          <div class="pv-grid"><div><span>Grounds used</span><b>Contravention did not occur</b></div><div><span>Attach</span><b>Photo of the sign · Parking receipt</b></div></div></div>
        <figcaption>Every result is written from what you tell it. Nothing is invented.</figcaption>
      </figure>
    </div></section>

    <section class="section" id="tools"><div class="wrap">
      <div class="head"><div><p class="eyebrow">Free tools</p><h2>Done in minutes, no sign-up</h2></div><p class="sub">Use them as often as you like. Orrery is paid for by its services, not by charging for these.</p></div>
      <div class="grid g4">${tools.map(p => card(p, 'tools')).join('')}</div></div></section>

    <section class="section alt" id="services"><div class="wrap">
      <div class="head"><div><p class="eyebrow">Done for you</p><h2>Hand it over to a real person</h2></div><p class="sub">Clear, fixed prices. Pay securely online, then book a short call to get started.</p></div>
      <div class="grid g3">${services.map(p => card(p)).join('')}</div></div></section>

    <section class="section"><div class="wrap">
      <div class="head"><div><p class="eyebrow">How Orrery works</p><h2>Simple, private and honest</h2></div></div>
      <div class="grid g3 principles">
        <div><span class="pic">${ic('shield')}</span><h3>Private by default</h3><p>Free tools don’t need an account. What you type is used to write your result and isn’t kept. Tocsin never leaves your device.</p></div>
        <div><span class="pic">${ic('check')}</span><h3>Plain English, real rules</h3><p>Results follow the actual processes, like Delay Repay bands and council appeal grounds, and say clearly what they can’t promise.</p></div>
        <div><span class="pic">${ic('card')}</span><h3>Fixed prices, no surprises</h3><p>Services show the price up front. Card payments are handled by Stripe. I never see your card details.</p></div>
      </div></div></section>

    ${reviews()}
    ${maker()}

    <section class="section"><div class="wrap"><div class="head"><div><p class="eyebrow">Coming soon</p><h2>In the works</h2></div><p class="sub">Join a waitlist and you’ll hear first. Nothing to pay.</p></div>
      <div class="soon">${soon.map(p => `<a href="/orrery/${p.slug}"><span class="pic sm">${ic(p.icon)}</span><span><strong>${esc(p.title)}</strong><small>${esc(p.name)}</small></span>${ic('arrow')}</a>`).join('')}</div></div></section>

    ${faq(O.faq)}
    ${finalCta()}`;
  }

  // ── Product page ──────────────────────────────────────────────────────────
  function page(p) {
    document.title = `${p.title} | ${p.name} by Orrery`;
    document.querySelector('meta[name="description"]').content = p.line;
    const kindLabel = p.kind === 'tool' ? 'Free tool' : p.kind === 'soon' ? 'Coming soon' : 'Service';
    let side = '';
    if (p.tool) side = `<div id="tool" class="tool-card" aria-label="${esc(p.name)} tool"></div>`;
    else if (p.kind === 'service') side = `<div class="summary-card"><p class="eyebrow">Pricing</p><p class="big">from ${gbp(fromPrice(p))}</p><ul class="creds">${p.bullets.map(b => `<li>${ic('check', 'ic ok')}${esc(b)}</li>`).join('')}</ul>
      <a class="btn btn-primary btn-block" href="#pricing">Choose a package ${ic('arrow')}</a>${ext(O.bookUrl, 'Or book a free call first', 'btn btn-ghost btn-block')}</div>`;
    else side = `<form class="tool-card waitlist" data-keyword="${esc(p.keyword)}" novalidate><h2 class="h3">Get early access to ${esc(p.name)}</h2><p class="sub">One email when it launches. Nothing else, and nothing to pay.</p>
      <label for="wl">Email address</label><input id="wl" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required maxlength="254">
      <input class="hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn-primary btn-block" type="submit">Join the waitlist</button><p class="msg" role="status"></p></form>`;

    const tiers = p.tiers ? `<section class="section alt" id="pricing"><div class="wrap"><div class="head"><div><p class="eyebrow">Pricing</p><h2>${p.tool ? 'Want it done for you?' : 'Choose a package'}</h2></div><p class="sub">Pay securely by card, Apple Pay or Google Pay. You’ll get a receipt and a link to book your kickoff call.</p></div>
      <div class="tiers t${p.tiers.length}">${p.tiers.map((t, i) => `<article class="tier${t.popular ? ' pop' : ''}">${t.popular ? '<span class="pop-label">Most popular</span>' : ''}
        <h3>${esc(t.label)}</h3><p class="price">${t.from ? '<small>from </small>' : ''}${gbp(t.price)}${t.per ? `<small> / ${t.per}</small>` : ''}</p><p class="muted">${esc(t.detail)}</p>
        <ul class="creds">${t.features.map(f => `<li>${ic('check', 'ic ok')}${esc(f)}</li>`).join('')}</ul>
        ${t.stripe.link ? ext(stripeUrl(t.stripe.link, `${p.slug}-${i}`), `${t.per ? 'Subscribe' : 'Buy now'}`, `btn ${t.popular ? 'btn-primary' : 'btn-secondary'} btn-block`) : ext(O.bookUrl, 'Book a free call', `btn ${t.popular ? 'btn-primary' : 'btn-secondary'} btn-block`)}
      </article>`).join('')}</div>${(p.notes || []).filter(n => /price|quote|guarantee/i.test(n)).map(n => `<p class="note">${esc(n)}</p>`).join('')}</div></section>` : '';

    app.innerHTML = `
    <nav class="wrap crumbs" aria-label="Breadcrumb"><a href="/orrery">Orrery</a><span>/</span><a href="/orrery#${p.kind === 'service' ? 'services' : 'tools'}">${kindLabel === 'Service' ? 'Services' : kindLabel === 'Free tool' ? 'Free tools' : 'Coming soon'}</a><span>/</span><span aria-current="page">${esc(p.name)}</span></nav>
    <section class="hero hero-product"><div class="wrap hero-grid">
      <div>
        <p class="eyebrow product-eyebrow"><span class="pic sm">${ic(p.icon)}</span>${esc(p.name)} · ${kindLabel}</p>
        <h1>${esc(p.h1)}</h1><p class="lead">${esc(p.line)}</p>
        <ul class="creds big-list">${p.bullets.map(b => `<li>${ic('check', 'ic ok')}${esc(b)}</li>`).join('')}</ul>
        <ul class="meta">${(p.meta || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
      <div>${side}</div>
    </div></section>

    ${p.steps.length ? `<section class="section"><div class="wrap"><p class="eyebrow">How it works</p><h2>Three steps</h2>
      <ol class="steps">${p.steps.map(([h, d], i) => `<li><span class="n">${i + 1}</span><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join('')}</ol></div></section>` : ''}

    ${p.example ? `<section class="section alt"><div class="wrap two"><div><p class="eyebrow">What you get</p><h2>A result you can use straight away</h2><p class="sub">Copy it, download it, or send it directly. Square brackets show anything you need to fill in yourself.</p></div>
      <figure class="example"><figcaption>${esc(p.example.label)}</figcaption><pre>${esc(p.example.text)}</pre></figure></div></section>` : ''}

    ${tiers}
    ${p.work ? `<section class="section"><div class="wrap"><div class="head"><div><p class="eyebrow">Recent work</p><h2>Website concepts from the studio</h2></div><p class="sub">Open any one to see the live example.</p></div>
      <div class="gallery">${p.work.map(w => `<a class="shot" href="${esc(w.href)}"><img src="${esc(w.img)}" alt="${esc(w.name)} website concept" width="1280" height="820" loading="lazy"><span><strong>${esc(w.name)}</strong><small>${esc(w.kind)}</small></span></a>`).join('')}</div></div></section>` : ''}

    ${(p.notes || []).length ? `<section class="section"><div class="wrap narrow"><div class="notice-box"><h2 class="h3">Good to know</h2><ul>${p.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
      ${(p.sources || []).length ? `<p class="small">Official guidance: ${p.sources.map(([t, u]) => ext(u, esc(t), 'link')).join(' · ')}</p>` : ''}</div></div></section>` : ''}

    ${reviews(p.slug)}
    ${p.faq ? faq(p.faq) : ''}
    ${(p.related || []).length ? `<section class="section alt"><div class="wrap"><h2>You might also need</h2><div class="grid g2">${p.related.map(bySlug).filter(Boolean).map(x => card(x)).join('')}</div></div></section>` : ''}
    ${finalCta()}`;

    if (p.tool && window.OrreryTools) window.OrreryTools.mount(app.querySelector('#tool'), p, O);
  }

  // ── Legal pages (DRAFT: review before launch) ────────────────────────────
  function legal(kind) {
    const contact = O.contactEmail ? `<a href="mailto:${esc(O.contactEmail)}">${esc(O.contactEmail)}</a>` : `a direct message to ${ext(O.instagram, esc(O.instagramHandle))} on Instagram`;
    const updated = '15 December 2026';
    const privacy = `<h1>Privacy notice</h1><p class="muted">Last updated ${updated}</p>
      <p>Orrery is run by ${esc(O.maker.name)} in London (“I”, “me”). This notice explains what happens to information you give Orrery.</p>
      <h2>Free tools</h2><p><strong>Amicus, Ferryman and the Vellum CV review</strong> send what you type (and any photo or PDF you add) to Google’s Gemini API, which writes your result. I don’t keep a copy of your answers or results. Your browser may keep your last Amicus answers so you don’t lose them. You can remove them by clearing your browser data.</p>
      <p><strong>Tocsin</strong> runs entirely in your browser. Your list is saved only on your device and is never sent to me.</p>
      <h2>Waitlists</h2><p>If you join a waitlist, I keep your email address and the product you’re waiting for, only so I can tell you when it launches. Ask me and I’ll delete it.</p>
      <h2>Payments and bookings</h2><p>Payments are processed by Stripe, which receives your payment details directly; I never see your full card number. Stripe shares your name, email and what you bought with me so I can deliver the service. Calls are booked through Calendly.</p>
      <h2>Who processes data for Orrery</h2><ul><li>Google (Gemini API): writing tool results</li><li>Stripe: payments</li><li>Vercel: hosting this website, including standard server logs</li><li>Resend: sending waitlist emails (if enabled)</li><li>Calendly: booking calls</li></ul>
      <h2>Your rights</h2><p>Under UK data protection law you can ask to see, correct or delete information I hold about you. Contact me by ${contact}. If you’re unhappy with how I’ve handled your data, you can complain to the Information Commissioner’s Office (ico.org.uk).</p>`;
    const terms = `<h1>Terms</h1><p class="muted">Last updated ${updated}</p>
      <h2>The free tools</h2><p>Amicus, Ferryman, Tocsin and the Vellum CV review give general help based on what you tell them. They are not legal, financial or careers advice, and they can’t guarantee an outcome, such as a ticket being cancelled, a claim being paid or a job offer. Check deadlines and official guidance before you act.</p>
      <h2>Services</h2><p>Vellum, Murmuration and Kiln are done by me personally. What’s included is described on each service’s page. Website prices marked “from” are starting points; your fixed quote is agreed with you before any extra cost.</p>
      <h2>Payments</h2><p>Prices are in pounds sterling. Payments are taken by Stripe. Kiln Site care renews monthly until you cancel.</p>
      <h2>Cancelling</h2><p>You can cancel a service within 14 days of buying it. If you ask me to start work within those 14 days, you may be charged for work already done. Once a service is fully delivered within that period, the right to cancel ends. To cancel, contact me by ${contact}.</p>
      <h2>Contact</h2><p>${esc(O.maker.name)}, London. Contact by ${contact}.</p>`;
    document.title = (kind === 'privacy' ? 'Privacy notice' : 'Terms') + ' | Orrery';
    app.innerHTML = `<section class="section"><div class="wrap narrow prose">${kind === 'privacy' ? privacy : terms}</div></section>`;
  }

  if (key === 'privacy' || key === 'terms') legal(key);
  else if (product) page(product);
  else { home(); if (key) app.insertAdjacentHTML('afterbegin', `<p class="wrap notice">We couldn’t find “${esc(key)}”, so here’s everything Orrery offers.</p>`); }

  // Waitlist forms
  document.querySelectorAll('.waitlist').forEach(form => {
    const msg = form.querySelector('.msg'), btn = form.querySelector('button');
    form.addEventListener('submit', async e => {
      e.preventDefault(); const email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = 'Please enter a valid email address.'; msg.className = 'msg err'; form.email.focus(); return; }
      btn.disabled = true; btn.textContent = 'Adding you…';
      try { const r = await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ keyword: form.dataset.keyword, email, company: form.company.value }) });
        if (r.ok) { form.innerHTML = `<p class="done">${ic('check', 'ic ok')} You’re on the list. I’ll email you when it launches.</p>`; return; }
        msg.innerHTML = r.status === 503 ? `Sign-ups open soon. In the meantime, message <b>${esc(form.dataset.keyword)}</b> to ${ext(O.instagram, esc(O.instagramHandle), 'link')} and I’ll add you.` : 'Something went wrong. Please try again.'; msg.className = 'msg';
      } catch { msg.textContent = 'Something went wrong. Please try again.'; }
      finally { if (btn.isConnected) { btn.disabled = false; btn.textContent = 'Join the waitlist'; } }
    });
  });
})();
