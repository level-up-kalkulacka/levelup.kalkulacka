/* Havran bez paměti – jádro hry: pomocné funkce, pohled, vstup, ukládání, svět a smyčka. */
'use strict';
(function () {
  const N = window.N = { scenes: {}, chapters: {}, order: [], sources: {}, games: {} };

  /* ---------- pomocné funkce ---------- */
  N.clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  N.lerp = (a, b, t) => a + (b - a) * t;
  N.ease = t => t * t * (3 - 2 * t);
  N.wait = ms => new Promise(r => setTimeout(r, ms));
  N.rng = a => () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  N.shuffle = (arr, r = Math.random) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  N.$ = s => document.querySelector(s);
  N.el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = N.typo(text);
    return e;
  };
  /* Pevné mezery za jednopísmennými předložkami, v číslech a před jednotkami. */
  N.typo = s => String(s).replace(/(^|[\s(„])([kosuvzaiKOSUVZAI]) /g, '$1$2\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d\.) (?=\d|ledna|února|března|dubna|května|června|července|srpna|září|října|listopadu|prosince)/g, '$1\u00a0').replace(/(\d) (?=(%|NOK|Kč|km|m|mld|mil|bil|let|°C|TWh|t)(?![\wá-ž]))/g, '$1\u00a0');
  N.src = o => Object.assign(N.sources, o);
  /* Texty hry jsou vlastní, přesto se do HTML dostanou jen přes tuto funkci (**tučně** a odstavce). */
  N.rich = s => N.typo(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]))
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n\n/g, '<br><br>');
  N.num = (n, d = 0) => Number(n).toLocaleString('cs-CZ', { minimumFractionDigits: d, maximumFractionDigits: d });
  N.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- stav a ukládání ---------- */
  const KEY = 'havran-bez-pameti-1';
  const fresh = () => ({ v: 1, diff: 1, ctl: { thor: 'keys', sif: 'keys' }, snd: { music: 1, fx: 1 }, done: {}, peri: {}, den: {}, flags: {}, at: {}, cur: null, zpet: null, time: 0, started: 0 });
  N.st = fresh();
  N.store = {
    load() { try { return N.store.adopt(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return null; /* bez úložiště se hraje dál */ } },
    /* Převezme uložený stav. Hru rozehranou ve starší verzi doplní a pro jistotu si nechá i její původní podobu. */
    adopt(s) {
      if (!s || s.v !== 1) return null;
      if (!('zpet' in s)) { N.novinky = true; try { localStorage.setItem(KEY + '-zaloha', JSON.stringify(s)); } catch (e) { /* záloha je jen pojistka navíc */ } }
      return Object.assign(fresh(), s);
    },
    save() { N.log.save(); try { localStorage.setItem(KEY, JSON.stringify(N.st)); return true; } catch (e) { return false; } },
    works() { try { localStorage.setItem(KEY + '-test', '1'); localStorage.removeItem(KEY + '-test'); return true; } catch (e) { return false; } },
    reset() { const keep = { ctl: N.st.ctl, snd: N.st.snd, diff: N.st.diff, hlas: N.st.hlas, hlasR: N.st.hlasR, hlasC: N.st.hlasC }; N.st = Object.assign(fresh(), keep); N.log.clear(); },
    fresh
  };
  /* Co už zaznělo: posledních pár desítek textů, ke kterým se dá vrátit. Leží zvlášť, aby se uloženého postupu nedotkly. */
  const TEXTS = KEY + '-texty', KEEP = 60; let dirty = false;
  N.log = {
    list: [],
    /* Nový oddíl: druh (rozhovor, karta, kvíz…), nadpis a místo. Řádky se přidávají, jak se ukazují na obrazovce. */
    open(kind, title, place) { const e = { k: kind, n: title || '', p: place ?? (N.scene ? N.scene.def.title : ''), l: [] }; N.log.list.push(e); if (N.log.list.length > KEEP) N.log.list.shift(); return e; },
    line(e, who, text) { if (text) { e.l.push([who || '', String(text)]); dirty = true; } return e; },
    /* Celý text najednou. Když se ukáže znovu, starší stejný záznam zmizí; minihry ne, každá hra dopadne jinak. */
    add(kind, title, lines, place) { if (kind !== 'hra') N.log.list = N.log.list.filter(e => e.k !== kind || e.n !== title); const e = N.log.open(kind, title, place); for (const t of lines) N.log.line(e, '', t); return e; },
    save() { if (!dirty) return; dirty = false; try { localStorage.setItem(TEXTS, JSON.stringify(N.log.list)); } catch (e) { /* historie je jen pohodlí navíc */ } },
    load() { try { const l = JSON.parse(localStorage.getItem(TEXTS)); if (Array.isArray(l)) N.log.list = l.filter(e => e && Array.isArray(e.l)).slice(-KEEP); } catch (e) { /* začne se prázdnou */ } },
    clear() { N.log.list = []; dirty = false; try { localStorage.removeItem(TEXTS); } catch (e) { /* nebylo co mazat */ } }
  };
  /* Krátký kód pro přenos postupu mezi iPadem a MacBookem. */
  N.code = {
    make() {
      const s = N.st, ch = N.order.map(id => { const d = s.done[id]; return d ? Math.round(d.pct / 5).toString(36).padStart(1, '0') : '-'; }).join('');
      let bits = ''; for (const id of N.feathers()) bits += s.peri[id] ? 1 : 0;
      let hex = ''; for (let i = 0; i < bits.length; i += 5) hex += parseInt(bits.slice(i, i + 5).padEnd(5, '0'), 2).toString(32);
      const body = s.diff + ch + '.' + hex + '.' + Math.round(s.time / 60).toString(36);
      let sum = 7; for (const c of body) sum = (sum * 31 + c.charCodeAt(0)) % 1296;
      return (body + '.' + sum.toString(36).padStart(2, '0')).toUpperCase();
    },
    read(code) {
      const t = String(code).trim().toLowerCase().replace(/\s+/g, ''), p = t.split('.');
      if (p.length !== 4) return null;
      const body = p.slice(0, 3).join('.');
      let sum = 7; for (const c of body) sum = (sum * 31 + c.charCodeAt(0)) % 1296;
      if (sum.toString(36).padStart(2, '0') !== p[3] || p[0].length !== N.order.length + 1) return null;
      const s = fresh(); s.diff = +p[0][0] || 0; s.started = 1;
      N.order.forEach((id, i) => { const ch = p[0][i + 1]; if (ch !== '-') s.done[id] = { pct: Math.min(100, parseInt(ch, 36) * 5) }; });
      let bits = ''; for (const c of p[1]) bits += parseInt(c, 32).toString(2).padStart(5, '0');
      N.feathers().forEach((id, i) => { if (bits[i] === '1') s.peri[id] = 1; });
      s.time = (parseInt(p[2], 36) || 0) * 60;
      return s;
    }
  };
  N.feathers = () => {
    const out = [];
    for (const ch of N.order) for (const sid of N.chapters[ch].scenes) for (const it of N.scenes[sid].items) if (it.t === 'pero') out.push(sid + ':' + it.id);
    return out;
  };

  /* ---------- pohled a plátno ---------- */
  const cv = document.getElementById('svet'), c = cv.getContext('2d', { alpha: false });
  N.cv = cv; N.c = c;
  const view = N.view = { w: 1280, h: 720, s: 1, S: 1, top: 0, lift: 0 };
  let maxS = 2;
  N.resize = () => {
    const W = Math.max(320, window.innerWidth), H = Math.max(240, window.innerHeight);
    let w = 720 * W / H, s = H / 720, h = 720;
    if (w < 920) { w = 920; s = W / 920; h = H / s; }
    if (w > 1700) { w = 1700; s = W / 1700; h = H / s; }
    const S = Math.min(s * (window.devicePixelRatio || 1), maxS);
    if (cv.width !== Math.round(w * S) || cv.height !== Math.round(h * S)) { cv.width = Math.round(w * S); cv.height = Math.round(h * S); }
    Object.assign(view, { w, h, s, S, top: 720 - h });
    view.lift = (N.st.ctl.thor === 'touch' || N.st.ctl.sif === 'touch') ? 74 : 0;
    document.documentElement.style.setProperty('--s', s.toFixed(4));
    document.body.classList.toggle('upright', W / H < 1.12);
    if (N.scene) N.scene.layersReset();
    if (N.onResize) N.onResize();
  };
  addEventListener('resize', () => N.resize());

  /* ---------- vrstvy uložené po dlaždicích ---------- */
  const TILE = 1024;
  class Layer {
    constructor(def, L) { this.d = def; this.p = def.p; this.y0 = def.y0 ?? -200; this.y1 = def.y1 ?? 900; this.L = L; this.t = new Map(); }
    reset() { for (const b of this.t.values()) { b.width = b.height = 0; } this.t.clear(); }
    tile(i) {
      let b = this.t.get(i);
      if (b) return b;
      const S = view.S;
      b = document.createElement('canvas'); b.width = TILE; b.height = Math.max(1, Math.ceil((this.y1 - this.y0) * S));
      const g = b.getContext('2d');
      g.setTransform(S, 0, 0, S, -i * TILE, -this.y0 * S);
      const x0 = i * TILE / S, x1 = (i + 1) * TILE / S;
      this.d.draw(g, { x0, x1, L: this.L, has: (x, r = 0) => x + r > x0 - 20 && x - r < x1 + 20 });
      this.t.set(i, b);
      return b;
    }
    range(camX) {
      const ox = Math.round(-camX * this.p * view.S), n = Math.ceil(this.L * view.S / TILE);
      return [ox, Math.max(0, Math.floor(-ox / TILE)), Math.min(n - 1, Math.floor((cv.width - ox - 1) / TILE)), n];
    }
    render(g, camX, camY) {
      const [ox, a, b] = this.range(camX), oy = Math.round((this.y0 - view.top - camY * (this.d.vy ?? (.55 + .45 * Math.min(1, this.p)))) * view.S);
      for (let i = a; i <= b; i++) g.drawImage(this.tile(i), ox + i * TILE, oy);
      for (const k of this.t.keys()) if (k < a - 1 || k > b + 1) { const x = this.t.get(k); x.width = x.height = 0; this.t.delete(k); }
    }
    ahead(camX, dir) {
      const [, a, b, n] = this.range(camX), i = dir > 0 ? b + 1 : a - 1;
      if (i >= 0 && i < n && !this.t.has(i)) { this.tile(i); return true; }
      return false;
    }
  }

  /* ---------- vstup ---------- */
  const BTN = ['left', 'right', 'up', 'down', 'act'];
  const pads = N.pads = { thor: {}, sif: {} };
  const rep = {};
  N.press = (who, b) => {
    if (pads[who][b]) return;
    pads[who][b] = performance.now();
    if (N.sfx && N.sfx.unlock) N.sfx.unlock();
    emit(who, b);
    if (b !== 'act') { clearTimeout(rep[who + b]); const again = () => { if (pads[who][b]) { emit(who, b, true); rep[who + b] = setTimeout(again, 95); } }; rep[who + b] = setTimeout(again, 330); }
  };
  N.release = (who, b) => { pads[who][b] = 0; clearTimeout(rep[who + b]); };
  N.releaseAll = () => { for (const w of ['thor', 'sif']) for (const b of BTN) N.release(w, b); };
  /* Zásobník příjemců: nejvyšší vrstva (dialog, minihra, mapa) dostává stisky jako první. */
  const stack = N.stack = [];
  N.capture = (fn, guard = 180) => {
    const o = { fn, guard, at: performance.now() }; stack.push(o); N.releaseAll();
    const off = () => { const i = stack.indexOf(o), t = stack[stack.length - 1]; if (i >= 0) stack.splice(i, 1); if (t === o && stack.length) stack[stack.length - 1].at = performance.now(); N.releaseAll(); };
    off.o = o; return off;
  };
  const ready = o => performance.now() - o.at > o.guard;
  function emit(who, b, repeat) {
    const top = stack[stack.length - 1];
    if (top) { if (ready(top)) top.fn(who, b, !!repeat); return; }
    if (N.scene && !repeat) N.scene.button(who, b);
  }
  const KEYS = {
    KeyA: ['thor', 'left'], KeyD: ['thor', 'right'], KeyW: ['thor', 'up'], KeyS: ['thor', 'down'], KeyE: ['thor', 'act'],
    ArrowLeft: ['sif', 'left'], ArrowRight: ['sif', 'right'], ArrowUp: ['sif', 'up'], ArrowDown: ['sif', 'down'], Enter: ['sif', 'act'], NumpadEnter: ['sif', 'act']
  };
  const HOT = ['Escape', 'KeyJ', 'KeyH', 'KeyT', 'KeyM', 'KeyP'];
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (HOT.includes(e.code)) { if (!e.repeat && N.hotkey) { N.hotkey(e.code); e.preventDefault(); } return; }
    const top = stack[stack.length - 1];
    if (e.code === 'Space') { if (!e.repeat && top && ready(top)) top.fn('any', 'act', false); e.preventDefault(); return; }
    const k = KEYS[e.code];
    if (!k) return;
    /* Enter na zaostřeném tlačítku nechá prohlížeč obsloužit jako obyčejný klik. */
    if (e.code === 'Enter' && tag === 'BUTTON' && document.body.classList.contains('menu')) return;
    e.preventDefault();
    if (!e.repeat) N.press(k[0], k[1]);
  });
  addEventListener('keyup', e => { const k = KEYS[e.code]; if (k) N.release(k[0], k[1]); });
  addEventListener('blur', () => N.releaseAll());
  document.addEventListener('visibilitychange', () => { if (document.hidden) { N.releaseAll(); N.store.save(); } if (N.sfx) N.sfx.pause(document.hidden); });

  /* ---------- hrdinové ---------- */
  const mk = who => ({ who, x: 0, y: 0, vx: 0, vy: 0, dir: 1, ph: 0, air: false, act: 0, near: null, blink: 0 });
  N.heroes = { thor: mk('thor'), sif: mk('sif') };
  const SPEED = 262, JUMP = 640, GRAV = 1720;

  /* ---------- scéna ---------- */
  const paintSky = (g, d, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    d.sky.forEach((col, i) => { const a = Array.isArray(col) ? col : [i / (d.sky.length - 1), col]; sky.addColorStop(a[0], a[1]); });
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
  };
  /* Hotová kapitola, která se zrovna nehraje znovu: chodí se do ní už jen na návštěvu. */
  N.past = ch => !!N.st.done[ch] && !N.st.at[ch];
  N.chapterOf = id => N.order.find(c => N.chapters[c].scenes.includes(id));
  /* Odkud se do scény přichází: předchozí scéna kapitoly a místo kousek před jejím východem. */
  N.before = id => { for (const k in N.scenes) { const e = N.scenes[k].items.find(i => i.t === 'exit' && i.to === id); if (e) return { sc: k, x: Math.max(60, e.x - 210) }; } return null; };
  const AGAIN = ['npc', 'info', 'exit'];
  class Scene {
    constructor(id, def, at) {
      this.id = id; this.def = def; this.w = def.w; this.t = 0; this.cam = { x: 0, y: view.lift, ty: null };
      this.g = def.ground || [[0, 560], [def.w, 560]];
      this.items = def.items.map(o => Object.assign({}, o, { press: {}, done: !!N.st.flags[id + ':' + o.id] || (o.t === 'pero' && !!N.st.peri[id + ':' + o.id]) }));
      const past = this.past = N.past(N.chapterOf(id)); /* na návštěvě je všechno splněné */
      if (past) for (const i of this.items) { if (i.t !== 'pero') i.done = true; if (i.t === 'exit' && !i.to && N.st.zpet) i.label = N.backLabel(); }
      /* Kdo už scénou jednou prošel, má v ní hotové všechno povinné, i když si to starší verze hry u některých úkolů nezapsala. */
      const splneno = i => { i.done = true; for (const k of i.need || []) { const o = this.items.find(q => q.id === k); if (o && !o.done) splneno(o); } };
      const prosli = this.items.some(i => i.t === 'exit' && i.done); for (const i of this.items) if (i.t !== 'pero' && (i.done || (prosli && i.req))) splneno(i);
      const b = N.before(id);
      if (b || N.st.done.prolog) this.items.push({ t: 'zpet', id: '_zpet', x: (def.min || 40) + 6, r: 46, label: b ? 'Zpět: ' + N.scenes[b.sc].title : 'Zpět na mapu', to: b && b.sc, at: b && b.x, press: {} });
      this.layers = (def.layers || []).map(l => new Layer(l, l.p === 1 ? def.w : view.w + (def.w - view.w) * l.p + 40));
      this.fx = []; this.busy = false; this.lastDir = 1;
      const s = at ?? def.start ?? 200;
      N.heroes.thor.x = s; N.heroes.sif.x = s + 74;
      for (const h of Object.values(N.heroes)) { h.y = this.ground(h.x); h.vx = h.vy = 0; h.air = false; h.dir = s > def.w / 2 ? -1 : 1; h.near = null; }
      this.cam.x = this.camGoal();
    }
    layersReset() {
      for (const l of this.layers) { l.reset(); l.L = l.p === 1 ? this.w : view.w + (this.w - view.w) * l.p + 40; }
    }
    ground(x) {
      const g = this.g;
      if (x <= g[0][0]) return g[0][1];
      for (let i = 1; i < g.length; i++) if (x <= g[i][0]) { const [a, b] = [g[i - 1], g[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0] || 1); }
      return g[g.length - 1][1];
    }
    camGoal() {
      const h = N.heroes, m = (h.thor.x + h.sif.x) / 2;
      return N.clamp(m - view.w / 2 + this.lastDir * 40, 0, Math.max(0, this.w - view.w));
    }
    button(who, b) {
      if (this.busy) return;
      const h = N.heroes[who];
      if (b === 'up' && !h.air && !this.def.quiet) { h.vy = -JUMP; h.air = true; N.sfx && N.sfx.play('jump'); }
      if (b === 'act') { h.act = .32; if (h.near) this.use(h.near, who); else N.sfx && !this.def.quiet && N.sfx.play(who === 'thor' ? 'axe' : 'hammer'); }
    }
    open(it) {
      if (it.pryc) return false;
      if (it.done && !AGAIN.includes(it.t)) return false; /* lidé, cedule i cesta dál zůstávají otevření i po návratu */
      if (it.need && !it.need.every(k => this.items.find(o => o.id === k)?.done)) return false;
      return true;
    }
    missing() { return this.items.filter(i => i.req && !i.done); }
    async use(it, who) {
      if (!this.open(it) || this.busy) return;
      if (it.who === 'both') {
        it.press[who] = this.t;
        const o = who === 'thor' ? 'sif' : 'thor', ok = it.press[o] != null && this.t - it.press[o] < 1.6;
        N.sfx && N.sfx.play('tap');
        if (!ok) return;
      } else if (it.who && it.who !== who) {
        N.hint(who === 'thor' ? 'Tohle zvládne jen Mjölnir. Zavolejte Ms Thor.' : 'Tady pomůže jen blesk ze Stormbreakeru. Zavolejte Thora.');
        return;
      }
      if (it.t === 'exit') {
        const m = this.missing();
        if (m.length) { N.sfx && N.sfx.play('no'); N.hint('Ještě tu na vás čeká: ' + m.map(i => i.name || i.label || i.title).join(', ') + '.'); return; }
      }
      if (it.t === 'exit' || it.t === 'zpet') {
        const o = N.heroes[who === 'thor' ? 'sif' : 'thor'];
        if (Math.abs(o.x - it.x) > 330) { N.hint(who === 'thor' ? 'Počkejte na Ms Thor.' : 'Počkejte na Thora.'); return; }
      }
      return this.run(it, who);
    }
    async run(it, who) {
      this.busy = true; N.releaseAll();
      try { await N.runItem(this, it, who); } finally { this.busy = false; it.press = {}; }
    }
    finish(it) {
      const k = this.id + ':' + it.id; it.done = true;
      if (!N.st.flags[k]) { N.st.flags[k] = 1; N.store.save(); }
      N.hud && N.hud();
    }
    step(dt) {
      this.t += dt;
      const h = N.heroes, slow = this.def.quiet ? .62 : 1;
      for (const who of ['thor', 'sif']) {
        const a = h[who], b = h[who === 'thor' ? 'sif' : 'thor'], p = pads[who];
        let want = this.busy ? 0 : (p.right ? 1 : 0) - (p.left ? 1 : 0);
        a.vx += (want * SPEED * slow - a.vx) * Math.min(1, dt * (want ? 11 : 14));
        if (Math.abs(a.vx) < 4 && !want) a.vx = 0;
        let nx = a.x + a.vx * dt;
        const span = view.w - 130;
        if (Math.abs(nx - b.x) > span && Math.sign(nx - b.x) === Math.sign(a.vx)) { nx = b.x + Math.sign(nx - b.x) * span; a.vx = 0; if (want && this.t - (this.waitAt || -9) > 6) { this.waitAt = this.t; N.hint(who === 'thor' ? 'Dál to jde jen s Ms Thor.' : 'Dál to jde jen s Thorem.'); } }
        a.x = N.clamp(nx, this.def.min || 40, this.def.max || this.w - 40);
        if (want) { a.dir = want; this.lastDir = want; }
        const gy = this.ground(a.x);
        if (a.air) {
          const y0 = a.y; a.vy += GRAV * dt; a.y += a.vy * dt;
          if (a.vy > 0) {
            if (!p.down) for (const [x0, x1, y] of this.def.plat || []) if (a.x > x0 && a.x < x1 && y0 <= y + 1 && a.y >= y) { a.y = y; a.air = false; a.vy = 0; a.on = [x0, x1, y]; }
            if (a.air && a.y >= gy) { a.y = gy; a.air = false; a.vy = 0; a.on = null; }
            if (!a.air) N.sfx && N.sfx.play('step');
          }
        } else if (a.on) { if (a.x < a.on[0] || a.x > a.on[1] || p.down) { a.on = null; a.air = true; a.vy = p.down ? 60 : 0; if (p.down) a.y += 3; } }
        else a.y = gy;
        const sp = Math.abs(a.vx) / SPEED;
        if (!a.air && sp > .05) { const o = a.ph; a.ph += dt * (3.1 + 7.4 * sp); if (Math.floor(o / Math.PI) !== Math.floor(a.ph / Math.PI)) N.sfx && N.sfx.play('step', this.def.floor); }
        else if (!a.air) a.ph += (Math.round(a.ph / Math.PI) * Math.PI - a.ph) * Math.min(1, dt * 12);
        a.act = Math.max(0, a.act - dt);
        a.sp = sp;
        /* nejbližší věc v dosahu */
        let best = null, bd = 82;
        if (!this.busy) for (const it of this.items) {
          if (it.t === 'pero') { if (!it.done && Math.hypot(it.x - a.x, it.y - (a.y - 80)) < 66) N.takeFeather(this, it, who); continue; }
          if (!this.open(it)) continue;
          const d = Math.abs(it.x - a.x) / (it.r ? it.r / 82 : 1);
          if (d < bd && !a.air) { bd = d; best = it; }
        }
        a.near = best;
      }
      const cam = this.cam, gx = this.camGoal(), ty = cam.ty ?? view.lift;
      cam.x += (gx - cam.x) * Math.min(1, dt * 3.2);
      cam.y += (ty - cam.y) * Math.min(1, dt * 5);
      for (const f of this.fx) f.t += dt;
      this.fx = this.fx.filter(f => f.t < f.d);
      if (this.def.step) this.def.step(this, dt);
    }
    draw(g) {
      const { w, h, S, top } = view, cam = this.cam, d = this.def;
      g.setTransform(S, 0, 0, S, 0, 0);
      paintSky(g, d, w, h);
      const world = p => g.setTransform(S, 0, 0, S, Math.round(-cam.x * p * S), Math.round((-top - cam.y * (.55 + .45 * Math.min(1, p))) * S));
      if (d.back) { world(0); d.back(g, this.t, this); }
      for (const l of this.layers) {
        if (l.p > 1) continue;
        g.setTransform(1, 0, 0, 1, 0, 0); l.render(g, cam.x, cam.y);
        if (l.d.live) { world(l.p); l.d.live(g, this.t, this); }
      }
      world(1);
      if (d.live) d.live(g, this.t, this);
      for (const it of this.items) if (it.draw && Math.abs(it.x - cam.x - w / 2) < w) { g.save(); it.draw(g, this.t, it, this); g.restore(); }
      for (const it of this.items) if (it.t === 'npc' && it.look) { g.save(); N.drawNpc(g, it, this.t, this); g.restore(); }
      N.drawMarks(g, this);
      const hs = [N.heroes.thor, N.heroes.sif].sort((a, b) => (a.air ? 1 : 0) - (b.air ? 1 : 0));
      for (const a of hs) N.drawHero(g, a, this.t, this);
      if (d.over) d.over(g, this.t, this);
      for (const f of this.fx) { g.save(); f.draw(g, f.t / f.d, f); g.restore(); }
      for (const l of this.layers) if (l.p > 1) { g.setTransform(1, 0, 0, 1, 0, 0); l.render(g, cam.x, cam.y); }
      if (d.tint) { g.setTransform(S, 0, 0, S, 0, 0); g.fillStyle = d.tint; g.fillRect(0, 0, w, h); }
      world(1); N.drawPrompts(g, this);
      if (d.screen) { g.setTransform(S, 0, 0, S, 0, 0); d.screen(g, this.t, this); }
    }
    /* Převod bodu ve světě na CSS pixely, pro bubliny a ukazatele. */
    toScreen(x, y) { return [(x - this.cam.x) * view.s, (y - view.top - this.cam.y) * view.s]; }
    destroy() { for (const l of this.layers) l.reset(); }
  }
  N.Scene = Scene;
  /* Pohlednice kapitoly: tytéž vrstvy v malém a bez hrdinů. Visí na mapě, v koruně Yggdrasilu a na diplomu. */
  const cards = {};
  N.postcard = ch => { const c = N.chapters[ch], [sid, x] = c.cover || [c.scenes[0], 0]; return N.picture(ch, sid, x, .5); };
  N.picture = (key, sid, x, k) => {
    if (cards[key]) return cards[key];
    const d = N.scenes[sid], b = cards[key] = document.createElement('canvas'), g = b.getContext('2d'), old = Object.assign({}, view), w = 1280;
    b.width = w * k; b.height = 720 * k;
    const sc = Object.assign(Object.create(Scene.prototype), { id: sid, def: d, w: d.w, t: 5, cam: { x, y: 0 }, g: d.ground || [[0, 560], [d.w, 560]], fx: [], items: d.items.map(o => Object.assign({}, o, { press: {} })) });
    const at = p => g.setTransform(k, 0, 0, k, -x * p * k, 0);
    Object.assign(view, { w, h: 720, s: k, S: k, top: 0, lift: 0 });
    try {
      at(0); paintSky(g, d, w, 720); if (d.back) d.back(g, 5, sc);
      for (const l of d.layers) {
        if (l.p > 1) continue;
        const L = l.p === 1 ? d.w : w + (d.w - w) * l.p + 40, x0 = x * l.p, y0 = l.y0 ?? -200, y1 = l.y1 ?? 900;
        g.save(); at(l.p); g.beginPath(); g.rect(x0 - 10, y0, w + 20, y1 - y0); g.clip(); l.draw(g, { x0, x1: x0 + w, L, has: (q, r = 0) => q + r > x0 - 20 && q - r < x0 + w + 20 }); g.restore();
        if (l.live) { g.save(); at(l.p); l.live(g, 5, sc); g.restore(); }
      }
      at(1); if (d.live) d.live(g, 5, sc);
      for (const it of sc.items) if (it.t === 'npc' && it.look) { g.save(); N.drawNpc(g, it, 5, sc); g.restore(); }
    } finally { Object.assign(view, old); }
    return b;
  };
  N.scene = null;
  N.enter = (id, at) => {
    if (N.scene) N.scene.destroy();
    N.scene = new Scene(id, N.scenes[id], at);
    N.st.cur = { ch: N.st.cur ? N.st.cur.ch : null, sc: id };
    N.store.save();
    if (N.sfx) N.sfx.mood(N.scenes[id].mood || 'klid');
    if (N.hud) N.hud();
    return N.scene;
  };
  N.leave = () => { if (N.scene) { N.scene.destroy(); N.scene = null; } };

  /* ---------- smyčka ---------- */
  let last = 0, slow = 0;
  N.stage = null; /* plátno může převzít titulní obrazovka nebo minihra: {step, draw} */
  N.paused = false;
  function frame(now) {
    requestAnimationFrame(frame);
    const raw = (now - last) / 1000; last = now;
    const dt = Math.min(.05, raw || .016);
    if (document.hidden) return;
    if (!N.paused) {
      if (N.stage) { N.stage.t = (N.stage.t || 0) + dt; if (N.stage.step) N.stage.step(dt); c.setTransform(view.S, 0, 0, view.S, 0, 0); N.stage.draw(c, N.stage.t); }
      else if (N.scene) {
        N.scene.step(dt); N.scene.draw(c); N.st.time += dt;
        const v = N.heroes.thor.vx + N.heroes.sif.vx;
        if (v) for (const l of N.scene.layers) if (l.ahead(N.scene.cam.x, v)) break;
      }
    }
    /* Pomalejší zařízení dostane menší rozlišení plátna. */
    if (raw > .031 && raw < .2) slow++; else slow = Math.max(0, slow - .5);
    if (slow > 80 && maxS > 1) { maxS = Math.max(1, maxS - .35); slow = 0; N.resize(); }
  }
  N.run = () => { last = performance.now(); requestAnimationFrame(frame); };
  setInterval(() => { if (N.scene) N.store.save(); }, 15000);
})();
