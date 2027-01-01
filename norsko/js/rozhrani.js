/* Rozhraní: dialogy, karty, kvíz pro dva, deník, menu a dotykové ovladače. */
'use strict';
(function () {
  const N = window.N, K = N.K, el = N.el, view = N.view, ui = N.ui = {};
  const layer = N.$('#vrstva'), INK = '#0b1b33';

  /* ---------- drobnosti ---------- */
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  ui.icons = {
    den: svg('M5 3h11a3 3 0 0 1 3 3v15H8a3 3 0 0 1-3-3zM5 18a3 3 0 0 1 3-3h11M9 7h6M9 11h4'),
    rada: svg('M3 15c3-7 8-10 13-8l5 1-4 2c-1 5-5 7-10 6l-4 3zM9 16l-1 5M13 16l1 5M16 8v.01'),
    menu: svg('M4 7h16M4 12h16M4 17h16'),
    pero: svg('M20 4C11 4 6 9 6 16l-3 5M6 16c6 1 12-3 14-12M9 13l5-4M10 16l6-4'),
    ok: svg('M5 13l4 4L19 7'),
    ne: svg('M6 6l12 12M18 6L6 18'),
    vlevo: svg('M15 5l-7 7 7 7'), vpravo: svg('M9 5l7 7-7 7'), nahoru: svg('M5 15l7-7 7 7'),
    hlas: svg('M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10'),
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor"/></svg>',
    texty: svg('M4 5h16v11H10l-4 4v-4H4zM8 9h8M8 12.5h5'),
    mista: svg('M12 21c4.5-5 7-8.2 7-11.2a7 7 0 0 0-14 0C5 12.8 7.5 16 12 21zM12 12.3a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z'),
    zpet: svg('M9 6l-5 5 5 5M4 11h10a6 6 0 0 1 6 6v1'),
    mapa: svg('M9 4L3 7v13l6-3 6 3 6-3V4l-6 3zM9 4v13M15 7v13')
  };
  const btn = ui.btn = (text, cls, fn, icon) => {
    const b = el('button', 'btn' + (cls ? ' ' + cls : '')); b.type = 'button';
    if (icon) { const i = el('span', 'ico'); i.innerHTML = ui.icons[icon]; b.append(i); }
    if (text) b.append(el('span', '', text));
    if (fn) b.addEventListener('click', fn);
    return b;
  };
  ui.sheet = (cls, label) => { const s = el('section', 'sheet ' + cls); s.setAttribute('role', 'dialog'); s.setAttribute('aria-label', label); layer.append(s); ui.fresh(); sync(); return s; };
  ui.drop = s => { s.remove(); ui.fresh(); sync(); };
  /* Obsah se právě vyměnil. Klepnutí, které druhý hráč mířil ještě na ten předchozí, se nepočítá. */
  let swapped = 0; ui.fresh = () => { swapped = performance.now(); };
  for (const e of [layer, N.$('#dialog')]) e.addEventListener('click', v => { if (v.isTrusted && performance.now() - swapped < 350 && !v.target.closest('a,.cte')) { v.stopPropagation(); v.preventDefault(); } }, true);
  /* Zvýrazní odstavec, který se právě předčítá. */
  ui.mark = (ps, k) => ps.forEach((p, i) => { p.classList.toggle('ctu', i === k); if (i === k && p.scrollIntoView) p.scrollIntoView({ block: 'nearest', behavior: N.reduced ? 'auto' : 'smooth' }); });
  const sync = ui.sync = () => {
    const on = !!layer.children.length || dlg.on;
    document.body.classList.toggle('covered', on); if (on) N.$('#zprava').classList.remove('on');
    pads(); if (N.voice) N.voice.check();
  };
  /* Nejbližší prvek daným směrem, podle skutečného rozložení na obrazovce. */
  const toward = ui.toward = (from, all, dx, dy) => {
    const r = from.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let best = null, bd = 1e9;
    for (const e of all) {
      if (e === from) continue;
      const q = e.getBoundingClientRect(), ex = q.left + q.width / 2 - cx, ey = q.top + q.height / 2 - cy;
      const along = dx ? ex * dx : ey * dy, across = dx ? Math.abs(ey) : Math.abs(ex);
      if (along < 6) continue;
      const d = along + across * 2.4; if (d < bd) { bd = d; best = e; }
    }
    return best;
  };
  /* Ovládání nabídek oběma hráči: směry přesouvají výběr, akce potvrdí. */
  ui.nav = (root, o = {}) => {
    const list = () => [...root.querySelectorAll('button,a[href],input,[tabindex="0"]')].filter(e => !e.disabled && e.offsetParent !== null);
    const cur = () => root.contains(document.activeElement) && document.activeElement !== root ? document.activeElement : null;
    const go = e => { if (e) { e.focus(); e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } };
    const off = N.capture((who, b, rep) => {
      if (o.key && o.key(who, b, rep)) return;
      const c = cur();
      if (b === 'act') { if (rep) return; if (c && c.click) c.click(); else go(o.first || list()[0]); return; }
      if (!c) { go(o.first || list()[0]); return; }
      const e = toward(c, list(), b === 'left' ? -1 : b === 'right' ? 1 : 0, b === 'up' ? -1 : b === 'down' ? 1 : 0);
      if (e) go(e); else if (o.edge && !rep && o.edge(b)) return; else if (b === 'down') root.scrollBy({ top: 90 }); else if (b === 'up') root.scrollBy({ top: -90 });
    }, o.guard);
    if (o.first && !coarse()) o.first.focus({ preventScroll: true });
    return off;
  };
  const coarse = () => matchMedia('(pointer: coarse)').matches;
  addEventListener('keyup', e => { if (e.code === 'Space' && document.activeElement && document.activeElement.tagName === 'BUTTON') e.preventDefault(); });

  /* ---------- krátké zprávy ---------- */
  let hintT = 0, hintK = null;
  N.hint = (text, ms, key) => {
    const h = N.$('#zprava'); h.textContent = N.typo(text); h.classList.add('on'); hintK = key || null;
    clearTimeout(hintT); hintT = setTimeout(() => h.classList.remove('on'), ms || Math.max(2600, text.length * 62));
  };
  N.hintOff = key => { if (hintK === key) { hintK = null; N.$('#zprava').classList.remove('on'); } };

  /* ---------- horní lišta ---------- */
  N.hud = () => {
    const sc = N.scene, h = N.$('#lista');
    h.hidden = !sc; if (!sc) return;
    const ch = N.chapters[N.st.cur && N.st.cur.ch];
    N.$('#l-kap').textContent = ch ? ch.title : ''; N.$('#l-sc').textContent = sc.def.title || '';
    const req = sc.items.filter(i => i.req), done = req.filter(i => i.done).length, box = N.$('#l-body');
    box.replaceChildren(...req.map(i => el('i', i.done ? 'on' : '')));
    box.title = `Objeveno ${done} z ${req.length}`; box.setAttribute('aria-label', box.title);
    const fe = sc.items.filter(i => i.t === 'pero');
    const z = N.$('#b-zpet'); z.hidden = !N.st.zpet; z.lastElementChild.textContent = N.backLabel(); document.body.classList.toggle('navsteva', !z.hidden);
    N.$('#l-pera').hidden = !fe.length; N.$('#l-pera b').textContent = `${fe.filter(i => i.done).length}/${fe.length}`;
  };

  /* ---------- dialog ---------- */
  const dlg = { on: false, past: [], log: null, read: null, back: null };
  /* past: všechno, co v tomhle setkání zaznělo; log: oddíl v historii; read a back: co dělají tlačítka nahoře. */
  let topic = null; /* k čemu rozhovor patří, pro nadpis v historii */
  const big = t => t ? t[0].toUpperCase() + t.slice(1) : t;
  const D = N.$('#dialog'), tl = N.$('#d-nastroje'), dc = N.$('#d-tvar'), dg = dc.getContext('2d');
  const PEOPLE = { T: { id: 'thor', name: 'Thor', bg: '#ba0c2f' }, S: { id: 'sif', name: 'Ms Thor', bg: '#00205b' }, H: { id: 'huginn', name: 'Huginn', role: 'Odinův havran, Myšlenka', bg: '#c9d6df', look: { animal: 'raven', ps: 1.05 } }, M: { id: 'muninn', name: 'Muninn', role: 'Odinův havran, Paměť', bg: '#dfe6d2', look: { animal: 'raven', ps: 1.05 } } };
  N.script = txt => txt.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const m = l.match(/^([TSXHM*]):\s*(.+)$/); if (!m) throw new Error('Řádek bez mluvčího: ' + l);
    return { who: m[1], text: m[2] };
  });
  const who = (k, npc) => k === '*' ? null : k === 'X' ? npc : Object.assign({}, PEOPLE[k], PEOPLE[k].look ? null : { look: N.looks[PEOPLE[k].id] });
  let raf = 0;
  function face() {
    cancelAnimationFrame(raf); if (!dlg.on) return; raf = requestAnimationFrame(face);
    const p = dlg.p; if (!p || !p.look) return;
    const r = dc.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * k), h = Math.round(r.height * k);
    if (!w) return; if (dc.width !== w || dc.height !== h) { dc.width = w; dc.height = h; }
    const t = performance.now() / 1000; N.talking = t < dlg.until ? p.id : null;
    dg.setTransform(1, 0, 0, 1, 0, 0); dg.fillStyle = p.bg || '#d8e2e8'; dg.fillRect(0, 0, w, h);
    dg.fillStyle = 'rgba(255,255,255,.10)'; dg.beginPath(); dg.moveTo(0, 0); dg.lineTo(w * .62, 0); dg.lineTo(w * .2, h); dg.lineTo(0, h); dg.fill();
    const ph = Math.min(h, w * 1.1); dg.save(); dg.translate(0, h - ph); N.portrait(dg, p.look, w, ph, t, !!N.talking); dg.restore();
  }
  function openDlg() {
    if (dlg.on) return; dlg.on = true; dlg.past = []; dlg.log = dlg.read = dlg.back = null;
    if (!tl.childElementCount) tl.append(btn('Zpět k textu', 'maly', () => dlg.back && dlg.back(), 'zpet'), N.voice.btn(() => dlg.read && dlg.read(), 'maly'), btn('Co zaznělo', 'maly', () => N.hotkey('KeyT'), 'texty'));
    D.hidden = false; if (N.scene) N.scene.cam.ty = view.h * .2 + 20; sync(); face();
  }
  ui.closeDlg = () => { if (!dlg.on) return; dlg.on = false; D.hidden = true; N.talking = null; if (N.scene) N.scene.cam.ty = null; sync(); };
  const tools = () => { tl.children[0].hidden = !dlg.back; tl.children[1].hidden = !dlg.read; N.voice.check(); };
  function paint(p, text) {
    dlg.p = p; D.classList.toggle('plain', !p); dc.hidden = !p;
    N.$('#d-kdo').textContent = p ? p.name : ''; N.$('#d-role').textContent = p && p.role ? p.role : '';
    const s = N.$('#d-text'); s.innerHTML = N.rich(text); s.hidden = !text; D.scrollTop = 0; N.$('#d-telo').scrollTop = 0;
    dlg.until = performance.now() / 1000 + Math.min(3.2, text.length * .03); ui.fresh();
  }
  /* Zapíše řádek do historie. Oddíl vznikne, až když je co zapsat. */
  const jot = (name, text, npc) => { if (!dlg.log) { const t = big(topic) || (npc && npc.name), sc = N.scene; dlg.log = N.log.open('rozhovor', t || (sc ? sc.def.title : ''), t ? undefined : sc ? N.chapters[N.chapterOf(sc.id)].title : ''); } N.log.line(dlg.log, name, text); };
  /* Přehraje rozhovor řádek po řádku. Zpátky se jde i přes jeho začátek, až k prvnímu slovu celého setkání. */
  ui.say = (script, npc, from) => new Promise(res => {
    const L = (typeof script === 'string' ? N.script(script) : script).map(l => ({ p: who(l.who, npc), text: l.text }));
    openDlg(); const all = dlg.past, base = all.length, end = base + L.length, opt = N.$('#d-volby'), foot = N.$('#d-pata'), cnt = N.$('#d-kolik'), back = N.$('#d-zpet'), next = N.$('#d-dal'), read = tl.children[1];
    all.push(...L); let i = from ?? base, top = base - 1, at = 0, by = null;
    opt.replaceChildren(); foot.hidden = false;
    const show = () => { const l = all[i]; if (i > top) { top = i; jot(l.p ? l.p.name : '', l.text, npc); } paint(l.p, l.text); cnt.textContent = i < base ? 'Dřívější text' : L.length > 1 ? `${i - base + 1} z ${L.length}` : ''; back.disabled = !i && N.log.list.length < 2; };
    const turn = k => { i = k; show(); if (N.sfx) N.sfx.play('page'); N.voice.again(read); };
    const fwd = () => { if (i < end - 1) turn(i + 1); else { if (N.voice.on(read)) N.voice.stop(); off(); dlg.read = back.onclick = next.onclick = D.onclick = null; res(); } };
    const bwd = () => { if (i) turn(i - 1); };
    /* Když jeden hráč otočí list, druhý ho hned vzápětí omylem neotočí znovu. */
    const off = N.capture((w, b, rep) => {
      if (rep) return; const t = performance.now(), other = by && w !== by && w !== 'any' && by !== 'any';
      if (b === 'left') { at = t; by = w; bwd(); } else if ((b === 'act' || b === 'right') && t - at > (other ? 900 : 260)) { at = t; by = w; fwd(); }
    }, 450);
    back.onclick = e => { e.stopPropagation(); if (i) bwd(); else N.history(); }; next.onclick = e => { e.stopPropagation(); fwd(); };
    D.onclick = e => { if (!e.target.closest('a,button') && !String(getSelection())) fwd(); };
    dlg.back = null; dlg.read = () => { const k0 = i; return { items: all.slice(k0, end).map(l => l.text), line: k => { if (k0 + k !== i) { i = k0 + k; show(); } } }; };
    show(); tools(); if (N.sfx) N.sfx.play('page');
  });
  /* Nabídka témat nebo odpovědí v dialogu. Vrací pořadí vybrané možnosti. Doleva nebo tlačítkem se dá vrátit k tomu, co právě zaznělo. */
  ui.ask = (p, text, options) => new Promise(res => {
    openDlg(); const box = N.$('#d-volby'); let off;
    const draw = () => {
      paint(p, text); N.$('#d-pata').hidden = true; D.onclick = dlg.read = null;
      const bs = options.map((o, i) => btn(o.text, 'volba' + (o.done ? ' hotovo' : '') + (o.quiet ? ' ticha' : ''), () => { off(); box.replaceChildren(); dlg.back = null; if (!o.quiet) jot('?', o.text, p); res(i); }, o.done ? 'ok' : null));
      dlg.back = dlg.past.length ? () => { off(); box.replaceChildren(); ui.say([], null, dlg.past.length - 1).then(draw); } : null;
      box.replaceChildren(...bs); off = ui.nav(D, { guard: 450, first: bs[Math.max(0, options.findIndex(o => !o.done))], edge: b => { if (b === 'left' && dlg.back) { dlg.back(); return true; } return false; } }); tools();
    };
    draw();
  });

  /* ---------- karta s výkladem ---------- */
  ui.links = keys => { const p = el('p', 'zdroje'); (keys || []).forEach((k, i) => { const s = N.sources[k]; if (!s) return; if (i) p.append(', '); const a = el('a', '', s[0]); a.href = s[1]; a.target = '_blank'; a.rel = 'noopener'; p.append(a); }); if (p.childNodes.length) p.prepend('Zdroje: '); return p; };
  ui.art = (cv, draw, w, h) => { const k = Math.min(2, devicePixelRatio || 1); cv.width = w * k; cv.height = h * k; const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); draw(g, w, h); };
  ui.card = o => new Promise(res => {
    const s = ui.sheet('karta' + (o.cls ? ' ' + o.cls : ''), o.title), box = el('div', 'panel');
    if (o.art) { const c = el('canvas', 'obraz'); box.append(c); ui.art(c, o.art, 640, 220); }
    const b = el('div', 'text'); if (o.kicker) b.append(el('p', 'kde', o.kicker)); b.append(el('h2', '', o.title));
    const paras = String(o.text).split('\n\n'), ps = paras.map(t => { const p = el('p'); p.innerHTML = N.rich(t); b.append(p); return p; }); N.log.add(o.cls === 'pirko' ? 'pirko' : 'karta', o.title, paras);
    if (o.node) b.append(o.node);
    if (o.sources) b.append(ui.links(o.sources));
    const f = el('div', 'pata'), ok = btn(o.ok || 'Dál', 'hlavni', () => { off(); ui.drop(s); res(); }); f.append(N.voice.btn(() => ({ items: [o.title, ...paras], line: k => ui.mark(ps, k - 1), end: () => ui.mark(ps, -1) }), ''), ok); box.append(b, f); s.append(box);
    const off = ui.nav(b, { guard: 600, key: (w, k, rep) => { if (k === 'act') { if (!rep) ok.click(); return true; } b.scrollBy({ top: k === 'down' ? 70 : k === 'up' ? -70 : 0 }); return true; } });
    ok.focus({ preventScroll: true });
  });

  /* ---------- deník ---------- */
  N.note = (sc, it, k) => { const id = sc + ':' + it + (k ? ':' + k : ''); if (!N.st.den[id]) { N.st.den[id] = 1; N.store.save(); } };
  N.entries = ch => {
    const out = [];
    for (const sid of N.chapters[ch].scenes) for (const it of N.scenes[sid].items) {
      if (it.den) out.push([sid + ':' + it.id, it.den]);
      for (const q of it.topics || []) if (q.den) out.push([sid + ':' + it.id + ':' + q.id, q.den]);
    }
    return out;
  };

  /* ---------- co se stane u jednotlivých věcí ---------- */
  /* Potkali už jste tuhle osobu? Pozná to i hra rozehraná dřív, než se setkání začala zapisovat. */
  N.met = (sid, it) => { const f = N.st.flags, k = sid + ':' + it.id; return !(it.odletel && it.odletel()) && !!(f['m:' + k] || f[k] || N.past(N.chapterOf(sid)) || (it.topics || []).some(q => f['q:' + k + ':' + q.id])); };
  async function npc(sc, it) {
    const p = Object.assign({ id: it.id }, it), T = it.topics || [], known = N.met(sc.id, it), f = N.st.flags;
    if (it.intro && (!T.length || !known)) await ui.say(it.intro, p);
    f['m:' + sc.id + ':' + it.id] = 1;
    while (T.length) {
      const key = q => 'q:' + sc.id + ':' + it.id + ':' + q.id, had = q => !!f[key(q)] || sc.past, left = T.filter(q => !had(q));
      if (!left.length && !it.done) { if (it.outro) await ui.say(it.outro, p); sc.finish(it); break; }
      /* Při dalším setkání se úvod nepřehrává sám, ale dá se o něj říct. */
      const more = [...(known && it.intro ? [['Zopakovat úvod', it.intro]] : []), ...(it.done && it.outro ? [['Zopakovat závěr', it.outro]] : [])];
      const i = await ui.ask(p, left.length ? (left.length === T.length ? (it.ask || 'Na co se chcete zeptat?') : 'Co vás ještě zajímá?') : 'Chcete si něco zopakovat?', [...T.map(q => ({ text: q.q, done: had(q) })), ...more.map(m => ({ text: m[0], quiet: 1 })), { text: left.length ? 'Vrátíme se později' : 'Rozloučit se', quiet: 1 }]);
      if (i >= T.length + more.length) break;
      if (i >= T.length) { await ui.say(more[i - T.length][1], p); continue; }
      await ui.say(T[i].s, p); f[key(T[i])] = 1; if (T[i].den) N.note(sc.id, it.id, T[i].id); N.store.save();
    }
    if (!T.length) sc.finish(it);
    ui.closeDlg();
  }
  async function info(sc, it) {
    await ui.card({ title: it.title, text: it.text, art: it.art, sources: it.den && it.den[2], kicker: it.kicker });
    if (it.den) N.note(sc.id, it.id);
    if (it.after) { await ui.say(it.after, it.npc); ui.closeDlg(); }
    sc.finish(it);
  }
  N.runItem = async (sc, it, w) => {
    if (it.t === 'zpet') { if (!N.st.zpet) N.st.zpet = { sc: sc.id, x: Math.round(N.heroes[w || 'thor'].x) }; return it.to ? N.go(it.to, it.at) : N.map(); }
    ui.topic(it.name || it.title || it.label);
    if (it.before && !it.done) { await ui.say(it.before, it.npc); ui.closeDlg(); }
    if (it.t === 'npc') return npc(sc, it);
    if (it.t === 'info') return info(sc, it);
    if (it.t === 'ukol') { const r = await it.run(sc, it, w); if (it.den) N.note(sc.id, it.id); if (r !== false) sc.finish(it); return; }
    if (it.t === 'hra') {
      const pct = await N.games[it.game](it.opt || {}); if (pct == null) return;
      N.score(sc.id, it.id, pct); if (it.den) N.note(sc.id, it.id);
      if (it.after) { await ui.say(it.after, it.npc); ui.closeDlg(); }
      sc.finish(it); return;
    }
    if (it.t === 'kruh') { const pool = it.vyber ? it.vyber() : it.otazky, pct = await ui.quiz(pool, it.title || 'Muninn se ptá', it.vyber && pool.length); N.score(sc.id, it.id, pct); if (it.after) { await ui.say(it.after, it.npc); ui.closeDlg(); } sc.finish(it); return; }
    if (it.t === 'exit') { sc.finish(it); return N.follow(it); }
  };
  ui.topic = t => { topic = t || null; };
  N.score = (sid, id, pct) => { const k = 'r:' + sid + ':' + id; N.st.flags[k] = Math.max(N.st.flags[k] || 0, Math.round(pct)); N.store.save(); };
  N.takeFeather = async (sc, it) => {
    if (sc.busy || it.done) return;
    it.done = true; sc.busy = true; N.st.peri[sc.id + ':' + it.id] = 1; N.store.save(); N.hud();
    if (N.sfx) N.sfx.play('feather');
    await N.wait(180); ui.topic(null);
    await ui.card({ cls: 'pirko', title: it.title, kicker: 'Muninnovo pírko', text: it.text, sources: it.zdroje });
    sc.busy = false;
  };

  /* ---------- značky ve světě ---------- */
  const MARK = {
    npc: g => { g.beginPath(); g.roundRect(-8, -7.5, 16, 11, 3); g.fill(); g.beginPath(); g.moveTo(-3, 3); g.lineTo(-5, 8); g.lineTo(3, 3); g.fill(); },
    info: g => { g.beginPath(); g.arc(-1.4, -1.6, 5.4, 0, 7); g.lineWidth = 2.6; g.stroke(); g.beginPath(); g.moveTo(3, 3); g.lineTo(7.4, 7.4); g.stroke(); },
    ukol: g => { g.beginPath(); g.moveTo(2, -9); g.lineTo(-6, 1.6); g.lineTo(-.4, 1.6); g.lineTo(-2, 9); g.lineTo(6.4, -2.4); g.lineTo(.8, -2.4); g.closePath(); g.fill(); },
    hra: g => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 3.9 : 9; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); },
    kruh: g => { g.font = '800 16px "Schibsted Grotesk",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 0, 1); },
    exit: g => { g.beginPath(); g.moveTo(-7, 0); g.lineTo(6, 0); g.moveTo(1, -5.4); g.lineTo(6.6, 0); g.lineTo(1, 5.4); g.lineWidth = 2.8; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); },
    zpet: g => { g.save(); g.scale(-1, 1); MARK.exit(g); g.restore(); }
  };
  const top = (sc, it) => (it.y ?? sc.ground(it.x)) - (it.top ?? (it.t === 'npc' ? 184 * (it.look && it.look.h || 1) : 118));
  N.drawMarks = (g, sc) => {
    for (const it of sc.items) {
      if (it.t === 'pero') { if (!it.done) feather(g, it, sc.t); continue; }
      const open = sc.open(it); if (it.hide && !open) continue;
      if (!open && !it.done) continue;
      const b = N.reduced ? 0 : Math.sin(sc.t * 2.2 + it.x) * 4, y = top(sc, it) + b, done = it.done && it.t !== 'exit', lock = it.t === 'exit' && sc.missing().length;
      g.save(); g.translate(it.x, y); if (done) { g.globalAlpha = .72; g.scale(.72, .72); } if (it.t === 'zpet') g.scale(.84, .84);
      g.fillStyle = 'rgba(6,16,34,.22)'; g.beginPath(); g.arc(1.5, 2.5, 17, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 17, 0, 7); g.fill(); g.beginPath(); g.moveTo(-7, 14); g.lineTo(0, 25); g.lineTo(7, 14); g.fill();
      if (it.who === 'thor' || it.who === 'sif') { g.strokeStyle = it.who === 'thor' ? '#ba0c2f' : '#2450a8'; g.lineWidth = 3.4; g.beginPath(); g.arc(0, 0, 14.6, 0, 7); g.stroke(); }
      if (it.who === 'both') { g.lineWidth = 3.4; g.strokeStyle = '#ba0c2f'; g.beginPath(); g.arc(0, 0, 14.6, Math.PI / 2, Math.PI * 1.5); g.stroke(); g.strokeStyle = '#2450a8'; g.beginPath(); g.arc(0, 0, 14.6, -Math.PI / 2, Math.PI / 2); g.stroke(); }
      g.fillStyle = g.strokeStyle = done ? '#1e7b50' : lock ? '#8b98a6' : INK;
      if (done) { g.lineWidth = 3.4; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-6, 0); g.lineTo(-1.6, 5); g.lineTo(7, -5); g.stroke(); } else (MARK[it.t] || MARK.info)(g);
      g.restore();
    }
  };
  function feather(g, it, t) {
    const b = Math.sin(t * 1.8 + it.x) * 7, a = Math.sin(t * 1.1 + it.x) * .22;
    g.save(); g.translate(it.x, it.y + b); g.fillStyle = K.rg(g, 0, 0, 44, 'rgba(255,255,255,.75)', 'rgba(255,255,255,0)'); g.fillRect(-44, -44, 88, 88); g.rotate(.5 + a); g.scale(1.25, 1.25);
    K.path(g, '#1a2740', 'M0 24C-9 10-10-8 2-26C12-14 12 6 0 24Z'); K.path(g, '#4a6390', 'M0 24C-9 10-10-8 2-26C2-10 1 8 0 24Z'); K.stroke(g, '#ffffff', 1.3, 'M1.6-22C2-6 1 12-1 32'); K.stroke(g, '#0d1728', 1.2, 'M-6 2L-2 6M-6-6L-1-1M8-4L3 1M7 6L2 10');
    g.restore();
  }
  const VERB = { npc: 'Promluvit', info: 'Prohlédnout', ukol: 'Pomoci', hra: 'Zahrát', kruh: 'Odpovědět', exit: 'Jít dál', zpet: 'Vrátit se' };
  N.drawPrompts = (g, sc) => {
    if (sc.busy || dlg.on) return;
    const seen = new Map();
    for (const w of ['thor', 'sif']) { const n = N.heroes[w].near; if (n) seen.set(n, [...(seen.get(n) || []), w]); }
    for (const [it, ws] of seen) {
      const text = it.prompt || (it.t === 'npc' ? (it.name || VERB.npc) : it.label || it.title || VERB[it.t]), y = top(sc, it) - 50;
      g.font = '700 19px "Schibsted Grotesk",system-ui,sans-serif';
      const keys = ws.map(w => ({ w, k: N.st.ctl[w] === 'touch' ? 'Akce' : w === 'thor' ? 'E' : 'Enter' })), kw = keys.map(o => g.measureText(o.k).width + 18);
      const tw = g.measureText(text).width, W = tw + kw.reduce((a, b) => a + b + 6, 0) + 28; let x = N.clamp(it.x - W / 2, sc.cam.x + 12, sc.cam.x + view.w - W - 12);
      const yy = Math.max(y, view.top + sc.cam.y + 62);
      g.fillStyle = 'rgba(6,16,34,.2)'; g.beginPath(); g.roundRect(x + 1, yy - 17, W, 40, 6); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x, yy - 20, W, 40, 6); g.fill();
      let q = x + 10; keys.forEach((o, i) => { const lit = it.who === 'both' && it.press[o.w] != null && sc.t - it.press[o.w] < 1.6; g.fillStyle = o.w === 'thor' ? '#ba0c2f' : '#00205b'; g.beginPath(); g.roundRect(q, yy - 13, kw[i], 26, 4); g.fill(); if (lit) { g.strokeStyle = '#ffd23e'; g.lineWidth = 3; g.stroke(); } g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.k, q + kw[i] / 2, yy + 1); q += kw[i] + 6; });
      g.fillStyle = INK; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(text, q + 4, yy + 1);
      if (it.who === 'both') { g.font = '700 15px "Schibsted Grotesk",system-ui,sans-serif'; const s = ws.length === 2 ? 'Oba zároveň' : 'Tady jsou potřeba oba', sw = g.measureText(s).width + 16; g.fillStyle = INK; g.beginPath(); g.roundRect(x, yy + 24, sw, 24, 4); g.fill(); g.fillStyle = '#fff'; g.fillText(s, x + 8, yy + 37); }
    }
  };

  /* ---------- dva kurzory nad mřížkou karet ---------- */
  ui.duo = (cells, o) => {
    const pos = { thor: 0, sif: Math.min(1, cells.length - 1) }; let live = true;
    const show = () => cells.forEach((e, i) => { e.classList.toggle('c-thor', pos.thor === i && !o.plain); e.classList.toggle('c-sif', pos.sif === i && !o.plain); });
    const off = N.capture((w, b, rep) => {
      if (!live) return;
      if (b === 'act') { if (!rep) o.act(w, w === 'any' ? pos.thor : pos[w]); return; }
      if (w === 'any') return;
      const e = toward(cells[pos[w]], cells, b === 'left' ? -1 : b === 'right' ? 1 : 0, b === 'up' ? -1 : b === 'down' ? 1 : 0);
      if (e) { pos[w] = cells.indexOf(e); e.scrollIntoView({ block: 'nearest' }); if (N.sfx) N.sfx.play('tick'); show(); if (o.move) o.move(w, pos[w]); } else if (o.edge) o.edge(w, b);
    });
    show();
    return { pos, show, off, pause(v) { live = !v; } };
  };

  /* ---------- kvízový kruh ---------- */
  ui.quiz = (pool, title, count) => new Promise(res => {
    const df = N.st.diff, n = Math.min(pool.length, count || [4, 5, 6][df]), qs = N.shuffle(pool).slice(0, n), s = ui.sheet('kviz', title), box = el('div', 'panel'), log = N.log.open('kviz', title); s.append(box);
    let i = 0, sum = 0;
    const one = () => {
      const [q, answers, why] = qs[i], opts = N.shuffle(answers.map((t, k) => ({ t, ok: k === 0 })).slice(0, df ? 4 : 3)); let tries = 0, over = 0, lock = {};
      const head = el('div', 'hlava'), tip = el('div', 'nastroje'); tip.append(N.voice.btn(() => over ? { items: [msg.textContent], line: () => ui.mark([msg], 0), end: () => ui.mark([msg], -1) } : { items: [q, ...opts.map(a => a.t)], line: k => ui.mark([h, ...cells], k), end: () => ui.mark([h, ...cells], -1) }), btn('Co zaznělo', 'maly', () => N.hotkey('KeyT'), 'texty')); head.append(el('p', 'kde', `${title}, ${i + 1} z ${n}`), tip);
      const grid = el('div', 'odpovedi'), cells = opts.map((a, k) => { const b = el('button', 'odp'); b.type = 'button'; b.append(el('span', '', a.t)); const m = el('i', 'zn'); b.append(m); b.addEventListener('click', () => { if (over || b.classList.contains('spatne')) return; d.pos.thor = d.pos.sif = k; lock = {}; d.show(); both(); }); return b; });
      grid.append(...cells);
      const msg = el('p', 'vysledek'), foot = el('div', 'pata'), ok = btn('Potvrdit společně', 'hlavni', () => { if (over) next(); else if (d.pos.thor === d.pos.sif) judge(d.pos.thor); });
      msg.setAttribute('aria-live', 'polite');
      const both = () => { const same = d.pos.thor === d.pos.sif; ok.disabled = !same && !over; cells.forEach((e, k) => { e.classList.toggle('z-thor', !!lock.thor && d.pos.thor === k); e.classList.toggle('z-sif', !!lock.sif && d.pos.sif === k); }); };
      foot.append(msg, ok);
      const h = el('h2', '', q); box.replaceChildren(head, h, grid, foot); box.scrollTop = 0;
      const d = ui.duo(cells, { move: w => { delete lock[w]; both(); }, act: (w, p) => {
        if (over) { if (performance.now() - over > 700) next(); return; } /* na vysvětlení zbude chvíle i druhému */
        if (w === 'any') { if (d.pos.thor === d.pos.sif) judge(p); return; }
        lock[w] = 1; both(); if (N.sfx) N.sfx.play('tap');
        if (lock.thor && lock.sif) { if (d.pos.thor === d.pos.sif) judge(p); else { lock = {}; both(); msg.textContent = 'Každý vybral něco jiného. Dohodněte se na jedné odpovědi.'; } }
        else msg.textContent = w === 'thor' ? 'Thor má vybráno. Teď Ms Thor.' : 'Ms Thor má vybráno. Teď Thor.';
      } });
      both(); ui.fresh();
      const judge = k => {
        if (cells[k].classList.contains('spatne')) return; lock = {}; tries++;
        const right = opts[k].ok;
        if (right || (df && tries >= (df === 1 ? 2 : 1))) {
          over = performance.now(); ui.fresh(); if (N.voice.on()) N.voice.stop(); d.pos.thor = d.pos.sif = opts.findIndex(a => a.ok); d.show(); both();
          cells[opts.findIndex(a => a.ok)].classList.add('spravne'); if (!right) cells[k].classList.add('spatne');
          sum += right ? (tries === 1 ? 1 : df ? .5 : .7) : 0;
          msg.innerHTML = (right ? '<b>Správně.</b> ' : '<b>Tentokrát ne.</b> ') + N.rich(why); N.log.line(log, '?', q); N.log.line(log, '', 'Správná odpověď: ' + opts.find(a => a.ok).t + '.'); N.log.line(log, '', why); ok.querySelector('span').textContent = i < n - 1 ? 'Další otázka' : 'Hotovo'; ok.disabled = false; if (!coarse()) ok.focus({ preventScroll: true });
          if (N.sfx) N.sfx.play(right ? 'good' : 'bad');
        } else { cells[k].classList.add('spatne'); msg.textContent = 'To není ono. Zkuste jinou možnost.'; both(); if (N.sfx) N.sfx.play('bad'); }
      };
      const next = () => { d.off(); i++; if (i < n) one(); else { ui.drop(s); res(sum / n * 100); } };
    };
    one();
  });

  /* ---------- posuvník s podporou více prstů ---------- */
  ui.slider = o => {
    const r = el('div', 'posuvnik ' + (o.who || '')), top = el('div', 'p-hlava'), lab = el('span', 'p-nazev', o.label), val = el('output', 'p-hodnota'), tr = el('div', 'p-draha'), fill = el('i', 'p-plni'), kn = el('b', 'p-jezdec');
    kn.tabIndex = 0; kn.setAttribute('role', 'slider'); kn.setAttribute('aria-label', o.label); kn.setAttribute('aria-valuemin', o.min); kn.setAttribute('aria-valuemax', o.max);
    top.append(lab, val); tr.append(fill, kn); r.append(top, tr); if (o.hint) r.append(el('p', 'p-napoveda', o.hint));
    const api = { root: r, value: o.value, off: false, set(v, quiet) { v = N.clamp(Math.round((v - o.min) / o.step) * o.step + o.min, o.min, o.max); if (v === api.value && !quiet) return; api.value = +v.toFixed(6); const p = (api.value - o.min) / (o.max - o.min) * 100; fill.style.width = p + '%'; kn.style.left = p + '%'; val.textContent = o.fmt ? o.fmt(api.value) : api.value; kn.setAttribute('aria-valuenow', api.value); kn.setAttribute('aria-valuetext', val.textContent); if (!quiet && o.input) o.input(api.value); }, nudge(d) { if (!api.off) api.set(api.value + d * (o.nudge || o.step)); } };
    const from = e => { const q = tr.getBoundingClientRect(); api.set(o.min + (e.clientX - q.left) / q.width * (o.max - o.min)); };
    tr.addEventListener('pointerdown', e => { if (api.off) return; tr.setPointerCapture(e.pointerId); from(e); e.preventDefault(); });
    tr.addEventListener('pointermove', e => { if (tr.hasPointerCapture(e.pointerId)) from(e); });
    api.set(o.value, true);
    return api;
  };

  /* ---------- dotykové ovladače ---------- */
  const P = N.$('#ovladace'); let want = null;
  ui.padMode = m => { want = m; pads(); }; /* minihra si může vyžádat ovladače i mimo scénu */
  function pads() {
    const ctl = N.st.ctl, on = want || (N.scene && !document.body.classList.contains('covered') && !N.paused);
    P.hidden = !on || (ctl.thor !== 'touch' && ctl.sif !== 'touch');
    for (const w of ['thor', 'sif']) { const p = P.querySelector('.' + w); p.hidden = ctl[w] !== 'touch'; p.classList.toggle('jen-akce', want === 'act'); }
  }
  for (const w of ['thor', 'sif']) {
    const p = P.querySelector('.' + w), roc = p.querySelector('.kolebka'), hold = {};
    const steer = e => { const r = roc.getBoundingClientRect(), d = (e.clientX - r.left - r.width / 2) / r.width, b = d < -.07 ? 'left' : d > .07 ? 'right' : null; if (b !== hold.dir) { if (hold.dir) N.release(w, hold.dir); if (b) N.press(w, b); hold.dir = b; roc.dataset.dir = b || ''; } };
    roc.addEventListener('pointerdown', e => { e.preventDefault(); roc.setPointerCapture(e.pointerId); hold.id = e.pointerId; steer(e); });
    roc.addEventListener('pointermove', e => { if (hold.id === e.pointerId) steer(e); });
    const up = e => { if (hold.id !== e.pointerId) return; hold.id = null; if (hold.dir) N.release(w, hold.dir); hold.dir = null; roc.dataset.dir = ''; };
    roc.addEventListener('pointerup', up); roc.addEventListener('pointercancel', up); roc.addEventListener('lostpointercapture', up);
    for (const b of p.querySelectorAll('[data-b]')) {
      const k = b.dataset.b;
      b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add('on'); N.press(w, k); });
      const rel = () => { b.classList.remove('on'); N.release(w, k); };
      b.addEventListener('pointerup', rel); b.addEventListener('pointercancel', rel); b.addEventListener('lostpointercapture', rel);
    }
  }
  document.addEventListener('contextmenu', e => { if (e.target.closest('#ovladace,#svet')) e.preventDefault(); });

  /* ---------- přechody ---------- */
  /* Zatmění mezi scénami. Dokud se obraz nevymění, další se nespustí (vrátí false), i kdyby oba hráči zmáčkli tlačítko naráz. */
  let fading = false, turn = 0;
  ui.fading = () => fading;
  ui.fade = async fn => {
    if (fading) return false; fading = true; const z = N.$('#zaves'), n = ++turn; z.classList.add('on'); await N.wait(N.reduced ? 60 : 380);
    try { await fn(); await N.wait(60); } finally { fading = false; if (n === turn) z.classList.remove('on'); }
    await N.wait(N.reduced ? 40 : 260); return true;
  };
  ui.busyMenu = () => !!layer.children.length || dlg.on;
})();
