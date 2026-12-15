/* Scroll-scrubbed camera flight, after oso95/scroll-world (MIT): one continuous flight with no cuts.
   The camera settles on each scene ("dive"), the scene's story plays as you scroll, then it flies on
   ("connector"). Scroll only drives time. Instead of AI video clips, the world is drawn live
   (iso.js), so there's nothing heavy to download and it stays sharp on every screen. */
(() => {
  const { Iso, SCENES, clamp, ease, lerp } = window.OrreryIso;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function makeCanvas(host) {
    const cv = document.createElement('canvas'); cv.className = 'world-canvas'; cv.setAttribute('aria-hidden', 'true');
    host.prepend(cv); const ctx = cv.getContext('2d'); const V = Iso(ctx);
    let W = 0, H = 0, dpr = 1;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = host.clientWidth; H = host.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px'; V.setDpr(dpr); };
    size();
    return { cv, ctx, V, size, get W() { return W; }, get H() { return H; }, get dpr() { return dpr; } };
  }

  function loop(el, draw) { // run rAF only while the element is on screen
    let on = false, raf = 0; const t0 = performance.now();
    const tick = now => { draw(reduce ? 0 : (now - t0) / 1000); if (on) raf = requestAnimationFrame(tick); };
    new IntersectionObserver(([e]) => { on = e.isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(tick); }).observe(el);
    return () => draw(reduce ? 0 : (performance.now() - t0) / 1000);
  }

  const progress = el => { const r = el.getBoundingClientRect(), span = r.height - innerHeight; return span > 0 ? clamp(-r.top / span) : 0; };

  // ── Hub flight ────────────────────────────────────────────────────────────
  function mountFlight(section, stops, onStop) {
    const stage = section.querySelector('.flight-stage'); const K = makeCanvas(stage);
    const pos = stops.map((s, i) => ({ x: i * 15, y: (i % 2) * 4 - 2 }));
    const DWELL = .62; let lastStop = -1;
    const fitZoom = () => K.W < 760 ? Math.min(K.W / 17, K.H / 19) : Math.min(K.W * .6 / 20.8, K.H * .82 / 15);
    const draw = clk => {
      const { V, ctx, W, H, dpr } = K; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#F1E8D8'; ctx.fillRect(0, 0, W, H);
      const u = progress(section) * (stops.length - 1 + DWELL); // last stop gets a dwell too
      const k = Math.min(stops.length - 1, Math.floor(u)), f = u - k;
      let cx, cy, zoom = fitZoom();
      const at = i => [pos[i].x + 6, pos[i].y + 6];
      if (f < DWELL || k === stops.length - 1) { [cx, cy] = at(k); zoom *= 1 + .06 * ease(clamp(f / DWELL)); }
      else { const g = ease((f - DWELL) / (1 - DWELL)); const [ax, ay] = at(k), [bx, by] = at(k + 1); cx = lerp(ax, bx, g); cy = lerp(ay, by, g); zoom *= 1.06 - .32 * Math.sin(g * Math.PI) - .06 * g; }
      V.camera(cx, cy, zoom, W, H, W < 760 ? .36 : .5, W < 760 ? .5 : .63);
      // the road that joins every scene into one place
      for (let i = 0; i < stops.length - 1; i++) { const a = pos[i], b = pos[i + 1]; V.quad(a.x + 12, a.y + 4.5, 0, 3, 3, '#E2D8C4'); V.quad(a.x + 12, Math.min(a.y, b.y) + 4.5, 0, 3, Math.abs(b.y - a.y) + 3, '#E2D8C4'); }
      stops.forEach((s, i) => {
        if (Math.abs(i - u) > 2.2) return;
        const t = i < k ? 1 : i > k ? 0 : clamp(f / DWELL);
        SCENES[s.scene](V, pos[i].x, pos[i].y, t, clk + i * 3, s.hue);
      });
      const active = f < DWELL + .15 ? k : -1; if (active !== lastStop) { lastStop = active; onStop && onStop(active); }
    };
    const redraw = loop(stage, draw);
    addEventListener('scroll', redraw, { passive: true });
    addEventListener('resize', () => { K.size(); redraw(); });
    document.fonts && document.fonts.ready.then(redraw);
    redraw();
  }

  // ── Product hero: one scene, its story scrubbed by scroll ────────────────
  function mountHero(section, product, onBeat) {
    const stage = section.querySelector('.hero-scene'); const K = makeCanvas(stage); let last = -1;
    const draw = clk => {
      const { V, ctx, W, H, dpr } = K; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#F1E8D8'; ctx.fillRect(0, 0, W, H);
      const p = progress(section), t = clamp(p * 1.15);
      const mob = W < 760, zoom = (mob ? Math.min(W / 15.5, H / 11) : Math.min(W * .56 / 20.8, H * .84 / 15)) * (1 + .1 * ease(p));
      V.camera(6, 6, zoom, W, H, mob ? .5 : .52, mob ? .5 : .68);
      SCENES[product.scene](V, 0, 0, t, clk, product.hue);
      const beat = Math.min(product.steps.length - 1, Math.floor(p * product.steps.length * .999)); if (beat !== last) { last = beat; onBeat && onBeat(beat, p); }
    };
    const redraw = loop(stage, draw);
    addEventListener('scroll', redraw, { passive: true });
    addEventListener('resize', () => { K.size(); redraw(); });
    document.fonts && document.fonts.ready.then(redraw);
    redraw();
  }

  // ── Small static thumbnail of a scene (cards) ────────────────────────────
  function thumb(host, product) {
    const K = makeCanvas(host);
    const draw = clk => { const { V, ctx, W, H, dpr } = K; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = '#F1E8D8'; ctx.fillRect(0, 0, W, H);
      V.camera(6, 6, Math.min(W / 16, H / 11.5), W, H, .5); SCENES[product.scene](V, 0, 0, .92, clk, product.hue); };
    new IntersectionObserver(([e], ob) => { if (e.isIntersecting) { draw(1.2); ob.disconnect(); } }).observe(host); addEventListener('resize', () => { K.size(); draw(1.2); }); document.fonts && document.fonts.ready.then(() => draw(1.2));
  }

  window.OrreryWorld = { mountFlight, mountHero, thumb };
})();
