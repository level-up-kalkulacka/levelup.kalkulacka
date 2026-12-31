/* Kreslicí nástroje a příroda. Světlo přichází vždy zleva shora, stín padá doprava. */
'use strict';
(function () {
  const N = window.N, K = N.K = {}, TAU = Math.PI * 2, P2 = new Map();

  /* ---------- barvy ---------- */
  const hex = s => { if (s.length === 4) s = '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3]; const n = parseInt(s.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
  const memo = new Map();
  K.mix = (a, b, t) => {
    const k = a + b + t; let r = memo.get(k);
    if (!r) { const x = hex(a), y = hex(b); r = '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); if (memo.size > 6000) memo.clear(); memo.set(k, r); }
    return r;
  };
  K.dk = (c, t) => K.mix(c, '#081426', t);
  K.lt = (c, t) => K.mix(c, '#ffffff', t);
  K.al = (c, a) => { const [r, g, b] = hex(c); return `rgba(${r},${g},${b},${a})`; };

  /* Safari umí zaoblené obdélníky až od verze 16, starším iPadům je dokreslíme obloučky. */
  if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r = 0) {
    const q = Array.isArray(r) ? r : [r], m = Math.max(0, Math.min(w, h) / 2), [a, b, c, d] = [0, 1, 2, 3].map(i => Math.min(q[i] ?? q[i - 2] ?? q[0], m));
    this.moveTo(x + a, y); this.arcTo(x + w, y, x + w, y + h, b); this.arcTo(x + w, y + h, x, y + h, c); this.arcTo(x, y + h, x, y, d); this.arcTo(x, y, x + w, y, a); this.closePath();
  };

  /* ---------- základní tvary ---------- */
  K.poly = (c, f, p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fillStyle = f; c.fill(); };
  K.path = (c, f, d) => { let p = P2.get(d); if (!p) P2.set(d, p = new Path2D(d)); c.fillStyle = f; c.fill(p); };
  K.stroke = (c, col, w, d) => { let p = P2.get(d); if (!p) P2.set(d, p = new Path2D(d)); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(p); };
  K.rect = (c, f, x, y, w, h) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
  K.rr = (c, f, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = f; c.fill(); };
  K.circ = (c, f, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = f; c.fill(); };
  K.ell = (c, f, x, y, a, b, rot) => { c.beginPath(); c.ellipse(x, y, a, b, rot || 0, 0, TAU); c.fillStyle = f; c.fill(); };
  K.line = (c, col, w, p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
  K.vg = (c, y0, y1, ...cols) => { const g = c.createLinearGradient(0, y0, 0, y1); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); return g; };
  K.hg = (c, x0, x1, ...cols) => { const g = c.createLinearGradient(x0, 0, x1, 0); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); return g; };
  K.rg = (c, x, y, r, a, b) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  K.at = (c, x, y, s, fn) => { c.save(); c.translate(x, y); if (Array.isArray(s)) c.scale(s[0], s[1]); else c.scale(s, s); fn(c); c.restore(); };
  K.text = (c, s, x, y, size, col, o = {}) => { c.font = `${o.w || 700} ${size}px "Schibsted Grotesk",system-ui,sans-serif`; c.textAlign = o.a || 'center'; c.textBaseline = o.b || 'alphabetic'; c.fillStyle = col; c.fillText(s, x, y); };

  /* ---------- hory ---------- */
  function edge(x0, y0, x1, y1, r, rough, n) {
    let p = [[x0, y0], [x1, y1]];
    for (let k = 0; k < n; k++) {
      const q = [p[0]];
      for (let i = 1; i < p.length; i++) {
        const a = p[i - 1], b = p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), o = (r() - .5) * L * rough, t = .36 + r() * .28;
        q.push([a[0] + (b[0] - a[0]) * t - (b[1] - a[1]) / L * o, a[1] + (b[1] - a[1]) * t + (b[0] - a[0]) / L * o], b);
      }
      p = q;
    }
    return p;
  }
  const flat = p => p.flat();
  /* x = levý okraj, y = základna, h = výška */
  K.mountain = (c, o) => {
    const r = N.rng(o.seed || 1), { x, y, w, h, col } = o, px = x + w * (o.peak || .36 + r() * .24), py = y - h, ro = o.rough ?? .3;
    const L = edge(x, y, px, py, r, ro, 4), R = edge(px, py, x + w, y, r, ro, 4), M = edge(px, py, px + w * (.02 + r() * .12), y, r, ro * 1.5, 4);
    const haze = o.haze || K.lt(col, .3);
    K.poly(c, K.vg(c, py, y, col, haze), flat(L.concat(R.slice(1))));
    const sh = o.shade || K.dk(col, .24);
    K.poly(c, K.vg(c, py, y, sh, K.mix(sh, haze, .55)), flat(M.concat(R.slice().reverse())));
    /* žebra */
    for (let i = 0; i < (o.ribs ?? 3); i++) { const t = .22 + r() * .5, a = L[Math.floor(L.length * t)], len = h * (.14 + r() * .22); K.poly(c, K.al(sh.startsWith('#') ? sh : '#223344', .3), [a[0], a[1], a[0] + len * .2, a[1] + len * .5, a[0] + len * .04, a[1] + len, a[0] + len * .5, a[1] + len * 1.35, a[0] + len * .34, a[1] + len * .55]); }
    if (o.snow) {
      const sy = py + h * o.snow, up = (E, rev) => { const q = E.filter(p => p[1] < sy); return rev ? q.reverse() : q; };
      const zig = (x0, x1, y0) => { const n = Math.max(3, Math.round(Math.abs(x1 - x0) / (h * .09))), q = []; for (let i = 0; i <= n; i++) q.push([x0 + (x1 - x0) * i / n, y0 + (i % 2 ? h * (.03 + r() * .1) : -h * (.02 + r() * .07))]); return q; };
      const l = up(L), rr = up(R), m = up(M);
      if (l.length > 1 && rr.length && m.length) {
        const lx = l[0], mx = m[m.length - 1], rx = rr[rr.length - 1];
        K.poly(c, o.snowCol || '#ffffff', flat(l.concat(m.slice(1), zig(mx[0], lx[0], sy))));
        K.poly(c, o.snowSh || '#c4d6e6', flat(m.concat(zig(mx[0], rx[0], sy), rr.slice().reverse())));
      }
    }
  };
  /* Souvislý hřeben pro nejvzdálenější vrstvy. */
  K.ridge = (c, o) => {
    const r = N.rng(o.seed || 3), p = [];
    for (let x = -60; x < o.L + 120; x += o.step || 90) p.push([x, o.y - o.h * (.35 + r() * .65)]);
    const q = [];
    for (let i = 1; i < p.length; i++) { const e = edge(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], r, o.rough ?? .22, 2); q.push(...e.slice(i > 1 ? 1 : 0)); }
    K.poly(c, K.vg(c, o.y - o.h, o.y1 || o.y, o.col, o.haze || K.lt(o.col, .35)), [-60, o.y1 || o.y, ...flat(q), o.L + 120, o.y1 || o.y]);
  };
  /* Měkké kopce z oblouků. */
  K.hills = (c, o) => {
    const r = N.rng(o.seed || 5); c.beginPath(); c.moveTo(-80, 940); let x = -80, y = o.y - r() * o.h; c.lineTo(x, y);
    while (x < o.L + 200) { const w = (o.w || 360) * (.7 + r() * .7), ny = o.y - r() * o.h; c.bezierCurveTo(x + w * .4, y, x + w * .6, ny, x + w, ny); x += w; y = ny; }
    c.lineTo(x, 940); c.closePath(); c.fillStyle = o.fill || K.vg(c, o.y - o.h, o.y + 160, o.col, o.haze || o.col); c.fill();
  };
  K.groundPath = (c, g, w, dy = 0, y1 = 930) => { c.beginPath(); c.moveTo(-40, y1); c.lineTo(-40, g[0][1] + dy); for (const [x, y] of g) c.lineTo(x, y + dy); c.lineTo(w + 40, g[g.length - 1][1] + dy); c.lineTo(w + 40, y1); c.closePath(); };
  /* Zem: okraj, tělo a světlý lem. */
  K.earth = (c, g, w, o) => {
    K.groundPath(c, g, w); c.fillStyle = K.vg(c, 540, 900, o.a, o.b); c.fill();
    if (o.rim) { c.save(); K.groundPath(c, g, w); c.clip(); c.beginPath(); c.moveTo(-40, g[0][1]); for (const [x, y] of g) c.lineTo(x, y); c.lineTo(w + 40, g[g.length - 1][1]); c.strokeStyle = o.rim; c.lineWidth = o.rw || 14; c.stroke(); c.restore(); }
  };
  K.water = (c, x0, x1, y0, y1, a, b) => { K.rect(c, K.vg(c, y0, y1, a, b), x0, y0, x1 - x0, y1 - y0); };
  /* Třpyt na hladině, kreslí se živě. */
  K.glint = (c, x0, x1, y0, y1, t, col, n = 26, seed = 4) => {
    const r = N.rng(seed); c.fillStyle = col;
    for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * Math.pow(r(), 1.4), w = 14 + r() * 60 * (.4 + (y - y0) / (y1 - y0)), sp = 5 + r() * 12, x = x0 + ((r() * (x1 - x0) + t * sp) % (x1 - x0)); const a = .5 + .5 * Math.sin(t * (.7 + r()) + i * 2); c.globalAlpha = a * .8; c.fillRect(x, y, w, 1.6 + r() * 1.4); }
    c.globalAlpha = 1;
  };
  K.cloud = (c, x, y, s, col, sh) => {
    K.at(c, x, y, s, () => { K.path(c, col, 'M-78 14C-96 14-100-6-80-10C-78-30-48-36-38-22C-28-46 14-46 20-20C36-34 62-24 58-6C80-8 88 14 66 14Z'); if (sh) K.path(c, sh, 'M-78 14C-90 14-96 4-90-4C-60 6 20 8 72-4C84 2 82 14 66 14Z'); });
  };
  K.stars = (c, w, h, n, t, seed = 9, y0 = -140) => {
    const r = N.rng(seed);
    for (let i = 0; i < n; i++) { const x = r() * w, y = y0 + r() * r() * (h - y0), s = .6 + r() * 1.5, tw = .55 + .45 * Math.sin(t * (.6 + r() * 1.6) + i); c.globalAlpha = tw; K.circ(c, r() > .85 ? '#ffe2b0' : '#ffffff', x, y, s); }
    c.globalAlpha = 1;
  };
  /* Polární záře: závěsy ze svislých pruhů, kreslené v malém rozlišení a vyhlazené zvětšením. */
  let au = null;
  K.aurora = (c, w, t, cols, o = {}) => {
    const y0 = o.y ?? 210, H = o.h ?? 230, A = o.a ?? .8, n = o.n || 2, qx = 6, qy = 5, HH = H + 60 + n * 34 + 110, W2 = Math.ceil((w + 40) / qx), H2 = Math.ceil(HH / qy);
    if (!au) au = document.createElement('canvas'); if (au.width !== W2 || au.height !== H2) { au.width = W2; au.height = H2; }
    const g = au.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W2, H2); g.globalCompositeOperation = 'lighter';
    for (let k = 0; k < n; k++) {
      const col = cols[k % cols.length], up = col[1] || col[0], G = g.createLinearGradient(0, 0, 0, (H + 40) / qy);
      G.addColorStop(0, K.al(up, 0)); G.addColorStop(.4, K.al(up, .24 * A)); G.addColorStop(.8, K.al(col[0], .74 * A)); G.addColorStop(.9, K.al(col[0], .5 * A)); G.addColorStop(1, K.al(col[0], 0)); g.fillStyle = G;
      for (let x = 0; x < W2; x++) {
        const u = x / W2 * 5 + k * 1.7, y = 55 + Math.sin(u * 1.3 + t * .22 + k) * 34 + Math.sin(u * 2.9 - t * .16) * 15 + k * 34;
        g.globalAlpha = .3 + .7 * Math.pow(Math.abs(Math.sin(u * 3.1 + t * .34 + Math.sin(u * 9 + t * .2))), .7) * (.82 + .18 * Math.sin(u * 47 + t * .5));
        g.setTransform(1, 0, 0, 1, 0, y / qy); g.fillRect(x, 0, 1, (H + 40) / qy);
      }
    }
    c.save(); c.globalCompositeOperation = 'lighter'; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(au, 0, 0, W2, H2, -20, y0 - H - 55, W2 * qx, H2 * qy); c.restore();
  };
  K.snowfall = (c, w, h, t, n = 90, col = '#ffffff', wind = 18) => {
    const r = N.rng(21); c.fillStyle = col;
    for (let i = 0; i < n; i++) { const z = .4 + r() * .8, x = ((r() * w + t * wind * z + Math.sin(t * .8 + i) * 12) % (w + 20) + w + 20) % (w + 20) - 10, y = (r() * h + t * 46 * z) % (h + 20) - 10; c.globalAlpha = .35 + z * .5; c.beginPath(); c.arc(x, y, 1 + z * 1.7, 0, TAU); c.fill(); }
    c.globalAlpha = 1;
  };
  K.rain = (c, w, h, t, n = 110, col = '#e6f0f4') => {
    const r = N.rng(31); c.strokeStyle = col; c.lineWidth = 1.3; c.globalAlpha = .4; c.beginPath();
    for (let i = 0; i < n; i++) { const z = .6 + r() * .6, y = (r() * h + t * 760 * z) % (h + 60) - 40, x = ((r() * w - t * 110 * z) % (w + 40) + w + 40) % (w + 40) - 20; c.moveTo(x, y); c.lineTo(x - 4 * z, y + 24 * z); }
    c.stroke(); c.globalAlpha = 1;
  };

  /* ---------- stromy a drobnosti ---------- */
  K.spruce = (c, x, y, h, col = '#2f5d4a', sn) => {
    K.at(c, x, y, h / 100, () => {
      K.rect(c, '#4a372c', -2.6, -14, 5.2, 14);
      const dk = K.dk(col, .28);
      K.path(c, col, 'M0-100L9-76L5-77L16-55L9-57L23-32L13-35L28-9L0-13L-28-9L-13-35L-23-32L-9-57L-16-55L-5-77L-9-76Z');
      K.path(c, dk, 'M0-100L9-76L5-77L16-55L9-57L23-32L13-35L28-9L0-13L4-34L0-50L4-70Z');
      if (sn) K.path(c, sn, 'M0-100L9-76L2-80L-2-74L-9-76ZM-12-56L-4-62L6-60L16-55L4-52L-4-54ZM-18-33L-8-40L6-37L23-32L6-29L-6-31ZM-22-10L-10-19L8-15L28-9L6-7Z');
    });
  };
  K.pine = (c, x, y, h, col = '#3b6a50') => {
    K.at(c, x, y, h / 100, () => {
      K.path(c, '#7a4e36', 'M-3 0L-1.4-70L2.4-70L4 0Z'); K.path(c, '#5c3a2a', 'M1 0L1-70L2.4-70L4 0Z');
      K.line(c, '#7a4e36', 2, [0, -48, 16, -60]); K.line(c, '#7a4e36', 2, [0, -56, -15, -66]);
      for (const [a, b, r1, r2] of [[-15, -68, 15, 8], [17, -63, 14, 7], [1, -78, 21, 11], [-3, -90, 13, 8]]) { K.ell(c, col, a, b, r1, r2); K.ell(c, K.dk(col, .25), a + 3, b + 3, r1 * .8, r2 * .55); }
    });
  };
  K.birch = (c, x, y, h, leaf = '#7fae4f', bare) => {
    K.at(c, x, y, h / 100, () => {
      K.path(c, '#f1eee6', 'M-3 0C-2-30-3-60 1-92L3-92C2-60 4-30 4 0Z'); K.path(c, '#cfcabd', 'M1 0C1-30 1-60 2-92L3-92C2-60 4-30 4 0Z');
      for (const q of [-12, -25, -37, -52, -64]) K.rect(c, '#33302c', -2, q, 3.4, 1.5);
      K.line(c, '#e0dccf', 1.6, [1, -44, 16, -64]); K.line(c, '#e0dccf', 1.6, [1, -52, -15, -72]);
      if (bare) { for (const [a, b, d, e] of [[16, -64, 26, -76], [16, -64, 18, -80], [-15, -72, -24, -84], [-15, -72, -12, -88], [2, -84, 10, -100], [2, -84, -6, -102]]) K.line(c, '#b9b2a4', 1, [a, b, d, e]); return; }
      const dk = K.dk(leaf, .2);
      for (const [a, b, r] of [[-15, -72, 15], [16, -68, 14], [2, -90, 17], [-6, -58, 11], [10, -82, 13]]) K.circ(c, leaf, a, b, r);
      for (const [a, b, r] of [[18, -64, 9], [8, -82, 10], [-11, -66, 8]]) K.circ(c, dk, a, b, r);
      for (const [a, b] of [[-18, -78], [-2, -96], [12, -74]]) K.circ(c, K.lt(leaf, .25), a, b, 4.5);
    });
  };
  K.bush = (c, x, y, s, col = '#5f8b47') => { K.at(c, x, y, s, () => { K.circ(c, col, -12, -9, 12); K.circ(c, col, 6, -13, 15); K.circ(c, K.dk(col, .2), 16, -7, 10); K.circ(c, K.lt(col, .18), 0, -18, 6); K.rect(c, col, -22, -8, 46, 8); }); };
  K.rock = (c, x, y, s, col = '#6f7b84', sn) => { K.at(c, x, y, s, () => { K.path(c, col, 'M-34 2L-28-16L-12-28L10-26L26-12L34 2Z'); K.path(c, K.dk(col, .24), 'M10-26L26-12L34 2L6 2L2-12Z'); K.path(c, sn || K.lt(col, .2), 'M-28-16L-12-28L10-26L2-19L-14-19Z'); }); };
  K.tuft = (c, x, y, s, col = '#5b8a45') => { K.at(c, x, y, s, () => K.path(c, col, 'M-9 0C-9-6-12-10-14-13C-8-11-6-7-5-2C-5-9-4-14-1-19C1-13 1-7 2-2C4-8 7-12 11-14C8-9 7-5 7 0Z')); };
  K.flower = (c, x, y, col, s = 1) => { K.line(c, '#4d7a3c', 1.4 * s, [x, y, x, y - 9 * s]); K.circ(c, col, x, y - 11 * s, 3.1 * s); K.circ(c, '#ffe9a8', x, y - 11 * s, 1.1 * s); };
  K.fence = (c, x0, x1, y, col = '#8a6a4b', gap = 46) => { for (let x = x0; x <= x1; x += gap) K.rect(c, col, x, y - 40, 6, 42); K.rect(c, col, x0 - 6, y - 34, x1 - x0 + 16, 5); K.rect(c, K.dk(col, .2), x0 - 6, y - 18, x1 - x0 + 16, 5); };
  K.scatter = (seed, x0, x1, gap, fn) => { const r = N.rng(seed); for (let x = x0; x < x1; x += gap * (.5 + r())) fn(x, r); };

  /* ---------- vlajka a zvířata, živé ---------- */
  K.flagNo = (c, x, y, w, t, pole = 110) => {
    if (pole) { K.rect(c, '#f4f4f2', x - 2.4, y, 4.8, pole); K.circ(c, '#e8b84a', x, y - 3, 4.4); }
    const h = w * 16 / 22, n = 16, sl = w / n, wy = i => Math.sin(i * .5 - t * 4.2) * (i / n) * w * .055;
    const band = (col, a0, a1, b0, b1) => { c.fillStyle = col; for (let i = 0; i < n; i++) { const u0 = i / n * 22, u1 = (i + 1) / n * 22, s = Math.max(u0, a0), e = Math.min(u1, a1); if (e <= s) continue; const xs = x + s / 22 * w, xe = x + e / 22 * w, y0 = y + wy(i), y1 = y + wy(i + 1), f = (q, y) => y + q / 16 * h; c.beginPath(); c.moveTo(xs, f(b0, y0)); c.lineTo(xe + .6, f(b0, y1)); c.lineTo(xe + .6, f(b1, y1)); c.lineTo(xs, f(b1, y0)); c.fill(); } };
    band('#ba0c2f', 0, 22, 0, 16); band('#ffffff', 6, 10, 0, 16); band('#ffffff', 0, 22, 6, 10); band('#00205b', 7, 9, 0, 16); band('#00205b', 0, 22, 7, 9);
    for (let i = 0; i < n; i++) { const a = Math.sin(i * .5 - t * 4.2 + 1.2); if (a > .35) { c.globalAlpha = (a - .35) * .22; K.rect(c, '#001030', x + i * sl, y + wy(i), sl + .5, h); } } c.globalAlpha = 1;
  };
  K.raven = (c, x, y, s, t, fly, dir = 1, col = '#141c2b') => {
    K.at(c, x, y, [s * dir, s], () => {
      const hi = '#3d5072';
      if (fly) {
        const f = Math.sin(t * 9) * 26;
        K.path(c, col, 'M-26 2C-12-10 12-10 24-3L36-1L24 4C10 10-8 8-20 6L-42 11L-34 2Z');
        c.beginPath(); c.moveTo(-10, -4); c.quadraticCurveTo(-8, -20 - f * .6, -28, -34 - f); c.lineTo(-14, -26 - f * .8); c.lineTo(-8, -36 - f); c.lineTo(0, -24 - f * .7); c.lineTo(8, -30 - f * .8); c.quadraticCurveTo(12, -14, 12, -4); c.closePath(); c.fillStyle = hi; c.fill();
        K.circ(c, '#fff', 25, -3, 1.9); K.circ(c, '#000', 25.6, -3, 1);
      } else {
        const b = Math.sin(t * 2.2) * 1.2;
        K.line(c, '#2a2f3a', 2.2, [-3, -8, -4, 0, -9, 0]); K.line(c, '#2a2f3a', 2.2, [5, -8, 5, 0, 10, 0]);
        K.path(c, col, 'M-34-4L-18-20C-14-34 2-40 10-36C14-44 28-44 30-36L42-32L30-29C28-16 14-6 0-6C-10-6-18-8-24-6Z');
        K.path(c, hi, 'M-28-6L-12-24C-4-30 8-26 8-18C2-12-10-10-18-9Z');
        K.circ(c, '#fff', 25, -37 + b * .2, 2.4); K.circ(c, '#000', 25.8, -37 + b * .2, 1.3);
      }
    });
  };
  K.gull = (c, x, y, s, t, col = '#ffffff') => { const f = Math.sin(t * 5 + x * .01) * 7; c.beginPath(); c.moveTo(x - 18 * s, y - f * s); c.quadraticCurveTo(x - 8 * s, y - 8 * s, x, y); c.quadraticCurveTo(x + 8 * s, y - 8 * s, x + 18 * s, y - f * s); c.quadraticCurveTo(x + 8 * s, y - 3 * s, x, y + 4 * s); c.quadraticCurveTo(x - 8 * s, y - 3 * s, x - 18 * s, y - f * s); c.fillStyle = col; c.fill(); };
  K.reindeer = (c, x, y, s, t, dir = 1, col = '#8c7a68') => {
    K.at(c, x, y, [s * dir, s], () => {
      const dk = K.dk(col, .3), n = Math.sin(t * .8 + x) * 2;
      for (const q of [-26, -18, 18, 25]) K.path(c, q === -18 || q === 18 ? dk : col, `M${q - 3}-34L${q - 1.6} 0L${q + 3.6} 0L${q + 4}-34Z`);
      K.path(c, col, 'M-34-52C-20-62 14-60 26-56C34-50 32-34 26-30C8-24-20-24-32-30C-40-36-40-46-34-52Z'); K.path(c, '#d9cdbd', 'M-32-30C-10-24 10-25 26-30C10-36-16-36-32-30Z');
      K.path(c, '#e5dccd', 'M18-56L38-78L48-74L34-40C28-38 22-42 20-46Z'); K.at(c, 0, n, 1, () => {
        K.path(c, col, 'M34-84C42-90 52-86 60-76C62-70 56-68 50-70L40-68Z'); K.circ(c, '#1c1a18', 60, -74, 2.6); K.circ(c, '#1c1a18', 47, -80, 1.7);
        K.stroke(c, '#c9b896', 2.8, 'M40-86C34-104 40-116 54-124M37-100L50-106M42-114L36-126M44-86C46-98 58-104 66-104M54-124L62-122M54-124L52-134');
      });
    });
  };
  K.goat = (c, x, y, s, t, dir = 1, col = '#e9e4d8') => {
    K.at(c, x, y, [s * dir, s], () => {
      const dk = K.dk(col, .22), n = Math.sin(t * 1.3 + x) * 1.6;
      for (const q of [-20, -13, 12, 19]) K.path(c, q === -13 || q === 12 ? dk : col, `M${q - 2.6}-26L${q - 1.8} 0L${q + 2.6} 0L${q + 3}-26Z`);
      K.path(c, col, 'M-26-40C-14-48 10-46 20-44C28-38 26-26 20-22C4-18-16-18-24-22C-32-28-32-36-26-40Z');
      K.at(c, 0, n, 1, () => { K.path(c, col, 'M16-44L26-62L40-58L48-50L42-46L34-46L24-32Z'); K.path(c, dk, 'M36-46L42-46L38-34Z'); K.stroke(c, '#8d7b5f', 3.4, 'M28-61C24-74 12-76 6-70'); K.circ(c, '#1c1a18', 36, -55, 1.6); });
    });
  };
})();
