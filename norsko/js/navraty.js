/* Návraty: co zaznělo, místa a lidé a cesta zpátky do rozehrané hry. */
'use strict';
(function () {
  const N = window.N, K = N.K, el = N.el, ui = N.ui, btn = ui.btn;

  /* Velký list přes hru. Hra pod ním stojí a po zavření pokračuje tam, kde byla. */
  const list = (cls, title) => {
    const was = N.paused, s = ui.sheet('seznam ' + cls, title), p = el('div', 'panel siroky'), head = el('div', 'd-hlava'), x = btn('Zavřít', '', () => s._close(), 'ne'); N.paused = true; if (N.sfx) N.sfx.play('page');
    head.append(el('h2', '', title), x); p.append(head); s.append(p);
    return { s, p, head, x, nav(o) { const off = ui.nav(p, o); s._close = () => { off(); ui.drop(s); N.paused = was; ui.sync(); }; } };
  };

  /* ---------- co zaznělo ---------- */
  const oddil = e => {
    const a = el('article'), h = el('div', 'nadpis'), t = el('div'), ps = [], items = []; let last = null;
    t.append(el('h4', '', e.n)); if (e.p && e.p !== e.n) t.append(el('p', 'mala', e.p));
    for (const [w, x] of e.l) {
      const p = el('p', w === '?' ? 'otazka' : ''), q = el('span'), name = w && w !== '?'; if (name) p.append(el('b', '', w), ' ');
      q.innerHTML = N.rich(x); p.append(q); ps.push(p); items.push((name && w !== last ? w + ': ' : '') + x); last = w;
    }
    h.append(t, N.voice.btn(() => ({ items, line: k => ui.mark(ps, k), end: () => ui.mark(ps, -1) }), 'maly')); a.append(h, ...ps); return a;
  };
  N.history = () => {
    if (N.$('.zaznelo')) return; const L = list('zaznelo', 'Co zaznělo'), body = el('div', 'd-obsah'), all = N.log.list.filter(e => e.l.length);
    const top = el('div', 'z-uvod'); top.append(el('p', 'mala', all.length ? 'Posledních pár desítek textů, nejnovější dole. Starší rozhovory vám zopakují lidé na svých místech.' : 'Tady se sbírá všechno, co ve hře zazní od této chvíle. Starší rozhovory vám zopakují lidé na svých místech.')); if (!N.$('.hra')) top.append(btn('Místa a lidé', 'maly', () => { L.s._close(); N.places(); }, 'mista'));
    body.append(top, ...all.map(oddil)); L.p.append(body);
    /* Nahoru a dolů se posouvá text, doleva a doprava se skáče mezi tlačítky oddílů. */
    L.nav({ first: L.x, guard: 300, key: (w, b) => {
      if (b === 'up' || b === 'down') { body.scrollBy({ top: b === 'down' ? 110 : -110 }); return true; }
      if (b !== 'left' && b !== 'right') return false; const bs = [...L.p.querySelectorAll('.btn')].filter(q => q.offsetParent !== null), i = bs.indexOf(document.activeElement), n = bs[i < 1 ? (b === 'left' ? bs.length - 1 : 1) : i + (b === 'left' ? -1 : 1)] || L.x; n.focus(); n.scrollIntoView({ block: 'nearest' }); return true;
    } });
    body.scrollTop = body.scrollHeight;
  };

  /* ---------- místa a lidé ---------- */
  /* Kam už se v kapitole došlo. Hotová kapitola je otevřená celá, i když se postup přenesl kódem. */
  N.seen = c => N.chapters[c].scenes.filter(s => N.past(c) || N.st.flags['in:' + s] || N.st.at[c] === s);
  const tvar = it => { const cv = el('canvas', 'tvar'); ui.art(cv, (g, w, h) => { K.rect(g, it.bg || '#d8e2e8', 0, 0, w, h); N.portrait(g, it.look, w, h, 1, false); }, 60, 60); cv.setAttribute('aria-hidden', 'true'); return cv; };
  const misto = (sid, go) => {
    const d = N.scenes[sid], here = N.scene && N.scene.id === sid, a = el('article', 'misto'), t = el('div', 'm-popis'), ven = el('div', 'm-volby'), lide = d.items.filter(i => i.t === 'npc' && N.met(sid, i)), x = N.clamp((lide[0] || d.items.find(i => i.t === 'npc') || { x: 640 }).x - 640, 0, Math.max(0, d.w - 1280)), pic = N.picture('misto:' + sid, sid, x, .3);
    pic.setAttribute('aria-hidden', 'true'); ven.append(here ? el('p', 'mala', 'Tady právě jste.') : btn('Jít sem', 'maly', () => go(sid))); if (d.intro) ven.append(btn('Přehrát úvod', 'maly', () => go(sid, '_uvod')));
    t.append(el('h4', '', d.title), ven); for (const it of lide) { const r = el('div', 'clovek'), n = el('p'); n.append(el('b', '', it.name), el('span', 'mala', it.role || '')); r.append(tvar(it), n, btn('Promluvit', 'maly', () => go(sid, it.id))); t.append(r); }
    if (!lide.length) t.append(el('p', 'mala', 'S nikým jste tu zatím nemluvili.')); a.append(pic, t); return a;
  };
  N.places = c0 => {
    if (N.$('.mista')) return; const L = list('mista', 'Místa a lidé'), nav = el('div', 'd-kapitoly'), body = el('div', 'd-obsah'), w = el('div', 'd-telo'), chs = N.order.filter(c => N.seen(c).length), cur = N.st.cur && N.st.cur.ch, go = (sid, iid) => { L.s._close(); N.visit(sid, iid); };
    const show = c => {
      for (const b of nav.children) { b.setAttribute('aria-pressed', String(b.dataset.c === c)); if (b.dataset.c === c) b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      body.replaceChildren(el('p', 'mala', 'Vrátit se můžete kamkoli, kde už jste byli. O postup tím nepřijdete.')); body.scrollTop = 0; if (c) body.append(...N.seen(c).map(s => misto(s, go)));
    };
    for (const c of chs) { const b = btn(N.chapters[c].title, '', () => show(c)); b.dataset.c = c; nav.append(b); }
    if (N.st.zpet && N.scene) L.x.before(btn(N.backLabel(), 'hlavni zpatky', () => { L.s._close(); N.back(); }, 'zpet'));
    w.append(nav, body); L.p.append(w); show(c0 && chs.includes(c0) ? c0 : chs.includes(cur) ? cur : chs[chs.length - 1]); L.nav({ first: L.x, guard: 300 });
  };

  /* ---------- návštěva a cesta zpátky ---------- */
  N.backLabel = () => { const z = N.st.zpet; return !z ? '' : z.sc ? 'Zpátky: ' + N.scenes[z.sc].title : 'Zpátky na mapu'; };
  N.back = () => { const z = N.st.zpet; return z && z.sc ? N.go(z.sc, z.x) : N.map(); };
  /* Skok na místo, případně rovnou k osobě. Odkud se odešlo, to si hra pamatuje, i když ji mezitím zavřete. */
  N.visit = async (sid, iid) => {
    if (ui.fading()) return; const d = N.scenes[sid], it = d.items.find(i => i.id === iid), sc = N.scene, here = !!sc && sc.id === sid, mid = sc && Math.round((N.heroes.thor.x + N.heroes.sif.x) / 2 - 37);
    if (!here && !N.st.zpet) N.st.zpet = sc ? { sc: sc.id, x: mid } : { mapa: 1 };
    await N.go(sid, it ? Math.max((d.min || 40) + 20, it.x - 150) : here ? mid : undefined, iid === '_uvod');
    const s = N.scene, o = it && s && s.id === sid && s.items.find(i => i.id === iid); if (o && !s.busy && s.open(o)) await s.run(o, 'thor');
    if (N.scene === s && N.st.zpet && !N.st.flags.navsteva) { N.st.flags.navsteva = 1; N.hint('Až budete chtít zpátky, použijte tlačítko vlevo nahoře.', 6000); }
  };
})();
