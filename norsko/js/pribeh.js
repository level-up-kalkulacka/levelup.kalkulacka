/* Průběh hry: titulní obrazovka, nastavení, mapa, kapitoly, deník a menu. */
'use strict';
(function () {
  const N = window.N, K = N.K, el = N.el, ui = N.ui, view = N.view, btn = ui.btn;
  N.order = ['prolog', 'vikingove', 'nezavislost', 'valka', 'sever', 'ropa', 'ekonomika', 'politika', 'oslo', 'lide', 'finale'];
  const MIDDLE = N.order.slice(1, -1), LEVELS = [
    ['Výletník', 'Prohrát se nedá. Kvízy mají tři možnosti a na správnou odpověď přijdete vždycky. Huginn radí, kdykoli zavoláte.'],
    ['Objevitel', 'Čtyři možnosti a dva pokusy na otázku. V minihrách je potřeba trochu přesnosti.'],
    ['Sága', 'Čtyři možnosti, jediný pokus a víc otázek. Minihry jsou přísné a Huginn mlčí.']];
  const allDone = () => MIDDLE.every(c => N.st.done[c]);
  const memory = () => { const d = Object.values(N.st.done); return d.length ? Math.round(d.reduce((a, b) => a + b.pct, 0) / N.order.length) : 0; };
  N.memory = memory;
  /* Zavře všechno otevřené a uvolní vstup. Rozehraný dialog se tím bez následků opustí. */
  const clear = () => { N.$('#vrstva').replaceChildren(); ui.closeDlg(); ui.topic(null); N.stack.length = 0; N.releaseAll(); N.stage = null; N.paused = false; ui.padMode(null); ui.sync(); };

  N.clear = clear;

  /* ---------- titulní obrazovka ---------- */
  function titleArt() {
    let cache = null, key = '';
    const paint = (g, w) => {
      K.ridge(g, { L: w, y: 505, h: 150, seed: 8, col: '#2b6a80', haze: '#6fb0b5', step: 150 });
      K.mountain(g, { x: w * .3, y: 505, w: 560, h: 270, seed: 11, col: '#28637b', haze: '#5a9ba4', snow: .26, snowCol: '#dcebf1', snowSh: '#94b5c8', peak: .5 }); K.mountain(g, { x: w - 640, y: 510, w: 620, h: 330, seed: 5, col: '#215a73', haze: '#5a9ba4', snow: .28, snowCol: '#eaf4f8', snowSh: '#a3c1d2', peak: .4 });
      K.mountain(g, { x: -320, y: 520, w: 820, h: 250, seed: 21, col: '#143c56', haze: '#2f6b80', peak: .3 }); K.mountain(g, { x: w - 380, y: 520, w: 800, h: 480, seed: 31, col: '#16405b', haze: '#3a7a8c', snow: .2, snowCol: '#dcebf1', snowSh: '#94b5c8', peak: .5 });
      K.water(g, 0, w, 498, 730, '#4f94a0', '#0f3350');
      const r = N.rng(4); for (let i = 0; i < 46; i++) { const x = r() * w, y = 505 + r() * r() * 190; g.fillStyle = `rgba(255,255,255,${.05 + r() * .12})`; g.fillRect(x, y, 30 + r() * 120, 1.5 + r() * 1.5); }
    };
    return { draw(g, t) {
      const { w, h, top, S } = view, k = w + 'x' + h + 'x' + S, tt = N.reduced ? 3 : t;
      if (k !== key) { key = k; cache = document.createElement('canvas'); cache.width = Math.round(w * S); cache.height = Math.round(h * S); const q = cache.getContext('2d'); q.setTransform(S, 0, 0, S, 0, -top * S); paint(q, w); }
      g.setTransform(S, 0, 0, S, 0, -top * S); g.fillStyle = K.vg(g, top, 560, '#081a35', '#0f3a5a', '#2a7488'); g.fillRect(0, top, w, h);
      K.stars(g, w, 330, 80, tt, 9, top); K.aurora(g, w, tt, [['#4fe6a6', '#2f86c8'], ['#5fd8c0', '#6f62d0']], { y: 270, h: 300 - top * .5, a: .78 });
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(cache, 0, 0); g.setTransform(S, 0, 0, S, 0, -top * S);
      K.at(g, w * .56 + 10, 566, .5, () => K.vikingShip(g, 0, 0, 1, tt, {}));
      K.glint(g, 0, w, 520, 700, tt, 'rgba(220,250,245,.5)', 30, 6);
      g.fillStyle = K.hg(g, 0, w * .62, 'rgba(6,20,42,.86)', 'rgba(6,20,42,.6)', 'rgba(6,20,42,0)'); g.fillRect(0, top, w * .62, h);
      /* skála s hrdiny */
      const x = w - 330; K.poly(g, '#0d2438', [x - 110, 760, x - 76, 640, x - 30, 600, x + 90, 588, x + 210, 596, x + 340, 584, w + 40, 590, w + 40, 760]); K.poly(g, '#1d455e', [x - 30, 600, x + 90, 588, x + 210, 596, x + 340, 584, w + 40, 590, w + 40, 598, x + 210, 606, x + 90, 598, x - 22, 612]);
      const sc = { ground: () => 592 }; for (const [who, dx, dir] of [['sif', 74, -1], ['thor', 196, -1]]) N.drawHero(g, { who, x: x + dx, y: 592, dir, ph: 0, sp: 0, act: 0, air: false }, tt, sc);
      const a = N.reduced ? 1 : t * .35; K.raven(g, w * .66 + Math.cos(a) * w * .13, 190 + Math.sin(a * 2) * 40, .95, t, true, Math.sin(a) > 0 ? -1 : 1);
    } };
  }
  N.title = () => {
    N.leave(); clear(); N.hud(); N.stage = titleArt(); if (N.sfx) N.sfx.mood('titul');
    const s = ui.sheet('titul', 'Úvodní obrazovka'), box = el('div', 'nazev'), saved = N.st.started, c = N.st.cur, n = Object.keys(N.st.done).length;
    box.append(el('h1', '', 'Havran bez paměti'), el('p', 'pod', 'Thor a Ms Thor poznávají Norsko'));
    if (!saved || !(n || (c && c.sc))) box.append(el('p', 'popis', 'Poznávací adventura pro dva u jedné obrazovky. Zhruba dvě hodiny od Yggdrasilu po dnešní Oslo.'));
    else box.append(el('p', 'popis', (c && c.sc && N.scenes[c.sc] ? `Rozehráno: ${N.scenes[c.sc].title}. ` : '') + (n ? `Hotovo ${n} z ${N.order.length} kapitol.` : '')));
    if (N.novinky) box.append(el('p', 'popis', 'Nově se můžete vrátit k textům, místům i lidem a delší texty si nechat přečíst. Váš postup zůstal uložený.'));
    const nav = el('div', 'tlacitka'), go = (fn) => () => { off(); fn(); };
    let first;
    if (saved) { first = btn('Pokračovat', 'hlavni velke', go(resume)); nav.append(first, btn('Začít znovu', 'velke', go(() => N.confirm('Začít novou hru? Dosavadní postup se smaže.', 'Začít znovu', () => { N.store.reset(); setup(true); }, N.title)))); }
    else { first = btn('Začít hru', 'hlavni velke', go(() => setup(true))); nav.append(first); }
    nav.append(btn('Přenést postup', 'velke', go(() => transfer(N.title)))); if (saved) nav.append(btn('Nastavení', 'velke', go(() => setup(false, N.title))));
    box.append(nav); s.append(box);
    const off = ui.nav(s, { first });
  };
  const resume = () => { const c = N.st.cur; if (c && c.ch && c.sc && N.scenes[c.sc]) enter(c.sc); else if (!N.st.done.prolog) N.play('prolog'); else N.map(); };
  N.confirm = (text, yes, onYes, onNo) => {
    const s = ui.sheet('dotaz', text), p = el('div', 'panel'); p.append(el('p', 'velky', text)); const f = el('div', 'pata'), no = btn('Zpět', '', () => { off(); ui.drop(s); onNo && onNo(); }); f.append(no, btn(yes, 'hlavni', () => { off(); ui.drop(s); onYes(); })); p.append(f); s.append(p);
    const off = ui.nav(s, { first: no });
  };

  /* ---------- nastavení ---------- */
  const KEYS = { thor: [['W', 'skok'], ['A', 'vlevo'], ['D', 'vpravo'], ['E', 'akce']], sif: [['↑', 'skok'], ['←', 'vlevo'], ['→', 'vpravo'], ['Enter', 'akce']] };
  function setup(fresh, back) {
    const st = N.st, s = ui.sheet('nastaveni', 'Nastavení hry'), p = el('div', 'panel'); s.append(p);
    if (fresh) { const touch = matchMedia('(pointer: coarse)').matches; st.ctl = { thor: touch ? 'touch' : 'keys', sif: touch ? 'touch' : 'keys' }; }
    p.append(el('h2', '', 'Jak budete hrát?'), el('p', 'perex', 'Každý si vybere své ovládání. Jde to i napůl: jeden na klávesnici, druhý na obrazovce.'));
    const two = el('div', 'dvojice'), tip = el('p', 'mala', 'Hrajete na iPadu? V Nastavení, v části Multitasking a gesta, vypněte gesta čtyřmi a pěti prsty. Jinak vás hra ve dvou může přepnout do jiné aplikace.'); let first;
    for (const w of ['thor', 'sif']) {
      const c = el('div', 'hrac ' + w), cv = el('canvas', 'tvar'), seg = el('div', 'volic'), help = el('div', 'klavesy');
      ui.art(cv, (g, W, H) => { K.rect(g, w === 'thor' ? '#ba0c2f' : '#00205b', 0, 0, W, H); N.portrait(g, N.looks[w], W, H, 1, false); }, 132, 120);
      const paint = () => { for (const b of seg.children) b.setAttribute('aria-pressed', String(b.dataset.v === st.ctl[w])); help.replaceChildren(...(st.ctl[w] === 'keys' ? KEYS[w].map(([k, t]) => { const q = el('span'); q.append(el('kbd', '', k), t); return q; }) : [el('span', '', w === 'thor' ? 'Ovladač vlevo dole: pohyb, skok a akce.' : 'Ovladač vpravo dole: pohyb, skok a akce.')])); tip.hidden = st.ctl.thor !== 'touch' || st.ctl.sif !== 'touch'; };
      for (const [v, t] of [['keys', 'Klávesnice'], ['touch', 'Dotyk']]) { const b = btn(t, '', () => { st.ctl[w] = v; paint(); }); b.dataset.v = v; seg.append(b); first = first || b; }
      const q = el('div', 'h-telo'); q.append(el('h3', '', w === 'thor' ? 'Thor' : 'Ms Thor'), el('p', 'mala', w === 'thor' ? 'bůh hromu, nese Stormbreaker' : 'bohyně Sif, nese Mjölnir'), seg, help); c.append(cv, q); paint(); two.append(c);
    }
    p.append(two, tip, el('h2', '', 'Jak náročné to má být?'));
    const lv = el('div', 'urovne'); const mark = () => [...lv.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === st.diff)));
    LEVELS.forEach(([t, d], i) => { const b = el('button', 'uroven'); b.type = 'button'; b.append(el('b', '', t), el('span', '', d)); b.addEventListener('click', () => { st.diff = i; mark(); }); lv.append(b); }); mark(); p.append(lv);
    p.append(el('p', 'mala', 'Obojí jde kdykoli změnit v menu. ' + (N.store.works() ? 'Postup se ukládá sám v tomto prohlížeči.' : 'Tento prohlížeč ale neumožňuje ukládání. Než hru zavřete, opište si v menu kód pro přenos postupu.')));
    const spol = el('div', 'klavesy spolecne'); [['T', 'co zaznělo'], ['P', 'přečíst nahlas'], ['M', 'místa a lidé'], ['J', 'deník'], ['H', 'rada'], ['Esc', 'menu']].forEach(([k, t]) => { const q = el('span'); q.append(el('kbd', '', k), t); spol.append(q); }); if (!matchMedia('(pointer: coarse)').matches) p.append(spol);
    const f = el('div', 'pata'); if (fresh) f.append(btn('Zpět', '', () => { off(); ui.drop(s); N.title(); }));
    const ok = btn(fresh ? 'Vyrazit' : 'Hotovo', 'hlavni', () => { off(); ui.drop(s); N.store.save(); N.resize(); if (fresh) { N.st.started = 1; N.store.save(); N.play('prolog'); } else if (back) back(); }); f.append(ok); p.append(f);
    const off = ui.nav(p, { first: fresh ? ok : first });
  }

  /* ---------- přenos postupu ---------- */
  function transfer(back) {
    const s = ui.sheet('prenos', 'Přenos postupu'), p = el('div', 'panel'); s.append(p);
    p.append(el('h2', '', 'Přenést postup na jiné zařízení'), el('p', '', (N.store.works() ? 'Postup je uložený jen v tomto prohlížeči.' : 'Tento prohlížeč postup neukládá, proto si kód opište.') + ' Kód přenese dokončené kapitoly, pírka a obtížnost, například z iPadu na MacBook.'));
    if (N.st.started) { const c = N.code.make(); const o = el('output', 'kod', c); p.append(el('p', 'mala', 'Váš kód:'), o); }
    const l = el('label', '', 'Kód z jiného zařízení'), i = el('input'); i.type = 'text'; i.autocomplete = 'off'; i.spellcheck = false; i.setAttribute('autocapitalize', 'characters'); i.placeholder = 'například 1K-K-------.0000.1C.4F'; l.append(i); const msg = el('p', 'vysledek'); msg.setAttribute('aria-live', 'polite');
    const f = el('div', 'pata'), b0 = btn('Zpět', '', () => { off(); ui.drop(s); back(); }); f.append(b0, btn('Načíst kód', 'hlavni', () => { const r = N.code.read(i.value); if (!r) { msg.textContent = 'Tenhle kód nesedí. Zkontrolujte, jestli je opsaný celý i s tečkami.'; i.focus(); return; } r.ctl = N.st.ctl; r.snd = N.st.snd; for (const k of ['hlas', 'hlasC']) if (N.st[k]) r[k] = N.st[k]; N.st = r; N.store.save(); off(); ui.drop(s); N.map(); })); p.append(l, msg, f);
    const off = ui.nav(p, { first: b0 });
  }

  /* ---------- mapa ---------- */
  const PINS = { prolog: [62, 292, null], vikingove: [440, 884, 'Oseberg'], nezavislost: [62, 756, 'Bergen'], valka: [262, 948, 'Rjukan'], sever: [352, 262, 'Tromso'], ropa: [62, 890, 'Stavanger'], ekonomika: [48, 824, 'Hardanger'], politika: [452, 756, 'Oslo'], oslo: [474, 820, 'Oslo'], lide: [96, 664, 'Alesund'], finale: [62, 368, null] };
  const VB = [-140, 212, 870, 770];
  N.map = () => {
    N.leave(); clear(); N.st.cur = N.st.zpet = null; N.store.save(); N.hud(); N.stage = { draw(g) { g.fillStyle = '#12355b'; g.fillRect(0, 0, view.w, view.h); } }; if (N.sfx) N.sfx.mood('mapa');
    const s = ui.sheet('mapa', 'Mapa Norska'), m = el('div', 'm-kresba'), side = el('div', 'm-panel'), done = N.st.done, open = c => c === 'prolog' || (c === 'finale' ? allDone() : !!done.prolog);
    const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('viewBox', VB.join(' ')); sv.setAttribute('aria-hidden', 'true');
    let g = ''; for (const k of ['Sweden', 'Finland', 'Denmark', 'Russia', 'Estonia', 'Latvia']) g += `<path class="soused" d="${N.mapa.obrysy[k]}"/>`;
    g += `<path class="norsko" d="${N.mapa.obrysy.Norway}"/><path class="kruh" d="M-140 392Q340 330 730 442"/><text class="m-text" x="176" y="350">polární kruh</text>`;
    for (const k of N.order) { const [x, y, p] = PINS[k]; if (p) { const [a, b] = N.mapa.mista[p]; g += `<path class="vod" d="M${x} ${y}L${a} ${b}"/><circle class="bod" cx="${a}" cy="${b}" r="4"/>`; } }
    ['#ba0c2f', '#e8863a', '#f2c230', '#3f9d62', '#2f7fd0'].forEach((c, i) => { g += `<path fill="none" stroke="${c}" stroke-width="5" opacity=".8" d="M-140 ${276 + i * 5}Q-40 ${216 + i * 5} 54 ${300 + i * 5}"/>`; });
    sv.innerHTML = g; m.append(sv);
    const next = N.order.find(c => open(c) && !done[c]) || 'oslo'; let sel = next; const pins = {};
    N.order.forEach((c, i) => { const [x, y] = PINS[c], b = el('button', 'spendlik'); b.type = 'button'; b.style.left = (x - VB[0]) / VB[2] * 100 + '%'; b.style.top = (y - VB[1]) / VB[3] * 100 + '%'; const n = el('i'); if (done[c]) n.innerHTML = ui.icons.ok; else n.textContent = i; b.append(n, el('span', '', N.chapters[c].short || N.chapters[c].title)); b.classList.toggle('hotovo', !!done[c]); b.classList.toggle('zamceno', !open(c)); if (PINS[c][0] < 330 && c !== 'valka') b.classList.add('levy'); b.addEventListener('click', () => pick(c, true)); b.addEventListener('focus', () => { if (sel !== c) pick(c); }); pins[c] = b; m.append(b); });
    const fe = N.feathers(), got = fe.filter(f => N.st.peri[f]).length;
    function pick(c, go) {
      sel = c; const h = N.chapters[c], d = done[c]; for (const k in pins) pins[k].classList.toggle('vybrano', k === c);
      /* Hotovou kapitolu jde navštívit bez ztráty postupu, nebo projít celou znovu. */
      const at = N.st.at[c], b = d && !at ? btn('Místa a lidé', 'hlavni velke', () => N.places(c), 'mista') : btn(at ? 'Pokračovat v kapitole' : 'Vydat se tam', 'hlavni velke', () => { off(); N.play(c); }); b.disabled = !open(c);
      const head = el('div', 'm-hlava'); head.append(el('p', 'kde', `Muninnova paměť ${memory()} %`), el('div', 'pruh')); head.lastChild.append(el('i')); head.lastChild.firstChild.style.width = memory() + '%'; head.append(el('p', 'mala', `Dokončeno ${Object.keys(done).length} z ${N.order.length} kapitol, pírka ${got} z ${fe.length}`)); if (!N.store.works()) head.append(el('p', 'mala', 'Prohlížeč postup neukládá. Kód pro pokračování najdete v menu.'));
      const det = el('div', 'm-detail'); if (open(c)) { const o = N.postcard(c); o.setAttribute('aria-hidden', 'true'); det.append(o); } det.append(el('p', 'kde', h.where), el('h2', '', h.title), el('p', '', h.about)); if (d) det.append(el('p', 'mala', `Hotovo, paměť ${d.pct} %`)); else if (!open(c)) det.append(el('p', 'mala', c === 'finale' ? 'Otevře se, až projdete všech devět míst v Norsku.' : 'Nejdřív je potřeba dokončit prolog.')); else det.append(el('p', 'mala', `Asi ${h.min} minut` + (c === next && c !== 'prolog' ? '. Tady doporučujeme pokračovat.' : '.')));
      const rada = el('div', 'm-volby'); rada.append(b); if (b.disabled) rada.replaceChildren(b); else if (!d && N.seen(c).length) rada.append(btn('Místa a lidé', '', () => N.places(c))); if (d) rada.append(btn('Projít znovu', '', () => { off(); N.play(c, true); })); rada.append(N.voice.btn(() => [h.title, h.about], '')); det.append(rada); const li = el('div', 'm-seznam'); N.order.forEach(k => { const q = btn(N.chapters[k].title, k === c ? 'vybrano' : '', () => pick(k, true), done[k] ? 'ok' : null); if (!open(k)) q.classList.add('zamceno'); li.append(q); });
      const foot = el('div', 'm-pata'); foot.append(btn('Deník', '', () => journal(), 'den'), btn('Co zaznělo', '', () => N.history(), 'texty'), btn('Menu', '', () => menu(), 'menu')); side.replaceChildren(head, det, li, foot); if (go && !b.disabled) b.focus({ preventScroll: true });
    }
    s.append(m, side); pick(sel);
    const off = ui.nav(s, { first: pins[sel] });
  };

  /* ---------- kapitoly ---------- */
  N.play = async (c, again) => {
    const h = N.chapters[c]; clear(); N.st.zpet = null;
    if (again) { delete N.st.at[c]; for (const k of Object.keys(N.st.flags)) if (h.scenes.some(s => k.startsWith(s + ':') || k.startsWith('q:' + s + ':') || k.startsWith('r:' + s + ':') || k.startsWith('m:' + s + ':') || k === 'in:' + s)) delete N.st.flags[k]; }
    N.st.cur = { ch: c, sc: null }; if (N.sfx) N.sfx.play('bifrost');
    N.leave(); N.hud(); N.stage = { draw(g, t) { bifrost(g, t, h, innerHeight < 520 ? .55 : .36); } };
    const s = ui.sheet('uvod', h.title), p = el('div', 'u-text'); p.append(el('p', 'kde', h.where), el('h2', '', h.title), el('p', '', h.about)); const f = el('div', 'tlacitka'), last = !again && N.st.at[c], to = h.scenes.includes(last) ? last : h.scenes[0], b = btn(to === h.scenes[0] ? 'Vstoupit' : 'Pokračovat v kapitole', 'hlavni velke', () => { off(); enter(to); }); f.append(b); if (c !== 'prolog') f.append(btn('Zpět na mapu', 'velke', () => { off(); N.map(); })); f.append(N.voice.btn(() => [h.title, h.about], 'velke')); p.append(f); s.append(p); N.log.add('uvod', h.title, [h.about], h.where);
    const off = ui.nav(s, { first: b });
  };
  /* Bifröst: duha, po které se cestuje mezi kapitolami. V úvodu vede níž (low), aby hrdinové nestáli za textem. */
  function bifrost(g, t, h, low = 0) {
    const { w, h: H } = view, cy = H * (1.52 + low), [a, b] = h.colors || ['#0d2a47', '#2b6f86']; g.fillStyle = K.vg(g, 0, H, a, b); g.fillRect(0, 0, w, H); K.stars(g, w, H * .7, 70, N.reduced ? 0 : t, 13, 0);
    const u = N.reduced ? 1 : N.ease(N.clamp(t / 1.3, 0, 1)); g.save(); g.lineCap = 'butt'; ['#ba0c2f', '#e8863a', '#f2c230', '#3f9d62', '#2f7fd0', '#6a55b8'].forEach((c, i) => { g.strokeStyle = c; g.globalAlpha = .92; g.lineWidth = 17; g.beginPath(); g.arc(w * .5, cy, H * 1.18 - i * 16, Math.PI * 1.12, Math.PI * (1.12 + .76 * u)); g.stroke(); }); g.restore();
    const a0 = Math.PI * (1.12 + .76 * Math.min(u, .4 + .02 * Math.sin(t))), R = H * 1.18 + 9; [['thor', -.05], ['sif', .02]].forEach(([k, d]) => { const x = w * .5 + Math.cos(a0 + d) * R, y = cy + Math.sin(a0 + d) * R; g.save(); N.drawHero(g, { who: k, x, y, dir: 1, ph: u < 1 ? t * 9 : 0, sp: u < 1 ? 1 : 0, act: 0, air: false }, t, { ground: () => y }); g.restore(); });
  }
  N.bifrost = bifrost;
  async function enter(sid, at, uvod) {
    let sc; const ok = await ui.fade(() => {
      const ch = N.chapterOf(sid), S = N.chapters[ch].scenes, a = N.st.at[ch], z = N.st.zpet; clear(); N.st.cur = { ch, sc: sid };
      /* Nejdál došlá scéna se návratem neposune zpátky a návštěva hotové kapitoly ji nezačne hrát znovu. */
      if (a ? S.indexOf(sid) > S.indexOf(a) : !(N.st.done[ch] && z)) N.st.at[ch] = sid;
      if (z && z.sc === sid) N.st.zpet = null;
      N.enter(sid, at); sc = N.scene; sc.busy = true; ui.sync(); });
    if (!ok) return;
    const d = N.scenes[sid], f = 'in:' + sid, first = !N.st.flags[f];
    if (d.intro && (first || uvod)) { await ui.say(d.intro, d.npc); ui.closeDlg(); }
    if (d.tip && first) N.hint(d.tip(), 9000);
    N.st.flags[f] = 1; N.store.save(); if (N.stack.length === 0) N.releaseAll(); sc.busy = false;
  }
  N.go = enter;
  N.follow = async it => { if (ui.fading()) return; return it.to ? enter(it.to, it.at) : N.scene.past ? N.back() : finish(); };
  async function finish() {
    const c = N.st.cur.ch, h = N.chapters[c], r = []; for (const s of h.scenes) for (const k in N.st.flags) if (k.startsWith('r:' + s + ':')) r.push(N.st.flags[k]);
    const pct = r.length ? Math.round(r.reduce((a, b) => a + b, 0) / r.length) : 100, old = N.st.done[c]; N.st.done[c] = { pct: Math.max(pct, old ? old.pct : 0) }; N.st.cur = N.st.zpet = null; delete N.st.at[c]; N.store.save();
    if (h.end) return h.end(pct);
    const fe = h.scenes.flatMap(s => N.scenes[s].items.filter(i => i.t === 'pero').map(i => s + ':' + i.id)), got = fe.filter(f => N.st.peri[f]).length;
    await ui.fade(() => { N.leave(); clear(); N.hud(); N.stage = { draw(g, t) { bifrost(g, t + 9, h); } }; if (N.sfx) { N.sfx.mood('mapa'); N.sfx.play('done'); }
      const s = ui.sheet('konec', 'Kapitola dokončena'), p = el('div', 'panel'); p.append(el('p', 'kde', h.title), el('h2', '', h.solemn ? 'Tohle si Muninn ponese dál' : pct >= 85 ? 'Muninn si vzpomněl skoro na všechno' : pct >= 55 ? 'Muninn si vzpomněl na to hlavní' : 'Muninnovi se paměť vrací'));
      if (!h.solemn) { const q = el('div', 'skore'); q.append(el('b', '', pct + ' %'), el('span', '', 'obnovené paměti' + (fe.length ? `, pírka ${got} z ${fe.length}` : ''))); p.append(q); }
      const u = el('ul', 'souhrn'); for (const t of h.sum) { const l = el('li'); l.innerHTML = N.rich(t); u.append(l); } p.append(u); const f = el('div', 'pata'), b = btn('Na mapu', 'hlavni', () => { off(); N.map(); }); N.log.add('konec', h.title, h.sum, 'Co si z kapitoly odnést'); f.append(N.voice.btn(() => ({ items: h.sum, line: k => ui.mark([...u.children], k), end: () => ui.mark([...u.children], -1) }), ''), btn('Otevřít deník', '', () => journal(c), 'den'), b); p.append(f); s.append(p); const off = ui.nav(s, { first: b }); });
  }

  /* ---------- deník ---------- */
  const nadpis = (t, text) => { const h = el('div', 'nadpis'); h.append(el('h4', '', t), N.voice.btn(() => [t, text], 'maly jen-ico')); return h; };
  function journal(c0) {
    if (N.$('.denik')) return; const was = N.paused; N.paused = true; const s = ui.sheet('denik', 'Deník'), p = el('div', 'panel siroky'), nav = el('div', 'd-kapitoly'), body = el('div', 'd-obsah'); if (N.sfx) N.sfx.play('page');
    const chs = N.order.filter(c => N.entries(c).some(([id]) => N.st.den[id])), close = () => { off(); ui.drop(s); N.paused = was; ui.sync(); }, head = el('div', 'd-hlava'), x = btn('Zavřít', '', close, 'ne'); s._close = close; head.append(el('h2', '', 'Deník'), x);
    const show = c => { for (const b of nav.children) { b.setAttribute('aria-pressed', String(b.dataset.c === c)); if (b.dataset.c === c) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } body.scrollTop = 0; body.replaceChildren();
      if (c === 'pirka') { const f = N.feathers().filter(k => N.st.peri[k]); body.append(el('h3', '', `Muninnova pírka (${f.length} z ${N.feathers().length})`)); if (!f.length) body.append(el('p', '', 'Zatím žádné. Pírka poletují ve scénách, některá výš, než dosáhnete ze země.')); for (const k of f) { const [a, b] = k.split(':'), it = N.scenes[a].items.find(i => i.id === b), q = el('article'); q.append(nadpis(it.title, it.text), el('p', '', it.text), ui.links(it.zdroje)); body.append(q); } return; }
      if (!c) { body.append(el('p', '', 'Deník je zatím prázdný. Zapisuje se sám, když si něco prohlédnete nebo se někoho zeptáte.')); return; }
      body.append(el('h3', '', N.chapters[c].title)); for (const [id, [t, d, z]] of N.entries(c)) if (N.st.den[id]) { const q = el('article'), dd = el('p'); dd.innerHTML = N.rich(d); q.append(nadpis(t, d), dd, ui.links(z)); body.append(q); } };
    for (const [c, t] of [...chs.map(c => [c, N.chapters[c].title]), ['pirka', 'Pírka']]) { const b = btn(t, '', () => show(c)); b.dataset.c = c; nav.append(b); }
    const w = el('div', 'd-telo'); w.append(nav, body); p.append(head, w); s.append(p); show(c0 && chs.includes(c0) ? c0 : (N.st.cur && chs.includes(N.st.cur.ch) ? N.st.cur.ch : chs[chs.length - 1]));
    const off = ui.nav(p, { first: x, key: (q, b) => { if ((b === 'up' || b === 'down') && !nav.contains(document.activeElement)) { body.scrollBy({ top: b === 'down' ? 90 : -90 }); return true; } return false; } });
  }
  N.journal = journal;

  /* ---------- menu ---------- */
  function menu() {
    if (N.$('.menu')) return; const was = N.paused; N.paused = true; N.store.save(); const s = ui.sheet('menu', 'Menu'), p = el('div', 'panel uzky'), close = () => { N.voice.changed = null; off(); ui.drop(s); N.paused = was; ui.sync(); }; s._close = close;
    const first = btn(N.st.cur ? 'Pokračovat ve hře' : 'Zavřít menu', 'hlavni', close), kam = el('div', 'po-dvou'), dal = el('div', 'po-dvou'), act = (box, t, fn, icon) => box.append(btn(t, '', () => { close(); fn(); }, icon));
    act(kam, 'Co zaznělo', () => N.history(), 'texty'); act(kam, 'Místa a lidé', () => N.places(), 'mista'); act(kam, 'Deník', () => journal(), 'den'); if (N.st.done.prolog && N.st.cur) act(kam, 'Mapa Norska', () => N.map(), 'mapa');
    const hold = fn => () => { N.paused = true; fn(() => { N.paused = was; ui.sync(); }); };
    act(dal, 'Ovládání a obtížnost', hold(back => setup(false, back))); act(dal, 'Přenést postup', hold(transfer));
    if (document.fullscreenEnabled) act(dal, document.fullscreenElement ? 'Zrušit celou obrazovku' : 'Na celou obrazovku', () => { const q = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); if (q && q.catch) q.catch(() => N.hint('Prohlížeč celou obrazovku nepovolil.')); });
    act(dal, 'Titulní obrazovka', () => N.title());
    const radek = (t, opts, get, set) => { const r = el('div', 'radek'), g = el('div', 'volic'), mark = () => { for (const b of g.children) b.setAttribute('aria-pressed', String(b._v === get())); }; r.append(el('span', '', t), g); for (const [n, v] of opts) { const b = btn(n, '', () => { set(v); mark(); N.store.save(); }); b._v = v; g.append(b); } mark(); return r; };
    const zvuk = [['music', 'Hudba'], ['fx', 'Zvuky']].map(([k, t]) => radek(t, [['Vypnout', 0], ['Tiše', .45], ['Naplno', 1]], () => N.st.snd[k], v => { N.st.snd[k] = v; if (N.sfx) N.sfx.volume(); }));
    /* Hlas se může ohlásit až za chvíli, proto se řádek umí překreslit. */
    const hlas = el('div', 'm-hlas'), V = N.voice, zmena = k => v => { V.stop(); N.st[k] = v; cteni(); }, cteni = () => {
      const r = [], t = el('div', 'z-uvod'), o = V.about(); if (V.modes().length > 1) r.push(radek('Předčítání', [['Claude', 'claude'], ['Zařízení', 'zarizeni']], () => V.mode(), zmena('hlas')));
      if (V.mode() === 'claude' && V.names().length > 1) { const q = radek('Hlas Claude', [['Výchozí', null], ...V.names().map(n => [n[0].toUpperCase() + n.slice(1), n])], () => N.st.hlasC || null, zmena('hlasC')); q.classList.add('pod-sebou'); r.push(q); }
      t.append(el('p', 'mala', o), V.btn(() => [o])); hlas.replaceChildren(...r, t); V.check();
    }; V.changed = cteni; cteni();
    p.append(el('h2', '', 'Přestávka'), first, kam, ...zvuk, hlas); if (matchMedia('(pointer: coarse)').matches) p.append(el('p', 'mala', 'Nic neslyšíte? Podívejte se, jestli iPad není v tichém režimu.')); p.append(dal);
    s.append(p); const off = ui.nav(p, { first });
  }
  /* ---------- rady ---------- */
  function advice() {
    const sc = N.scene; if (!sc || sc.busy) return;
    if (sc.past) { N.hint('Huginn: „Tady už máte hotovo. Můžete si popovídat, rozhlédnout se' + (N.st.zpet ? ' a vrátit se tlačítkem vlevo nahoře.“' : '.“'), 5200); return; }
    if (N.st.diff === 2) { N.hint('Huginn: „Na Sáze neradím.“'); return; }
    const m = sc.missing().filter(i => sc.open(i)), x = (N.heroes.thor.x + N.heroes.sif.x) / 2, dir = i => i.x > x + 90 ? 'vpravo' : i.x < x - 90 ? 'vlevo' : 'přímo tady';
    if (m.length) { const i = m.reduce((a, b) => Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a); N.hint(`Huginn: „${i.name || i.label || i.title}, ${dir(i)}.${i.who === 'both' ? ' Akci stiskněte oba zároveň.' : ''}“`, 5200); return; }
    const p = sc.items.filter(i => i.t === 'pero' && !i.done); if (p.length) { N.hint(`Huginn: „Všechno důležité máte. Někde ${dir(p[0])} ale ještě poletuje pírko.“`, 5200); return; }
    const e = sc.items.find(i => i.t === 'exit'); N.hint(e ? `Huginn: „Hotovo. Dál se jde ${dir(e)}.“` : 'Huginn: „Tady už je hotovo.“', 4600);
  }
  /* Klávesy a ikony společné oběma hráčům. Otevřený list se stejnou klávesou zavře, jinou se vymění za jiný. */
  const LIST = { KeyJ: ['denik', () => journal()], KeyT: ['zaznelo', () => N.history()], KeyM: ['mista', () => N.places()] };
  N.hotkey = code => {
    if (code === 'Escape' && N.voice.on()) { N.voice.stop(); return; }
    if (code === 'KeyP') { N.voice.key(); return; }
    if (ui.fading() || (N.scene && N.scene.busy && !ui.busyMenu())) return;
    const L = N.$('#vrstva').lastElementChild, K = LIST[code];
    if (L && L._close && (code === 'Escape' || (K && L.classList.contains(K[0])))) { L._close(); return; }
    if (N.$('.titul,.nastaveni,.prenos,.dotaz') || (N.$('.hra') && code !== 'KeyT')) return;
    if (K) { if (L && L._close) L._close(); K[1](); } else if (code === 'Escape') menu(); else if (code === 'KeyH') advice();
  };
  for (const [id, code] of [['texty', 'KeyT'], ['mista', 'KeyM'], ['den', 'KeyJ'], ['rada', 'KeyH'], ['menu', 'Escape']]) N.$('#b-' + id).addEventListener('click', () => N.hotkey(code));
  N.$('#b-zpet').addEventListener('click', () => { if (!ui.fading() && N.scene && !N.scene.busy) N.back(); });
  for (const b of document.querySelectorAll('#lista button')) b.addEventListener('pointerup', () => setTimeout(() => b.blur(), 0));
})();
