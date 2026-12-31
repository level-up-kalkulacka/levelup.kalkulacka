/* Kapitola 7: tichá scéna u památníku 22. července, Storting a skládání vlády. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  N.src({
    cerR: ['Norská vláda: Norsko a 22. červenec 2011', 'https://regjeringen.no/en/aktuelt/the-memorial-event-for-the-22-july-2011-acts-of-terrorism/id2980666'],
    cerL: ['Store norske leksikon: útok na Utøyi', 'https://snl.no/Massedrapet_p%C3%A5_Ut%C3%B8ya'],
    cerB: ['PBS: Norsko deset let po útoku', 'https://www.pbs.org/newshour/world/norway-mourns-77-dead-a-decade-after-terrorist-attack'],
    cerS: ['Centrum 22. července: projev v katedrále', 'https://www.22julisenteret.no/en/read-more/subject-articles/speech-in-oslo-cathedral-prime-minister-jens-stoltenberg-24-july-2011'],
    cerM: ['Store norske leksikon: vzpomínky po útoku', 'https://snl.no/Markeringene_etter_terrorangrepene_i_Norge_22._juli_2011'],
    cerC: ['CBS News: tisíce lidí v ulicích', 'https://www.cbsnews.com/news/thousands-of-norwegians-rally-against-violence'],
    cerJ: ['Al Jazeera: rozsudek z 24. srpna 2012', 'https://www.aljazeera.com/features/2012/8/24/sane-verdict-for-norway-far-right-killer'],
    cerW: ['WBUR: rozsudek z 24. srpna 2012', 'https://www.wbur.org/news/2012/08/24/norway-massacre-2'],
    pamK: ['KORO: národní památník 22. července', 'https://koro.no/english/a-national-memorial-for-22-july/'],
    pamE: ['e-flux: otevření památníku', 'https://www.e-flux.com/announcements/6787669/national-22-july-memorial-opens'],
    pamV: ['Norská vláda: otevření památníku', 'https://www.regjeringen.no/en/whats-new/opening-of-the-national-memorial-site-for-22-july-at-the-government-quarter/id3169189/'],
    sysS: ['Store norske leksikon: norský politický systém', 'https://snl.no/Norges_politiske_system'],
    sysP: ['Storting: parlamentarismus dnes', 'https://stortinget.no/no/Stortinget-og-demokratiet/Storting-og-regjering/Parlamentarismen-i-dag/'],
    sysV: ['Wikipedie: volby v Norsku', 'https://en.wikipedia.org/wiki/Elections_in_Norway'],
    vol25: ['Wikipedie: volby do Stortingu 2025', 'https://en.wikipedia.org/wiki/2025_Norwegian_parliamentary_election'],
    volK: ['Konrad-Adenauer-Stiftung: volby 2025', 'https://www.kas.de/en/country-reports/detail/-/content/norway-s-2025-parliamentary-election'],
    volG: ['PolitPro: norské strany', 'https://politpro.eu/en/norway/political-parties'],
    rozp: ['Nordisk Post: rozpočet na rok 2027', 'https://www.nordiskpost.com/2026/12/08/norway-2027-budget-agreement-measures/'],
    rozM: ['Moja Norwegia: dohoda o rozpočtu', 'https://www.mojanorwegia.pl/en/nrk-and-vg-agreement-reached-on-norways-2027-budget-government-crisis-averted-32592.html'],
    kraH: ['Wikipedie: Harald V.', 'https://en.wikipedia.org/wiki/Harald_V'],
    kraN: ['Nordisk Post: podpora monarchie 72 %', 'https://www.nordiskpost.com/2026/09/02/norway-monarchy-support-72-percent/'],
    kra8: ['Wikipedie: Haakon VIII.', 'https://en.wikipedia.org/wiki/Haakon_VIII'],
    eu72: ['Wikipedie: referendum 1972', 'https://en.wikipedia.org/wiki/1972_Norwegian_European_Communities_membership_referendum'],
    eu94: ['Wikipedie: referendum 1994', 'https://en.wikipedia.org/wiki/1994_Norwegian_European_Union_membership_referendum'],
    euE: ['Norská vláda: dohoda o EHP', 'https://regjeringen.no/en/topics/european-policy/eos/agreement/id685024'],
    euP: ['Moja Norwegia: průzkum o EU 2026', 'https://www.mojanorwegia.pl/en/do-norwegians-want-to-join-the-eu-latest-poll-results-revealed-30829.html'],
    duv: ['OECD: průzkum důvěry 2026, Norsko', 'https://www.oecd.org/en/publications/oecd-survey-on-drivers-of-trust-in-public-institutions-2026-results_c88c8869-en/norway_b64a529e-en.html'],
    duv4: ['OECD: průzkum důvěry 2024, Norsko (PDF)', 'https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/06/oecd-survey-on-drivers-of-trust-in-public-institutions-2024-results-country-notes_33192204/norway_417608c9/d9a67b9b-en.pdf'],
    posun: ['The Local: posun voličů doprava', 'https://www.thelocal.no/20260818/today-in-norway-a-roundup-of-the-latest-news-on-tuesday-249'],
    temata: ['Pulaski Foundation: volby 2025', 'https://pulaski.pl/en/parliamentary-elections-in-norway-a-second-election-victory-for-pm-store-amidst-changes-on-the-right/'],
    vlciS: ['ScienceNordic: proč lidé protestují proti vlkům', 'https://sciencenordic.com/anti-predator-markings-forskningno-society--culture/why-people-protest-against-wolves/1442486'],
    vlciO: ['openDemocracy: vlk města a vlk venkova', 'https://www.opendemocracy.net/en/town-wolf-and-country-wolf/'],
    genZ: ['Science Norway: generace Z a daně', 'https://partner.sciencenorway.no/children-and-adolescents-oslomet-society-and-culture/new-study-gen-z-are-happy-to-pay-their-taxes/2552302'],
    lviS: ['Storting: lvi před parlamentem', 'https://stortinget.no/no/Stortinget-og-demokratiet/Historikk/stortingsbygningen/om-stortingsbygningen/stortingslovene/'],
    lviW: ['Wikipedie: budova Stortingu', 'https://en.wikipedia.org/wiki/Storting_building'],
    groR: ['Norská vláda: Gro Harlem Brundtlandová', 'https://regjeringen.no/en/the-government/previous-governments/historiske-artikler/offices/prime-minister-since-1814/gro-harlem-brundtland/id463420'],
    groW: ['Wikipedie: Gro Harlem Brundtlandová', 'https://en.wikipedia.org/wiki/Gro_Harlem_Brundtland'],
    kvoF: ['Fortune: ženy ve správních radách', 'https://fortune.com/europe/2024/12/23/norway-companies-rush-to-put-women-on-boards-before-deadline-dnb-bank-female/'],
    indD: ['Democracy Index: přehled zemí', 'https://coreopinion.org/democracy-index'],
    indR: ['Reportéři bez hranic: svoboda tisku', 'https://rsf.org/en/index'],
    obrS: ['Storting: obraz Eidsvold 1814', 'https://www.stortinget.no/en/In-English/About-the-Storting/News-archive/Front-page-news/2014-2015/gh2'],
    obrW: ['Wikipedie: Oscar Wergeland', 'https://en.wikipedia.org/wiki/Oscar_Wergeland'],
    sezS: ['Storting: rozmístění v sále', 'https://stortinget.no/no/Stortinget-og-demokratiet/Representantene/Plasseringen-i-stortingssalen'],
    sezW: ['Wikipedie: Storting', 'https://EN.wikipedia.com/wiki/Storting']
  });

  const osoba = (g, x, y, s, look, t = 0) => { g.save(); g.translate(x, y); g.scale(Array.isArray(s) ? s[0] : s, Array.isArray(s) ? s[1] : s); N.person(g, look, { t }); g.restore(); };
  const hanne = { name: 'Hanne', role: 'průvodkyně Centra 22. července', bg: '#8d979c', look: { skin: '#e9bd9c', hair: '#6a5a4c', hs: 'bob', fem: true, top: 'coat', c1: '#48545c', c2: '#dfe3e2', c3: '#2d353a', coat: 30, boots: '#23292d', seed: .4 } };
  const henrik = { name: 'Henrik', role: 'politický zpravodaj', bg: '#b88a3c', look: { skin: '#d79a72', hair: '#2a211c', hs: 'curly', beard: '#2a211c', bs: 'stubble', glass: 1, top: 'jacket', c1: '#2f5266', c2: '#f1ece0', c3: '#31383f', boots: '#5b3b26', prop: 'tablet', seed: .7 } };
  const berit = { name: 'Berit', role: 'bývalá poslankyně', bg: '#8d2f34', look: { skin: '#e6b491', hair: '#cfc8bd', hs: 'bun', fem: true, old: 1, glass: 1, top: 'suit', c1: '#23506b', c2: '#f4f3ee', c3: '#23506b', boots: '#2a1d14', prop: 'papers', seed: .3 } };

  /* Mozaika s vodoušem v rákosí. Kreslí se malý obrázek a z jeho bodů vzniknou kamínky. */
  const ptak = (() => { const s = 78, cv = document.createElement('canvas'); let px = null; return () => {
    if (px) return px; cv.width = cv.height = s; const c = cv.getContext('2d', { willReadFrequently: true }); c.fillStyle = K.vg(c, 0, s, '#b9c6c4', '#8ba3a6'); c.fillRect(0, 0, s, s); K.rect(c, '#7f989d', 0, 58, s, 20);
    for (let i = 0; i < 22; i++) { const x = (i * 29) % 78; K.stroke(c, ['#8f9470', '#a7a67d', '#6f7a5e'][i % 3], 1.3, `M${x} 78Q${x + (i % 2 ? 3 : -3)} 50 ${x + (i % 5) * 2 - 4} ${14 + (i * 17) % 28}`); }
    K.stroke(c, '#6f7f63', 1.8, 'M36 52L33 65L35 77M43 52L46 64L43 77'); K.path(c, '#6d757a', 'M16 47C20 38 32 32 45 33C52 33 55 37 54 43C52 52 40 56 28 53C23 52 18 50 12 50Z'); K.path(c, '#eef0ec', 'M30 53C40 56 51 52 54 43C55 38 53 34 50 34C52 42 45 50 30 53Z'); K.path(c, '#4f575c', 'M16 47C22 42 32 39 41 41C34 48 25 50 12 50Z');
    K.path(c, '#7d858a', 'M46 36C46 27 50 19 57 18C63 18 65 23 62 27C58 31 57 36 54 42Z'); K.path(c, '#eef0ec', 'M52 41C55 34 57 30 61 27C58 25 54 28 50 36Z'); K.circ(c, '#20272b', 58, 22, 1.2); K.stroke(c, '#5d676b', 1.7, 'M62 23C67 23 71 22 76 20'); px = c.getImageData(0, 0, s, s).data; return px;
  }; })();
  const mozaika = (g, x, y, w) => { const s = 78, d = ptak(), q = w / s, r = N.rng(77); for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const k = (j * s + i) * 4, m = (r() - .5) * 26; g.fillStyle = `rgb(${d[k] + m | 0},${d[k + 1] + m | 0},${d[k + 2] + m | 0})`; g.fillRect(x + i * q + .3, y + j * q + .3, q - .7, q - .7); } };
  const ruze = (g, x, y, s = 1, a = -.35, c = '#b51f2e') => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); K.stroke(g, '#4c6b4a', 2.4, 'M0 0L0-34'); K.path(g, '#5c7f57', 'M0-14C8-20 13-18 14-14C9-10 4-10 0-14Z'); K.circ(g, c, 0, -40, 8); K.path(g, K.dk(c, .24), 'M-5-42C-2-47 5-46 5-40C2-36-4-37-5-42Z'); K.circ(g, K.lt(c, .2), -2, -42, 2.4); g.restore(); };
  const svice = (g, x, y, t) => { K.rr(g, '#e9ebe8', x - 6, y - 15, 12, 15, 2); K.ell(g, '#ffe9b8', x, y - 20 - Math.sin(t * 5 + x) * .6, 2.6, 5); K.circ(g, K.rg(g, x, y - 20, 24, 'rgba(255,226,160,.5)', 'rgba(255,226,160,0)'), x, y - 20, 24); };

  /* ---------- Památník 22. července ---------- */
  const G1 = [[0, 560], [1700, 560]];
  N.scenes.cervenec = {
    w: 1700, title: 'Oslo, vládní čtvrť', start: 130, mood: 'ticho', floor: 'kamen', ground: G1, quiet: true, sky: [[0, '#b9c4c9'], [.6, '#dde2e2'], [1, '#eff0ec']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.24, 130, 2.2], [.72, 100, 2.6]]) K.cloud(g, w * x, top + y, s, 'rgba(244,246,245,.85)', 'rgba(206,214,216,.7)'); },
    layers: [
      { p: .22, y0: 60, y1: 620, draw(g, R) { let x = -60, i = 0; while (x < R.L) { const w = 170 + i * 47 % 90, h = 210 + i * 83 % 190; if (R.has(x + w / 2, w)) { K.rect(g, ['#c3cbcd', '#b5bfc3', '#ccd2d2'][i % 3], x, 580 - h, w, h); for (let b = 0; b < Math.floor(h / 26) - 1; b++) for (let a = 0; a < Math.floor(w / 18) - 1; a++) K.rect(g, '#9eabb1', x + 12 + a * 18, 580 - h + 14 + b * 26, 9, 15); } x += w + 14; i++; } } },
      { p: 1, y0: 40, y1: 900, draw(g, R) {
        /* výšková budova a nové centrum */ if (R.has(330, 260)) { K.rect(g, '#a9b3b4', 210, 96, 250, 466); K.rect(g, '#95a1a3', 420, 96, 40, 466); for (let b = 0; b < 12; b++) for (let a = 0; a < 9; a++) K.rect(g, '#77868b', 222 + a * 22, 112 + b * 34, 13, 20); K.rect(g, '#c6cdcc', 204, 88, 262, 10); K.rect(g, '#5c6b71', 262, 498, 96, 64); K.rect(g, '#c6cdcc', 306, 498, 4, 64); }
        if (R.has(1420, 260)) { K.rect(g, '#d6dad7', 1250, 330, 360, 232); K.rect(g, '#c0c7c5', 1560, 330, 50, 232); for (let i = 0; i < 6; i++) K.rect(g, i % 2 ? '#8b9a9f' : '#95a4a9', 1266 + i * 48, 382, 40, 180); K.rect(g, '#e6e9e6', 1242, 322, 376, 12); K.text(g, '22. JULI-SENTERET', 1398, 362, 17, '#3b464b', { w: 700 }); }
        /* památník: rám a mozaika */ if (R.has(880, 330)) { K.ell(g, 'rgba(50,62,68,.2)', 886, 564, 262, 12); for (const x of [676, 1072]) { K.rect(g, '#7b868b', x, 74, 16, 488); K.rect(g, '#626d72', x + 11, 74, 5, 488); } K.rect(g, '#7b868b', 660, 74, 444, 14); K.rect(g, '#7b868b', 660, 494, 444, 12); K.line(g, '#8b969a', 5, [684, 494, 630, 562]); K.line(g, '#8b969a', 5, [1080, 494, 1134, 562]); mozaika(g, 692, 94, 380); K.rect(g, '#59656a', 640, 530, 484, 34); K.rect(g, '#6b777c', 640, 530, 484, 5); for (let j = 0; j < 3; j++) for (let i = 0; i < 26; i++) if (j < 2 || i < 25) K.rect(g, 'rgba(228,232,230,.72)', 652 + i * 18, 540 + j * 7, 12, 2.4); }
        K.earth(g, G1, 1700, { a: '#b9bfbd', b: '#7f898b', rim: '#d5d9d6', rw: 10 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 20; i++) K.rect(g, 'rgba(70,82,88,.12)', i * 92 + (j % 2) * 46, 592 + j * 30, 80, 2.4);
        const r = N.rng(22); for (let i = 0; i < 30; i++) { const x = 650 + r() * 464, y = 570 + r() * 9, a = -1.2 + r() * .5, q = r(); if (R.has(x, 50)) ruze(g, x, y, .62, a, q > .75 ? '#e8e4dc' : '#b51f2e'); } } }
    ],
    live(g, t, sc) { for (const [x, y] of [[662, 582], [744, 586], [986, 588], [1096, 581]]) svice(g, x, y, t); const m = sc.items.find(i => i.id === 'ruze'); if (m && m.done) { ruze(g, 852, 588, .9, -1.1); ruze(g, 906, 590, .9, -.95); svice(g, 880, 596, t); } },
    intro: `*: Vládní čtvrť v centru Osla. Kolem úřadů proudí lidé, tady ale zpomalují.
S: Než půjdeme do parlamentu, zastavíme se tu.`,
    items: [
      Object.assign({ t: 'npc', id: 'hanne', x: 560, req: 1, again: 1, face: 1 }, hanne, {
        intro: `X: Dobrý den. Tohle je národní památník obětem 22. července.`,
        topics: [
          { id: 'co', q: 'Co se tu stalo?', s: `X: V pátek 22. července 2011 ve 15.25 tady před úřadem vlády vybuchla dodávka s náloží. Zemřelo osm lidí.
X: Útočník, norský pravicový extremista, pak odjel na ostrov Utøya, kde měla letní tábor mládež Strany práce. Vydával se za policistu. Zastřelil tam 69 lidí. Třiceti třem nebylo ani osmnáct.
X: Jméno útočníka tu neuvádíme. Jména obětí ano, všech sedmdesáti sedmi.`, den: ['22. červenec 2011', 'Pravicový extremista zabil bombou ve vládní čtvrti v Oslu 8 lidí a na táboře mládežnické organizace Strany práce na ostrově Utøya dalších 69. Třiceti třem z nich ještě nebylo osmnáct, dvěma nejmladším bylo čtrnáct.', ['cerL', 'cerR', 'cerB']] },
          { id: 'odpoved', q: 'Jak na to Norsko odpovědělo?', s: `X: Premiér Jens Stoltenberg mluvil dva dny nato v katedrále. Řekl, že odpovědí je víc demokracie, víc otevřenosti a víc lidskosti. A že to neznamená být naivní.
X: Další den se v Oslu sešlo přes sto tisíc lidí s růžemi. Pochod nakonec nevyšel, nebylo kam jít.
X: Pachatele soudil běžný okresní soud. Dostal nejvyšší trest, 21 let s možností dalšího prodlužování.`, den: ['Odpověď na útok', 'Premiér Stoltenberg vyzval k větší demokracii, otevřenosti a lidskosti. V Oslu se 25. července 2011 sešlo podle odhadů 100 až 150 tisíc lidí s růžemi. Soud uložil 24. srpna 2012 nejvyšší trest, 21 let s možností prodloužení.', ['cerS', 'cerM', 'cerC', 'cerJ', 'cerW']] },
          { id: 'ptak', q: 'Proč je na památníku pták?', s: `X: Je to vodouš. Žije v rákosí u jezera, ve kterém leží Utøya. Umělec Matias Faldbakken tak spojil ostrov s tímhle místem.
X: Posledních sedm tisíc kamínků sem během tří týdnů vložily asi dva tisíce lidí. Úplně poslední položila matka, které na Utøyi zabili dceru.`, den: ['Památník Upholding', 'Dvanáctimetrové dílo Matiase Faldbakkena bylo odhaleno v červenci 2026. Mozaika zobrazuje vodouše v rákosí, na nosníku pod ní jsou jména a věk 77 obětí. S posledními kamínky pomáhalo kolem 2 000 lidí.', ['pamK', 'pamE', 'pamV']] }
        ],
        outro: `X: Dnešní patnáctiletí se narodili až potom. Proto o tom mluvíme znovu.` }),
      { t: 'ukol', id: 'ruze', x: 880, need: ['hanne'], who: 'both', req: 1, label: 'Položit růže', name: 'položení růží', top: 200, async run(sc, it) { it.done = true; await N.wait(900); await N.ui.say('*: Dvě růže přibyly k ostatním. Chvíli nikdo nemluvil.'); N.ui.closeDlg(); } },
      { t: 'exit', id: 'dal', x: 1580, to: 'storting', label: 'Ke Stortingu' }
    ]
  };

  /* ---------- Před Stortingem ---------- */
  const G2 = [[0, 560], [2400, 560]];
  const lipa = (g, x, y, h, c) => { K.stroke(g, '#5d4a3a', h * .05, `M${x} ${y}V${y - h * .56}M${x} ${y - h * .36}L${x - h * .15} ${y - h * .56}M${x} ${y - h * .4}L${x + h * .15} ${y - h * .6}`); for (const [a, b, r, k] of [[-.2, -.6, .2, 1], [.2, -.62, .2, 1], [0, -.8, .24, 0], [-.1, -.68, .2, 0], [.12, -.5, .15, 1]]) K.circ(g, K.dk(c, k * .1), x + a * h, y + b * h, r * h); };
  const STRANY = [['Rudí', 9, '#8f1d2c'], ['Socialistická levice', 9, '#c2334a'], ['Strana práce', 53, '#d3222a'], ['Zelení', 8, '#4d8a3f'], ['Strana středu', 9, '#6fa03c'], ['Venstre', 3, '#1f8a86'], ['Křesťanští dem.', 7, '#d99a1e'], ['Konzervativci', 24, '#3a7fc2'], ['Pokroková strana', 47, '#1f3f7a']];
  N.scenes.storting = {
    w: 2400, title: 'Oslo, před Stortingem', start: 130, mood: 'mesto', floor: 'kamen', ground: G2, sky: [[0, '#6fa7cc'], [.6, '#c6dfe4'], [1, '#f4ecd2']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.2, 100, 1.8], [.66, 140, 2.2], [.95, 90, 1.5]]) K.cloud(g, w * x, top + y, s, 'rgba(255,255,255,.94)', 'rgba(208,226,232,.85)'); },
    layers: [
      { p: .34, y0: 220, y1: 620, draw(g, R) { let x = -40, i = 0; const c = ['#d8c6a4', '#cbb596', '#d9b79a', '#c9c3ae']; while (x < R.L) { const w = 130 + i * 41 % 80, h = 190 + i * 59 % 100; if (R.has(x + w / 2, w)) K.block(g, x, 568, w, h, { wall: K.mix(c[i % 4], '#d6e2e2', .36), seed: 40 + i, nx: Math.round(w / 32), ny: Math.round(h / 46), roof: '#97a1a0', rh: 22, glass: '#8fa3ab' }); x += w + 4; i++; } } },
      { p: 1, y0: 70, y1: 900, draw(g, R) {
        for (const [x, w, h, c, s] of [[24, 200, 330, '#dcc08c', 4], [240, 170, 290, '#e4d9c0', 6], [1690, 190, 310, '#cf9a72', 8], [1896, 230, 340, '#e2d2ae', 10], [2142, 190, 296, '#c8866a', 12]]) if (R.has(x + w / 2, w)) K.block(g, x, 562, w, h, { wall: c, seed: s, nx: Math.round(w / 36), ny: Math.round(h / 60), roof: '#5f6d70', rh: 32, shop: 1, glass: '#45606e' });
        if (R.has(1050, 480)) { K.storting(g, 1050, 562, 1.22); } for (const [x, h] of [[506, 236], [1604, 230]]) if (R.has(x, 130)) lipa(g, x, 562, h, '#7fa04a');
        if (R.has(700, 90)) K.lion(g, 700, 562, 1.1, -1); if (R.has(1400, 90)) K.lion(g, 1400, 562, 1.1, 1);
        for (const x of [440, 1540, 2100]) if (R.has(x, 60)) K.streetlamp(g, x, 562, 186, 0); if (R.has(1780, 70)) { K.bench(g, 1780, 562, 1); K.path(g, '#f4f1e8', 'M1756 530L1782 526L1806 530L1782 534Z'); K.rect(g, '#8a9092', 1764, 529, 14, 1.6); }
        K.earth(g, G2, 2400, { a: '#c9c2b2', b: '#807a70', rim: '#e4decf', rw: 11 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 42; i++) { const x = i * 58 + (j % 2) * 29; if (R.has(x, 50)) K.rect(g, 'rgba(70,58,44,.12)', x, 584 + j * 24, 46, 2.4); } } }
    ],
    live(g, t) { K.flagNo(g, 1050, 118, 78, t, 108); osoba(g, 330, 561, .96, { skin: '#c98d63', hair: '#1c1512', hs: 'long', fem: true, top: 'coat', c1: '#b8492f', c2: '#efe4d0', c3: '#2d3338', coat: 30, boots: '#2a1f18', seed: .1 }, t); osoba(g, 1990, 561, [-.97, .97], { skin: '#e8bd9b', hair: '#d2b277', hs: 'short', top: 'jacket', c1: '#46704f', c2: '#e6e0cf', c3: '#3a4450', boots: '#49341f', prop: 'coffee', seed: .9 }, t + 2); for (let i = 0; i < 2; i++) K.gull(g, 760 + i * 540 + Math.sin(t * .3 + i) * 90, 130 + i * 40, 1, t + i); },
    intro: `*: Storting, norský parlament. Od památníku jen pár bloků.
S: Víc demokracie, řekli. Tak se podíváme, jak vypadá v praxi.
T: Žluté cihly, dva lvi, žádný příkop. Důvěřivá stavba.`,
    items: [
      { t: 'pero', id: 'lvi', x: 700, y: 330, title: 'Lvi z vězení', text: 'Žulové lvy navrhl sochař Christopher Borch, ale do kamene je v 60. letech 19. století vytesali trestanci z pevnosti Akershus. Kopci pod nimi se dodnes říká Løvebakken, Lví svah.', zdroje: ['lviS', 'lviW'] },
      Object.assign({ t: 'npc', id: 'henrik', x: 900, req: 1, again: 1, face: -1 }, henrik, {
        intro: `X: Čekáte na někoho slavného? Ministři tu běžně chodí pěšky.
T: My taky.`,
        topics: [
          { id: 'system', q: 'Kdo tu rozhoduje?', s: `X: Storting. 169 lidí na čtyři roky, a to doslova. Předčasné volby se v Norsku vypsat nedají.
S: Takže když vláda padne...
X: ...musí se strany domluvit na jiné. Vláda přitom nepotřebuje většinu, stačí, že se většina nespojí proti ní. Teď vládne Strana práce sama a má 53 křesel.
X: Rozpočet na rok 2027 dohodla se čtyřmi dalšími stranami až 7. prosince. Káva tu ten týden došla.`, den: ['Jak funguje Storting', 'Parlament má 169 poslanců volených na čtyři roky a nedá se rozpustit. Vláda nepotřebuje výslovnou důvěru, stačí, že proti ní není většina. Po volbách 2025 vládne menšinová vláda Strany práce v čele s Jonasem Gahrem Størem.', ['sysS', 'sysP', 'sysV', 'vol25', 'rozp', 'rozM']] },
          { id: 'kral', q: 'K čemu má Norsko krále?', s: `X: Zastupuje zemi a formálně jmenuje vládu. Rozhoduje ale vláda.
X: Harald V. zemřel 28. srpna 2026. Jeho syn Haakon VIII. složil o čtyři dny později přísahu tady ve Stortingu. Převzal i rodinné heslo: Vše pro Norsko.
T: Nástupnictví bez jediné bitvy. V Ásgardu by to nikdo nepochopil.
X: V září chtělo monarchii zachovat 72 procent lidí. V únoru, po sérii skandálů, to bylo jen šedesát.`, den: ['Král a monarchie', 'Norsko je konstituční monarchie. Po smrti Haralda V. 28. srpna 2026 nastoupil Haakon VIII., následnicí je Ingrid Alexandra. Výkonnou moc má vláda. Monarchii podporovalo v září 2026 72 % lidí.', ['kraH', 'kra8', 'kraN']] },
          { id: 'eu', q: 'Proč Norsko není v Evropské unii?', s: `X: Ptali jsme se lidí dvakrát. V roce 1972 řeklo ne 53,5 procenta, v roce 1994 to bylo 52,2. Rybáři a zemědělci se báli o moře a dotace, další o to, kdo bude rozhodovat.
X: Od roku 1994 je ale Norsko součástí jednotného trhu. Přebírá jeho pravidla, jen o nich nehlasuje.
S: Platí vstupné a poslouchá za dveřmi.
X: Před zemědělcem to raději neříkejte. V září 2026 bylo proti členství 48,5 procenta lidí, pro necelých třicet.`, den: ['Norsko a EU', 'Vstup odmítla referenda v letech 1972 (53,5 % proti) a 1994 (52,2 % proti). Díky Evropskému hospodářskému prostoru je Norsko od 1. ledna 1994 na jednotném trhu. Průzkum ze září 2026: 48,5 % proti, 29,7 % pro.', ['eu72', 'eu94', 'euE', 'euP']] }
        ],
        outro: `X: Jestli chcete vidět strany pohromadě, koukněte na tabuli. A pak jděte dovnitř, zrovna se nezasedá.` }),
      { t: 'info', id: 'strany', x: 1250, again: 1, title: 'Devět stran a jedna Levice napravo', label: 'Tabule s výsledky voleb', kicker: 'Volby 2025', req: 1, top: 196, art: (g, w, h) => { g.fillStyle = '#eef1ee'; g.fillRect(0, 0, w, h); K.text(g, 'Storting po volbách 8. září 2025, 169 křesel', 24, 28, 17, '#0b1b33', { w: 700, a: 'left' }); STRANY.forEach(([n, v, c], i) => { const y = 42 + i * 19.4; K.text(g, n, 166, y + 13, 13, '#22313c', { w: 600, a: 'right' }); K.rr(g, c, 176, y + 2, v * 7.4, 14, 3); K.text(g, String(v), 184 + v * 7.4, y + 13.5, 13, '#22313c', { w: 700, a: 'left' }); }); },
        text: '**Strana práce** drží sociální stát a odbory. **Pokroková strana** chce nižší daně a přísnější přistěhovalectví a v roce 2025 měla nejlepší výsledek ve své historii. **Konzervativci** jsou pro podnikání a pro EU, **Strana středu** pro venkov a proti EU, **Zelení** pro konec hledání ropy.\n\nA pozor na liberály: jejich strana se jmenuje Venstre, tedy **Levice**, a sedí napravo. Vznikla v době, kdy nalevo od ní nikdo nebyl.\n\nO čem se hádají: o dani z majetku, nových ropných polích, přistěhovalcích a o tom, kolik peněz zůstane mimo Oslo.',
        den: ['Strany ve Stortingu', 'Křesla po volbách 2025: Strana práce 53, Pokroková strana 47, Konzervativci 24, Socialistická levice, Strana středu a Rudí po 9, Zelení 8, Křesťanští demokraté 7, Venstre 3. Účast 80,1 %.', ['vol25', 'volK', 'volG']] },
      { t: 'pero', id: 'zeny', x: 1604, y: 326, title: 'Osm z osmnácti', text: 'Gro Harlem Brundtlandová se stala první norskou premiérkou v roce 1981. Její vláda z roku 1986 měla osm žen z osmnácti členů, tehdy světový rekord. Od roku 2008 musí mít velké firmy ve správní radě aspoň 40 procent žen i mužů.', zdroje: ['groR', 'groW', 'kvoF'] },
      { t: 'info', id: 'mysleni', x: 1780, again: 1, title: 'Co si Norové myslí', label: 'Noviny na lavičce', kicker: 'Politické smýšlení', req: 1, top: 150, art: (g, w, h) => { g.fillStyle = '#eef1ee'; g.fillRect(0, 0, w, h); K.text(g, 'Podíl lidí v průzkumech z let 2023 až 2026', 24, 30, 17, '#0b1b33', { w: 700, a: 'left' }); [['Věří ostatním lidem', 76], ['Chtějí monarchii', 72], ['Věří vládě', 57], ['Jsou proti vstupu do EU', 49], ['Jsou pro vstup do EU', 30]].forEach(([n, v], i) => { const y = 50 + i * 32; K.text(g, n, 206, y + 16, 14, '#22313c', { w: 600, a: 'right' }); K.rr(g, '#dbe2e4', 218, y + 2, 360, 20, 4); K.rr(g, '#2450a8', 218, y + 2, v * 3.6, 20, 4); K.text(g, v + ' %', 226 + v * 3.6, y + 17, 14, v > 90 ? '#fff' : '#0b1b33', { w: 700, a: 'left' }); }); },
        text: 'Důvěra ve vládu je **57 %**, průměr OECD je 40 %. Není neotřesitelná, v roce 2023 spadla na 48 %.\n\nMezi volbami 2021 a 2025 se voliči posunuli **doprava**. Před volbami přitom řešili hlavně nerovnost, zdražování a daně. Mladí jsou podle univerzity OsloMet ochotní platit daně aspoň tak jako jejich rodiče.\n\nVedle levice a pravice tu funguje druhá osa: **město a venkov**. Nejlíp je vidět na vlcích. Pro město jsou symbolem divoké přírody, pro venkov důkazem, že o něm rozhoduje někdo, kdo nemá ovce.',
        den: ['Politické smýšlení', '76 % Norů věří ostatním lidem, 57 % národní vládě (průměr OECD 40 %). Mezi volbami 2021 a 2025 se voliči posunuli doprava. Důležitý je i spor města a venkova, typicky o vlky, půdu a sídla úřadů.', ['duv', 'duv4', 'posun', 'temata', 'genZ', 'vlciS', 'vlciO']] },
      { t: 'exit', id: 'dal', x: 2280, to: 'sal', label: 'Dovnitř do sálu' }
    ]
  };

  /* ---------- Zasedací sál ---------- */
  const G3 = [[0, 560], [1500, 560]];
  N.scenes.sal = {
    w: 1500, title: 'Storting, zasedací sál', start: 130, mood: 'mesto', floor: 'drevo', ground: G3, sky: ['#d9b98a', '#c49a68'],
    layers: [
      { p: 1, y0: -300, y1: 900, draw(g, R) {
        K.rect(g, K.vg(g, -300, 562, '#e8cfa2', '#cfa873'), -20, -300, 1560, 870); K.rect(g, '#b5854f', -20, 150, 1560, 12); K.rect(g, '#d8b47d', -20, 162, 1560, 6); K.rect(g, '#7d4a2c', -20, 440, 1560, 124); for (let i = 0; i < 22; i++) { K.rect(g, '#8f5836', 6 + i * 70, 452, 56, 100); K.rect(g, '#6c3f25', 6 + i * 70, 546, 56, 6); }
        for (const x of [70, 270, 1230, 1430]) if (R.has(x, 90)) { K.path(g, '#a98050', `M${x - 62} 440V250A62 62 0 0 1 ${x + 62} 250V440Z`); K.path(g, K.vg(g, 180, 440, '#dbeaf0', '#a9c8d6'), `M${x - 50} 440V252A50 50 0 0 1 ${x + 50} 252V440Z`); K.rect(g, '#a98050', x - 3, 200, 6, 240); K.rect(g, '#a98050', x - 50, 320, 100, 5); K.path(g, '#9c2f36', `M${x - 62} 196C${x - 52} 300 ${x - 60} 380 ${x - 40} 440H${x - 66}V196Z`); K.path(g, '#9c2f36', `M${x + 62} 196C${x + 52} 300 ${x + 60} 380 ${x + 40} 440H${x + 66}V196Z`); }
        /* galerie */ K.rect(g, '#8f5836', -20, 40, 1560, 74); for (let i = 0; i < 44; i++) K.rect(g, '#c79a5d', i * 36, 48, 10, 58); K.rect(g, '#d8b47d', -20, 34, 1560, 10); K.rect(g, '#d8b47d', -20, 106, 1560, 10);
        /* obraz Eidsvoll 1814 */ if (R.has(750, 270)) { K.rect(g, '#8a6424', 536, 176, 428, 236); K.rect(g, '#d9b04c', 542, 182, 416, 224); K.rect(g, '#8a6424', 552, 192, 396, 204); K.rect(g, K.vg(g, 196, 392, '#c9bd9c', '#8d7350'), 556, 196, 388, 196); K.rect(g, '#dfe6e2', 716, 206, 68, 96); K.rect(g, '#b6a888', 748, 206, 4, 96); K.rect(g, '#b6a888', 716, 250, 68, 4); const r = N.rng(14); for (let j = 0; j < 3; j++) for (let i = 0; i < 20; i++) { const x = 566 + i * 19.4 + r() * 6, y = 322 + j * 20 + r() * 7, c = ['#33424c', '#5a2f2a', '#2a3a34', '#6b5a3c', '#8d2f34'][Math.floor(r() * 5)]; if (Math.abs(x - 750) < 26 && j < 1) continue; K.circ(g, '#e2b793', x, y, 5.4); K.path(g, c, `M${x - 8} ${y + 24}C${x - 9} ${y + 8} ${x + 9} ${y + 8} ${x + 8} ${y + 24}Z`); K.path(g, ['#d8d2c4', '#4a3524', '#8a7a60'][i % 3], `M${x - 5.6} ${y}C${x - 5} ${y - 8} ${x + 5} ${y - 8} ${x + 5.6} ${y}Z`); } K.rect(g, '#6b4a2c', 690, 338, 120, 12); K.circ(g, '#e2b793', 750, 306, 6); K.path(g, '#22313c', 'M740 338C740 316 760 316 760 338Z'); }
        /* předsednický stůl */ if (R.has(750, 200)) { K.path(g, '#6c3f25', 'M586 562L604 456H896L914 562Z'); K.path(g, '#83502f', 'M604 456H896L899 474H601Z'); for (let i = 0; i < 6; i++) K.rect(g, '#7a4829', 622 + i * 44, 484, 34, 66); K.podium(g, 750, 562, 1.28); K.path(g, '#9c2f36', 'M722 456V414C722 398 778 398 778 414V456Z'); }
        K.earth(g, G3, 1500, { a: '#a4343b', b: '#5e1c22', rim: '#c4545a', rw: 10 });
        /* lavice v popředí */ for (let j = 0; j < 2; j++) for (let i = 0; i < 15; i++) { const x = -20 + i * 110 + j * 55, y = 690 + j * 108; if (!R.has(x + 40, 80)) continue; K.rr(g, '#c9834a', x, y, 92, 40, 6); K.rr(g, '#dc9c5e', x, y, 92, 10, 5); K.rr(g, '#8e2a31', x + 16, y - 30, 60, 34, 10); K.rr(g, '#a83a41', x + 16, y - 30, 60, 10, 6); } } }
    ],
    live(g, t) { for (const x of [420, 1080]) { K.line(g, '#a37a35', 3, [x, 114, x, 176]); K.ell(g, '#d9b04c', x, 190, 46, 9); for (let i = 0; i < 5; i++) K.circ(g, '#fff1c4', x - 38 + i * 19, 178, 6); K.circ(g, K.rg(g, x, 180, 120, 'rgba(255,232,170,.4)', 'rgba(255,232,170,0)'), x, 180, 120); } },
    intro: `*: Sál je prázdný, jen u řečnického pultu si někdo rovná papíry.
T: Konečně trůnní síň bez trůnu.
S: Mně se líbí.`,
    items: [
      Object.assign({ t: 'npc', id: 'berit', x: 440, req: 1, again: 1, face: 1 }, berit, {
        intro: `X: Vítejte. Seděla jsem tady osm let a pořád nevím, kde je tu nejlepší signál.`,
        topics: [
          { id: 'sezeni', q: 'Kde seděla vaše strana?', s: `X: Nikde a všude. Poslanci tu nesedí podle stran, ale podle krajů. Vedle sebe tak máte konzervativce a krajní levičačku ze stejného fjordu.
S: To je buď geniální, nebo kruté.
X: Obojí. Když se v roce 1814 psala ústava, žádné strany nebyly, a už to tak zůstalo. A těžko se křičí na někoho, kdo vám půjčuje tužku.`, den: ['Zasedací pořádek', 'V sále Stortingu sedí poslanci podle volebních krajů, ne podle stran. Když v roce 1814 vznikala ústava, politické strany ještě neexistovaly. Členové vlády mají místa v první řadě.', ['sezS', 'sezW']] },
          { id: 'mensina', q: 'Jak se dá vládnout bez většiny?', s: `X: Trpělivě. Pro každý zákon hledáte partnery znovu. Jednou zleva, jednou zprava.
X: Zdá se to pomalé, ale má to výhodu: co se jednou dohodne, to se po volbách nebourá. Ropný fond drží všechny vlády od devadesátých let.
T: U nás se rozhodovalo rychleji.
S: A opravovalo déle.`, den: ['Menšinové vlády', 'Menšinové vlády jsou v Norsku běžné a pro jednotlivé zákony hledají podporu u různých stran. Rozpočet na rok 2027 podpořily vedle Strany práce čtyři další strany.', ['sysP', 'sysS', 'rozp']] }
        ],
        outro: `X: Zkuste si to sami. Tady jsou strany a jejich křesla. Dejte dohromady pětaosmdesát.` }),
      { t: 'pero', id: 'obraz', x: 640, y: 330, title: 'Dárek za řečníkem', text: 'Nad předsedou visí obraz Oscara Wergelanda Eidsvold 1814 z roku 1885, na kterém poslanci píšou ústavu. Stortingu ho v roce 1886 daroval podnikatel, který si ho sám objednal. Od té doby se na každého řečníka dívají zakladatelé.', zdroje: ['obrS', 'obrW'] },
      { t: 'hra', id: 'vlada', x: 760, game: 'vlada', need: ['berit'], hide: 1, req: 1, label: 'Sestavit vládu', name: 'skládání vlády', top: 210,
        opt: { parties: [
          { k: 'Ap', n: 'Strana práce', s: 53, t: 'sociální stát, odbory, ropa ano' }, { k: 'FrP', n: 'Pokroková strana', s: 47, t: 'nižší daně, méně přistěhovalců' }, { k: 'H', n: 'Konzervativci', s: 24, t: 'podnikání, pro EU' },
          { k: 'SV', n: 'Socialistická levice', s: 9, t: 'vyšší daně bohatým, konec hledání ropy' }, { k: 'Sp', n: 'Strana středu', s: 9, t: 'venkov, proti EU' }, { k: 'R', n: 'Rudí', s: 9, t: 'levice, proti EU' },
          { k: 'MDG', n: 'Zelení', s: 8, t: 'klima, konec hledání ropy' }, { k: 'KrF', n: 'Křesťanští demokraté', s: 7, t: 'rodina a hodnoty' }, { k: 'V', n: 'Venstre (liberálové)', s: 3, t: 'liberálové, pro EU' }],
          rifts: [['Ap', 'FrP', 'dva největší soupeři.'], ['Ap', 'H', 'vedou opačné bloky.'], ['FrP', 'SV', 'neshodnou se na daních ani na přistěhovalcích.'], ['FrP', 'R', 'neshodnou se skoro na ničem.'], ['FrP', 'MDG', 'ropa a klima.'], ['H', 'SV', 'daně a soukromé služby.'], ['H', 'R', 'daně a vlastnictví.']],
          left: 'Skutečnost je podobná: Strana práce vládne sama a při hlasování ji drží Socialistická levice, Strana středu, Rudí a Zelení. Dohromady 88 křesel. (Hra je zjednodušená, ve skutečnosti se jedná o každém zákonu zvlášť.)',
          right: 'Početně to vychází na 90 křesel. V roce 2025 ale Strana středu podpořila levici, takže pravice zůstala na 81 a do vlády se nedostala. (Hra je zjednodušená, ve skutečnosti se jedná o každém zákonu zvlášť.)' },
        after: `X: Výborně. A teď to samé u každého zákona, čtyři roky v kuse.
T: Beru zpátky všechno, co jsem řekl o obrech.` },
      { t: 'pero', id: 'index', x: 1080, y: 326, title: 'První v demokracii', text: 'V indexu demokracie za rok 2025 skončilo Norsko první s 9,81 bodu z deseti. První je i v žebříčku svobody tisku Reportérů bez hranic za rok 2026.', zdroje: ['indD', 'indR'] },
      { t: 'kruh', id: 'kruh', x: 1210, need: ['berit', 'vlada'], req: 1, label: 'Muninnova zkouška', name: 'Muninnova zkouška', title: 'Muninn se ptá na politiku', top: 210,
        before: `M: Za mých časů vládl ten, kdo měl největší síň. Zkusím tomu porozumět.`,
        otazky: [
          ['Co se stane, když vláda uprostřed období padne?', ['Strany se musí domluvit na jiné', 'Vypíšou se předčasné volby', 'Vládu převezme král', 'Rozhodne referendum'], 'Storting se nedá rozpustit. Volí se přesně jednou za čtyři roky.'],
          ['Proč může Strana práce vládnout jen s 53 křesly?', ['Proti vládě se nespojila většina', 'Má nejvíc hlasů, to stačí ze zákona', 'Jmenoval ji král', 'Ostatní strany odmítly mandáty'], 'Vláda v Norsku nepotřebuje výslovné hlasování o důvěře.'],
          ['Jak dopadla referenda o členství v EU?', ['Dvakrát těsné ne', 'Jednou ano, jednou ne', 'Dvakrát jasné ano', 'Konalo se jen jedno'], 'V roce 1972 bylo proti 53,5 %, v roce 1994 52,2 %.'],
          ['Podle čeho sedí poslanci v sále?', ['Podle krajů', 'Podle stran', 'Podle věku', 'Kdo dřív přijde'], 'Vedle sebe tak sedí politici z různých stran a stejného kouta země.'],
          ['Kdo má v Norsku výkonnou moc?', ['Vláda', 'Král', 'Předseda Stortingu', 'Nejvyšší soud'], 'Král vládu jmenuje formálně a zastupuje zemi.'],
          ['Kde sedí strana jménem Levice (Venstre)?', ['Napravo', 'Nalevo', 'Už neexistuje', 'Jen v Sámském parlamentu'], 'Je to liberální strana a patří k pravicovému bloku.'],
          ['Čím byla výjimečná vláda z roku 1986?', ['Osm z osmnácti členů byly ženy', 'Neměla žádného ministra financí', 'Vládla z Bergenu', 'Vydržela dvacet let'], 'Vedla ji Gro Harlem Brundtlandová. Byl to tehdy světový rekord.']
        ],
        after: `M: Domlouvat se místo bojovat. Trvalo vám to jen tisíc let.` },
      { t: 'exit', id: 'dal', x: 1400, label: 'K Bifröstu' }
    ]
  };

  N.chapters.politika = {
    cover: ['storting', 300], title: 'Dům se dvěma lvy', short: 'Politika', where: 'Oslo, vládní čtvrť a Storting', min: 14, scenes: ['cervenec', 'storting', 'sal'], colors: ['#c49a68', '#e4ecec'],
    about: 'Jak se v Norsku vládne a co si lidé myslí. Začíná tichou zastávkou u památníku obětí 22. července 2011.',
    sum: ['Na útok z 22. července 2011 Norsko odpovědělo větší otevřeností, ne menší.', 'Storting má 169 křesel, nedá se rozpustit a menšinové vlády jsou v něm běžné.', 'Král zemi zastupuje, rozhoduje vláda.', 'Vstup do EU Norové odmítli dvakrát, na jednotném trhu ale jsou.', 'Vedle levice a pravice se tu lidé dělí na město a venkov.']
  };
})();
