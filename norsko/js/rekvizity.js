/* Rekvizity I: mýty, vikingové, středověk, válka, sever. Základna každé věci je v bodě [x, y]. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  const planks = (c, col, x0, x1, y0, y1, gap, w = 1.2) => { c.fillStyle = col; for (let x = x0; x < x1; x += gap) c.fillRect(x, y0, w, y1 - y0); };
  const rows = (c, col, x0, x1, y0, y1, gap, h = 1.2) => { c.fillStyle = col; for (let y = y0; y < y1; y += gap) c.fillRect(x0, y, x1 - x0, h); };
  K.planks = planks; K.rows = rows;
  /* Okno s rámem a odleskem. */
  K.win = (c, x, y, w, h, o = {}) => {
    const f = o.f || '#ffffff', g = o.g || '#2c4358';
    if (o.sill !== 0) K.rect(c, K.dk(f, .28), x - 3, y + h + 2, w + 6, 2.4);
    K.rect(c, f, x - 2.4, y - 2.4, w + 4.8, h + 4.8); K.rect(c, g, x, y, w, h);
    K.poly(c, K.lt(g, o.lit ? .1 : .22), [x, y, x + w * .55, y, x, y + h * .6]);
    if (o.nx !== 0) for (let i = 1; i < (o.nx || 2); i++) K.rect(c, f, x + w * i / (o.nx || 2) - .7, y, 1.4, h);
    if (o.ny !== 0) for (let i = 1; i < (o.ny || 2); i++) K.rect(c, f, x, y + h * i / (o.ny || 2) - .7, w, 1.4);
  };
  /* Dům se štítem k divákovi. */
  K.gable = (c, x, y, w, h, rh, o = {}) => {
    const wall = o.wall || '#b3392f', roof = o.roof || '#3a3f4a', tr = o.trim || '#ffffff', dk = K.dk(wall, .22);
    K.poly(c, wall, [x, y, x, y - h, x + w / 2, y - h - rh, x + w, y - h, x + w, y]);
    K.poly(c, dk, [x + w * .82, y, x + w * .82, y - h - rh * .36, x + w, y - h, x + w, y]);
    c.save(); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.lineTo(x + w / 2, y - h - rh); c.lineTo(x + w, y - h); c.lineTo(x + w, y); c.clip();
    if (o.planks !== 0) planks(c, K.al('#0a1420', .13), x + 6, x + w, y - h - rh, y, o.planks || 9);
    c.restore();
    if (o.grass) { K.poly(c, '#6f8f48', [x - 12, y - h + 6, x + w / 2, y - h - rh - 14, x + w + 12, y - h + 6, x + w + 6, y - h + 14, x + w / 2, y - h - rh + 2, x - 6, y - h + 14]); for (let i = 0; i <= 10; i++) { const t = i / 10, gx = x - 10 + (w + 20) * t, gy = y - h + 4 - (rh + 16) * (1 - Math.abs(2 * t - 1)); K.tuft(c, gx, gy + 2, .55, i % 2 ? '#7fa053' : '#5e7d3d'); } }
    else K.poly(c, roof, [x - 9, y - h + 7, x + w / 2, y - h - rh - 8, x + w + 9, y - h + 7, x + w + 5, y - h + 12, x + w / 2, y - h - rh + 1, x - 5, y - h + 12]);
    if (o.trim !== 0) K.poly(c, tr, [x - 5, y - h + 12, x + w / 2, y - h - rh + 1, x + w + 5, y - h + 12, x + w + 1, y - h + 15, x + w / 2, y - h - rh + 6, x - 1, y - h + 15]);
    const nx = o.nx ?? 2, ny = o.ny ?? 2, ww = o.ww || w * .16, wh = o.wh || Math.min(h / ny * .5, ww * 1.4), sx = w / nx;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { if (o.door && j === ny - 1 && i === (o.di ?? 0)) continue; K.win(c, x + sx * (i + .5) - ww / 2, y - h + h / ny * (j + .5) - wh / 2, ww, wh, { f: tr, g: o.glass || '#2c4358' }); }
    if (o.attic) K.win(c, x + w / 2 - ww * .42, y - h - rh * .48, ww * .84, wh * .86, { f: tr, g: o.glass });
    if (o.door) { const dx = x + sx * ((o.di ?? 0) + .5); K.rect(c, tr, dx - 14, y - 53, 28, 53); K.rect(c, o.door, dx - 11, y - 50, 22, 50); K.rect(c, K.dk(o.door, .3), dx - 11, y - 28, 22, 2); K.circ(c, '#e8c46a', dx + 7, y - 24, 1.8); }
  };
  /* Dům okapem k divákovi. */
  K.house = (c, x, y, w, h, rh, o = {}) => {
    const wall = o.wall || '#f2efe8', roof = o.roof || '#a4452f', tr = o.trim || '#ffffff', in_ = o.in ?? w * .06;
    K.rect(c, wall, x, y - h, w, h); if (o.planks !== 0) rows(c, K.al('#0a1420', .09), x, x + w, y - h + 6, y, o.planks || 8);
    K.rect(c, K.al('#0a1428', .16), x, y - h, w, 6);
    K.poly(c, roof, [x - 10, y - h + 3, x + in_, y - h - rh, x + w - in_, y - h - rh, x + w + 10, y - h + 3]);
    c.save(); c.beginPath(); c.moveTo(x - 10, y - h + 3); c.lineTo(x + in_, y - h - rh); c.lineTo(x + w - in_, y - h - rh); c.lineTo(x + w + 10, y - h + 3); c.clip(); rows(c, K.al('#0a1420', .14), x - 10, x + w + 10, y - h - rh, y - h + 3, 7); K.poly(c, K.al('#ffffff', .12), [x - 10, y - h + 3, x + in_, y - h - rh, x + w * .4, y - h - rh, x + w * .3, y - h + 3]); c.restore();
    if (o.grass) for (let i = 0; i <= w / 14; i++) K.tuft(c, x + in_ + (w - 2 * in_) * i / (w / 14), y - h - rh + 2, .6, i % 2 ? '#7fa053' : '#5e7d3d');
    if (o.chim) { K.rect(c, '#8c5140', x + w * o.chim, y - h - rh - 20, 16, 30); K.rect(c, '#6e3d30', x + w * o.chim + 9, y - h - rh - 20, 7, 30); K.rect(c, '#5a3228', x + w * o.chim - 2, y - h - rh - 23, 20, 5); }
    const nx = o.nx || 3, ny = o.ny || 1, ww = o.ww || 20, wh = o.wh || 28;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { if (o.door && j === ny - 1 && i === (o.di ?? 1)) continue; K.win(c, x + w * (i + .5) / nx - ww / 2, y - h + h * (j + .5) / ny - wh / 2, ww, wh, { f: tr, g: o.glass, nx: 2, ny: 3 }); }
    if (o.door) { const dx = x + w * ((o.di ?? 1) + .5) / nx; K.rect(c, tr, dx - 15, y - 58, 30, 58); K.rect(c, o.door, dx - 11, y - 54, 22, 54); K.rect(c, K.lt(o.door, .3), dx - 7, y - 48, 14, 16); K.circ(c, '#e8c46a', dx + 7, y - 25, 1.8); }
  };

  /* ---------- Ásgard ---------- */
  K.hall = (c, x, y, s) => K.at(c, x, y, s, () => {
    /* zlatá síň se štíty na střeše */
    K.rect(c, '#b67a22', -300, -150, 600, 150); K.rect(c, '#8f5b16', 120, -150, 180, 150);
    for (let i = -7; i <= 7; i++) { const px = i * 41; K.rect(c, '#e9b349', px - 8, -152, 16, 152); K.rect(c, '#a96d1b', px + 3, -152, 5, 152); K.rect(c, '#f7d584', px - 11, -160, 22, 9); K.rect(c, '#f7d584', px - 11, -9, 22, 9); }
    K.path(c, '#d79a30', 'M-346-150L-244-336C-120-356 120-356 244-336L346-150Z'); K.path(c, '#a96d1b', 'M60-352C140-350 200-344 244-336L346-150L170-150Z');
    c.save(); c.beginPath(); c.moveTo(-346, -150); c.lineTo(-244, -336); c.quadraticCurveTo(0, -364, 244, -336); c.lineTo(346, -150); c.clip();
    for (let r = 0; r < 5; r++) for (let i = -9; i <= 9; i++) { const sx = i * 38 + (r % 2 ? 19 : 0), sy = -170 - r * 39; K.circ(c, r % 2 ? '#c8d3dd' : '#f2c766', sx, sy, 16); K.circ(c, 'rgba(60,30,0,.28)', sx + 3, sy + 3, 14); K.circ(c, r % 2 ? '#dbe4ec' : '#f8db92', sx - 1, sy - 1, 11.5); K.circ(c, '#8a5a1c', sx - 1, sy - 1, 3.4); }
    c.restore();
    K.path(c, '#f7d584', 'M-352-146L-244-340L-232-338L-338-146ZM352-146L244-340L232-338L338-146Z'); K.stroke(c, '#f7d584', 8, 'M-246-338C-262-366-258-392-232-400C-222-402-214-396-216-388M246-338C262-366 258-392 232-400C222-402 214-396 216-388');
    K.path(c, '#f7d584', 'M-62 0L-62-112C-62-150 62-150 62-112L62 0L46 0L46-108C46-132-46-132-46-108L-46 0Z'); K.path(c, K.vg(c, -130, 0, '#fff0c2', '#f2a83c'), 'M-46 0L-46-108C-46-132 46-132 46-108L46 0Z'); K.path(c, 'rgba(120,60,0,.35)', 'M0-126C30-126 46-122 46-108L46 0L0 0Z');
  });
  K.pillar = (c, x, y, h, w = 34, col = '#e2ab45') => { K.rect(c, col, x - w / 2, y - h, w, h); K.rect(c, K.dk(col, .28), x + w * .12, y - h, w * .38, h); K.rect(c, K.lt(col, .4), x - w / 2, y - h, w * .14, h); K.rect(c, K.lt(col, .25), x - w * .72, y - h - 12, w * 1.44, 14); K.rect(c, K.lt(col, .25), x - w * .72, y - 12, w * 1.44, 12); for (let q = y - h + 40; q < y - 30; q += 54) K.stroke2(c, K.dk(col, .34), x, q); };
  K.stroke2 = (c, col, x, y) => { c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x, y - 9); c.lineTo(x + 9, y); c.lineTo(x, y + 9); c.closePath(); c.moveTo(x - 5, y - 13); c.lineTo(x + 5, y - 13); c.stroke(); };
  K.trunk = (c, x, y, s, col = '#5a4638', o = {}) => K.at(c, x, y, s, () => {
    /* Yggdrasil: kmen, kořeny a koruna */
    const dk = K.dk(col, .32), lt = K.lt(col, .16);
    if (o.crown) for (const [a, b, r, k] of [[-330, -640, 170, .2], [330, -650, 180, .2], [-150, -760, 190, .1], [160, -770, 190, .1], [0, -850, 180, 0], [-430, -520, 110, .25], [440, -530, 120, .25]]) { K.circ(c, K.dk(o.crown, k), a, b, r); K.circ(c, K.al(K.lt(o.crown, .25), .5), a - r * .28, b - r * .3, r * .55); }
    K.path(c, col, 'M-84 6C-60-120-74-260-120-380C-160-470-250-540-340-590L-320-606C-220-560-140-520-84-440C-90-540-120-640-170-730L-146-738C-90-650-56-560-40-470C-30-560-20-680-20-800L14-800C16-680 24-570 40-470C70-560 110-640 170-720L190-706C140-620 100-520 92-430C150-510 240-560 330-600L344-580C250-530 160-450 122-360C80-250 74-120 104 6Z');
    K.path(c, dk, 'M20 6C40-120 34-260 40-470C70-560 110-640 170-720L190-706C140-620 100-520 92-430C150-510 240-560 330-600L344-580C250-530 160-450 122-360C80-250 74-120 104 6Z');
    K.stroke(c, dk, 5, 'M-50 0C-34-120-40-260-70-380M-14-20C0-160-6-300-14-440M-58-240C-64-300-84-350-104-392'); K.stroke(c, lt, 4, 'M-70-10C-48-120-60-250-96-360');
    K.path(c, col, 'M-84 6C-130-30-220-20-330 26L-330 40L110 40L330 34C250-16 160-34 104 6Z'); K.path(c, dk, 'M-84 6C-130-10-220 4-330 40L330 40C230 8 160-6 104 10C60 24-30 24-84 6Z');
  });
  K.well = (c, x, y, s) => K.at(c, x, y, s, () => { K.ell(c, '#59636f', 0, -8, 86, 22); for (let i = -4; i <= 4; i++) { K.rr(c, i % 2 ? '#7a8792' : '#8b98a3', i * 19 - 9, -34 + Math.abs(i) * 1.6, 18, 32, 4); } K.ell(c, '#96a4af', 0, -36, 84, 19); K.ell(c, '#0f4f66', 0, -36, 68, 13.4); K.ell(c, '#3fb7c8', -12, -38, 34, 5); });
  K.squirrel = (c, x, y, s, t, fly, dir = 1) => K.at(c, x, y, [s * dir, s], () => { const w = Math.sin(t * 3) * 3; K.path(c, '#a8481f', `M-12-4C-40-6-46-44-24-54C-14-58-8-48-16-42C-26-34-20-18-6-14Z`); K.path(c, '#d2662f', 'M-12 0C-16-18-8-34 8-36C20-34 20-10 14 0Z'); K.path(c, '#f4d9bd', 'M6 0C2-12 6-26 14-28C20-20 18-8 14 0Z'); K.at(c, 0, w * .3, 1, () => { K.path(c, '#d2662f', 'M2-36C0-50 14-56 24-48C32-44 32-36 24-34C16-32 6-30 2-36Z'); K.path(c, '#a8481f', 'M6-50L4-62L13-53ZM14-54L16-64L21-52Z'); K.circ(c, '#1c1410', 22, -44, 2); K.circ(c, '#1c1410', 30, -40, 1.8); }); K.path(c, '#d2662f', 'M8-24L24-22L24-17L8-16Z'); K.ell(c, '#7a4a24', 27, -20, 5, 6.4); });

  /* ---------- vikingové ---------- */
  K.longhouse = (c, x, y, s) => K.at(c, x, y, s, () => {
    K.path(c, '#7d5a3a', 'M-250 0L-250-66C-140-100 140-100 250-66L250 0Z'); planks(c, '#5f4229', -246, 250, -96, 0, 13, 2); K.path(c, 'rgba(20,12,6,.35)', 'M90 0L90-94C150-90 210-80 250-66L250 0Z');
    K.path(c, '#8f8a4c', 'M-300-50C-220-176-120-196 0-196C120-196 220-176 300-50C200-92-200-92-300-50Z'); K.path(c, '#6c6a37', 'M40-196C140-192 226-168 300-50C250-72 170-84 90-88Z');
    K.stroke(c, '#76733d', 3, 'M-210-120C-120-150 120-150 210-120M-250-88C-140-116 140-116 250-88'); K.path(c, '#5a3d26', 'M-306-46C-226-172-120-206 0-206C120-206 226-172 306-46L292-48C214-166 116-194 0-194C-116-194-214-166-292-48Z');
    K.stroke(c, '#5a3d26', 8, 'M-250-140L-268-196M-262-150L-228-192M250-140L268-196M262-150L228-192');
    K.rr(c, '#4a3220', -30, -84, 60, 84, [22, 22, 0, 0]); K.rr(c, '#2a1b10', -22, -76, 44, 76, [18, 18, 0, 0]); K.stroke(c, '#c99a52', 2.4, 'M-26-10C-32-30-20-40-28-58C-32-68-20-78-12-80M26-10C32-30 20-40 28-58C32-68 20-78 12-80');
  });
  K.vikingShip = (c, x, y, s, t, o = {}) => K.at(c, x, y, s, () => {
    const sway = Math.sin(t * 1.1) * .012; c.rotate(sway);
    if (o.sail !== 0) {
      K.rect(c, '#6b4a2e', -5, -330, 10, 320); K.rect(c, '#4e3520', 1, -330, 4, 320); K.line(c, '#6b4a2e', 6, [-128, -300, 128, -300]);
      const b = 14 + Math.sin(t * 1.4) * 5; c.save(); c.beginPath(); c.moveTo(-122, -298); c.lineTo(122, -298); c.quadraticCurveTo(122 + b * 1.6, -200, 112 + b, -112); c.quadraticCurveTo(0 + b, -92, -112 + b * .6, -112); c.quadraticCurveTo(-118 + b, -200, -122, -298); c.clip();
      for (let i = 0; i < 8; i++) K.rect(c, i % 2 ? '#f3ead6' : (o.col || '#b8322b'), -130 + i * 34, -300, 35, 220); K.poly(c, 'rgba(40,10,10,.16)', [40, -300, 180, -300, 180, -80, 70, -80]); K.poly(c, 'rgba(255,255,255,.12)', [-130, -300, -80, -300, -60, -80, -130, -80]); c.restore();
      K.line(c, 'rgba(60,45,30,.7)', 1.4, [0, -326, -230, -78]); K.line(c, 'rgba(60,45,30,.7)', 1.4, [0, -326, 230, -78]);
    }
    K.path(c, '#7a4f2d', 'M-262-112C-244-40-170 12 0 14C170 12 244-40 262-112C240-74 170-56 0-54C-170-56-240-74-262-112Z'); K.path(c, '#5a381e', 'M-236-62C-190-8-110 14 0 14C110 14 190-8 236-62C180-18 110-6 0-6C-110-6-180-18-236-62Z');
    K.stroke(c, '#4a2d17', 2, 'M-248-84C-200-34-110-22 0-22C110-22 200-34 248-84M-254-98C-210-56-110-38 0-38C110-38 210-56 254-98'); K.stroke(c, '#a2703f', 5, 'M-262-112C-240-74-170-56 0-54C170-56 240-74 262-112');
    /* hlava draka a stočená záď */
    K.stroke(c, '#7a4f2d', 15, 'M256-100C276-140 268-176 280-196'); K.path(c, '#7a4f2d', 'M268-190C268-214 290-222 304-214L326-206L318-198L330-192C316-186 300-184 290-182Z'); K.circ(c, '#f2c230', 298, -205, 3.4); K.path(c, '#b8322b', 'M322-198L338-202L332-196L340-190Z'); K.stroke(c, '#c99a52', 3, 'M262-110C274-140 266-170 276-192M274-216L262-228M282-218L278-234');
    K.stroke(c, '#7a4f2d', 13, 'M-256-100C-280-140-280-180-262-196C-248-206-236-192-246-184'); K.stroke(c, '#c99a52', 3, 'M-262-110C-280-144-278-178-262-190');
    if (o.shields !== 0) { const cs = ['#c8102e', '#f3ead6', '#1f4fb8', '#e2ab45']; for (let i = -5; i <= 5; i++) { const yy = -52 - Math.pow(Math.abs(i) / 5.4, 2.4) * 22, cx = i * 37; K.circ(c, '#3d2817', cx, yy, 17.4); K.circ(c, cs[(i + 8) % 4], cx, yy, 15); K.path(c, K.al('#1a0f08', .2), `M${cx} ${yy}L${cx + 15} ${yy}A15 15 0 0 1 ${cx} ${yy + 15}Z`); K.circ(c, '#c3ccd4', cx, yy, 5); } }
    if (o.oars) for (let i = -4; i <= 4; i++) { const a = Math.sin(o.oars) * 26; K.line(c, '#a2703f', 4, [i * 40, -34, i * 40 - 34 + a, 36 - Math.abs(a) * .3]); }
  });
  K.runestone = (c, x, y, s, col = '#8d979f') => K.at(c, x, y, s, () => { K.path(c, col, 'M-34 4C-42-50-34-108-6-122C24-126 38-70 34 4Z'); K.path(c, K.dk(col, .22), 'M6-121C28-112 38-60 34 4L14 4C22-50 18-96 6-121Z'); K.stroke(c, '#a83226', 3, 'M-22-6C-28-50-22-92-4-104C14-104 22-60 20-6'); for (const [a, b] of [[-14, -80], [-14, -56], [-14, -32], [3, -84], [5, -58], [5, -32]]) K.stroke(c, '#a83226', 2.4, `M${a} ${b}L${a} ${b + 17}M${a} ${b + 4}L${a + 7} ${b + 9}`); });
  K.shipyard = (c, x, y, s) => K.at(c, x, y, s, () => { K.path(c, '#a9793f', 'M-210-40C-190 0-130 26 0 28C130 26 190 0 210-40L226-80L214-40C190-4 130 10 0 10C-130 10-190-4-214-40L-226-80Z'); K.stroke(c, '#7d5528', 5, 'M-200-30C-130 14 130 14 200-30'); for (let i = -4; i <= 4; i++) { const h = 64 - i * i * 1.8; K.stroke(c, '#8f6331', 7, `M${i * 40} 18C${i * 40 + 8 * Math.sign(i)} ${-h * .5} ${i * 40 + 14 * Math.sign(i)} ${-h * .8} ${i * 40 + 16 * Math.sign(i)} ${-h}`); } for (const q of [-150, 0, 150]) { K.rect(c, '#5f4229', q - 6, 10, 12, 34); K.rect(c, '#5f4229', q - 28, 38, 56, 8); } });

  /* ---------- středověk a 19. století ---------- */
  K.stave = (c, x, y, s) => K.at(c, x, y, s, () => {
    const w = '#5b3d28', r = '#3c2a20', l = '#8a6242', d = '#2a1c14';
    const roof = (cx, yb, hw, h, over = 14) => { K.path(c, r, `M${cx - hw - over} ${yb}L${cx - hw * .16} ${yb - h}L${cx + hw * .16} ${yb - h}L${cx + hw + over} ${yb}Z`); K.path(c, d, `M${cx + hw * .1} ${yb - h}L${cx + hw * .16} ${yb - h}L${cx + hw + over} ${yb}L${cx + hw * .5} ${yb}Z`); c.save(); c.beginPath(); c.moveTo(cx - hw - over, yb); c.lineTo(cx - hw * .16, yb - h); c.lineTo(cx + hw * .16, yb - h); c.lineTo(cx + hw + over, yb); c.clip(); for (let q = 0; q < h; q += 9) for (let i = -hw - over; i < hw + over; i += 13) { K.rect(c, 'rgba(150,105,70,.28)', cx + i + (q / 9 % 2) * 6.5, yb - q - 2, 9, 1.8); } c.restore(); K.line(c, l, 3, [cx - hw - over, yb, cx - hw * .16, yb - h]); K.line(c, l, 3, [cx + hw + over, yb, cx + hw * .16, yb - h]); };
    K.rect(c, '#7c8790', -156, -14, 312, 16); K.rect(c, w, -140, -84, 280, 72); planks(c, d, -140, 140, -84, -12, 14, 1.6); for (let i = -4; i <= 4; i++) { K.path(c, d, `M${i * 30 - 9}-44L${i * 30 - 9}-62A9 9 0 0 1 ${i * 30 + 9}-62L${i * 30 + 9}-44Z`); }
    roof(0, -80, 146, 56); K.rect(c, w, -92, -166, 184, 36); planks(c, d, -92, 92, -166, -130, 12, 1.5); roof(0, -160, 96, 86, 16); K.rect(c, w, -48, -254, 96, 22); roof(0, -240, 50, 58, 12); K.rect(c, w, -26, -318, 52, 26); planks(c, d, -26, 26, -318, -292, 8, 1.4); roof(0, -314, 28, 44, 10); K.rect(c, w, -12, -372, 24, 18); K.path(c, r, 'M-20-366L0-452L20-366Z'); K.path(c, d, 'M4-436L0-452L20-366L8-366Z');
    for (const [a, b, q] of [[-104, -168, -1], [104, -168, 1], [-58, -246, -1], [58, -246, 1], [-34, -320, -1], [34, -320, 1]]) K.stroke(c, l, 3.4, `M${a} ${b}C${a + q * 9} ${b - 12} ${a + q * 14} ${b - 22} ${a + q * 6} ${b - 30}C${a + q * 16} ${b - 32} ${a + q * 22} ${b - 28} ${a + q * 26} ${b - 24}`);
    K.path(c, '#2a1c14', 'M-24-12L-24-58C-24-84 24-84 24-58L24-12Z'); K.stroke(c, l, 3.4, 'M-24-12L-24-58C-24-84 24-84 24-58L24-12'); K.stroke(c, l, 1.8, 'M-15-14C-22-34-8-44-16-60M15-14C22-34 8-44 16-60'); K.line(c, '#c9a24a', 2.6, [0, -474, 0, -450]); K.line(c, '#c9a24a', 2.6, [-6, -466, 6, -466]);
  });
  K.bryggen = (c, x, y, i, h = 212) => {
    const cs = [['#c4912f', '#f4ecd8'], ['#a83a2c', '#f4ecd8'], ['#efe8d6', '#8a5a34'], ['#b5542f', '#f4ecd8'], ['#d2a13f', '#fffaf0'], ['#8f2f28', '#f4ecd8'], ['#e6dcc4', '#7a4a2e'], ['#c06a35', '#fff6e4']], [a, b] = cs[i % 8], w = 122;
    K.gable(c, x, y, w, h, 66, { wall: a, trim: b, roof: '#4a3a34', nx: 3, ny: 4, ww: 17, wh: 25, attic: 1, door: i % 2 ? '#3f5a4a' : '#4a2f22', di: 1 });
    K.rect(c, K.dk(a, .4), x + w / 2 - 4, y - h - 62, 8, 22); K.line(c, '#3a2a20', 2, [x + w / 2, y - h - 44, x + w / 2 + 20, y - h - 48]);
  };
  K.manor = (c, x, y, s) => K.at(c, x, y, s, () => {
    /* Eidsvollsbygningen: bílé sídlo se sloupy */
    K.rect(c, '#f7f5ee', -270, -168, 540, 168); rows(c, 'rgba(30,50,70,.07)', -270, 270, -162, 0, 7, 1.4); K.rect(c, 'rgba(20,40,70,.13)', 160, -168, 110, 168);
    K.poly(c, '#3a4048', [-288, -166, -226, -236, 226, -236, 288, -166]); K.poly(c, '#282d35', [120, -236, 226, -236, 288, -166, 150, -166]); K.rect(c, '#f7f5ee', -46, -262, 92, 30); K.poly(c, '#3a4048', [-54, -262, 0, -290, 54, -262]); K.win(c, -14, -256, 28, 18, { nx: 3, ny: 1 });
    for (const j of [0, 1]) for (let i = -4; i <= 4; i++) if (Math.abs(i) > 1) K.win(c, i * 58 - 12 + Math.sign(i) * 2, -150 + j * 74, 24, 42, { nx: 2, ny: 3, f: '#ffffff', g: '#3c5468' });
    K.rect(c, '#e9e6dc', -88, -168, 176, 168); K.win(c, -62, -148, 22, 40, { ny: 3 }); K.win(c, -11, -148, 22, 40, { ny: 3 }); K.win(c, 40, -148, 22, 40, { ny: 3 }); K.rect(c, '#4b6b5a', -17, -70, 34, 70); K.rect(c, '#35503f', 2, -70, 15, 70);
    for (const q of [-78, -30, 30, 78]) { K.rect(c, '#ffffff', q - 7, -164, 14, 158); K.rect(c, '#cfd3d2', q + 2, -164, 5, 158); K.rect(c, '#ffffff', q - 11, -168, 22, 7); K.rect(c, '#ffffff', q - 11, -8, 22, 8); }
    K.rect(c, '#ffffff', -96, -178, 192, 12); K.rect(c, '#c9ccc9', -108, -6, 216, 8); K.rect(c, '#dcdedb', -100, -12, 200, 7);
  });
  K.steamer = (c, x, y, s, t = 0, o = {}) => K.at(c, x, y, s, () => {
    const h = o.hull || '#20293a'; K.path(c, h, 'M-250-46L262-52L236 2C232 10 224 14 214 14L-214 14C-232 12-244-10-250-46Z'); K.path(c, K.dk(h, .4), 'M-240-8L244-10L236 2C232 10 224 14 214 14L-214 14C-228 12-236 2-240-8Z'); K.rect(c, '#b8322b', -222, 8, 446, 6); K.line(c, '#f3ead6', 3, [-250, -44, 262, -50]);
    K.rr(c, '#f3f0e6', -130, -82, 250, 36, 3); K.rr(c, '#ddd8ca', 40, -82, 80, 36, 3); for (let i = 0; i < 9; i++) K.circ(c, '#2c4358', -114 + i * 27, -64, 6); K.rr(c, '#f3f0e6', -70, -112, 120, 30, 3); for (let i = 0; i < 5; i++) K.rect(c, '#2c4358', -60 + i * 22, -106, 13, 14);
    for (const q of [-30, 26]) { K.path(c, o.fun || '#d29a2c', `M${q - 13}-112L${q - 11}-176L${q + 13}-176L${q + 13}-112Z`); K.path(c, K.dk(o.fun || '#d29a2c', .28), `M${q + 3}-112L${q + 4}-176L${q + 13}-176L${q + 13}-112Z`); K.rect(c, '#20232a', q - 12, -180, 26, 12); }
    K.rect(c, '#7a5a36', -172, -210, 6, 166); K.rect(c, '#7a5a36', 158, -210, 6, 164); K.line(c, 'rgba(30,40,50,.6)', 1.2, [-240, -48, -169, -206, 161, -206, 250, -54]);
  });
  K.barrels = (c, x, y, s = 1) => K.at(c, x, y, s, () => { const b = (a, e) => { K.path(c, '#9a6a3c', `M${a - 17} ${e}C${a - 22} ${e - 14} ${a - 22} ${e - 28} ${a - 16} ${e - 42}L${a + 16} ${e - 42}C${a + 22} ${e - 28} ${a + 22} ${e - 14} ${a + 17} ${e}Z`); K.path(c, '#744c28', `M${a + 5} ${e}L${a + 5} ${e - 42}L${a + 16} ${e - 42}C${a + 22} ${e - 28} ${a + 22} ${e - 14} ${a + 17} ${e}Z`); K.rect(c, '#4a4f57', a - 19.6, e - 33, 39.4, 4); K.rect(c, '#4a4f57', a - 19.6, e - 13, 39.4, 4); }; b(-22, 0); b(22, 0); b(0, -42); });
  K.crate = (c, x, y, w = 46, col = '#a67c4a') => { K.rect(c, col, x, y - w * .8, w, w * .8); K.rect(c, K.dk(col, .24), x + w * .74, y - w * .8, w * .26, w * .8); c.strokeStyle = K.dk(col, .36); c.lineWidth = 3; c.strokeRect(x + 1.5, y - w * .8 + 1.5, w - 3, w * .8 - 3); K.line(c, K.dk(col, .36), 2.4, [x + 3, y - 3, x + w - 3, y - w * .8 + 3]); };
  K.pier = (c, x0, x1, y, col = '#8a6a4b', depth = 90) => { for (let x = x0 + 14; x < x1; x += 86) { K.rect(c, K.dk(col, .4), x, y, 13, depth); K.rect(c, K.dk(col, .55), x + 8, y, 5, depth); } K.rect(c, col, x0, y - 2, x1 - x0, 14); K.rect(c, K.dk(col, .3), x0, y + 9, x1 - x0, 5); for (let x = x0; x < x1; x += 24) K.rect(c, K.dk(col, .28), x, y - 2, 1.6, 12); K.rect(c, K.lt(col, .24), x0, y - 2, x1 - x0, 2.4); };
  K.boat = (c, x, y, s, col = '#c8102e', t = 0) => K.at(c, x, y + Math.sin(t * 1.3 + x) * 2, s, () => { K.path(c, col, 'M-80-28C-70 0-50 10 0 11C50 10 74-2 86-34C60-22-50-18-80-28Z'); K.path(c, K.dk(col, .32), 'M-70-8C-54 8-30 11 0 11C40 11 66 4 78-14C50 0-40 2-70-8Z'); K.stroke(c, '#f3f0e6', 3.4, 'M-80-28C-50-18 60-22 86-34'); });
  K.immigrants = (c, x, y, s) => K.at(c, x, y, s, () => { K.rr(c, '#7a4f2d', -34, -34, 52, 34, 4); K.path(c, '#5a381e', 'M4-34L18-34L18 0L4 0Z'); K.rect(c, '#c9a24a', -34, -20, 52, 3); K.rr(c, '#46586a', 14, -26, 38, 26, 3); K.rect(c, '#2b3a49', 38, -26, 14, 26); K.stroke(c, '#d9d2c0', 2.4, 'M14-14L52-14M33-26L33 0'); });

  /* ---------- 2. světová válka, bez dramatických efektů ---------- */
  K.fort = (c, x, y, s) => K.at(c, x, y, s, () => {
    K.path(c, '#4f5d66', 'M-330 10C-250-6 250-6 330 10L330 40L-330 40Z'); K.path(c, '#8f9a9f', 'M-260 4L-250-78C-150-104 150-104 250-78L260 4Z'); K.path(c, '#6d787e', 'M100 4L108-97C160-94 210-88 250-78L260 4Z'); for (let j = 0; j < 4; j++) for (let i = -9; i < 9; i++) K.rect(c, 'rgba(30,40,50,.16)', i * 28 + (j % 2 ? 14 : 0), -84 + j * 21, 24, 1.6);
    for (let i = -3; i <= 3; i++) { K.path(c, '#2b343b', `M${i * 66 - 15}-14L${i * 66 - 15}-46A15 15 0 0 1 ${i * 66 + 15}-46L${i * 66 + 15}-14Z`); } K.path(c, '#5f7f4c', 'M-256-76C-150-106 150-106 256-76C150-122-150-122-256-76Z');
    K.rect(c, '#b9b29c', -34, -168, 92, 66); K.poly(c, '#4a3a34', [-44, -166, 12, -200, 68, -166]); K.win(c, -20, -150, 16, 24); K.win(c, 8, -150, 16, 24); K.win(c, 34, -150, 14, 24);
  });
  K.gun = (c, x, y, s) => K.at(c, x, y, s, () => { K.path(c, '#39434c', 'M-56 0L-40-34L30-34L52 0Z'); K.path(c, '#566470', 'M-34-30L-58-58L-42-70L120-104L124-90L6-46L10-30Z'); K.path(c, '#39434c', 'M-34-30L-20-40L122-97L124-90L6-46L10-30Z'); K.circ(c, '#2b343b', -14, -34, 12); });
  K.cruiser = (c, x, y, s, col = '#0d1826') => K.at(c, x, y, s, () => { K.path(c, col, 'M-430-34L-400 10L380 10L452-44L300-44L296-62L250-62L246-78L206-78L300-92L300-96L196-94L190-74L150-74L146-128L132-128L130-170L118-170L112-230L106-170L92-168L90-126L60-126L58-96L20-96L24-146L-14-146L-20-96L-50-96L-52-118L-84-118L-88-176L-94-118L-110-118L-114-74L-150-74L-156-88L-260-92L-260-88L-166-80L-170-60L-206-60L-210-76L-314-80L-314-76L-220-68L-226-44Z'); });
  K.vemork = (c, x, y, s) => K.at(c, x, y, s, () => {
    K.rect(c, '#7f8a92', -230, -270, 330, 270); K.rect(c, '#5d6870', 30, -270, 70, 270); K.rect(c, '#97a2a9', -230, -270, 330, 10); K.rect(c, '#8b969d', 100, -190, 150, 190); K.rect(c, '#667078', 210, -190, 40, 190); K.rect(c, '#9ea9b0', 100, -190, 150, 8);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) { const l = (i * 7 + j * 3) % 11 === 0; K.rect(c, l ? '#e8c46a' : '#26323c', -218 + i * 32, -248 + j * 40, 17, 24); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) K.rect(c, '#26323c', 114 + i * 34, -170 + j * 42, 17, 26);
    K.rect(c, '#dfe8ef', -234, -276, 338, 8); K.rect(c, '#dfe8ef', 98, -196, 156, 8);
  });
  K.pipes = (c, x0, y0, x1, y1, n = 5) => { for (let i = 0; i < n; i++) { K.line(c, '#4c5861', 9, [x0 + i * 17, y0, x1 + i * 13, y1]); K.line(c, '#8997a1', 3, [x0 + i * 17 - 2, y0, x1 + i * 13 - 2, y1]); } };
  K.chair = (c, x, y, s, dir = 1) => K.at(c, x, y, [s * dir, s], () => { const a = '#2a3037', b = '#444d57'; K.stroke(c, a, 5.4, 'M-22 0L-22-104M22-6L22-54'); K.stroke(c, b, 5.4, 'M-30 5L-30-98M14 0L14-48'); K.stroke(c, a, 4.4, 'M-22-104L-30-98M-22-54L22-54M-30-48L14-48M-22-54L-30-48M22-54L14-48M-22-88L-30-82M-22-72L-30-66M-22-24L22-24'); });
  K.chimney = (c, x, y, s) => K.at(c, x, y, s, () => { K.path(c, '#6a5650', 'M-20 0L-17-92L-13-150L13-150L15-92L22 0Z'); K.path(c, '#4a3b38', 'M4 0L4-150L13-150L15-92L22 0Z'); for (let i = 1; i < 11; i++) K.rect(c, 'rgba(20,14,14,.3)', -18 + i * .4, -i * 13, 36 - i * .7, 1.6); K.rect(c, '#e9eff4', -16, -156, 32, 7); K.path(c, '#1f1a1a', 'M-10 0L-10-20A10 10 0 0 1 10-20L10 0Z'); K.path(c, '#e9eff4', 'M-60 4C-40-12 40-12 60 4Z'); K.line(c, '#2c2626', 6, [-52, -4, -34, -26]); K.line(c, '#2c2626', 6, [36, -2, 58, -20]); });

  /* ---------- sever ---------- */
  K.lavvo = (c, x, y, s, lit) => K.at(c, x, y, s, () => { K.stroke(c, '#6b4a2e', 4, 'M-8-176L12-206M10-176L-14-208M0-178L2-212'); K.path(c, '#cfc4ae', 'M-110 4L-10-182L12-182L112 4Z'); K.path(c, '#a5987f', 'M2-182L12-182L112 4L34 4Z'); K.path(c, lit ? K.vg(c, -90, 4, '#ffd68a', '#e8873a') : '#54442f', 'M-26 4L-2-96L26 4Z'); K.path(c, '#b8ab92', 'M-26 4L-2-96L-8 4Z'); K.stroke(c, '#8f826a', 2, 'M-60 4L-4-180M60 4L6-180'); });
  K.rorbu = (c, x, y, s, o = {}) => K.at(c, x, y, s, () => { for (const q of [6, 58, 112, 164]) K.rect(c, '#5a4636', q, -36, 9, 60); K.rect(c, '#8a6a4b', -12, -40, 206, 8); K.gable(c, 0, -40, 182, 84, 60, { wall: o.wall || '#b3261e', roof: '#3b424c', nx: 3, ny: 1, ww: 24, wh: 32, door: '#ffffff', di: 1, attic: 1, planks: 10, glass: o.lit ? '#ffd27a' : '#2c4358', grass: o.grass }); });
  K.rack = (c, x, y, s) => K.at(c, x, y, s, () => { K.stroke(c, '#7d654b', 7, 'M-150 0L-108-196M-66 0L-108-196M66 0L108-196M150 0L108-196'); K.rect(c, '#8f7558', -128, -196, 256, 7); K.rect(c, '#8f7558', -136, -146, 272, 6); K.rect(c, '#8f7558', -146, -96, 292, 6); for (const [yy, n, w] of [[-190, 13, 230], [-140, 14, 252], [-90, 15, 274]]) for (let i = 0; i < n; i++) { const fx = -w / 2 + i * w / (n - 1); K.path(c, i % 3 ? '#d6c9a6' : '#c2b38c', `M${fx} ${yy}C${fx - 6} ${yy + 12} ${fx - 5} ${yy + 26} ${fx} ${yy + 36}C${fx + 5} ${yy + 26} ${fx + 6} ${yy + 12} ${fx} ${yy}Z`); K.path(c, '#a4956f', `M${fx} ${yy + 34}L${fx - 4} ${yy + 41}L${fx + 4} ${yy + 41}Z`); } });
  K.arctic = (c, x, y, s) => K.at(c, x, y, s, () => { for (let i = 5; i >= 0; i--) { const h = 210 - i * 17, w = 118 - i * 8, ox = i * 30; K.poly(c, i % 2 ? '#dfe7ee' : '#f6f9fb', [ox - w, 0, ox, -h, ox + w, 0]); K.poly(c, 'rgba(60,90,120,.22)', [ox, -h, ox + w, 0, ox + w * .45, 0]); } K.poly(c, '#f6f9fb', [-126, 0, 0, -222, 126, 0]); K.poly(c, K.vg(c, -190, 0, '#8fc3dd', '#f2c766'), [-98, 0, 0, -178, 98, 0]); K.line(c, '#f6f9fb', 5, [0, -178, 0, 0]); K.line(c, '#f6f9fb', 5, [-44, -78, 44, -78]); for (const q of [-60, -30, 30, 60]) K.line(c, 'rgba(255,255,255,.7)', 2, [q, 0, q, -178 + Math.abs(q) * 1.82]); });
  K.vault = (c, x, y, s) => K.at(c, x, y, s, () => { K.poly(c, '#9aa7b1', [-44, 6, -44, -196, 34, -196, 120, 6]); K.poly(c, '#707d88', [34, -196, 120, 6, 60, 6, 0, -196]); K.rect(c, '#c3cdd5', -50, -202, 88, 8); K.rect(c, '#2b343b', -20, -62, 34, 68); K.rect(c, '#49555f', -3, -62, 2, 68); c.save(); c.beginPath(); c.rect(-38, -186, 62, 108); c.clip(); const r = N.rng(6); for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) K.poly(c, ['#7fe3d9', '#d6fbf5', '#39a9b8', '#a7f0c8'][Math.floor(r() * 4)], [-38 + i * 12, -186 + j * 12, -27 + i * 12, -184 + j * 12, -31 + i * 12, -175 + j * 12]); c.restore(); });
  K.bearsign = (c, x, y, s) => K.at(c, x, y, s, () => { K.rect(c, '#7c8790', -3, -120, 6, 122); K.poly(c, '#d01f2e', [0, -176, 48, -96, -48, -96]); K.poly(c, '#ffffff', [0, -160, 36, -102, -36, -102]); K.path(c, '#1b2333', 'M23-104L16-104L15-112L-6-113L-8-104L-15-104L-15-114C-19-115-22-117-24-119L-32-116L-35-119L-28-125C-24-129-18-129-14-127C-4-132 13-132 21-125C25-121 24-112 23-104Z'); });
  K.windmill = (c, x, y, s, t) => K.at(c, x, y, s, () => { K.path(c, '#eef2f5', 'M-5 0L-2.4-230L2.4-230L5 0Z'); K.at(c, 0, -230, 1, () => { c.rotate(t * .7); for (let i = 0; i < 3; i++) { c.rotate(Math.PI * 2 / 3); K.path(c, '#f8fafb', 'M-2 0C-7-20-4-60 0-108C3-60 4-20 3 0Z'); } K.circ(c, '#c9d3da', 0, 0, 5); }); });
})();
