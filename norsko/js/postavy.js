/* Postavy: jedna loutka pro všechny, hrdinové mají navíc zbroj, plášť a zbraň. Kostýmy jsou původní návrh. */
'use strict';
(function () {
  const N = window.N, K = N.K, TAU = Math.PI * 2;

  /* Končetina ze dvou článků, vrací polohu konce. */
  function limb(c, x, y, a1, l1, a2, l2, w1, w2, col, col2) {
    const kx = x + Math.sin(a1) * l1, ky = y + Math.cos(a1) * l1, ex = kx + Math.sin(a2) * l2, ey = ky + Math.cos(a2) * l2;
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = col; c.lineWidth = w1; c.beginPath(); c.moveTo(x, y); c.lineTo(kx, ky); c.stroke();
    c.strokeStyle = col2 || col; c.lineWidth = w2; c.beginPath(); c.moveTo(kx, ky); c.lineTo(ex, ey); c.stroke();
    return [ex, ey, kx, ky];
  }
  function shoe(c, x, y, a, col, tall) {
    c.save(); c.translate(x, y); c.rotate(-a);
    if (tall) { K.rr(c, col, -6, -tall, 12, tall + 2, 3); }
    K.path(c, col, 'M-6.5-7L5.5-7C7-3 13-2 15 2C16 5 14 6 12 6L-6 6C-8 6-8-3-6.5-7Z'); K.rect(c, K.dk(col, .35), -6.5, 4, 21, 2.4);
    c.restore();
  }
  /* Hlava ve tříčtvrtečním pohledu, střed zhruba (3, -134). */
  function head(c, o, t, talk) {
    const sk = o.skin || '#e9b995', sd = K.mix(sk, '#8a4a3a', .3), h = o.hair || '#6b4a2f', hd = K.dk(h, .28), hl = K.lt(h, .25), hs = o.hs || 'short';
    /* vlasy za hlavou */
    if (hs === 'long') K.path(c, hd, 'M-13-146C-20-130-18-112-14-104L8-106L4-130Z');
    if (hs === 'thor') { K.path(c, hd, 'M-13-148C-21-134-19-118-13-109L6-110L6-130Z'); }
    if (hs === 'bob') K.path(c, hd, 'M-13-148C-18-136-17-124-13-119L12-119L14-140Z');
    if (hs === 'bun') { K.circ(c, hd, -13, -147, 7.5); K.circ(c, h, -14, -149, 5.5); }
    if (hs === 'braid') { K.path(c, hd, 'M-12-146C-18-130-16-116-15-96C-14-88-9-88-8-96L-6-120Z'); for (let i = 0; i < 4; i++) K.ell(c, i % 2 ? hd : h, -12, -118 + i * 8, 5, 4.6); }
    if (hs === 'curly') for (const [a, b, r] of [[-11, -140, 9], [-13, -130, 8], [-10, -121, 7]]) K.circ(c, hd, a, b, r);
    /* krk a hlava */
    K.path(c, sd, 'M-4-124L-5-108L9-108L8-122Z');
    K.path(c, sk, 'M-10-138C-11-150 14-152 15.5-139C16.5-130 13.5-119 6-117C-3-117-10-127-10-138Z');
    K.path(c, K.al(sd.startsWith('#') ? sd : '#a0604a', .35), 'M-10-138C-10-128-4-118 4-117C0-122-4-130-4-140Z');
    K.ell(c, sd, -6.5, -133, 2.8, 4); K.ell(c, sk, -6, -133.4, 1.8, 2.8);
    /* oči, nos, ústa */
    const bl = (t * .31 + (o.seed || 0)) % 1 < .035, ey = o.child ? -133 : -135.5;
    if (bl) { K.line(c, sd, 1.2, [1.6, ey, 5, ey]); K.line(c, sd, 1.2, [9.4, ey, 12.6, ey]); }
    else if (o.oneEye) { K.rr(c, '#1b2333', -1, ey - 3.4, 8, 6.6, 2.4); K.line(c, '#1b2333', 1.2, [-8, ey - 6, 0, ey - 2]); K.line(c, '#1b2333', 1.2, [6, ey - 3, 15, ey - 7]); K.ell(c, '#fff', 11.2, ey, 2.1, 1.8); K.circ(c, '#1c2430', 11.6, ey, 1.4); }
    else { for (const ex of [3.6, 11.1]) { K.ell(c, '#fff', ex, ey, 2.4, 1.75); K.circ(c, o.eye || '#27425c', ex + .5, ey, 1.55); K.circ(c, '#0c121c', ex + .6, ey, .85); K.line(c, K.dk(sd, .45), 1.1, [ex - 2.5, ey - .9, ex, ey - 2, ex + 2.6, ey - 1]); } }
    const br = o.brow || hd; K.line(c, br, 1.7, [1, ey - 5, 6, ey - 5.4]); K.line(c, br, 1.7, [9.4, ey - 5.6, 13.4, ey - 4.8]);
    K.line(c, sd, 1.3, [8.4, ey + 2, 10, ey + 6.4, 7.6, ey + 7]);
    const m = talk ? 1 + 1.6 * Math.abs(Math.sin(t * 11)) : 0;
    if (!o.beard || o.bs === 'stubble') { if (m) K.ell(c, '#7c2f30', 7.6, -123.5, 3, m); else K.stroke(c, '#a4504a', 1.4, o.fem ? 'M4.6-124.4C6.6-122.8 9.2-122.8 11-124.8' : 'M4.8-124C7-123 9.4-123.2 11-124.2'); if (o.fem) K.ell(c, K.al('#d86a5a', .22), 1, -128, 3, 2); }
    if (o.beard) {
      const b = o.beard, bd = K.dk(b, .22);
      if (o.bs === 'long') { K.path(c, b, 'M-8-132C-6-126 0-127 7-128C11-127 14-128 15-132C17-118 12-100 6-94C-1-100-9-116-8-132Z'); K.path(c, bd, 'M15-132C17-118 12-100 6-94C6-106 10-120 15-132Z'); }
      else if (o.bs === 'mustache') K.path(c, b, 'M2-125.5C4-129 7-128 8-127.4C9-128 12-128.6 14-125C11-124 9-125 8-125.4C6-124.4 4-124 2-125.5Z');
      else { K.path(c, b, 'M-9-133C-7-127-1-127.6 3-128.6C6-130 11-130 13-128.6C14-129 15-130 15.6-133C16.6-122 12-112 6-111C-1-111-9-121-9-133Z'); K.path(c, bd, 'M15.6-133C16.6-122 12-112 6-111C8-117 12-124 15.6-133Z'); }
      if (o.bs !== 'mustache') { if (m) K.ell(c, '#6d2a2a', 7.6, -123.6, 3, m); else K.line(c, '#8a4038', 1.4, [4.8, -124, 10.6, -124]); }
    }
    if (o.old) { K.line(c, K.al('#7a4a3a', .35), .9, [0, -128, 1.4, -126]); K.line(c, K.al('#7a4a3a', .35), .9, [13, -140, 14.4, -139]); }
    /* vlasy vpředu */
    if (hs === 'short') K.path(c, h, 'M-12-134C-15-152 2-158 12-151C18-149 17-142 15.6-139C10-145 3-145-3-142C-6-140-7-136-8-131Z');
    if (hs === 'thor') { K.path(c, h, 'M-13-120C-20-142-10-158 6-155C16-155 18-146 15.8-139C11-146 4-147-3-143C-7-139-8-130-8-120C-9-114-12-114-13-120Z'); K.path(c, hl, 'M-8-148C-3-154 6-154 11-151C4-151-2-149-6-144Z'); K.line(c, hd, 1.2, [-11, -140, -12, -122]); }
    if (hs === 'sif') { K.path(c, h, 'M-12-128C-18-148-6-158 6-155C16-154 18-146 15.8-138C12-146 6-148-1-144C-6-140-7-132-8-126Z'); K.path(c, hl, 'M-7-149C-1-155 7-154 12-150C5-151-1-150-5-145Z'); K.path(c, '#d8e1ea', 'M-10-143C-4-149 8-150 15.4-144L15.6-141C8-147-3-146-9.4-140Z'); K.path(c, '#eef3f7', 'M4-148L7.4-154L10-147.6Z'); K.circ(c, '#2f7fd0', 7.2, -147.6, 1.5); }
    if (hs === 'long' || hs === 'braid' || hs === 'bob' || hs === 'bun') { K.path(c, h, 'M-12-124C-18-146-8-157 5-155C16-155 18-146 15.6-138C11-146 4-148-3-143C-7-139-8-132-8-124Z'); K.path(c, hl, 'M-8-148C-3-153 6-154 11-151C4-151-2-149-6-144Z'); }
    if (hs === 'curly') { for (const [a, b, r] of [[-9, -147, 8], [-1, -152, 8], [8, -152, 7.4], [14, -146, 5]]) K.circ(c, h, a, b, r); }
    if (hs === 'grey') K.path(c, h, 'M-12-130C-16-146-10-150-7-150C-9-144-8-136-8-130Z');
    if (o.glass) { c.strokeStyle = o.glass === true ? '#1b2333' : o.glass; c.lineWidth = 1.3; for (const ex of [3.6, 11.4]) { c.beginPath(); c.arc(ex, ey, 3.9, 0, TAU); c.stroke(); } K.line(c, c.strokeStyle, 1.2, [-.4, ey, -6, ey - 1]); }
    hat(c, o);
  }
  function hat(c, o) {
    const f = o.hc || '#c8102e', d = K.dk(f, .25);
    switch (o.hat) {
      case 'hard': K.path(c, f, 'M-14-143C-14-160 18-161 19-143Z'); K.path(c, d, 'M6-157C16-155 19-149 19-143L8-143Z'); K.rr(c, f, -16, -145, 40, 4, 2); K.rect(c, K.lt(f, .4), 0, -158, 4, 12); break;
      case 'beanie': K.path(c, f, 'M-13-140C-15-160 17-163 17-140Z'); K.path(c, d, 'M8-157C16-153 17-147 17-140L9-140Z'); K.rr(c, K.lt(f, .2), -14.5, -145, 33, 7, 3); if (o.pom) K.circ(c, '#fff', 1, -160, 5); break;
      case 'cap': K.path(c, f, 'M-13-143C-13-157 15-158 16-145L26-142C26-139 20-140 14-141Z'); K.path(c, d, 'M16-145L26-142C26-139 20-140 14-141Z'); break;
      case 'brim': K.path(c, f, 'M-11-146C-10-164 12-166 14-148Z'); K.path(c, d, 'M5-162C12-160 14-154 14-148L6-147Z'); K.path(c, f, 'M-25-141C-12-151 16-152 31-143C20-143-8-141-25-141Z'); K.path(c, K.lt(f, .3), 'M-11-149L14-151L14-148L-11-146Z'); break;
      case 'top': K.rr(c, f, -10, -170, 24, 24, 2); K.path(c, d, 'M5-170L14-170L14-146L5-146Z'); K.rr(c, f, -17, -148, 38, 4, 2); K.rect(c, '#7f2a35', -10, -153, 24, 5); break;
      case 'viking': K.path(c, f, 'M-13-141C-14-160 17-161 17-141Z'); K.path(c, d, 'M7-157C16-153 17-147 17-141L9-141Z'); K.rr(c, '#c9a24a', -14, -145, 32, 4.4, 1.5); K.rect(c, '#c9a24a', 2, -158, 3.4, 15); K.path(c, '#c9a24a', 'M4-142C2-134 8-133 8-137C9-133 14-134 13-142L10-142L9-136L6-142Z'); break;
      case 'hood': K.path(c, f, 'M-14-110C-24-140-14-164 6-160C18-158 20-146 18-138C12-150 0-150-6-142C-10-132-8-120-4-110Z'); K.path(c, d, 'M-14-110C-20-126-18-144-10-154C-14-138-12-122-8-110Z'); break;
      case 'crown': K.path(c, '#e8b84a', 'M-12-145L-13-158L-6-151L1-161L8-152L16-159L16-145Z'); K.rect(c, '#c08a22', -12, -147, 28, 3); break;
      case 'gakti': K.path(c, f, 'M-14-142L-12-158C-4-164 10-164 16-158L18-142Z'); K.rect(c, '#f2c230', -14, -146, 32, 3); K.rect(c, '#c8102e', -14, -150, 32, 3.4); K.rect(c, '#2e8a57', -13, -153.4, 30, 2.4); break;
      case 'sailor': K.path(c, f, 'M-14-146C-14-157 16-158 18-147Z'); K.rr(c, '#1b2333', -13, -148, 31, 5, 1.5); K.path(c, '#1b2333', 'M12-144L24-141L12-140Z'); break;
      case 'scarf': K.path(c, f, 'M-14-112C-20-138-10-160 5-158C18-157 19-146 16-138C12-150 2-150-5-142C-9-134-8-122-4-112C-6-108-12-108-14-112Z'); K.path(c, d, 'M-14-112C-18-126-15-142-10-150C-12-136-11-122-8-110Z'); break;
    }
  }
  /* Celá postava. q: {t, ph, sp, talk, act, air} */
  function person(c, o, q) {
    const t = q.t, sp = q.sp || 0, ph = q.ph || 0, wl = o.wide || 1, br = Math.sin(t * 1.9 + (o.seed || 0)) * .7;
    const c1 = o.c1 || '#33506e', c1d = K.dk(c1, .24), c2 = o.c2 || '#f2f2ee', c3 = o.c3 || '#28303f', sk = o.skin || '#e9b995';
    const bob = sp > .05 ? -Math.abs(Math.cos(ph)) * 3.4 * sp : 0, k = q.air ? .7 : sp;
    const leg = (p, dark) => {
      const th = q.air ? (dark ? -.35 : .6) : Math.sin(p) * .56 * k, kn = q.air ? .9 : Math.max(0, Math.sin(p + 1.95)) * .95 * k;
      const col = dark ? K.dk(c3, .3) : c3, [ex, ey] = limb(c, dark ? 5 : -4, -72 + bob, th, 35, th - kn, 33, 15 * wl, 12 * wl, col, o.boots ? (dark ? K.dk(o.boots, .3) : o.boots) : col);
      shoe(c, ex, ey - 5, th - kn, dark ? K.dk(o.shoe || '#2a2a30', .3) : (o.shoe || '#2a2a30'), 0);
      if (o.shin && !dark) { c.save(); c.translate(ex, ey); c.rotate(-(th - kn)); K.path(c, o.shin, 'M-1-33C8-31 9-18 5-8L-2-9Z'); c.restore(); }
    };
    const sw = -Math.sin(ph) * .5 * k, sh = -110 + bob + br;
    if (o.cape) cape(c, o, q, sh);
    /* zadní ruka */
    const bw = o.propHand === 'back', ab = bw && q.act ? Math.sin((1 - q.act / .32) * Math.PI) : 0, sb = bw ? sw * .3 : sw;
    const hb = limb(c, 9 * wl, sh + 4, .16 - sb + (o.backArm || 0) + ab * 1.3, 25, .34 - sb + (o.backArm2 ?? o.backArm ?? 0) + ab * 1.5, 23, 11 * wl, 9.4 * wl, o.sleeve === 'skin' ? K.mix(sk, '#5a3040', .28) : K.dk(c1, .34), o.brace ? K.dk(o.brace, .3) : (o.sleeve === 'skin' ? K.mix(sk, '#5a3040', .28) : K.dk(c1, .34)));
    if (o.prop && bw) { c.save(); c.translate(hb[0], hb[1]); c.rotate(ab * 1.1 + (o.tilt || 0) - sb * .3); prop(c, o, [0, 0], t); c.restore(); }
    K.circ(c, o.glove ? K.dk(o.glove, .15) : K.mix(sk, '#5a3040', .25), hb[0], hb[1], 5.2);
    leg(ph + Math.PI, true); leg(ph, false);
    c.save(); c.translate(0, bob + br);
    /* sukně a šaty */
    if (o.dress) { const w = 23 + sp * 4, s2 = Math.sin(ph * 2) * 2 * sp; c.beginPath(); c.moveTo(-14, -80); c.quadraticCurveTo(-20, -40, -w + s2, o.dress); c.quadraticCurveTo(0, o.dress + 5, w + s2, o.dress); c.quadraticCurveTo(18, -44, 14, -80); c.closePath(); c.fillStyle = c3; c.fill(); K.poly(c, K.dk(c3, .25), [6, -78, 14, -80, w + s2, o.dress, 12, o.dress + 2]); if (o.hem) { c.strokeStyle = o.hem; c.lineWidth = 4; c.beginPath(); c.moveTo(-w + s2 + 1, o.dress - 7); c.quadraticCurveTo(0, o.dress - 2, w + s2 - 1, o.dress - 7); c.stroke(); } }
    /* trup */
    K.at(c, 0, 0, [wl, 1], () => {
      if (o.coat) { K.path(c, c1, `M-20-110C-23-92-20-70-21-${o.coat}L19-${o.coat}C19-70 23-92 20-110C10-117-10-117-20-110Z`); K.path(c, c1d, `M8-114L20-110C23-92 19-70 19-${o.coat}L9-${o.coat}Z`); }
      else { K.path(c, c1, 'M-20-110C-23-94-17-80-16-68L16-68C17-80 23-94 20-110C10-117-10-117-20-110Z'); K.path(c, c1d, 'M9-114L20-110C23-94 17-80 16-68L9-68Z'); }
      detail(c, o, c1, c2, sk);
    });
    head(c, o, t, q.talk);
    c.restore();
    /* přední ruka a věc v ní */
    const ac = q.act && !bw ? Math.sin((1 - q.act / .32) * Math.PI) : 0, up = o.armUp || 0;
    c.save();
    const a1 = (o.armA ?? .12) + sw + up - ac * -1.5, a2 = (o.armB ?? .3) + sw + up * 1.5 + ac * 1.9;
    const hf = limb(c, -11 * wl, sh + 4, a1, 26, a2, 24, 12 * wl, 10 * wl, o.sleeve === 'skin' ? sk : K.lt(c1, .06), o.brace || (o.sleeve === 'skin' ? sk : K.lt(c1, .06)));
    if (o.pad) { K.ell(c, o.pad, -12 * wl, sh + 3, 10 * wl, 8.4); K.ell(c, K.lt(o.pad, .35), -14 * wl, sh, 5, 3.2); }
    if (o.prop && o.propHand !== 'back') { c.save(); c.translate(hf[0], hf[1]); c.rotate(ac * 1.25 + sw * .25); prop(c, o, [0, 0], t); c.restore(); }
    K.circ(c, o.glove || sk, hf[0], hf[1], 5.6);
    c.restore();
    return hf;
  }
  /* Kresba na oblečení podle typu. */
  function detail(c, o, c1, c2, sk) {
    switch (o.top) {
      case 'sweater': K.path(c, c2, 'M-20-104C-10-98 10-98 20.6-104L21-95C10-89-10-89-21-95Z'); for (let i = -16; i <= 16; i += 6.4) K.poly(c, c1, [i, -101 + Math.abs(i) * -.08, i + 2.4, -97.6, i, -94.4, i - 2.4, -97.6]); for (let i = -14; i <= 14; i += 7) for (const y of [-86, -79]) K.rect(c, c2, i + (y === -79 ? 3 : 0), y, 1.7, 2.6); K.rr(c, c2, -6, -114, 15, 5, 2); break;
      case 'suit': K.path(c, '#f6f6f3', 'M-2-114L10-114L6-88Z'); K.path(c, o.tie || '#ba0c2f', 'M3-112L6.6-112L7.4-94L5.2-88L3-94Z'); K.path(c, K.lt(c1, .1), 'M-6-114L-1-114L5-88L-3-98Z'); K.path(c, K.dk(c1, .1), 'M10-114L14-113L11-98L6-88Z'); K.circ(c, K.dk(c1, .5), 4.6, -80, 1.3); break;
      case 'shirt': K.path(c, c2, 'M-3-114L9-114L5-104Z'); K.line(c, K.dk(c1, .3), 1.1, [5, -104, 5, -70]); break;
      case 'tunic': K.path(c, c2, 'M-6-114L12-114L9-107L-3-107Z'); K.rr(c, '#6b4527', -17.6, -77, 35, 5.4, 1); K.rr(c, '#d8b45a', 0, -78, 7, 7.4, 1.5); if (o.hemT) K.rect(c, c2, -20, -56, 40, 4); break;
      case 'vest': K.rect(c, '#ffd23e', -19, -100, 38, 4.4); K.rect(c, '#e8edf0', -19, -86, 38, 5); K.line(c, K.dk(c1, .35), 1.2, [4, -114, 4, -68]); break;
      case 'overall': K.rect(c, c2, -19, -92, 39, 4); K.line(c, K.dk(c1, .4), 1.6, [4, -112, 4, -68]); K.rr(c, K.dk(c1, .2), -14, -88, 11, 9, 1.5); break;
      case 'gakti': K.path(c, '#c8102e', 'M-20-106C-10-99 10-99 20-106L20-100C10-93-10-93-20-100Z'); K.path(c, '#f2c230', 'M-20-99C-10-92 10-92 20-99L20-97C10-90-10-90-20-97Z'); K.rr(c, '#8a5a34', -19, -78, 38, 6, 1); for (let i = -15; i < 18; i += 6) K.circ(c, '#e3e6e8', i, -75, 1.9); K.circ(c, '#e3e6e8', 4, -106, 3.4); K.circ(c, '#c9a24a', 4, -106, 1.5); break;
      case 'bunad': K.path(c, '#fbfaf6', 'M-5-114L12-114L8-96L-1-96Z'); K.path(c, o.c4 || '#ba0c2f', 'M-16-104L-3-100L-2-72L-14-72ZM16-104L9-100L9-72L15-72Z'); K.circ(c, '#dfe5ea', 4, -106, 3.4); K.circ(c, '#dfe5ea', 4, -99, 2.4); for (const y of [-92, -85, -78]) K.circ(c, '#e8b84a', 3.6, y, 1.5); break;
      case 'uniform': K.line(c, K.dk(c1, .4), 1.2, [5, -112, 5, -68]); for (const y of [-104, -94, -84]) K.circ(c, '#d8b45a', 1.6, y, 1.5); K.rr(c, '#2b211a', -17.6, -76, 35, 5, 1); K.rr(c, '#d8b45a', 1, -77, 7, 7, 1); K.path(c, K.dk(c1, .3), 'M-5-115L4-109L13-114L10-118Z'); break;
      case 'coat': K.path(c, c2, 'M-3-114L10-114L5-100Z'); K.path(c, K.lt(c1, .12), 'M-8-114L-3-115L4-96L-4-104Z'); K.path(c, K.dk(c1, .12), 'M10-115L15-113L11-102L5-96Z'); for (const y of [-88, -76, -64]) K.circ(c, K.dk(c1, .5), 3, y, 1.6); break;
      case 'jacket': K.line(c, K.lt(c1, .45), 1.5, [5, -112, 5, -68]); K.path(c, K.dk(c1, .3), 'M-8-116L4-111L14-115L11-120L-6-120Z'); K.rr(c, K.dk(c1, .18), -15, -84, 10, 11, 2); if (c2) K.rect(c, c2, -20, -101, 40, 3.4); break;
      case 'cloak': K.path(c, c2, 'M-3-114L9-114L4-72L-8-72Z'); K.circ(c, '#d8b45a', 4, -110, 3.8); K.path(c, K.lt(c1, .12), 'M-20-110C-10-117-4-116-2-114L-10-68L-16-68C-17-80-23-94-20-110Z'); break;
      case 'thor':
        K.path(c, '#55657a', 'M-15-110C-6-114 6-114 14-110L12-92L4-84L-12-92Z'); K.path(c, '#3b485b', 'M6-113L14-110L12-92L4-84Z'); K.path(c, '#7e90a5', 'M-15-110C-10-112-4-113 0-113L-2-104L-14-100Z');
        K.stroke(c, '#c9d5df', 1.5, 'M-14-98L4-88L13-96M-10-90L4-82L12-88M4-112L4-88'); K.rr(c, '#6e4a2c', -17.4, -78, 35, 7, 1.5); K.circ(c, '#c9d5df', 4.4, -74.4, 5.6); K.circ(c, '#8a9bab', 4.4, -74.4, 3.6); K.stroke(c, '#33404f', 1.2, 'M4.4-77L4.4-72M4.4-75.6L6.4-74.2');
        K.path(c, '#2c3645', 'M-16-71L-9-71L-10-54L-17-58ZM-6-71L1-71L0-52L-7-52ZM5-71L12-71L13-55L6-53Z'); break;
      case 'sif':
        K.path(c, '#c7d3de', 'M-15-110C-6-114 6-114 14-110C17-102 14-94 11-90C6-86 2-86-1-88C-6-85-12-87-15-92C-18-98-17-105-15-110Z'); K.path(c, '#93a5b6', 'M8-112L14-110C17-102 14-94 11-90C8-88 5-87 3-87C8-94 9-104 8-112Z'); K.path(c, '#eef3f7', 'M-14-108C-10-110-6-111-2-111C-6-106-10-100-14-98Z');
        K.stroke(c, '#8194a7', 1.4, 'M-1-112L-1-88M-15-100C-10-96-5-96-1-98C3-96 9-96 14-100'); K.path(c, '#e8b84a', 'M-1-106L3-102L-1-98L-5-102Z');
        K.rr(c, '#7a5230', -16.4, -78, 33, 6, 1.5); K.circ(c, '#e8b84a', 3.4, -75, 4.4); K.circ(c, '#b8862a', 3.4, -75, 2.4);
        for (const [x, d] of [[-17, 0], [-8, 1], [1, 0], [10, 1]]) { K.path(c, d ? '#24366a' : '#2e4688', `M${x}-72L${x + 8}-72L${x + 8.6}-50L${x + 4}-45L${x - .6}-50Z`); K.path(c, '#c7d3de', `M${x - .4}-52L${x + 4}-47L${x + 8.4}-52L${x + 8.6}-50L${x + 4}-45L${x - .6}-50Z`); } break;
    }
  }
  const cape = function (c, o, q, sh) {
    const t = q.t, sp = q.sp || 0, w = Math.sin(t * (3 + sp * 6)) * (2 + sp * 5), a = sp * 25 + (q.air ? 14 : 0), up = q.air ? -16 : 0, f = o.cape;
    c.beginPath(); c.moveTo(14, sh + 1); c.lineTo(-16, sh); c.bezierCurveTo(-27 - a * .3, sh + 30, -30 - a * .7 + w * .4, -56 + up * .5, -36 - a + w, -13 + up);
    c.quadraticCurveTo(-24 - a * .8, -9 + up + w * .6, -14 - a * .6, -13 + up); c.quadraticCurveTo(-4 - a * .4, -8 + up - w * .4, 8 - a * .3, -14 + up); c.lineTo(15, -66); c.closePath();
    c.fillStyle = f; c.fill();
    K.poly(c, K.dk(f, .3), [2, sh + 6, 14, sh + 1, 15, -66, 8 - a * .3, -14 + up, -6 - a * .4, -11 + up]);
    c.strokeStyle = K.dk(f, .2); c.lineWidth = 2.2; c.beginPath(); c.moveTo(-15, sh + 16); c.quadraticCurveTo(-24 - a * .5, -60, -25 - a * .85 + w * .8, -16 + up); c.moveTo(-8, sh + 20); c.quadraticCurveTo(-14 - a * .3, -60, -14 - a * .6 + w * .5, -16 + up); c.stroke();
    if (o.hs === 'sif') sifHair(c, q); /* vlasy leží mezi pláštěm a trupem */
  };
  function prop(c, o, [x, y], t) {
    switch (o.prop) {
      case 'axe': /* Stormbreaker: dřevěný kořen a široké ostří */
        K.at(c, x, y, 1, () => {
          K.stroke(c, '#5d3d25', 5.4, 'M-3 72C1 46-2 20 1-4C3-22 0-40 3-56'); K.stroke(c, '#8a6038', 2.2, 'M-4 70C0 46-3 20 0-4C2-22-1-40 2-54'); K.stroke(c, '#5d3d25', 3, 'M0-20C-7-24-9-32-7-42M1-28C8-30 10-38 8-46');
          K.path(c, '#7c8b9b', 'M-5-60L10-62L12-42L-4-41Z'); K.path(c, '#a9b8c6', 'M8-64C22-74 33-72 40-66C36-52 36-44 41-33C30-29 18-33 10-41Z'); K.path(c, '#dbe6ef', 'M40-66C36-52 36-44 41-33C46-43 47-56 40-66Z'); K.path(c, '#64748a', 'M-5-60L-17-58C-20-52-19-47-15-43L-4-41Z');
          K.stroke(c, '#5a6a7f', 1.5, 'M14-60C24-64 29-62 32-58M14-46C22-44 28-42 32-40M20-53L30-51'); K.path(c, '#c9a24a', 'M-6-62L11-64L11-60L-6-58Z');
        }); break;
      case 'hammer': /* Mjölnir s krátkou rukojetí */
        K.at(c, x, y, 1, () => {
          K.rr(c, '#6e4a2c', -3, -22, 6, 34, 2); for (const q of [-14, -7, 0, 7]) K.line(c, '#a87b4d', 1.4, [-3, q, 3, q - 3]); K.circ(c, '#aab7c4', 0, 13, 3.6); K.stroke(c, '#8a6038', 1.8, 'M0 15C-6 20-5 27 0 28C5 27 5 20 0 15');
          K.path(c, '#b4c1cd', 'M-19-24L-15-46L17-46L21-24Z'); K.path(c, '#8697a7', 'M8-46L17-46L21-24L10-24Z'); K.path(c, '#dbe5ed', 'M-15-46L17-46L15-41L-14-41Z'); K.path(c, '#73859a', 'M-19-24L21-24L20-29L-18-29Z');
          K.stroke(c, '#5f7186', 1.4, 'M-6-37L0-42L6-37L0-31ZM0-42L0-31M-6-37L6-37');
        }); break;
      case 'spear': K.rect(c, '#7a5434', x - 1.6, y - 78, 3.4, 150); K.path(c, '#c7d3de', `M${x - 5} ${y - 76}L${x} ${y - 100}L${x + 5} ${y - 76}Z`); break;
      case 'staff': K.stroke(c, '#6e4a2c', 4.6, `M${x} ${y + 76}C${x + 2} ${y + 30} ${x - 2} ${y - 10} ${x + 1} ${y - 62}`); break;
      case 'book': K.at(c, x + 3, y - 2, 1, () => { K.rr(c, o.pc || '#ba0c2f', -9, -13, 20, 25, 2); K.rect(c, '#f6f3ea', 8, -11, 3, 21); K.rect(c, K.lt(o.pc || '#ba0c2f', .5), -5, -7, 9, 2); }); break;
      case 'tablet': K.at(c, x + 4, y - 4, 1, () => { K.rr(c, '#1b2333', -11, -9, 25, 18, 2.4); K.rr(c, '#8fd0ea', -9, -7, 21, 14, 1); K.stroke(c, '#00205b', 1.5, 'M-6 4L-1-1L3 2L9-5'); }); break;
      case 'coffee': K.at(c, x + 4, y - 4, 1, () => { K.path(c, '#f6f3ea', 'M-6-9L7-9L5 8L-4 8Z'); K.rect(c, '#ba0c2f', -5, -4, 11, 5); }); break;
      case 'lantern': K.at(c, x, y + 6, 1, () => { K.circ(c, K.rg(c, 0, 12, 46, 'rgba(255,214,120,.55)', 'rgba(255,214,120,0)'), 0, 12, 46); K.rr(c, '#2b2f38', -7, 2, 14, 20, 2); K.rr(c, '#ffd878', -4.6, 5, 9.2, 13, 1.5); K.line(c, '#2b2f38', 1.6, [-5, 2, 0, -5, 5, 2]); }); break;
      case 'rod': K.line(c, '#7a5434', 2.8, [x - 8, y + 26, x + 40, y - 92]); K.line(c, '#dfe8ee', .9, [x + 40, y - 92, x + 52, y + 24]); break;
      case 'fish': K.at(c, x, y + 4, 1, () => { K.path(c, '#cfc3a4', 'M-3 0C-9 18-7 34 0 46C7 34 9 18 3 0Z'); K.path(c, '#a99c7a', 'M0 46L-7 56L7 56Z'); K.path(c, '#a99c7a', 'M0 0C6 14 6 30 0 46C7 34 9 18 3 0Z'); }); break;
      case 'flag': K.rect(c, '#e9e4d8', x - 1, y - 38, 2.4, 46); K.at(c, x + 1, y - 38, 1.15, () => { const w = Math.sin(t * 5) * 1.6; K.poly(c, '#ba0c2f', [0, 0, 22, w, 22, 16 + w, 0, 16]); K.poly(c, '#fff', [6, .4, 10, .6, 10, 16.6, 6, 16.4]); K.poly(c, '#fff', [0, 6, 22, 6 + w, 22, 10 + w, 0, 10]); K.poly(c, '#00205b', [7, .4, 9, .6, 9, 16.6, 7, 16.4]); K.poly(c, '#00205b', [0, 7, 22, 7 + w, 22, 9 + w, 0, 9]); }); break;
      case 'papers': K.at(c, x + 3, y - 3, 1, () => { c.rotate(-.12); K.rect(c, '#e6e2d6', -8, -11, 18, 24); K.rect(c, '#fbfaf6', -10, -13, 18, 24); for (const q of [-9, -5, -1, 3]) K.rect(c, '#9aa3ad', -7, q, 12, 1.4); }); break;
      case 'rope': K.at(c, x, y + 8, 1, () => { c.strokeStyle = '#c9ae7a'; c.lineWidth = 3; for (const r of [10, 7]) { c.beginPath(); c.ellipse(0, 4, r * .7, r, 0, 0, TAU); c.stroke(); } }); break;
      case 'rose': K.line(c, '#3f7a4a', 1.8, [x, y + 12, x + 3, y - 14]); K.circ(c, '#c8102e', x + 3, y - 17, 5); K.circ(c, '#8f0d24', x + 4, y - 16, 2.6); break;
      case 'candle': K.at(c, x, y - 2, 1, () => { K.circ(c, K.rg(c, 0, -16, 40, 'rgba(255,214,140,.5)', 'rgba(255,214,140,0)'), 0, -16, 40); K.rr(c, '#f4f1e8', -3, -12, 6, 16, 1); K.path(c, '#ffc857', `M0-24C4-18 3-13 0-12C-3-13-4-18 0-24Z`); }); break;
      case 'wrench': K.at(c, x, y, 1, () => { c.rotate(.3); K.rr(c, '#9fb0c0', -2.4, -24, 5, 34, 2); K.path(c, '#9fb0c0', 'M-7-34L-3-26L3-26L7-34L7-22L3-18L-3-18L-7-22Z'); }); break;
    }
  }

  N.person = person;

  /* ---------- hrdinové ---------- */
  N.looks = {
    thor: { skin: '#ecbd97', hair: '#dba845', hs: 'thor', beard: '#c98f38', brow: '#a06d25', top: 'thor', c1: '#2a3444', c3: '#212a38', sleeve: 'skin', brace: '#8f9fb0', glove: '#5b4632', pad: '#8496a8', boots: '#4a3626', shoe: '#33251a', shin: '#8f9fb0', cape: '#c4122f', prop: 'axe', propHand: 'back', backArm: .42, backArm2: .78, tilt: .1, wide: 1.14, armA: -.02, armB: .16, seed: .2, eye: '#2b6cb0' },
    sif: { skin: '#f0c5a2', hair: '#f2c12e', hs: 'sif', fem: true, brow: '#b8862a', top: 'sif', c1: '#26324e', c3: '#26324e', sleeve: 'skin', brace: '#aebccb', glove: '#5b4632', pad: '#c7d3de', boots: '#8194a7', shoe: '#3a4660', shin: '#c7d3de', cape: '#1f4fb8', prop: 'hammer', propHand: 'back', backArm: .5, backArm2: 1.1, tilt: .16, wide: .94, armA: -.02, armB: .16, seed: .7, eye: '#2a7a6c' }
  };
  function sifHair(c, q) {
    /* Dlouhé zlaté vlasy za zády, ukované syny Ivaldiho. */
    const t = q.t, sp = q.sp || 0, a = sp * 15, w = Math.sin(t * (2.4 + sp * 5)) * (2 + sp * 4), b = sp > .05 ? -Math.abs(Math.cos(q.ph)) * 3.4 * sp : 0;
    c.beginPath(); c.moveTo(-4, -152 + b); c.bezierCurveTo(-22, -148 + b, -22 - a * .4, -118, -26 - a + w, -84); c.quadraticCurveTo(-19 - a * .8, -76, -13 - a * .6 + w * .6, -80); c.bezierCurveTo(-8 - a * .2, -104, -4, -116, 2, -120 + b); c.closePath(); c.fillStyle = '#d99f1c'; c.fill();
    c.beginPath(); c.moveTo(-5, -152 + b); c.bezierCurveTo(-20, -146 + b, -19 - a * .4, -118, -23 - a + w, -87); c.quadraticCurveTo(-17 - a * .7, -96, -12 - a * .2, -116); c.quadraticCurveTo(-8, -134, -2, -146 + b); c.closePath(); c.fillStyle = '#f2c12e'; c.fill();
    c.strokeStyle = '#ffe48a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-10, -144 + b); c.bezierCurveTo(-17, -130, -15 - a * .4, -112, -19 - a * .8 + w * .8, -94); c.stroke();
  }
  N.drawHero = (c, h, t, sc) => {
    const o = N.looks[h.who], gy = h.on ? h.on[2] : sc.ground(h.x);
    c.save(); c.translate(h.x, 0);
    const d = N.clamp(1 - (gy - h.y) / 260, .3, 1); K.ell(c, `rgba(6,14,30,${.24 * d})`, 0, gy + 2, 30 * d, 6 * d);
    c.translate(0, h.y); c.scale(h.dir * 1.02, 1.02);
    const q = { t: t + o.seed * 9, ph: h.ph, sp: h.sp || 0, act: h.act, air: h.air, talk: N.talking === h.who };
    person(c, o, q);
    c.restore();
  };
  /* ---------- vedlejší postavy ---------- */
  N.drawNpc = (c, it, t, sc) => {
    const L = it.look, s = (L.h || 1) * 1.0, gy = it.y ?? sc.ground(it.x);
    const near = Math.abs(N.heroes.thor.x - it.x) < Math.abs(N.heroes.sif.x - it.x) ? N.heroes.thor.x : N.heroes.sif.x;
    const dir = it.face || (near < it.x ? -1 : 1);
    if (L.animal) { c.save(); c.translate(it.x, gy); N.K[L.animal](c, 0, 0, L.s || 1, t, L.fly || false, dir); c.restore(); return; }
    K.ell(c, 'rgba(6,14,30,.2)', it.x, gy + 2, 27 * s, 5.4 * s);
    c.save(); c.translate(it.x, gy); c.scale(dir * s, s);
    person(c, L, { t: t + (L.seed || it.x * .01), talk: N.talking === it.id });
    c.restore();
  };
  /* Portrét do dialogu. */
  N.portrait = (g, look, w, h, t, talk) => {
    if (look.animal) { K.at(g, w * .46, h * .86, h / 62 * (look.ps || 1), () => N.K[look.animal](g, 0, 0, 1, t, false, 1)); return; }
    const s = h / (look.child ? 82 : 74) * (look.pz || 1);
    g.save(); g.translate(w * .46, h * 1.06 + 88 * s); g.scale(s, s); const o = look.propHand === 'back' || !look.prop ? look : look._bez || (look._bez = Object.assign({}, look, { prop: null, armUp: 0 })); person(g, o, { t, talk }); g.restore(); /* žerdě a papíry by v detailu zakryly obličej */
  };
})();
