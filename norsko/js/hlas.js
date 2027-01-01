/* Předčítání. Čte hlas Claude, který má hráč nastavený v aplikaci. Kde ho stránka nemá, zaskočí český hlas zařízení. */
'use strict';
(function () {
  const N = window.N, ui = N.ui, el = N.el, V = N.voice = {};

  /* ---------- čísla slovy ---------- */
  /* Pády: n první a čtvrtý, g druhý, d třetí, l šestý, i sedmý. Rody: m, f, s. */
  const ONES = ['nula', 'jedna', 'dva', 'tři', 'čtyři', 'pět', 'šest', 'sedm', 'osm', 'devět', 'deset', 'jedenáct', 'dvanáct', 'třináct', 'čtrnáct', 'patnáct', 'šestnáct', 'sedmnáct', 'osmnáct', 'devatenáct'];
  const TENS = ['', '', 'dvacet', 'třicet', 'čtyřicet', 'padesát', 'šedesát', 'sedmdesát', 'osmdesát', 'devadesát'];
  const LOW = {
    1: { m: 'jeden', f: 'jedna', s: 'jedno', g: 'jednoho', d: 'jednomu', l: 'jednom', i: 'jedním' },
    2: { m: 'dva', f: 'dvě', s: 'dvě', g: 'dvou', d: 'dvěma', l: 'dvou', i: 'dvěma' },
    3: { g: 'tří', d: 'třem', l: 'třech', i: 'třemi' }, 4: { g: 'čtyř', d: 'čtyřem', l: 'čtyřech', i: 'čtyřmi' }
  };
  const many = w => w.replace(/devět$/, 'devíti').replace(/deset$/, 'deseti').replace(/([tm])$/, '$1i');
  const small = (n, c, g, last) => {
    if (n > 19) { const o = n % 10, t = TENS[n / 10 | 0]; return (c === 'n' ? t : many(t)) + (o ? ' ' + (o === 1 ? 'jedna' : small(o, c, g)) : ''); }
    const q = LOW[n]; if (q && !(n === 1 && !last && c !== 'n')) return c === 'n' ? q[g] || ONES[n] : q[c];
    return c === 'n' || n < 2 ? ONES[n] : many(ONES[n]);
  };
  const HUND = { n: ['dvě stě', 'sta', 'set'], g: ['dvou set', 'set', 'set'], d: ['dvěma stům', 'stům', 'stům'], l: ['dvou stech', 'stech', 'stech'], i: ['dvěma sty', 'sty', 'sty'] };
  const under = (n, c, g) => {
    const h = n / 100 | 0, r = n % 100, out = [];
    if (h === 1) out.push('sto'); else if (h === 2) out.push(HUND[c][0]); else if (h) out.push(small(h, c, 'm') + ' ' + HUND[c][h < 5 ? 1 : 2]);
    if (r) out.push(small(r, c, g, !h)); return out.join(' ');
  };
  const THOU = { n: ['tisíc', 'tisíce', 'tisíc'], g: ['tisíce', 'tisíc', 'tisíc'], d: ['tisíci', 'tisícům', 'tisícům'], l: ['tisíci', 'tisících', 'tisících'], i: ['tisícem', 'tisíci', 'tisíci'] };
  const num = V.num = (n, c = 'n', g = 'm') => {
    if (!n) return 'nula'; const t = n / 1000 | 0, r = n % 1000, out = [];
    if (t >= 1000) return String(n);
    if (t) { const e = t % 100, k = e > 1 && e < 5 ? 1 : 2; out.push(t === 1 ? THOU[c][0] : under(t, c, 'm') + ' ' + THOU[c][k]); }
    if (r) out.push(under(r, c, g)); return out.join(' ');
  };
  /* Letopočet: devatenáct set čtyřicet dva, dva tisíce dvacet šest, osm set třicet čtyři. */
  const year = V.year = y => y > 1099 && y < 2000 ? small(y / 100 | 0, 'n', 'm') + ' set' + (y % 100 ? ' ' + small(y % 100, 'n', 'm') : '') : num(y);
  const ORD = ['nult', 'prvn', 'druh', 'třet', 'čtvrt', 'pát', 'šest', 'sedm', 'osm', 'devát', 'desát', 'jedenáct', 'dvanáct', 'třináct', 'čtrnáct', 'patnáct', 'šestnáct', 'sedmnáct', 'osmnáct', 'devatenáct'];
  const ORDT = ['', '', 'dvacát', 'třicát', 'čtyřicát', 'padesát', 'šedesát', 'sedmdesát', 'osmdesát', 'devadesát'], ORDH = ['', 'st', 'dvoust', 'třist', 'čtyřst', 'pětist', 'šestist', 'sedmist', 'osmist', 'devítist'];
  const END = { m: ['ý', 'í'], f: ['á', 'í'], s: ['é', 'í'], g: ['ého', 'ího'], d: ['ému', 'ímu'], l: ['ém', 'ím'], i: ['ým', 'ím'], p: ['ých', 'ích'] };
  const ord = V.ord = (n, k) => {
    const w = (s, soft) => s + END[k][soft ? 1 : 0], out = [];
    if (n > 99) { out.push(w(ORDH[n / 100 | 0])); n %= 100; }
    if (n > 19) { out.push(w(ORDT[n / 10 | 0])); n %= 10; }
    if (n || !out.length) out.push(w(ORD[n], n === 1 || n === 3)); return out.join(' ');
  };

  /* ---------- text, který se dobře čte nahlas ---------- */
  const MES = 'ledna|února|března|dubna|května|června|července|srpna|září|října|listopadu|prosince', ROMAN = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10 };
  const NUM = '\\d{1,3}(?: \\d{3})+|\\d+', B = '(^|[^\\p{L}\\d,])', E = '(?![\\p{L}\\d])';
  /* Předložka před číslem určuje pád. Nad, pod, na, za, přes, pro a o se čtou se čtvrtým pádem, tedy v základním tvaru. */
  const CASE = { od: 'g', do: 'g', z: 'g', ze: 'g', u: 'g', kolem: 'g', okolo: 'g', bez: 'g', během: 'g', podle: 'g', k: 'd', ke: 'd', v: 'l', ve: 'l', po: 'l', s: 'i', se: 'i', mezi: 'i', před: 'i' };
  const PREP = '(?:(' + Object.keys(CASE).join('|') + ') )?', ADV = '((?:asi|zhruba|skoro|přibližně|necelých|celých|až|nejméně|aspoň|minus) )?';
  const UNIT = {
    '%': ['procento', 'procenta', 'procent', 'procenta', 's', { l: 'procentech', d: 'procentům', i: 'procenty' }], '°C': ['stupeň Celsia', 'stupně Celsia', 'stupňů Celsia', 'stupně Celsia', 'm'],
    km: ['kilometr', 'kilometry', 'kilometrů', 'kilometru', 'm', { l: 'kilometrech', i: 'kilometry' }], m: ['metr', 'metry', 'metrů', 'metru', 'm', { l: 'metrech', i: 'metry' }], h: ['hodina', 'hodiny', 'hodin', 'hodiny', 'f', { l: 'hodinách' }],
    kg: ['kilogram', 'kilogramy', 'kilogramů', 'kilogramu', 'm'], min: ['minuta', 'minuty', 'minut', 'minuty', 'f'],
    NOK: ['norská koruna', 'norské koruny', 'norských korun', 'norské koruny', 'f', { l: 'norských korunách', i: 'norskými korunami' }], 'Kč': ['koruna', 'koruny', 'korun', 'koruny', 'f'],
    TWh: ['terawatthodina', 'terawatthodiny', 'terawatthodin', 'terawatthodiny', 'f']
  };
  const unit = (u, n, c) => { const q = UNIT[u]; if (c !== 'n' && c !== 'g' && q[5] && q[5][c]) return q[5][c]; return c === 'g' ? (n === 1 ? q[3] : q[2]) : n === 1 ? q[0] : n > 1 && n < 5 ? q[1] : q[2]; };
  const dec = (a, b) => { const w = +a; let z = ''; while (b.length > 1 && b[0] === '0') { z += ' nula'; b = b.slice(1); } return num(w, 'n', 'f') + (w === 0 || w === 1 ? ' celá' : w > 1 && w < 5 ? ' celé' : ' celých') + z + ' ' + num(+b, 'n', 'f'); };
  const ABBR = [['EU', 'é ú'], ['HDP', 'há dé pé'], ['DPH', 'dé pé há'], ['OECD', 'ó é cé dé'], ['DNB', 'dé en bé'], ['NHO', 'en há ó'], ['SV', 'es vé'], ['MDG', 'em dé gé'], ['DNT', 'dé en té'], ['NRK', 'en er ká'], ['MUNCH', 'Munch'], ['DOGA', 'Doga'], ['HAV', 'Hav'], ['Ap', 'á pé'], ['KrF', 'ká er ef'], ['Sp', 'es pé'], ['FrP', 'ef er pé'], ['Frp', 'ef er pé']];
  const cache = new Map();
  V.clean = raw => {
    const key = String(raw); if (cache.has(key)) return cache.get(key);
    let s = key.replace(/\*\*/g, '').replace(/[\u00a0\u202f\u2009]/g, ' ').replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim();
    const R = (p, f, k = 'gu') => { s = s.replace(new RegExp(p, k), f); };
    R('\\bMs Thor', 'Miz Thor');
    for (const [a, b] of ABBR) R(B + a + E, (_, p) => p + b);
    R(B + 'č\\. (?=\\d)', (_, p) => p + 'číslo ');
    R('\\b3D\\b', 'tři dé'); R('L-1\\b', 'L jedna'); R('(\\p{Lu})(\\d)', '$1 $2');
    R('(^|[.!?] )(\\d)\\. (?=\\p{Lu})', (_, p, n) => `${p}Za ${n === '1' ? 'prvé' : ord(+n, 's')}: `); R('(\\d{1,2})\\.([0-5]\\d)(?![\\d.])', (_, h, m) => num(+h) + ' ' + num(+m));
    R('(\\d+) ?[×x] ?(\\d+)', '$1 krát $2'); R(' = ', ' rovná se '); R(' & ', ' a '); R('−(?=\\d)', 'minus '); R('\\+(?=\\d)', 'plus ');
    R('(\\d) ?[–-] ?(?=\\d)', '$1 až ');
    /* panovníci */
    R('(\\p{Lu}\\p{Ll}+) (VIII|VII|VI|IV|IX|V|III|II|I)\\.(?= ?(.?))', (_, n, r, nx, pos, all) => {
      const k = /a$/.test(n) ? 'g' : /u$/.test(n) ? (/\b(?:po|o|na|v|při) (?:králi )?$/.test(all.slice(0, pos)) ? 'l' : 'd') : /em$/.test(n) ? 'i' : 'm', rest = all.slice(pos + _.length);
      return n + ' ' + ord(ROMAN[r], k).replace(/^\p{L}/u, q => q.toUpperCase()) + (!rest || (/^ \p{Lu}/u.test(rest) && !/^ Johan/.test(rest)) ? '.' : '');
    });
    /* dny, století, desetiletí a další řadové číslovky */
    R('(\\d{1,2})\\. a (\\d{1,2})\\. (' + MES + ')', (_, a, b, m) => `${ord(+a, 'g')} a ${ord(+b, 'g')} ${m}`);
    R('(\\d{1,2})\\. (' + MES + ')(?: (\\d{3,4}))?', (_, a, m, y) => `${ord(+a, 'g')} ${m}` + (y ? ' ' + year(+y) : ''));
    R('(\\d{1,2})\\. (lednu|únoru|březnu|dubnu|květnu|červnu|červenci|srpnu)', (_, a, m) => `${ord(+a, 'd')} ${m}`);
    R('(\\d{1,2})\\. (leden|únor|březen|duben|květen|červen|červenec|srpen|říjen|listopad|prosinec)' + E, (_, a, m) => `${ord(+a, 'm')} ${m}`);
    R('(\\d+)\\. a (\\d+)\\. (let(?:ech)?|století|místo)', (_, a, b, w, pos, all) => { const k = w[0] === 'l' ? 'p' : w === 'místo' ? 's' : / ?\bve? $/i.test(all.slice(0, pos)) ? 'l' : 'g'; return `${ord(+a, k)} a ${ord(+b, k)} ${w}`; });
    R('(\\d+)\\. (let(?:ech)?)' + E, (_, a, w) => `${ord(+a, 'p')} ${w}`);
    R('(\\d+)\\. (století|místo|místě|čísle)', (_, a, w, pos, all) => `${ord(+a, w === 'místo' ? 's' : w !== 'století' || /(^|[ (])ve? $/i.test(all.slice(0, pos)) ? 'l' : pos ? 'g' : 's')} ${w}`);
    /* letopočty */
    R('(^|[^\\d ,]|[^\\d] )(1[0-9]{3}|20[0-9]{2}|21[0-9]{2})(?!\\d|,\\d| \\d{3}| ?(?:%|km|NOK|Kč)| [\\p{Ll}]*(?:korun|lidí|metrů|kilometrů|domů|bytů))', (_, p, y) => p + year(+y));
    R('((?:roce|roku|rok|léta|v červnu|od) )(\\d{3})(?!\\d|,\\d| \\d| ?(?:%|km|m|let|lidí))', (_, p, y) => p + year(+y));
    /* desetinná čísla a ceny */
    R('(\\d+),(\\d{2}) Kč', (_, a, b) => `${num(+a, 'n', 'f')} ${unit('Kč', +a, 'n')} ${num(+b)}`);
    R('(' + NUM + '),(\\d+)(?: ?(%|°C|km|m|NOK|Kč|TWh|h)' + E + '|(?= ))?', (_, a, b, u) => dec(a.replace(/ /g, ''), b) + (u ? ' ' + UNIT[u][3] : ''));
    R('(\\d),(\\d+)', (_, a, b) => dec(a, b));
    /* ostatní čísla, s pádem podle předložky a případnou jednotkou */
    R(B + PREP + ADV + '(' + NUM + ')(?: (až|a) (' + NUM + '))?(?: ?(%|°C|km|m|kg|min|NOK|Kč|TWh|h)' + E + ')?(?= ?(\\p{L}*))', (_, p, pr, adv, a, j, b, u, nx) => {
      const c = !u && /(?:ech|ách)$/.test(nx) ? 'l' : pr ? CASE[pr.toLowerCase()] : 'n', x = +a.replace(/ /g, ''), y = b ? +b.replace(/ /g, '') : x, g = u ? UNIT[u][4] : /^(?:hodin|korun|osob|žen|křes|procent|měst|plaveb|strán)/.test(nx) ? 'f' : 'm';
      return p + (pr ? pr + ' ' : '') + (adv || '') + num(x, c, g) + (b ? ` ${j} ${num(y, c, g)}` : '') + (u ? ' ' + unit(u, y, c) : '');
    }, 'giu');
    R('\\d+', d => num(+d));
    R(' ?%', ' procent'); R('°C', 'stupňů Celsia'); R('NOK', 'norských korun'); R('Kč', 'korun');
    R('([.!?] |^)(\\p{Ll})', (_, a, b) => a + b.toUpperCase());
    s = s.replace(/[øö]/g, 'ö').replace(/[ØÖ]/g, 'Ö').replace(/å/g, 'o').replace(/Å/g, 'O').replace(/æ/g, 'e').replace(/Æ/g, 'E').replace(/þ/g, 'th').replace(/Þ/g, 'Th').replace(/ð/g, 'd').replace(/Ð/g, 'D').replace(/ {2,}/g, ' ');
    if (cache.size > 400) cache.clear(); cache.set(key, s); return s;
  };
  /* Dlouhý odstavec se rozdělí po větách. */
  const cut = (t, max) => { if (t.length <= max) return [t]; const out = []; let a = ''; for (const v of t.match(/[^.!?…]+[.!?…]*["“”]?\s*/g) || [t]) { if (a && (a + v).length > max) { out.push(a.trim()); a = ''; } a += v; while (a.length > max) { let k = a.lastIndexOf(' ', max); if (k < max / 3) k = max; out.push(a.slice(0, k).trim()); a = a.slice(k); } } if (a.trim()) out.push(a.trim()); return out; };

  /* ---------- který hlas čte ---------- */
  let T = null, asked = false, late = false, denied = false, cs = false, dev = null, names = [];
  const synth = window.speechSynthesis || null, body = document.body.classList;
  V.modes = () => denied ? [] : [...(T ? ['claude'] : []), ...(dev ? ['zarizeni'] : [])];
  /* Dokud se neví, jestli je hlas Claude k mání, chvíli se na něj počká. */
  V.mode = () => { const m = V.modes(), w = N.st.hlas; if (w && m.includes(w)) return w; return m[0] === 'zarizeni' && !asked && !late ? null : m[0] || null; };
  /* Hlasy Claude, ze kterých se dá v menu vybrat. Bez výběru čte ten, který má hráč nastavený v Claude. */
  V.names = () => names;
  const name = () => names.includes(N.st.hlasC) ? N.st.hlasC : null;
  V.about = () => {
    const m = V.mode(), rada = [names.length > 1 && 'zkuste jiný hlas', dev && 'přepněte na hlas zařízení'].filter(Boolean).join(' nebo ');
    if (denied) return 'Předčítání máte pro tuhle stránku vypnuté. Zapnout se dá v jejích oprávněních.';
    if (!m) return asked || late ? 'Předčítání v tomhle prohlížeči není k dispozici.' : 'Hledám hlas pro předčítání…';
    if (m === 'claude') return (name() ? 'Čte hlas Claude, který jste si vybrali.' : 'Čte hlas, který máte nastavený v Claude.') + (cs ? '' : ' Češtinu pozná podle textu.' + (rada && ` Kdyby zněla cize, ${rada}.`));
    return (T ? '' : 'Hlas Claude tady není k dispozici. ') + 'Čte český hlas zařízení, ' + dev.name.replace(/^(Microsoft|Google) /, '').replace(/ (Online|\().*$/, '') + '.';
  };
  const show = () => { body.toggle('hlas-ano', !!V.mode()); if (V.changed) V.changed(); };
  function pick() {
    const all = synth.getVoices().filter(v => /^cs\b/i.test(v.lang.replace('_', '-'))), pts = v => (/zuzana|iveta|vlasta|jitka|tereza|google/i.test(v.name) ? 4 : 0) + (/premium|enhanced|prémi|vylepš|natural|online/i.test(v.name + v.voiceURI) ? 2 : 0) - (/jakub|anton/i.test(v.name) ? 3 : 0);
    dev = all.sort((a, b) => pts(b) - pts(a))[0] || null; show();
  }
  V.start = () => {
    if (synth) { pick(); if (synth.addEventListener) synth.addEventListener('voiceschanged', pick); for (const t of [400, 1500, 4000]) setTimeout(() => { if (!dev) pick(); }, t); }
    setTimeout(() => { late = true; show(); }, 6000);
    const c = window.claude; if (!c || !c.use) { asked = true; show(); return; }
    Promise.resolve().then(() => c.use('tts')).catch(() => null).then(t => {
      asked = true; if (t && !(cur && cur.mode === 'zarizeni')) T = t; else if (t) { const w = setInterval(() => { if (!cur) { clearInterval(w); T = t; show(); } }, 500); }
      if (t) {
        t.onLine(e => { const m = cur; if (!m || m.mode !== 'claude' || !e.id) return; const [n, i] = e.id.split(':'); if (+n === m.n) line(m, +i); });
        t.onState(e => { const m = cur; if (e.state === 'speaking') N.hintOff && N.hintOff('zvuk'); if (e.reason === 'not_granted') deny(); else if (e.state === 'idle' && e.reason === 'viewer_stopped' && m && m.mode === 'claude') end(m, 'stopped'); });
        /* iPad a telefon: stránka smí mluvit až po klepnutí na tlačítko zvuku, které kreslí sám Claude. */
        if (t.onSound) t.onSound(e => { if (e.drawn && !e.on && cur) N.hint('Zapněte zvuk tlačítkem v rohu obrazovky. Pak začne Claude číst.', 30000, 'zvuk'); else if (e.on && N.hintOff) N.hintOff('zvuk'); });
        if (t.voices) t.voices().then(l => { names = l.slice(0, 5); show(); }, () => 0);
        if (t.languages) t.languages().then(l => { cs = l.includes('cs'); show(); }, () => 0);
      }
      show();
    });
  };
  const deny = () => { const m = cur; denied = true; if (m) end(m, 'not_granted'); show(); };

  /* ---------- čtení ---------- */
  let cur = null, seq = 0, again = 0;
  V.on = b => !!cur && (!b || cur.b === b);
  const face = (b, on) => { b.classList.toggle('cte', on); b.querySelector('.ico').innerHTML = ui.icons[on ? 'stop' : 'hlas']; const t = on ? 'Zastavit' : 'Přečíst', s = b.querySelector('span:not(.ico)'); if (s) s.textContent = t; b.setAttribute('aria-label', on ? 'Zastavit čtení (P)' : 'Přečíst nahlas (P)'); };
  const line = (m, i) => { if (cur !== m) return; const k = m.map[i]; if (k !== m.at) { m.at = k; if (m.o.line) m.o.line(k); } };
  const SAY = {
    no_gesture: 'Klepněte na Přečíst ještě jednou, prosím.', busy: 'Claude právě používá mikrofon nebo na něco čeká. Zkuste to za chvíli.', unavailable: 'Hlas Claude teď není k dispozici.', upstream_error: 'Čtení se přerušilo. Zkuste to znovu.',
    not_granted: 'Předčítání je pro tuhle stránku vypnuté. Zapnout se dá v jejích oprávněních.', rate_limited: 'Hlas Claude má pro tuhle chvíli vyčerpaný limit.', device: 'Hlas zařízení se nepodařilo spustit.'
  };
  /* Konec čtení, ať už dočetl, nebo se něco stalo. */
  function end(m, why, e) {
    if (cur !== m) return; cur = null; face(m.b, false); body.remove('cte'); if (N.sfx) N.sfx.duck(false); if (N.hintOff) N.hintOff('zvuk');
    if (m.o.end) m.o.end(why);
    if (why === 'unavailable') { T = null; show(); }
    const w = e && e.retryAfterMs ? Math.ceil(e.retryAfterMs / 60000) : 0;
    if (why === 'no_gesture' && w) N.hint('Hlas jste před chvilkou zastavili. Za pár vteřin klepněte na Přečíst znovu.', 6000);
    else if (SAY[why]) N.hint(SAY[why] + (why === 'rate_limited' ? (w ? ` Znovu to půjde asi za ${w === 1 ? 'minutu' : w < 5 ? w + ' minuty' : w + ' minut'}.` : ' Zkuste to později.') : '') + ((why === 'rate_limited' || why === 'unavailable') && dev ? ' Zatím může číst hlas zařízení' + (T ? ', přepnete ho v menu.' : '.') : ''), 7000);
  }
  V.stop = () => { clearTimeout(again); const m = cur; if (!m) return; end(m, 'stopped'); if (m.mode === 'claude') T && T.stop().catch(() => 0); else { m.dead = true; synth.cancel(); } };
  /* Přečte texty. get() vrací { items, line(k), end(důvod) } nebo jen pole textů; volá se až ve chvíli, kdy se začíná číst. */
  V.read = (b, get) => {
    const mode = V.mode(); if (!mode) return; const q = get(); if (!q) return; const o = Array.isArray(q) ? { items: q } : q, old = cur, lines = [], map = [];
    o.items.forEach((t, k) => { const c = V.clean(t); if (/[\p{L}\d]/u.test(c)) for (const p of cut(c, mode === 'claude' ? 1500 : 190)) { lines.push(p); map.push(k); } });
    if (!lines.length) return;
    if (old) { cur = null; if (old.b !== b) face(old.b, false); if (old.o.end) old.o.end('replaced'); if (old.mode === 'zarizeni') { old.dead = true; synth.cancel(); } else if (mode !== 'claude') T.stop().catch(() => 0); }
    const m = cur = { b, o, get, mode, map, n: ++seq, at: -1, t: performance.now() }; face(b, true); body.add('cte'); if (N.sfx) N.sfx.duck(true);
    if (mode === 'claude') {
      if (!cs && dev && !N.st.hlasR) { N.st.hlasR = 1; N.store.save(); N.hint('Čte hlas Claude. Kdyby jeho čeština zněla cize, v menu jde přepnout na hlas zařízení.', 7000); }
      const L = lines.slice(0, 100).map((text, i) => ({ text, id: m.n + ':' + i, language: 'cs', gapBeforeMs: i && map[i] !== map[i - 1] ? 260 : 0 }));
      let p; try { p = name() ? T.speak(L, { voice: name() }) : T.speak(L); } catch (e) { p = Promise.reject(e); }
      p.then(() => end(m, 'completed'), e => {
        const c = e && e.code || 'upstream_error'; if (c === 'not_granted') { deny(); return; }
        if (c !== 'stopped' && cur === m && T) T.stop().catch(() => 0); /* odmítnuté čtení nechá běžet to předchozí */
        end(m, c === 'invalid_argument' ? 'upstream_error' : c, e); });
    } else device(m, lines);
  };
  /* Hlas zařízení mluví po větách, delší kusy některé prohlížeče utínají. */
  function device(m, lines) {
    let i = 0, guard = 0; const next = () => {
      if (m.dead || cur !== m) return; if (i >= lines.length) { end(m, 'completed'); return; }
      const u = m.u = new SpeechSynthesisUtterance(lines[i]), k = i++; u.voice = dev; u.lang = dev.lang; u.rate = .98; let fin = false;
      const on = () => { if (fin) return; fin = true; clearTimeout(guard); next(); };
      u.onstart = () => { clearTimeout(guard); line(m, k); guard = setTimeout(() => { if (!synth.speaking) on(); }, 4000 + lines[k].length * 130); };
      u.onend = on; u.onerror = e => { if (m.dead) return; if (e.error === 'canceled' || e.error === 'interrupted') { fin = true; end(m, 'stopped'); return; } fin = true; clearTimeout(guard); end(m, e.error === 'not-allowed' ? 'no_gesture' : 'device'); };
      synth.resume(); synth.speak(u); guard = setTimeout(() => { if (!fin && cur === m && !synth.speaking) { fin = true; synth.cancel(); end(m, 'device'); } }, 5000);
    };
    synth.cancel(); setTimeout(next, 60);
  }
  /* Hráč textem pohnul sám: čte se dál od nového místa. Krátká prodleva spojí několik rychlých stisků. */
  V.again = b => { const m = cur; if (!m || m.b !== b) return; clearTimeout(again); again = setTimeout(() => { if (cur === m) V.read(b, m.get); }, 260); };
  /* Čtení nesmí přežít text, ke kterému patří. */
  V.check = () => { const m = cur; if (m && (!m.b.isConnected || m.b.offsetParent === null || !top(m.b))) V.stop(); };
  const sheet = () => N.$('#vrstva').lastElementChild, top = b => { const s = b.closest('.sheet'), L = sheet(); return s ? s === L : !L; };

  /* ---------- tlačítka ---------- */
  V.arm = (b, get) => {
    b.classList.add('hlas'); b.title = 'Přečíst nahlas (P)'; face(b, false);
    b.addEventListener('click', e => { e.stopPropagation(); if (V.on(b)) V.stop(); else V.read(b, get); if (e.detail) { const s = b.closest('.sheet'), h = s && s.querySelector('.btn.hlavni:not(:disabled)'); if (h && h.offsetParent !== null) h.focus({ preventScroll: true }); else b.blur(); } });
    return b;
  };
  V.btn = (get, cls) => V.arm(ui.btn('Přečíst', cls || 'maly', null, 'hlas'), get);
  /* Klávesa P: zastaví čtení, jinak spustí tlačítko textu, který je právě navrchu. */
  V.key = () => { if (cur) { V.stop(); return; } const f = document.activeElement, near = f && f.closest && f.closest('article'), all = [...document.querySelectorAll('.btn.hlas')].filter(b => b.offsetParent !== null && top(b)), b = all.find(x => near && near.contains(x)) || (sheet() && sheet().classList.contains('zaznelo') ? all[all.length - 1] : all[0]); if (b) b.click(); else N.hint(V.mode() ? 'Právě tu není žádný text k přečtení.' : V.about()); };
  document.addEventListener('visibilitychange', () => { if (document.hidden && cur && cur.mode === 'zarizeni') V.stop(); });
  /* Claude může při čtení ukázat vlastní ovladač a kvůli němu celou obrazovku vypnout. */
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && cur && cur.mode === 'claude' && performance.now() - cur.t < 2500) N.hint('Claude kvůli čtení vypnul celou obrazovku. Znovu ji zapnete v menu.', 6000); });
  addEventListener('pagehide', () => { if (synth && cur) synth.cancel(); });
})();
