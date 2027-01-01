/* Závěr: noc u Yggdrasilu, srovnání vzpomínek, velká zkouška, svítání a diplom. */
'use strict';
(function () {
  const N = window.N, K = N.K, el = N.el;
  N.src({
    tipPr: ['Visit Norway: výstup na Preikestolen', 'https://www.visitnorway.com/places-to-go/fjord-norway/ryfylke/the-lysefjord-area/hiking-to-preikestolen'],
    tipPz: ['Preikestolen 365: túra mimo sezónu', 'https://preikestolen365.com/hike-preikestolen-off-season/'],
    tipTr: ['Nordnorge: dvanáct odstínů arktického světla', 'https://nordnorge.com/en/artikkel/twelve-shades-of-arctic-light-how-tromso-changes-through-the-year/']
  });
  const STROM = 1250, places = () => N.order.slice(1, -1), hotovo = (sc, id) => { const i = sc.items.find(o => o.id === id); return !!(i && i.done); };

  /* Velká zkouška: po třech otázkách z každého místa. Válka, asimilace Sámů a 22. červenec tu schválně nejsou. */
  const ZKOUSKA = [
    [['Z čeho jsou Sifiny vlasy, které ukovali synové Ivaldiho?', ['Ze zlata', 'Z hedvábí', 'Z měsíčního světla', 'Z koňských žíní'], 'Náhrada za ty, které jí v noci ustřihl Loki.'],
      ['Co dal Odin za doušek z Mímiho studny?', ['Oko', 'Kopí', 'Trůn', 'Levou ruku'], 'Voda ze studny dává vědění. Odin to považuje za dobrý obchod.'],
      ['Kdo hlídá duhový most Bifröst?', ['Heimdall', 'Loki', 'Brokk', 'Snorri Sturluson'], 'Slyší růst trávu a spí méně než pták.']],
    [['Čím podle tradice začala doba vikinská?', ['Nájezdem na Lindisfarne roku 793', 'Bitvou u Stiklestadu roku 1030', 'Křtem krále Olava', 'Objevením Ameriky'], 'Klášter Lindisfarne leží u severovýchodního pobřeží Anglie.'],
      ['Co dokázala v roce 1893 kopie gokstadské lodi?', ['Přeplula Atlantik', 'Obeplula Afriku', 'Potopila se v přístavu', 'Doplula na jižní pól'], 'Z Bergenu na Newfoundland jí to trvalo 28 dní.'],
      ['Proč se loď z Osebergu dochovala přes tisíc let?', ['Uzavřel ji jíl skoro bez vzduchu', 'Zamrzla v ledovci', 'Byla celá z kovu', 'Každý rok ji natírali'], 'Modrý jíl a drn ji ochránily, jen ji tíha mohyly rozdrtila.']],
    [['Jak se jmenovalo hlavní město, než se v roce 1925 vrátilo jméno Oslo?', ['Kristiania', 'Bergen', 'Eidsvoll', 'Haakonsborg'], 'Po požáru roku 1624 dostalo jméno po králi Kristiánu IV.'],
      ['Co Norové slaví 17. května?', ['Ústavu z roku 1814', 'Rozchod se Švédskem', 'Objev ropy', 'Začátek léta'], 'Schválili ji v Eidsvollu a platí dodnes.'],
      ['Kdo jako první stanul na jižním pólu?', ['Roald Amundsen', 'Fridtjof Nansen', 'Robert Scott', 'Edvard Grieg'], 'Bylo to 14. prosince 1911.']],
    [['Co drží norské pobřeží bez ledu i za polárním kruhem?', ['Teplý proud z Atlantiku', 'Podmořské sopky', 'Ledoborce', 'Horké prameny'], 'Voda od jihozápadu ohřívá i vzduch nad pevninou.'],
      ['Jaká teplota je v trezoru na semena na Svalbardu?', ['Minus 18 °C', 'Minus 60 °C', 'Přesně nula', 'Plus 8 °C'], 'Na podzim 2026 v něm leželo přes 1,4 milionu vzorků.'],
      ['Čím je Svalbard výjimečný?', ['Občané smluvních států tu mají rovná práva', 'Nepatří žádnému státu', 'Nikdo na něm nežije', 'Vládne mu guvernér z Ruska'], 'Patří Norsku, ale mezinárodní smlouva z roku 1920 dává rovná práva všem signatářům.']],
    [['Kolik z ropného fondu připadalo na podzim 2026 na jednoho obyvatele?', ['Asi 3,9 milionu norských korun', 'Asi 39 tisíc', 'Asi 390 tisíc', 'Asi 39 milionů'], 'Fond měl hodnotu 22 014 miliard. Vybrat si svůj díl ale nikdo nemůže.'],
      ['Kdo byl Farouk al-Kasim?', ['Geolog, který pomohl nastavit ropnou politiku', 'Architekt Opery', 'První ředitel Oslo Børs', 'Kapitán plošiny Troll A'], 'Přijel v roce 1968 z Iráku kvůli léčbě syna.'],
      ['Jaký díl světových akcií vlastní norský fond?', ['Kolem 1,5 %', 'Kolem 15 %', 'Přesně polovinu', 'Žádný, má jen zlato'], 'Drží podíly zhruba v 7 200 firmách.']],
    [['Podle čeho norský stát řídí růst lososích farem?', ['Podle semaforu s výskytem vší', 'Podle ceny sushi', 'Podle počasí', 'Podle losování'], 'Zelená dovoluje růst, červená ho naopak krájí.'],
      ['Kolik nových osobních aut v roce 2025 bylo v Norsku elektrických?', ['96 ze sta', '56 ze sta', '26 ze sta', '6 ze sta'], 'V Česku to bylo necelých šest ze sta.'],
      ['Komu patří většina norských vodních elektráren?', ['Státu, krajům a obcím', 'Ropnému fondu', 'Švédským bankám', 'Královské rodině'], 'Drží zhruba 90 % kapacity.']],
    [['Kolik poslanců má Storting?', ['169', '81', '200', '349'], 'Volí se jednou za čtyři roky a rozpustit se nedá.'],
      ['Jaký vztah má Norsko k Evropské unii?', ['Je na jednotném trhu, ale není členem', 'Je členem od roku 1994', 'Platí eurem, ale nehlasuje', 'Žádný'], 'Zařídila to dohoda o Evropském hospodářském prostoru.'],
      ['Kdo je od srpna 2026 norským králem?', ['Haakon VIII.', 'Harald V.', 'Olav V.', 'Karel III. Johan'], 'Nastoupil po smrti svého otce Haralda V.']],
    [['Kam se v Oslu schovala dálnice E18?', ['Do tunelu pod fjordem', 'Pod Vigelandův park', 'Na střechu Opery', 'Za hranice města'], 'Od roku 2010 je na jejím místě nová čtvrť.'],
      ['Z čeho je Vigelandův Monolit?', ['Z jednoho kusu žuly', 'Z carrarského mramoru', 'Z bronzu', 'Ze 121 spojených kamenů'], 'Je na něm 121 postav a tři kameníci je tesali třináct let.'],
      ['Kolik stojí vstup na střechu Opery, do knihovny Deichman a do Vigelandova parku?', ['Nic', '46 norských korun', '220 norských korun', 'Jen úsměv a občanku'], 'Tři nejlepší věci ve městě jsou zdarma.']],
    [['Kolik je v Norsku chat?', ['Přes 450 tisíc', 'Asi 45 tisíc', 'Přes 4 miliony', 'Asi 550'], 'Zhruba jedna na dvanáct lidí. Těch 550 provozuje turistický svaz.'],
      ['Co říká osmé pravidlo horského kodexu?', ['Vrátit se včas není ostuda', 'Kdo je první, vaří', 'V horách se nezpívá', 'Bez lyží ani krok'], 'Kodex vznikl po tragických Velikonocích roku 1950.'],
      ['Kolikáté je Norsko ve Světové zprávě o štěstí 2026?', ['Šesté', 'První', 'Dvacáté', 'Šedesáté'], 'První je Finsko a dvacáté Česko.']]
  ];
  const vyber = () => { const n = [8, 10, 12][N.st.diff], G = N.shuffle(ZKOUSKA).map(g => N.shuffle(g)), out = []; for (let k = 0; out.length < n; k++) for (const g of G) if (out.length < n) out.push(g[k]); return out; };

  /* Devět kulatých oken do Norska v koruně stromu. */
  const OKNA = [[-338, 276], [-246, 172], [-124, 236], [-126, 112], [0, 86], [126, 112], [124, 236], [246, 172], [338, 276]], kola = {};
  const kolo = c => { if (kola[c]) return kola[c]; const b = kola[c] = document.createElement('canvas'), g = b.getContext('2d'); b.width = b.height = 200; g.beginPath(); g.arc(100, 100, 100, 0, 7); g.clip(); g.drawImage(N.postcard(c), 140, 0, 360, 360, 0, 0, 200, 200); return b; };
  const okna = (g, t, sc) => places().forEach((c, i) => {
    const [a, b] = OKNA[i], x = STROM + a, y = b + Math.sin(t * .9 + i * 1.3) * 3, u = N.clamp((sc.lit || 0) * 9 - i, 0, 1), r = 48;
    K.line(g, '#2c2521', 2.4, [x, y - r - 34, x, y - r]);
    if (u) K.circ(g, K.rg(g, x, y, r * 2.1, `rgba(255,228,160,${.6 * u})`, 'rgba(255,228,160,0)'), x, y, r * 2.1);
    g.drawImage(kolo(c), x - r, y - r, 2 * r, 2 * r); if (u < 1) K.circ(g, `rgba(8,20,42,${.66 * (1 - u)})`, x, y, r);
    g.strokeStyle = K.mix('#51606f', '#f6e2ac', u); g.lineWidth = 4; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke();
  });
  /* Muninn po svítání: vzlétne z kamene a krouží kolem koruny. */
  const let_ = (sc, t) => { const d = N.reduced ? 3 : sc.t - sc.vzlet, k = N.ease(N.clamp(d / 2.4, 0, 1)), a = 2.6 + Math.max(0, d) * .62, at = q => [STROM + Math.cos(q) * 430, 200 + Math.sin(q) * 130], [x, y] = at(a), [x2] = at(a + .05); return [N.lerp(430, x, k), N.lerp(468, y, k) - Math.sin(k * Math.PI) * 60, k < 1 ? 1 : x2 > x ? 1 : -1]; };

  const G = [[0, 560], [960, 560], [1090, 550], [1410, 550], [1540, 560], [2480, 560]];
  N.scenes.koruna = {
    w: 2480, title: 'Pod Yggdrasilem, před svítáním', start: 130, mood: 'finale', floor: 'trava', ground: G, sky: [[0, '#06122a'], [.5, '#0f3556'], [1, '#2b6a7a']],
    back(g, t, sc) {
      const { w, h, top } = N.view, u = (sc && sc.u) || 0;
      if (u > .01) { const y = 660 - 300 * u; g.globalAlpha = u; K.rect(g, K.vg(g, top, 620, '#4f90c4', '#f1b99d', '#ffe8b8'), 0, top, w, h); g.globalAlpha = 1; K.circ(g, K.rg(g, w * .74, y, 340, `rgba(255,246,214,${.95 * u})`, 'rgba(255,246,214,0)'), w * .74, y, 340); K.circ(g, `rgba(255,250,238,${u})`, w * .74, y, 44); }
      if (u < .92) { K.stars(g, w, 430, Math.round(120 * (1 - u)), t, 5, top); K.aurora(g, w, t, [['#5ff0b0', '#3f9ad8'], ['#6fe0c8', '#6a64d0']], { y: 240, h: 250, a: .66 * (1 - u), n: 2 }); }
    },
    layers: [
      { p: .08, y0: 220, y1: 640, draw(g, R) { K.ridge(g, { L: R.L, y: 530, h: 250, seed: 14, col: '#143f5c', haze: '#2f6b7c', y1: 640, step: 150 }); }, live(g, t, sc) { const u = sc.u || 0; if (u > .01) K.rect(g, K.vg(g, 330, 640, 'rgba(255,206,160,0)', `rgba(255,214,168,${.6 * u})`), -40, 330, 1700, 310); } },
      { p: .34, y0: 260, y1: 690, draw(g, R) { K.scatter(8, 0, R.L, 72, (x, r) => { const h = 120 + r() * 130; if (R.has(x, 90)) K.spruce(g, x, 606, h, '#123f48'); }); K.rect(g, K.vg(g, 460, 690, 'rgba(60,120,130,0)', 'rgba(60,120,130,.55)'), 0, 460, R.L, 230); } },
      { p: 1, y0: -420, y1: 900, vy: 1, draw(g, R) {
        K.scatter(5, 0, 2480, 170, (x, r) => { const h = 160 + r() * 90; if ((x < 700 && Math.abs(x - 430) > 80 || x > 1960 && Math.abs(x - 2180) > 90) && R.has(x, 130)) K.birch(g, x, 562, h, '#3f7f68'); });
        if (R.has(STROM, 480)) K.trunk(g, STROM, 554, .68, '#5d483c', { crown: '#256a58' });
        K.earth(g, G, 2480, { a: '#37705a', b: '#12322f', rim: '#6fb487', rw: 12 }); K.scatter(2, 0, 2480, 44, (x, r) => { const a = .7 + r() * .6, b = r(); if (R.has(x, 30)) K.tuft(g, x, 562, a, b > .5 ? '#5d9f6c' : '#2f6a50'); }); K.scatter(22, 60, 2480, 150, (x, r) => { const y = 566 + r() * 20, b = r(); if (R.has(x, 20)) K.flower(g, x, y, b > .5 ? '#ffffff' : '#f4d35e', 1.1); });
        if (R.has(430, 90)) { K.path(g, '#5f7079', 'M384 564L396 500L418 468H446L468 498L480 564Z'); K.path(g, '#46545e', 'M446 468L468 498L480 564H440L450 510Z'); K.path(g, '#8fb59a', 'M410 474L418 466H446L454 476L436 482Z'); }
        if (R.has(800, 90)) K.runestone(g, 800, 562, 1.25); if (R.has(1640, 120)) K.well(g, 1640, 566, 1.05); if (R.has(1900, 120)) { K.rect(g, '#5a4030', 1893, 420, 14, 144); K.rect(g, '#74543e', 1862, 416, 76, 10); K.sign(g, 1900, 562, ['Kam', 'doopravdy'], { w: 116, lh: 20, fs: 16, h: 56, bg: '#8a5a34', edge: '#5a3a20', col: '#fff6e0' }); } for (const [x, s] of [[1000, .9], [2060, 1.1], [2350, .9]]) if (R.has(x, 100)) K.rock(g, x, 566, s, '#51646e', '#79a088'); } },
      { p: 1.4, y0: 420, y1: 900, draw(g, R) { K.scatter(7, 0, R.L, 420, (x, r) => { K.bush(g, x, 806, 3 + r() * 1.4, '#0c2c30'); }); } }
    ],
    live(g, t, sc) {
      okna(g, t, sc); K.raven(g, 1900, 416, 1.4, t, false, -1);
      if (hotovo(sc, 'svitani')) { N.duha(g, 1500, N.clamp((sc.t - sc.vzlet - 1.2) / 1.6, 0, 1)); const [x, y, d] = let_(sc, t), e = N.reduced ? 9 : sc.t - sc.vzlet; for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { const k = N.clamp((e - .4 - i * .12 - j * .16) / 1.5, 0, 1); if (k > 0 && k < 1) K.circ(g, `rgba(255,236,170,${Math.sin(k * Math.PI)})`, N.lerp(STROM + OKNA[i][0], x, k), N.lerp(OKNA[i][1], y, k) - Math.sin(k * Math.PI) * 40, 5 - j); } K.raven(g, x, y, 1.35, t, true, d); }
    },
    over(g, t, sc) { const u = (sc && sc.u) || 0, x = sc ? sc.cam.x : 0; g.fillStyle = `rgba(6,16,42,${.2 * (1 - u)})`; g.fillRect(x - 40, N.view.top - 120, N.view.w + 80, N.view.h + 300); if (u > .01) { g.fillStyle = `rgba(255,196,130,${.1 * u})`; g.fillRect(x - 40, N.view.top - 120, N.view.w + 80, N.view.h + 300); } },
    step(sc, dt) {
      const day = hotovo(sc, 'svitani'), goal = day ? 1 : hotovo(sc, 'odin') ? .2 : hotovo(sc, 'zkouska') ? .08 : 0, lit = hotovo(sc, 'cas');
      if (sc.u == null) { sc.u = goal; sc.lit = lit ? 1 : 0; if (day) sc.vzlet = -20; }
      sc.u += (goal - sc.u) * Math.min(1, dt * .75); if (lit) sc.lit = Math.min(1, sc.lit + dt * .34);
      if (day) { if (sc.vzlet == null) sc.vzlet = sc.t; Object.assign(sc.items.find(i => i.id === 'muninn'), { look: null, pryc: true }); }
    },
    intro: `*: Yggdrasil, hluboko v noci. V koruně visí devět kulatých oken a v každém je kus Norska.
T: To jsou ty vzpomínky? Všechny?
S: Všechny. Jen v nich zatím nikdo neuklidil.`,
    items: [
      { t: 'npc', id: 'muninn', x: 430, y: 468, name: 'Muninn', role: 'Odinův havran, Paměť', bg: '#dfe6d2', req: 1, top: 170, look: { animal: 'raven', ps: 1.05, s: 1.5 }, odletel: () => !!N.st.flags['koruna:svitani'] || N.past('finale'),
        intro: `X: Vrátili jste se! Mám toho plnou hlavu. Lodě, vodopády, vafle.
S: To zní dobře.
X: Jenže se mi to plete. Ráno jsem si vybavil, jak Amundsen dopluje k jižnímu pólu na elektrickém trajektu.
T: Tam by měl hodně daleko k nabíječce.
X: Pomozte mi to srovnat podle času. Jen válku a 22. červenec do hry nedávejte. Ty dny si pamatuju přesně.` },
      { t: 'hra', id: 'cas', x: 800, game: 'osa', need: ['muninn'], hide: 1, req: 1, label: 'Srovnat vzpomínky', name: 'časová osa', top: 200,
        opt: { title: 'Dvanáct století v jedné řadě', tip: 'Ústava je starší než samostatnost a ropa přišla až dlouho po obou.', cards: [
          { t: 'V Osebergu pohřbívají dvě ženy i s lodí', d: '834' }, { t: 'Seveřané kácejí stromy na Newfoundlandu', d: '1021' }, { t: 'Do Norska připlouvá mor', d: '1349' }, { t: 'Vzniká Kalmarská unie', d: '1397' },
          { t: 'V Eidsvollu se podepisuje ústava', d: '1814' }, { t: 'Vyplouvá první loď s vystěhovalci do Ameriky', d: '1825' }, { t: 'Norsko se rozchází se Švédskem', d: '1905' }, { t: 'Amundsen stojí na jižním pólu', d: '1911' },
          { t: 'Vrtáci nacházejí pole Ekofisk', d: '1969' }, { t: 'Do ropného fondu přicházejí první peníze', d: '1996' }, { t: 'V Oslu se otevírá Opera', d: '2008' }, { t: 'Králem se stává Haakon VIII.', d: '2026' }] },
        after: `M: Tak přece. Nejdřív lodě, pak ústava, pak samostatnost, pak ropa a po ní Opera.
S: A elektrický trajekt?
M: Ten je až skoro na konci. Amundsen ho opravdu nestihl.` },
      { t: 'kruh', id: 'zkouska', x: 1640, need: ['cas'], req: 1, label: 'Velká zkouška', name: 'velká zkouška', title: 'Velká zkouška u Mímiho studny', top: 170, otazky: ZKOUSKA.flat(), vyber,
        before: `H: Poslední zkouška. Otázky ze všech míst, jedna po druhé.
M: Já se ptám, vy odpovídáte a já si to uložím. Tentokrát natrvalo.
T: A když něco nebudeme vědět?
H: Pak to aspoň jednou zazní správně.`,
        after: `M: Mám to. Celé. Dokonce i tu veverku.
H: Odin čeká. Chce to slyšet od vás, ne od nás.` },
      { t: 'info', id: 'tipy', x: 1900, req: 1, again: 1, title: 'Kam se vypravit doopravdy', label: 'Huginnovy tipy', kicker: 'Huginnův seznam', top: 210,
        text: '**Oslo kdykoli.** Střecha Opery, knihovna Deichman a Vigelandův park jsou zdarma. **17. května** kamkoli, kde mají školu a vlaječky. **Od května do října Preikestolen**, v zimě jen s průvodcem, stezka bývá zledovatělá.\n\n**V létě na sever.** V Tromsø slunce od 20. května do 22. července nezapadne. Polární záři tam naopak hledejte od podzimu do března. **Vlakem z Bergenu do Osla**, jen tak kvůli výhledu. A **loď z Osebergu** počká, nové Muzeum doby vikinské má otevřít v roce 2028.',
        den: ['Kam se vypravit doopravdy', 'Preikestolen má sezónu zhruba od května do října. V Tromsø nezapadá slunce od 20. května do 22. července, polární záře bývá od podzimu do března. Jízda vlakem z Bergenu do Osla trvá asi sedm hodin. Muzeum doby vikinské má podle posledního plánu otevřít v roce 2028.', ['tipPr', 'tipPz', 'tipTr', 'nocV', 'cenR', 'liSlW', 'vikMuz', 'vikMuzD']],
        after: `T: Kolik z toho se dá stihnout za víkend?
S: Norsko je dlouhé, Thore. Vezmi si volno.` },
      Object.assign({ t: 'npc', id: 'odin', x: 2180, need: ['zkouska'], req: 1, again: 1, face: -1 }, N.odin, { role: 'otec bohů, dnes výjimečně trpělivý',
        intro: `X: Vidím, že jste zpátky. A nahoře svítí devět oken, která tam včera nebyla.
T: Norsko. Skoro celé.
X: Tak povídejte. Oko mám jedno, ale uši obě.`,
        ask: 'Od čeho začnete?',
        topics: [
          { id: 'penize', q: 'Proč jsou tak bohatí', s: `X: Začínáte tím, na co se zeptá každý.
S: Našli ropu. To je ale jen půlka odpovědi. Pravidla pro ni měli vyzkoušená od vodopádů: přírodní bohatství patří všem a stát u toho sedí.
T: Firmám zůstane něco přes pětinu zisku, zbytek jde na daních státu. Fond má 22 bilionů a utrácí se jen tolik, kolik má dlouhodobě vydělat.
S: A většinu bohatství stejně tvoří práce lidí.
X: Dostali poklad a nerozházeli ho. To jsem u králů ještě neviděl.`, den: ['Proč je Norsko bohaté, ve čtyřech větách', 'Pravidla pro vodopády z let 1906 až 1917 se stala vzorem pro ropu. Zisk z těžby se daní 78 %. Peníze jdou do fondu a rozpočet z něj ročně použije zhruba tři procenta. Největší částí národního bohatství je ale práce lidí.', ['konW', 'prikS', 'danR', 'pravV', 'bohN']] },
          { id: 'domy', q: 'Proč tam mají tak hezké domy', s: `X: Z výšky vypadají, jako by je stavěl někdo, kdo nespěchá.
S: Stát a obce hodně stavějí a mají jít příkladem. Důležité stavby vzejdou ze soutěže.
T: A na střechu Opery si smí vylézt každý. I ten, kdo na operu nechodí.
S: Doma to mají stejně: hezké, ale k něčemu. V zimě tam přece jen stráví dost času.
X: Krása jako povinnost. To se mi líbí. Valhala potřebuje nová okna.`, den: ['Proč je v Norsku tolik dobré architektury, ve třech větách', 'Stát a obce hodně stavějí, podle vlastní politiky mají jít příkladem a významné stavby vybírají v soutěžích. Severský design navíc razí, že krásné a praktické věci mají být pro všechny. K tomu tradice dřeva a dlouhé zimy, kvůli kterým záleží na světle a interiéru.', ['archP', 'archQ', 'archD', 'desF']] },
          { id: 'vlada', q: 'Kdo tam poroučí', s: `X: Kdo tam vlastně poroučí?
S: Nikdo tak docela. Vláda nemá v parlamentu většinu, takže se pořád domlouvá. Král zemi zastupuje, ale nerozhoduje.
T: Do Evropské unie řekli dvakrát ne a stejně jsou na jejím trhu.
S: Hádají se o daně, o vlky a o to, jestli má víc rozhodovat Oslo, nebo venkov. Ale víc než sedm z deseti si myslí, že většině lidí se dá věřit.
X: Důvěra. Ta se v kovárně vyrobit nedá.
T: Brokk by to aspoň zkusil.`, den: ['Jak se v Norsku vládne', 'Menšinová vláda hledá většinu případ od případu, Storting se nedá rozpustit a král má jen formální úlohu. Členství v EU odmítla dvě referenda, země je ale na jednotném trhu. Většina lidí věří ostatním i vládě, spory běží často mezi městem a venkovem.', ['sysS', 'sysP', 'euE', 'duv', 'vlciS']] },
          { id: 'bolest', q: 'Na co se nesmí zapomenout', s: `X: Paměť není jen na hezké dny.
S: Válka. Židé, které odvezla loď z Osla a které předtím zatýkali norští policisté. Sámské děti, kterým škola vzala jazyk. A dvaadvacátý červenec.
T: O něčem z toho země mlčela desítky let. Potom to řekla nahlas, omluvila se a postavila místa, kam se chodí vzpomínat.
X: Tohle ať nese Muninn nejblíž u srdce. Kdo si pamatuje jen vítězství, nepamatuje si nic.`, den: ['Na co se nesmí zapomenout', 'Z Norska bylo deportováno 773 Židů, za podíl norské policie se premiér omluvil v roce 2012. Za potlačování jazyků Sámů, Kvenů a Lesních Finů se parlament omluvil v roce 2024. Národní památník obětí 22. července 2011 byl odhalen v roce 2026.', ['temny', 'holoS', 'komise', 'norsteni', 'pamK', 'pamE']] }
        ],
        outro: `X: Dobře. Víc jsem nepotřeboval. Jděte ke stromu a vzbuďte den, oba naráz.
X: A tou sekerou jen zlehka. Ten strom je starší než já.` }),
      { t: 'ukol', id: 'svitani', x: STROM, who: 'both', need: ['odin'], hide: 1, req: 1, label: 'Vzbudit den', name: 'Yggdrasil', top: 230,
        async run(sc, it) {
          const h = N.heroes; h.thor.act = h.sif.act = .32; it.done = true; if (N.sfx) { N.sfx.play('bifrost'); N.sfx.play('done'); }
          sc.fx.push({ t: 0, d: 2.6, draw(g, u) { const r = 140 + u * 1100; K.circ(g, K.rg(g, STROM, 430, r, `rgba(255,230,160,${.7 * (1 - u)})`, 'rgba(255,230,160,0)'), STROM, 430, r); } });
          await N.wait(3000);
          await N.ui.say(`*: Kladivo a sekera se dotkly kmene jen zlehka. Strom se zachvěl a na východě začalo svítat.
M: Už to vidím. Loď v modrém jílu. Krále, který chtěl napřed slyšet lidi. Vodu, která se vrací státu, a ropu, ze které mají zbýt peníze i těm, kdo se ještě nenarodili.
M: Učitele, kteří řekli ne. Růže na náměstí. Děti s vlaječkami.
S: Takže si vzpomínáš na Norsko?
M: Samozřejmě. To je to dlouhé.
T: A dál?
M: Dál je to asi na dvě hodiny. Sedněte si.`); N.ui.closeDlg();
        } },
      { t: 'exit', id: 'domu', x: 1500, need: ['svitani'], hide: 1, label: 'Po Bifröstu domů', top: 190 }
    ]
  };

  /* ---------- diplom ---------- */
  const cas = s => { const m = Math.max(1, Math.round(s / 60)), h = Math.floor(m / 60); return (h ? `${h} h ` : '') + `${m % 60} min`; };
  function diplom() {
    const { ui, st } = N, all = N.feathers(), got = all.filter(f => st.peri[f]).length, pct = N.memory(), btn = ui.btn;
    return ui.fade(() => {
      N.leave(); N.clear(); N.hud(); N.stage = { draw(g, t) { N.bifrost(g, t + 9, { colors: ['#3f82b8', '#f6c6a2'] }); } }; if (N.sfx) N.sfx.mood('finale');
      const s = ui.sheet('diplom', 'Konec příběhu'), p = el('div', 'panel siroky'), a = el('div', 'd-text'), b = el('div', 'd-mista');
      const sk = el('div', 'skore'); sk.append(el('b', '', pct + ' %'), el('span', '', 'obnovené paměti'));
      a.append(el('p', 'kde', 'Havran bez paměti, konec příběhu'), el('h2', '', pct >= 85 ? 'Muninn si pamatuje skoro všechno' : pct >= 60 ? 'Muninn si na Norsko vzpomněl' : 'Muninnovi se Norsko vrací'), sk,
        el('p', '', `Thor a Ms Thor prošli Norsko na obtížnost ${['Výletník', 'Objevitel', 'Sága'][st.diff]}. Ve scénách strávili ${cas(st.time)} a našli ${got} z ${all.length} pírek.`));
      const bez = N.order.filter(c => N.chapters[c].scenes.some(i => all.some(f => f.startsWith(i + ':') && !st.peri[f]))), slabe = places().filter(c => st.done[c] && st.done[c].pct < 80 && !N.chapters[c].solemn), jm = l => l.map(c => N.chapters[c].short || N.chapters[c].title).join(', ');
      if (bez.length) a.append(el('p', '', `Další pírka ještě poletují tady: ${jm(bez)}.`)); if (slabe.length) a.append(el('p', '', `Za druhý pokus stojí ${jm(slabe)}. Počítá se vždy lepší výsledek.`)); if (!bez.length && !slabe.length) a.append(el('p', '', 'Tady už není co vylepšovat. Zbývá se tam vypravit doopravdy.'));
      const f = el('div', 'pata'), m = btn('Na mapu', 'hlavni', () => { off(); N.map(); }); const slova = [...a.querySelectorAll('h2, p:not(.kde)')].map(e => e.textContent); N.log.add('konec', 'Konec příběhu', slova, 'Havran bez paměti'); f.append(N.voice.btn(() => slova, ''), btn('Titulní obrazovka', '', () => { off(); N.title(); }), btn('Otevřít deník', '', () => N.journal(), 'den'), m); a.append(f);
      for (const c of places()) { const q = el('figure'), cap = el('figcaption'); cap.append(el('span', '', N.chapters[c].short || N.chapters[c].title), el('b', '', N.chapters[c].solemn ? '' : (st.done[c] ? st.done[c].pct : 0) + ' %')); q.append(N.postcard(c), cap); b.append(q); }
      p.append(a, b); s.append(p); const off = ui.nav(s, { first: m });
    });
  }

  N.chapters.finale = {
    title: 'Návrat pod Yggdrasil', short: 'Návrat', where: 'Devět světů, těsně před svítáním', min: 12, scenes: ['koruna'], colors: ['#0c2546', '#4f90a0'], cover: ['koruna', 610], end: diplom,
    about: 'Muninn má plnou hlavu, jen v ní chybí pořádek. Srovnejte vzpomínky, povězte Odinovi, co jste viděli, a počkejte na ráno.', sum: []
  };
})();
