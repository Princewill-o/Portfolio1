/* Orrery isometric world.
   Style: flat three-tone isometric picture-book (after lemo-opuscar's "Isometric People Scene":
   warm paper ground, one ink, one subject hue per place, serif words painted on the floor,
   faceless figures seen from behind). Drawn live in Canvas 2D so it stays sharp at any size.
   Every scene is a pure function of t (0..1 story progress) and clock (seconds, for idle life). */
(() => {
  const C30 = Math.cos(Math.PI / 6), S30 = 0.5;
  const PAPER = '#F1E8D8', GROUND = '#EAE2D3', INK = '#2A2E29', LINE = '#D9CFBD', ACCENT = '#D0573A', GOLD = '#E2AE3A';
  const TOPS = ['#C9A46A', '#8FA3B8', '#9A8FA6', '#D9CBB0'];

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const seg = (t, a, b) => ease(clamp((t - a) / (b - a)));
  const lerp = (a, b, t) => a + (b - a) * t;

  function shade(hex, f) { // f>0 lighten toward paper, f<0 darken toward umber
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255;
    const [tr, tg, tb] = f > 0 ? [245, 236, 220] : [60, 42, 30]; const k = Math.abs(f);
    r = Math.round(r + (tr - r) * k); g = Math.round(g + (tg - g) * k); b = Math.round(b + (tb - b) * k);
    return `rgb(${r},${g},${b})`;
  }
  const tri = c => [shade(c, .28), c, shade(c, -.28)]; // top, +y face, +x face

  function Iso(ctx) {
    const V = { ctx, s: 40, ox: 0, oy: 0 }; // pixels per metre, screen origin of world (0,0,0)
    V.p = (x, y, z = 0) => [V.ox + (x - y) * C30 * V.s, V.oy + (x + y) * S30 * V.s - z * V.s];
    V.camera = (cx, cy, zoom, w, h, fy = .52, fx = .5) => { V.s = zoom; V.ox = w * fx - (cx - cy) * C30 * zoom; V.oy = h * fy - (cx + cy) * S30 * zoom; };
    const poly = (pts, fill) => { ctx.beginPath(); pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
    V.poly = poly;
    V.quad = (x, y, z, w, d, fill) => poly([V.p(x, y, z), V.p(x + w, y, z), V.p(x + w, y + d, z), V.p(x, y + d, z)], fill);
    V.box = (x, y, z, w, d, h, col, tones) => {
      const [top, fy, fx] = tones || tri(col);
      poly([V.p(x, y + d, z), V.p(x + w, y + d, z), V.p(x + w, y + d, z + h), V.p(x, y + d, z + h)], fy);
      poly([V.p(x + w, y, z), V.p(x + w, y + d, z), V.p(x + w, y + d, z + h), V.p(x + w, y, z + h)], fx);
      poly([V.p(x, y, z + h), V.p(x + w, y, z + h), V.p(x + w, y + d, z + h), V.p(x, y + d, z + h)], top);
    };
    // A flat panel standing up, facing +y (toward the camera's left side)
    V.panelY = (x, y, z, w, h, fill) => poly([V.p(x, y, z), V.p(x + w, y, z), V.p(x + w, y, z + h), V.p(x, y, z + h)], fill);
    // A flat panel standing up, facing +x
    V.panelX = (x, y, z, d, h, fill) => poly([V.p(x, y, z), V.p(x, y + d, z), V.p(x, y + d, z + h), V.p(x, y, z + h)], fill);
    // Draw in the ground plane (or any z) with an affine basis: u = +x metre, v = +y metre
    V.plane = (x, y, z, fn) => { const [ax, ay] = V.p(x, y, z); ctx.save(); ctx.setTransform(...ctxBase(), 0, 0); ctx.transform(C30 * V.s, S30 * V.s, -C30 * V.s, S30 * V.s, ax, ay); fn(); ctx.restore(); };
    // Upright plane facing +y (wall), basis u=+x, v=-z
    V.wallY = (x, y, z, fn) => { const [ax, ay] = V.p(x, y, z); ctx.save(); ctx.setTransform(...ctxBase(), 0, 0); ctx.transform(C30 * V.s, S30 * V.s, 0, -V.s, ax, ay); fn(); ctx.restore(); };
    V.wallX = (x, y, z, fn) => { const [ax, ay] = V.p(x, y, z); ctx.save(); ctx.setTransform(...ctxBase(), 0, 0); ctx.transform(-C30 * V.s, S30 * V.s, 0, -V.s, ax, ay); fn(); ctx.restore(); };
    let dpr = 1; V.setDpr = d => { dpr = d; };
    const ctxBase = () => [dpr, 0, 0, dpr];
    V.disc = (x, y, z, r, fill) => V.plane(x, y, z, () => { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); });
    V.ring = (x, y, z, r, stroke, w = .06) => V.plane(x, y, z, () => { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.strokeStyle = stroke; ctx.lineWidth = w; ctx.stroke(); });
    V.ball = (x, y, z, r, col) => { const [sx, sy] = V.p(x, y, z); const R = r * V.s; ctx.beginPath(); ctx.arc(sx, sy, R, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.beginPath(); ctx.arc(sx, sy, R, Math.PI * .9, Math.PI * 1.75); ctx.lineTo(sx, sy); ctx.fillStyle = shade(col, .25); ctx.fill(); };
    // Serif words painted on the floor, reading up-right, landing one character at a time
    V.floorText = (str, x, y, size, prog = 1, col = INK, accentIdx = -1) => {
      const [ax, ay] = V.p(x, y, 0); const px = size * V.s;
      ctx.save(); ctx.setTransform(...ctxBase(), 0, 0);
      ctx.transform(C30, -S30, C30, S30, ax, ay);
      ctx.font = `400 ${px}px "Instrument Serif", Georgia, serif`; ctx.textBaseline = 'alphabetic';
      let cx = 0; const chars = [...str];
      chars.forEach((ch, i) => {
        const k = clamp(prog * (chars.length + 2) - i, 0, 1); const w = ctx.measureText(ch).width;
        if (k > 0) { ctx.save(); ctx.translate(cx + w / 2, 0); const sc = 1.22 - .22 * ease(k); ctx.scale(sc, sc); ctx.globalAlpha = ease(k); ctx.fillStyle = i === accentIdx ? ACCENT : col; ctx.fillText(ch, -w / 2, 0); ctx.restore(); }
        cx += w;
      });
      ctx.restore();
    };
    // Text on an upright wall facing +y, baseline-left at (x,y,z); size in metres
    V.wallText = (x, y, z, str, size, col = INK, weight = 600, family = '"DM Sans", sans-serif') => {
      const [ax, ay] = V.p(x, y, z); ctx.save(); ctx.setTransform(...ctxBase(), 0, 0); ctx.transform(C30, S30, 0, 1, ax, ay);
      ctx.font = `${weight} ${size * V.s}px ${family}`; ctx.fillStyle = col; ctx.textBaseline = 'alphabetic'; ctx.fillText(str, 0, 0); ctx.restore();
    };
    // Person billboard at feet (x,y). phase drives a walk; seated hides legs.
    V.person = (x, y, top, phase = null, opts = {}) => {
      const [sx, sy] = V.p(x, y, opts.z || 0); const u = V.s / 40, h = (opts.h || 1.7) * V.s;
      ctx.save(); ctx.translate(sx, sy);
      const sw = phase == null ? 0 : Math.sin(phase) * 5 * u;
      if (!opts.seated) {
        ctx.fillStyle = '#3A3530'; ctx.fillRect(-4 * u + sw * .4, -h * .48, 3.6 * u, h * .48); ctx.fillRect(.6 * u - sw * .4, -h * .48, 3.6 * u, h * .48);
        ctx.fillStyle = INK; ctx.fillRect(-4.6 * u + sw * .4, -2 * u, 4.6 * u, 2 * u); ctx.fillRect(.4 * u - sw * .4, -2 * u, 4.6 * u, 2 * u);
      }
      const ty = opts.seated ? -h * .55 : -h * .48;
      ctx.fillStyle = top; roundRect(ctx, -6.5 * u, ty - h * .32, 13 * u, h * .34, 4 * u); ctx.fill();
      ctx.fillStyle = shade(top, -.18); ctx.fillRect(-6.5 * u, ty - h * .06, 13 * u, h * .08);
      ctx.beginPath(); ctx.arc(0, ty - h * .32 - 5.6 * u, 5.4 * u, 0, Math.PI * 2); ctx.fillStyle = opts.hair || '#2B211C'; ctx.fill();
      ctx.fillStyle = '#8A5A3C'; ctx.fillRect(4.4 * u, ty - h * .32 - 6 * u, 1.4 * u, 2.6 * u);
      ctx.restore();
    };
    // A bird drawn as a flapping V
    V.bird = (x, y, z, flap, col = INK, size = .5) => {
      const [sx, sy] = V.p(x, y, z); const w = size * V.s, f = Math.sin(flap) * .7;
      ctx.beginPath(); ctx.moveTo(sx - w, sy - w * f); ctx.quadraticCurveTo(sx - w * .4, sy - w * .15, sx, sy); ctx.quadraticCurveTo(sx + w * .4, sy - w * .15, sx + w, sy - w * f);
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.4, V.s / 22); ctx.lineCap = 'round'; ctx.stroke();
    };
    V.tree = (x, y, s = 1, col = '#6F8F5E') => { V.box(x - .15, y - .15, 0, .3, .3, 1.1 * s, '#7A5A3E'); V.ball(x, y, 1.6 * s, .75 * s, col); };
    return V;
  }
  function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  // ── Shared ground for one vignette (12×12 m pad, origin at its back corner) ──
  function pad(V, x, y, w = 12, d = 12, col = GROUND) {
    V.quad(x, y, 0, w, d, col);
    V.ctx.save(); V.ctx.globalAlpha = .55;
    for (let i = 1; i < w; i += 2) V.quad(x + i, y, 0.001, .03, d, LINE);
    for (let j = 1; j < d; j += 2) V.quad(x, y + j, 0.001, w, .03, LINE);
    V.ctx.restore();
  }

  // ── The nine scenes. Each draws inside a 12×12 pad at (ox,oy). ──
  const SCENES = {
    orrery(V, ox, oy, t, clk, hue = '#B08A2E') {
      pad(V, ox, oy);
      const cx = ox + 6, cy = oy + 6;
      V.ring(cx, cy, 0.01, 5.2, LINE, .05); V.ring(cx, cy, 0.01, 3.6, LINE, .05); V.ring(cx, cy, 0.01, 2.2, LINE, .05);
      V.box(cx - 1, cy - 1, 0, 2, 2, .5, '#8C7A62');
      V.box(cx - .15, cy - .15, .5, .3, .3, 1.5, '#5E5140');
      const orbit = (r, sp, col, rad, z) => { const a = clk * sp + r; V.ball(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z, rad, col); };
      orbit(2.2, .7, '#3D5A80', .28, 1.2); orbit(3.6, .45, '#B5532F', .38, 1.0); orbit(5.2, .3, '#2F6B55', .32, .9);
      V.ball(cx, cy, 2.4, .7, GOLD);
      V.floorText('ORRERY', ox + 11.3, oy + 11.6, 1.4, seg(t, .05, .6), INK, 0);
    },

    vellum(V, ox, oy, t, clk, hue) {
      pad(V, ox, oy);
      V.tree(ox + 1.5, oy + 1.5, .9);
      // desk + chair + person
      V.box(ox + 3, oy + 3, 0, 3.2, 1.6, .75, '#A98B66'); V.box(ox + 3.1, oy + 3.1, .75, 3, 1.4, .06, '#C2A57F');
      V.box(ox + 3.9, oy + 3.25, .81, .9, .6, .55, '#2A2E29'); V.box(ox + 3.95, oy + 3.3, .82, .8, .5, .5, '#3D5A80');
      V.box(ox + 4.1, oy + 5.0, 0, .9, .9, .45, hue); V.box(ox + 4.1, oy + 5.75, .45, .9, .15, .8, shade(hue, -.15));
      V.person(ox + 4.55, oy + 5.35, TOPS[1], null, { seated: true, z: .45, h: 1.6 });
      // the giant CV on the floor
      const px = ox + 6.6, py = oy + 5.4, pw = 4.2, pd = 5.6;
      V.quad(px + .12, py + .12, 0.002, pw, pd, '#D8CEBC'); V.quad(px, py, 0.004, pw, pd, '#FFFDF7');
      V.plane(px, py, 0.006, () => {
        const c = V.ctx; c.fillStyle = hue; c.beginPath(); c.arc(.8, .8, .45, 0, 7); c.fill();
        c.fillStyle = INK; c.fillRect(1.5, .55, 1.9 * seg(t, 0, .2), .18);
        const lines = [[.6, 1.9, 3], [.6, 2.3, 2.5], [.6, 2.9, 3], [.6, 3.3, 2.2], [.6, 3.9, 3], [.6, 4.3, 2.7], [.6, 4.9, 2.4]];
        lines.forEach(([lx, ly, lw], i) => {
          const k = seg(t, .05 + i * .04, .2 + i * .04), fix = seg(t, .4 + i * .03, .55 + i * .03);
          c.fillStyle = fix > .5 ? '#9AA9BB' : '#C9BFAE'; c.fillRect(lx, ly, lw * k, .13);
          if (k > .9 && fix < 1 && i % 2 === 0) { c.strokeStyle = ACCENT; c.globalAlpha = 1 - fix; c.lineWidth = .06; c.beginPath(); c.moveTo(lx - .1, ly + .25); c.lineTo(lx + lw * .9, ly + .2); c.stroke(); c.globalAlpha = 1; }
        });
        const st = seg(t, .62, .78); // stamp
        if (st > 0) { c.save(); c.translate(3.2, 4.4); c.rotate(-.3); c.scale(1.6 - .6 * st, 1.6 - .6 * st); c.globalAlpha = st; c.strokeStyle = '#2E7D4F'; c.lineWidth = .12; c.beginPath(); c.arc(0, 0, .75, 0, 7); c.stroke();
          c.beginPath(); c.moveTo(-.35, 0); c.lineTo(-.08, .28); c.lineTo(.4, -.25); c.stroke(); c.restore(); }
      });
      const score = Math.round(lerp(54, 92, seg(t, .45, .85)));
      V.floorText(`${score}/100`, ox + 11.3, oy + 11.6, 1.4, seg(t, .3, .7), INK, 0);
    },

    murmuration(V, ox, oy, t, clk, hue) {
      pad(V, ox, oy);
      // post office: building with a big red slot box
      V.box(ox + 1, oy + 1, 0, 4, 3, 2.6, '#CFC2A8'); V.box(ox + .9, oy + .9, 2.6, 4.2, 3.2, .25, hue);
      V.panelY(ox + 1.6, oy + 4.001, .0, 1.1, 1.9, '#5A4A38');
      V.box(ox + 6, oy + 4.5, 0, .9, .9, 1.4, '#C8483A'); V.box(ox + 5.95, oy + 4.45, 1.4, 1, 1, .15, '#A83A2E');
      V.person(ox + 6.4, oy + 6.2, TOPS[0], clk * 6 * (t < .15 ? 1 : 0), {});
      // envelopes: flow out of the box into a swirling flock
      const n = Math.round(lerp(4, 60, seg(t, .1, .8)));
      for (let i = 0; i < n; i++) {
        const k = (i / 60 + clk * .06) % 1, a = k * Math.PI * 4 + i;
        const r = 1 + k * 3.2, z = 1.6 + k * 5 + Math.sin(a * 1.3) * .5;
        const ex = ox + 7.5 + Math.cos(a) * r * .9 + k * 1.5, ey = oy + 4 + Math.sin(a) * r * .5 - k * 2;
        const [sx, sy] = V.p(ex, ey, z); const s = V.s * .18;
        V.ctx.save(); V.ctx.translate(sx, sy); V.ctx.rotate(Math.sin(a) * .5);
        V.ctx.fillStyle = '#FFFDF7'; V.ctx.fillRect(-s, -s * .65, s * 2, s * 1.3); V.ctx.strokeStyle = shade(hue, -.1); V.ctx.lineWidth = Math.max(1, s * .15);
        V.ctx.beginPath(); V.ctx.moveTo(-s, -s * .65); V.ctx.lineTo(0, s * .1); V.ctx.lineTo(s, -s * .65); V.ctx.stroke(); V.ctx.restore();
      }
      V.floorText(`${Math.round(lerp(0, 250, seg(t, .1, .85)))} SENT`, ox + 11.3, oy + 11.6, 1.4, seg(t, .2, .6), INK, 0);
    },

    kiln(V, ox, oy, t, clk, hue) {
      pad(V, ox, oy);
      V.tree(ox + 10.6, oy + 1.4, .8, '#7E9A66');
      // the kiln: brick body with an arched mouth and glow
      V.box(ox + 1.2, oy + 2, 0, 3.4, 3.4, 2.2, hue);
      V.box(ox + 1.6, oy + 2.4, 2.2, 2.6, 2.6, .5, shade(hue, -.1));
      V.box(ox + 2.6, oy + 3.4, 2.7, .6, .6, 1.4, '#6E4A3A');
      V.wallY(ox + 1.8, oy + 5.401, 0, () => { const c = V.ctx, g = .55 + .25 * Math.sin(clk * 5); c.fillStyle = '#2A1C14'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 1.1); c.arc(1.1, 1.1, 1.1, Math.PI, 0, true); c.lineTo(2.2, 0); c.fill();
        c.globalAlpha = g; c.fillStyle = GOLD; c.beginPath(); c.moveTo(.3, 0); c.lineTo(.3, .9); c.arc(1.1, .9, .8, Math.PI, 0, true); c.lineTo(1.9, 0); c.fill(); c.globalAlpha = 1; });
      // the site rising out: a phone and a browser panel
      const up = seg(t, .15, .7);
      const bx = ox + 6.2, by = oy + 4.2, bz = lerp(-3.2, .15, up);
      if (up > 0) {
        V.ctx.save(); V.ctx.beginPath(); V.ctx.rect(-1e4, -1e4, 2e4, V.p(bx, by + .2, 0)[1] - -1e4); V.ctx.restore();
        V.box(bx - .1, by - .1, 0, 4.6, .45, .15, '#C9BFAE');
        const z0 = Math.max(.15, bz);
        V.box(bx, by, z0, 4.4, .25, 3.1 * up, '#2A2E29');
        V.wallY(bx + .1, by + .251, z0 + .1, () => { const c = V.ctx, H = 3.1 * up - .2; if (H <= 0) return; c.fillStyle = '#FFFDF7'; c.fillRect(0, 0, 4.2, H);
          c.fillStyle = hue; c.fillRect(0, H - .45, 4.2, .45); c.fillStyle = '#EFE5D3'; c.fillRect(.3, H - 1.6, 2, .8);
          c.fillStyle = INK; c.fillRect(.3, H - 1.95, 1.6, .18); c.fillStyle = ACCENT; c.fillRect(.3, .35, 1.3 * seg(t, .55, .8), .35);
          c.fillStyle = '#D9CFBD'; c.fillRect(2.6, H - 1.6, 1.3, 1.2); });
      }
      V.person(ox + 6, oy + 7.6, TOPS[3], null, {}); V.person(ox + 8.6, oy + 7.2, TOPS[2], clk * 5, {});
      V.floorText('LIVE', ox + 11.3, oy + 11.6, 1.4, seg(t, .55, .9), INK, 0);
    },

    amicus(V, ox, oy, t, clk, hue) {
      pad(V, ox, oy, 12, 12, '#E4DDD0');
      for (let i = 0; i < 3; i++) V.quad(ox + 1 + i * 2.6, oy + 1, .002, .08, 3.6, '#FFFDF7');
      V.quad(ox + 1, oy + 4.6, .002, 7.9, .08, '#FFFDF7');
      // car
      const carX = ox + 3.8, carY = oy + 1.7;
      V.box(carX, carY, .25, 2, 2.6, .75, hue); V.box(carX + .15, carY + .7, 1, 1.7, 1.3, .55, shade(hue, .35));
      V.box(carX + .2, carY - .05, .05, .3, .3, .3, INK); V.box(carX + 1.5, carY - .05, .05, .3, .3, .3, INK);
      // ticket: from windscreen → floats → becomes a sealed letter
      const fly = seg(t, .2, .6), seal = seg(t, .55, .8);
      const tx = lerp(carX + .9, ox + 7.8, fly), ty = lerp(carY + 2.05, oy + 7.2, fly), tz = lerp(1.35, .02, fly) + Math.sin(fly * Math.PI) * 2.2;
      const w = lerp(.55, 2.4, fly), d = lerp(.4, 3, fly);
      V.quad(tx, ty, tz, w, d, seal > .3 ? '#FFFDF7' : GOLD);
      if (fly > .95) V.plane(tx, ty, tz + .002, () => { const c = V.ctx; c.fillStyle = '#C9BFAE'; for (let i = 0; i < 5; i++) c.fillRect(.3, .5 + i * .4, (i % 2 ? 1.4 : 1.8) * seal, .1);
        if (seal > .5) { c.fillStyle = hue; c.beginPath(); c.arc(1.9, 2.5, .33 * seal, 0, 7); c.fill(); } });
      V.person(ox + 6.6, oy + 6.4, TOPS[2], null, {});
      V.floorText('APPEAL', ox + 11.3, oy + 11.6, 1.4, seg(t, .5, .9), INK, 0);
    },

    ferryman(V, ox, oy, t, clk, hue) {
      pad(V, ox, oy);
      V.quad(ox, oy + 1, .001, 12, 3, '#B8AE9C'); for (let i = 0; i < 12; i += .8) V.quad(ox + i, oy + 1.2, .003, .2, 2.6, '#8F8574');
      V.quad(ox, oy + 1.7, .005, 12, .1, '#6E665A'); V.quad(ox, oy + 3.2, .005, 12, .1, '#6E665A');
      V.box(ox, oy + 4, 0, 12, 3, .6, '#D4C8B2');
      V.quad(ox, oy + 4.1, .601, 12, .2, GOLD);
      // the train arrives late
      const tx = lerp(ox - 14, ox + .5, seg(t, .05, .45));
      for (let k = 0; k < 2; k++) { const cx = tx + k * 5.6; if (cx < ox + 12 && cx + 5.2 > ox) { V.box(Math.max(ox, cx), oy + 1.5, .3, Math.min(ox + 12, cx + 5.2) - Math.max(ox, cx), 2, 1.9, hue);
        V.quad(Math.max(ox, cx), oy + 1.5, 2.2, Math.min(ox + 12, cx + 5.2) - Math.max(ox, cx), 2, shade(hue, .3)); } }
      // clock: +34 min
      V.box(ox + 9.5, oy + 5, .6, .2, .2, 2, INK); V.box(ox + 8.9, oy + 4.9, 2.6, 1.4, .4, .9, '#2A2E29');
      V.wallText(ox + 9.05, oy + 5.301, 2.95, `+${Math.round(lerp(0, 34, seg(t, .15, .5)))}m`, .5, '#F4C04A', 600, 'ui-monospace, monospace');
      V.person(ox + 5, oy + 5.6, TOPS[1], null, { z: .6 }); V.person(ox + 6.2, oy + 5.9, TOPS[0], null, { z: .6 });
      // coins rising back to the passenger
      const cn = seg(t, .55, .9);
      for (let i = 0; i < 7; i++) { const k = clamp(cn * 1.4 - i * .06); if (k <= 0) continue; V.disc(ox + 5.4 + Math.sin(i * 2) * .5, oy + 6.6 + i * .25, .6 + k * 2.6 + Math.sin(clk * 3 + i) * .08, .28, GOLD); }
      V.floorText('REFUND', ox + 11.3, oy + 11.6, 1.4, seg(t, .55, .9), INK, 0);
    },

    tocsin(V, ox, oy, t, clk, hue) {
      pad(V, ox, oy);
      // bell tower
      V.box(ox + 1.5, oy + 1.5, 0, 2.2, 2.2, 4.2, '#CFC2A8'); V.box(ox + 1.3, oy + 1.3, 4.2, 2.6, 2.6, .3, hue);
      V.box(ox + 1.7, oy + 1.7, 4.5, 1.8, 1.8, .2, shade(hue, -.15));
      const ring = seg(t, .55, .65) * (1 - seg(t, .9, 1)); const sw = Math.sin(clk * 9) * .35 * (ring > 0 ? 1 : 0);
      const [bx, by] = V.p(ox + 2.6, oy + 3.75, 3.8); const R = V.s * .7;
      V.ctx.save(); V.ctx.translate(bx, by - R * .8); V.ctx.rotate(sw); V.ctx.fillStyle = GOLD;
      V.ctx.beginPath(); V.ctx.moveTo(-R * .55, 0); V.ctx.quadraticCurveTo(-R * .6, R * 1.1, -R, R * 1.2); V.ctx.lineTo(R, R * 1.2); V.ctx.quadraticCurveTo(R * .6, R * 1.1, R * .55, 0); V.ctx.closePath(); V.ctx.fill();
      V.ctx.fillStyle = shade(GOLD, -.3); V.ctx.beginPath(); V.ctx.arc(0, R * 1.3, R * .18, 0, 7); V.ctx.fill(); V.ctx.restore();
      if (ring > 0) for (let i = 0; i < 3; i++) { const k = (clk * 1.2 + i / 3) % 1; V.ctx.globalAlpha = (1 - k) * .7; V.ctx.strokeStyle = ACCENT; V.ctx.lineWidth = 2; V.ctx.beginPath(); V.ctx.arc(bx, by, R * (1.2 + k * 2.2), Math.PI * 1.1, Math.PI * 1.9); V.ctx.stroke(); V.ctx.globalAlpha = 1; }
      // a calendar laid on the floor, counting down to the renewal day
      const gx = ox + 5.2, gy = oy + 4.2; V.quad(gx + .1, gy + .1, .002, 5.4, 4.6, '#D8CEBC'); V.quad(gx, gy, .004, 5.4, 4.6, '#FFFDF7');
      const today = Math.floor(lerp(0, 9, seg(t, .1, .6)));
      V.plane(gx, gy, .006, () => { const c = V.ctx; c.fillStyle = hue; c.fillRect(0, 0, 5.4, .6);
        for (let i = 0; i < 21; i++) { const cx = .25 + (i % 7) * .73, cy = .9 + Math.floor(i / 7) * 1.2;
          c.fillStyle = i === 12 ? ACCENT : i < today ? '#C9BFAE' : '#EDE5D6'; c.fillRect(cx, cy, .55, .9);
          if (i === today) { c.strokeStyle = INK; c.lineWidth = .07; c.strokeRect(cx - .05, cy - .05, .65, 1); } } });
      V.person(ox + 4.4, oy + 9, TOPS[3], null, {});
      V.floorText(`${Math.max(0, 12 - today)} DAYS`, ox + 11.3, oy + 11.6, 1.4, seg(t, .3, .7), INK, 0);
    },

    kestrel(V, ox, oy, t, clk, hue) {
      pad(V, ox, oy);
      V.quad(ox, oy + 6.5, .002, 12, 2.6, '#8F8A80'); for (let i = 0; i < 12; i += 1.6) V.quad(ox + i, oy + 7.75, .004, .8, .1, '#FFFDF7');
      V.box(ox + 1, oy + 1, 0, 5, 3.2, 2.2, '#D8CCB4'); V.box(ox + .9, oy + .9, 2.2, 5.2, 3.4, .2, hue);
      V.panelY(ox + 1.4, oy + 4.201, 1.4, 2.6, .55, hue); V.wallText(ox + 1.55, oy + 4.202, 1.62, 'TEST CENTRE', .3, '#fff');
      const cx = lerp(ox - 3, ox + 7, seg(t, .5, .95));
      V.box(cx, oy + 6.9, .2, 2.3, 1.5, .6, '#E8E2D2'); V.box(cx + .5, oy + 7, .8, 1.2, 1.3, .5, '#BFD3D1');
      // the calendar card: dates flip earlier
      const d = Math.round(lerp(28, 4, seg(t, .15, .5)));
      V.box(ox + 7.2, oy + 1.6, 0, 3, .3, 2.6, '#2A2E29');
      V.wallY(ox + 7.3, oy + 1.901, .2, () => { const c = V.ctx; c.fillStyle = '#FFFDF7'; c.fillRect(0, 0, 2.8, 2.2); c.fillStyle = hue; c.fillRect(0, 1.75, 2.8, .45);
      });
      V.wallText(ox + 7.8, oy + 1.902, .55, String(d), 1.2, INK, 400, '"Instrument Serif", serif'); V.wallText(ox + 7.5, oy + 1.903, 2.08, 'FEB', .26, '#fff');
      // the kestrel hovering, then stooping
      const st = seg(t, .4, .55), hx = lerp(ox + 8.6, ox + 8.6, st), hz = lerp(6.2, 3.4, st) + Math.sin(clk * 2) * .12;
      V.bird(hx, oy + 2.2, hz, clk * 14, '#7A4E2E', .7);
      V.floorText('SOONER', ox + 11.3, oy + 11.6, 1.4, seg(t, .45, .85), INK, 0);
    },

    clutch(V, ox, oy, t, clk, hue) {
      pad(V, ox, oy);
      V.quad(ox, oy + 1, .002, 12, 3, '#8F8A80');
      const cx = ox + 4;
      V.box(cx, oy + 1.6, .25, 3, 1.8, .7, '#F3EEE3'); V.box(cx + .7, oy + 1.75, .95, 1.6, 1.5, .55, '#BFD3D1');
      V.box(cx + .1, oy + 3.401, .45, .5, .02, .5, '#fff'); V.wallText(cx + .2, oy + 3.42, .5, 'L', .48, '#D23B30', 800);
      V.box(cx + .3, oy + 1.5, .05, .4, .3, .3, INK); V.box(cx + 2.3, oy + 1.5, .05, .4, .3, .3, INK);
      const w = seg(t, .15, .65);
      V.person(lerp(ox + 1.2, cx + .9, w), lerp(oy + 9, oy + 4.2, w), TOPS[0], w < 1 ? clk * 7 : null, {});
      V.person(lerp(ox + 10.5, cx + 2.4, w), lerp(oy + 8.6, oy + 4.3, w), hue, w < 1 ? clk * 7 + 1 : null, {});
      if (w > .95) { const [hx, hy] = V.p(cx + 1.65, oy + 4.25, 2.1); V.ctx.fillStyle = ACCENT; V.ctx.font = `${V.s * .6}px serif`; V.ctx.fillText('✓', hx - V.s * .2, hy); }
      V.floorText('THIS WEEK', ox + 11.3, oy + 11.6, 1.3, seg(t, .55, .9), INK, 0);
    },

    magpie(V, ox, oy, t, clk, hue) {
      pad(V, ox, oy);
      const cols = ['#CDB89A', '#B9A88E', '#D4C4A8', '#C3B091'];
      for (let i = 3; i >= 0; i--) { const hx = ox + 1 + i * 2.6; V.box(hx, oy + 1.5, 0, 2.4, 3, 3, cols[i]);
        V.poly([V.p(hx, oy + 4.5, 3), V.p(hx + 2.4, oy + 4.5, 3), V.p(hx + 2.4, oy + 3, 4.1), V.p(hx, oy + 3, 4.1)], shade(hue, .15));
        const lit = i === 2 ? seg(t, .3, .45) : 0;
        for (let w = 0; w < 2; w++) V.panelY(hx + .35 + w * 1.1, oy + 4.501, 1.6, .65, .8, lit > 0 ? `rgba(242,196,90,${.35 + lit * .65})` : '#6F7B8F');
        V.panelY(hx + .9, oy + 4.502, 0, .6, 1.1, shade(hue, -.1));
        if (i === 2 && lit > 0) { V.box(hx + .7, oy + 4.6, 0, 1, .1, .9 + lit * .4, ACCENT); V.wallText(hx + .76, oy + 4.71, 1.1, 'NEW', .3, '#fff', 700); }
      }
      // the magpie swoops toward the lit house
      const sw = seg(t, .45, .8), bx = lerp(ox + .5, ox + 7.2, sw), bz = lerp(6.5, 4.6, sw) - Math.sin(sw * Math.PI) * 1.2;
      V.bird(bx, oy + 5.5, bz, clk * 10, '#1B1F2A', .75);
      V.person(ox + 6, oy + 7.6, TOPS[1], null, {});
      V.floorText('NEW TODAY', ox + 11.3, oy + 11.6, 1.35, seg(t, .5, .85), INK, 0);
    }
  };

  window.OrreryIso = { Iso, SCENES, clamp, ease, seg, lerp, PAPER, GROUND, INK, ACCENT };
})();
