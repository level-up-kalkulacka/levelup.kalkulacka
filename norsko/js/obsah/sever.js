/* Kapitola 4: Sámové, Lofoty, polární záře a Svalbard. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  N.src({
    samiV: ['Visit Norway: Sámové', 'https://www.visitnorway.com/typically-norwegian/sami-people'],
    samiL: ['Life in Norway: Sámové ve faktech', 'https://www.lifeinnorway.net/sami-facts/'],
    samiG: ['Wikipedie: gákti', 'https://www.Wikipedia.com/wiki/G%C3%A1kti'],
    komise: ['Storting: komise pravdy a usmíření', 'https://stortinget.no/en/In-English/About-the-Storting/News-archive/Front-page-news/2024-2025/the-truth-and-reconciliation-commission/'],
    norsteni: ['RCI: zpráva o násilné asimilaci', 'https://www.rcinet.ca/eye-on-the-arctic/2023/06/02/norway-truth-commission-details-countrys-dark-history-of-assimilation/'],
    norsteniW: ['Wikipedie: norštění Sámů', 'https://en.wikipedia.com/wiki/Norwegianization'],
    sparl: ['Sámediggi: o parlamentu', 'https://sametinget.no/about-the-sami-parliament/'],
    sparlB: ['Sámediggi: brožura (PDF)', 'https://sametinget.no/_f/p1/i76216562-1cc9-4bc4-8aab-dda60387c0b4/sametinget-brosjyre-a4-engelsk-230623.pdf'],
    sparlA: ['Architekturguide UiT: budova parlamentu', 'https://arkitekturguide.uit.no/items/show/1052'],
    konz: ['Norská vláda: povinnost konzultovat', 'https://www.regjeringen.no/en/topics/indigenous-peoples-and-minorities/Sami-people/midtspalte/consultation-duty-in-sami-matters/id86931'],
    alta: ['Wikipedie: spor o Altu', 'https://en.wikipedia.org/wiki/Alta_controversy'],
    altaN: ['Swarthmore: protesty proti přehradě Alta', 'https://nvdatabase.swarthmore.edu/content/saami-and-norwegians-protest-construction-alta-dam-norway-1979-1981'],
    fosenS: ['Nejvyšší soud: rozsudek Fosen', 'https://www.domstol.no/en/supremecourt/rulings/2021/supreme-court-civil-cases/hr-2021-1975-s/'],
    fosenV: ['Norská vláda: omluva pastevcům na Fosenu', 'https://www.regjeringen.no/en/whats-new/norwegian-government-apologises-to-sami-reindeer-herders-on-the-fosen-peninsula/id2965357/'],
    skreiP: ['Phys.org: horečka jménem skrei', 'https://phys.org/news/2012-03-skrei-fever-norway-arctic-cod.pdf'],
    skreiV: ['Visit Norway: rybolov skrei', 'https://www.visitnorway.com/things-to-do/outdoor-activities/fishing/skrei/'],
    stockL: ['Visit Lofoten: skrei a stockfish', 'https://visitlofoten.com/en/topic/lofoten-food/skrei-and-stockfish/'],
    stockH: ['High North News: prodej stockfishe', 'https://highnorthnews.com/en/stockfish-sales-are-right-track'],
    stockW: ['Wikipedie: stockfish', 'https://Www.wikipedia.org/wiki/Stockfish'],
    hlavyS: ['Norwegian Seafood Council: Afrika', 'https://en.seafood.no/countrypages/africa'],
    hlavyB: ['Barents Observer: africký trh', 'https://www.thebarentsobserver.com/news/new-numbers-show-booming-african-market-for-lofoten-stockfish/237830'],
    moreW: ['Wikipedie: Norské moře', 'https://www.wikipedia.org/wiki/Norskehavet'],
    moreU: ['Univerzita v Bergenu: teplo Norského moře', 'https://www.uib.no/en/gfi/58187/cold-wind-makes-norwegian-sea-warmer'],
    moreT: ['Nord-Norge: počasí na severu', 'https://nordnorge.com/en/artikkel/the-weather-is-not-as-cold-as-you-think-in-arctic-norway/'],
    lofS: ['Visit Lofoten: půlnoční slunce', 'https://visitlofoten.com/en/topic/midnight-sun-in-lofoten/'],
    lofZ: ['68 North: kdy na Lofoty', 'https://www.68north.com/?p=28'],
    fjordS: ['Wikipedie: Sognefjord', 'https://Www.Wikipedia.org/wiki/Sognefjord'],
    fjordT: ['Fjord Tours: co je fjord', 'https://www.fjordtours.com/en/norway/places-to-visit/fjords/what-is-a-fjord'],
    fjordN: ['NASA: Hardangerfjord', 'https://science.nasa.gov/earth/earth-observatory/hardangerfjord-norway-1269/'],
    zareN: ['NASA: polární záře', 'https://science.nasa.gov/sun/auroras'],
    zareB: ['Berkeley: proč má záře různé barvy', 'https://cse.ssl.berkeley.edu/SegwayEd/lessons/auroras/difcolors.html'],
    zareD: ['DLR: polární záře', 'https://www.dlr.de/en/research-and-transfer/featured-topics/space-weather/the-aurora-a-spectacular-display-in-polar-skies'],
    birkS: ['Store norske leksikon: Kristian Birkeland', 'https://snl.no/Kristian_Birkeland'],
    birkA: ['American Physical Society: Birkeland', 'https://www.aps.org/apsnews/2022/06/death-birkeland-northern-lights'],
    birkE: ['Store norske leksikon: Birkelandova a Eydeho metoda', 'https://snl.no/Birkeland-Eydes_metode'],
    nocY: ['Yr: polární noc a půlnoční slunce', 'https://hjelp.yr.no/hc/en-us/articles/360008027114-Polar-nights-and-midnight-sun'],
    nocV: ['Visit Tromsø: půlnoční slunce', 'https://visittromso.no/midnight-sun'],
    ishS: ['Store norske leksikon: Ishavskatedralen', 'https://snl.no/Ishavskatedralen'],
    ishV: ['Visit Tromsø: Ishavskatedralen', 'https://www.visittromso.no/arctic-cathedral'],
    svalS: ['Storting: svalbardská smlouva', 'https://www.stortinget.no/en/In-English/About-the-Storting/historical-highlights/the-svalbard-treaty/'],
    svalW: ['Wikipedie: svalbardská smlouva', 'https://en.wikipedia.org/wiki/Svalbard_Treaty'],
    svalM: ['Svalbardské muzeum: smlouva', 'https://svalbardmuseum.no/en/the-svalbard-treaty'],
    medS: ['Guvernér Svalbardu: lední medvědi (PDF)', 'https://www.sysselmesteren.no/contentassets/3d0fbc5c761549858cf7c03bcc6e5091/polarbear_engelsk_2023.pdf'],
    medP: ['Polar Bears International: Barentsovo moře', 'https://polarbearsinternational.org/what-we-do/research/barents-sea-polar-bear-population'],
    medE: ['Yale E360: medvědi na Svalbardu', 'https://e360.yale.edu/digest/svalbard-polar-bears-warming'],
    trezC: ['Crop Trust: 1,4 milionu vzorků', 'https://www.croptrust.org/news-events/news/article/svalbard-global-seed-vault-crosses-major-milestone-14-million-seed-samples-secured/'],
    trezN: ['NPR: první výběr z trezoru', 'https://www.npr.org/sections/thetwo-way/2015/09/23/442858657/syrian-civil-war-prompts-first-withdrawal-from-doomsday-seed-vault-in-the-arctic'],
    trezS: ['Seedvault.no: semena ICARDA', 'https://www.seedvault.no/2017/10/27/icarda-seeds-safe-back-in-lebanon-and-morocco/'],
    umirM: ['Mental Floss: smí se v Longyearbyenu umřít?', 'https://www.mentalfloss.com/article/561935/is-it-illegal-to-die-longyearbyen-norway'],
    umirA: ['Atlas Obscura: Longyearbyen', 'https://atlasobscura.com/places/longyearbyen-norway']
  });

  const osoba = (g, x, y, s, look, t = 0) => { g.save(); g.translate(x, y); g.scale(Array.isArray(s) ? s[0] : s, Array.isArray(s) ? s[1] : s); N.person(g, look, { t }); g.restore(); };
  const vyska = G => x => { for (let i = 1; i < G.length; i++) if (x <= G[i][0]) { const [a, b] = G[i - 1], [c, d] = G[i]; return b + (d - b) * (x - a) / (c - a); } return G[G.length - 1][1]; };
  const elle = { name: 'Elle', role: 'pastevkyně sobů z Karasjoku', bg: '#3f6ba8', look: { skin: '#eabf9c', hair: '#4a3324', hs: 'braid', fem: true, hat: 'gakti', hc: '#c8102e', top: 'gakti', c1: '#1f4f9c', c2: '#c8102e', c3: '#1a2f5a', coat: 34, dress: -6, boots: '#8a6a48', seed: .2 } };
  const torstein = { name: 'Torstein', role: 'rybář a sušič tresek', bg: '#2f7f93', look: { skin: '#d99a72', hair: '#b8b0a2', hs: 'grey', beard: '#c9c2b4', hat: 'beanie', hc: '#27496b', top: 'overall', c1: '#e0a12a', c2: '#2f4a63', c3: '#c4861e', boots: '#2a3a46', prop: 'fish', old: 1, seed: .6 } };
  const solveig = { name: 'Solveig', role: 'fyzička z univerzity v Tromsø', bg: '#24508a', look: { skin: '#e9bd9b', hair: '#c98a3a', hs: 'bob', fem: true, glass: 1, hat: 'beanie', hc: '#e2574c', pom: 1, top: 'jacket', c1: '#1f7f86', c2: '#e9f1f2', c3: '#22354a', boots: '#3a2f2a', prop: 'tablet', seed: .4 } };
  const jonas = { name: 'Jonas', role: 'průvodce z Longyearbyenu', bg: '#7a6fa6', look: { skin: '#dca27c', hair: '#6b4526', hs: 'short', beard: '#6b4526', hat: 'hood', hc: '#c8431f', top: 'jacket', c1: '#d9531f', c2: '#2b333b', c3: '#2b333b', boots: '#1f2328', prop: 'rope', seed: .9 } };

  /* ---------- Karasjok ---------- */
  const G1 = [[0, 560], [700, 554], [1300, 560], [2200, 556]], y1 = vyska(G1);
  const brizy = (g, R, seed, x0, x1, gap, y, h0, h1, col, ok = () => 1) => K.scatter(seed, x0, x1, gap, (x, r) => { const h = h0 + r() * h1; if (R.has(x, h * .6) && ok(x)) K.birch(g, x, typeof y === 'function' ? y(x) : y, h, col, 1); });
  N.scenes.karasjok = {
    w: 2200, title: 'Karasjok, 6. února', start: 140, mood: 'sever', floor: 'snih', ground: G1, sky: [[0, '#3c639c'], [.5, '#8fabd3'], [.82, '#eec4c2'], [1, '#f8dcc8']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.16, 150, 1.5], [.7, 110, 2]]) K.cloud(g, w * x, top + y, s, 'rgba(244,214,220,.7)', 'rgba(196,178,212,.6)'); },
    layers: [
      { p: .08, y0: 380, y1: 640, draw(g, R) { K.hills(g, { L: R.L, seed: 8, y: 500, h: 70, w: 900, col: '#a5b9d9', haze: '#d9cfdf' }); } },
      { p: .3, y0: 380, y1: 660, draw(g, R) { K.hills(g, { L: R.L, seed: 21, y: 544, h: 34, w: 620, col: '#d5dff0', haze: '#b4c4e0' }); brizy(g, R, 4, 0, R.L, 22, 552, 34, 30, '#8f8aa8'); } },
      { p: .62, y0: 280, y1: 700, draw(g, R) { K.hills(g, { L: R.L, seed: 33, y: 570, h: 22, w: 500, col: '#e3eaf5', haze: '#b9c8e2' }); brizy(g, R, 14, 0, R.L, 96, 574, 90, 60, '#7d7793'); } },
      { p: 1, y0: 90, y1: 900, draw(g, R) {
        brizy(g, R, 44, 20, 2180, 150, x => y1(x) + 4, 190, 80, '#6f6884', x => x < 330 || x > 1960);
        if (R.has(470, 220)) { K.lavvo(g, 470, 558, 1.32, 1); K.stroke(g, 'rgba(240,240,250,.35)', 9, 'M474 282C466 256 486 240 476 212S490 170 482 142'); } if (R.has(1540, 340)) K.sametinget(g, 1240, 562, 1.1);
        /* ohrada a saně */ if (R.has(960, 220)) K.fence(g, 890, 1130, 560, '#8f7a68', 48); if (R.has(690, 120)) { K.path(g, '#8a5f3a', 'M632 560C620 540 626 526 640 522L648 526C636 532 636 544 646 552L752 552L752 560Z'); K.rect(g, '#6b482b', 660, 530, 92, 7); for (const x of [672, 706, 740]) K.rect(g, '#6b482b', x, 534, 5, 20); K.path(g, '#c9b9a2', 'M662 530C676 510 742 510 752 530Z'); K.path(g, '#c8102e', 'M690 514L708 512L710 530L692 530Z'); }
        if (R.has(1860, 80)) { K.rect(g, '#6b5a4c', 1818, 440, 7, 120); K.rect(g, '#6b5a4c', 1900, 440, 7, 120); K.rect(g, '#7d6a5a', 1806, 420, 114, 84); K.rect(g, '#f4f1ea', 1814, 428, 60, 68); K.rect(g, '#dfe8d9', 1880, 428, 32, 30); K.rect(g, '#dbe4f1', 1880, 464, 32, 32); for (let i = 0; i < 6; i++) K.rect(g, '#9a978f', 1820, 438 + i * 9, i % 3 === 2 ? 30 : 48, 2); K.path(g, '#e9eef5', 'M1800 420C1820 408 1904 408 1926 420Z'); }
        K.earth(g, G1, 2200, { a: '#dfe8f4', b: '#93a9cc', rim: '#ffffff', rw: 15 }); K.scatter(6, 60, 2160, 190, (x, r) => { const a = 50 + r() * 70, q = r() * 60; if (R.has(x, 130)) K.ell(g, 'rgba(120,146,192,.3)', x, y1(x) + 34 + q, a, 7); }); } }
    ],
    live(g, t) { K.flagSami(g, 1170, 300, 96, t, 262); K.reindeer(g, 960, 558, 1.15, t, 1, '#a1907f'); K.reindeer(g, 1074, 560, 1.05, t + 2, -1, '#7d6b5a'); K.reindeer(g, 1700, 560, 1, t + 4, 1, '#d8d0c6'); osoba(g, 602, 558, .98, Object.assign({}, elle.look, { fem: false, hs: 'short', c1: '#1c4690', hat: 'gakti', hc: '#1c4690', beard: '#4a3324', bs: 'stubble', coat: 30, dress: undefined, seed: .7 }), t); },
    screen(g, t) { K.snowfall(g, N.view.w, N.view.h, t, 26, '#ffffff', 5); },
    intro: `*: Karasjok, vnitrozemí Finnmarku, 6. února. Mráz štípe a ulice jsou plné barev.
S: Sámové dnes slaví svůj národní den. Žijí tu déle, než existují zdejší hranice.
T: Kroje, vlajka, sobi. A všichni mají čepici, jen já ne.`,
    items: [
      Object.assign({ t: 'npc', id: 'elle', x: 810, req: 1, again: 1, face: -1 }, elle, {
        intro: `X: Bures! To je sámsky dobrý den.
S: Bures bures. Hledáme vzpomínky na sever.
X: Těch tu máme dost. I takové, na které by Norsko nejradši zapomnělo.`,
        topics: [
          { id: 'kdo', q: 'Kdo jsou Sámové?', s: `X: Původní obyvatelé severu. Žijeme v Norsku, ve Švédsku, ve Finsku a v Rusku. Je nás asi osmdesát tisíc, zhruba polovina v Norsku.
T: A všichni máte soby.
X: To říká každý turista. Soby tu chovají jen asi tři tisíce lidí. Můj bratr píše software a ze sobí srsti kýchá.
X: Na svátek nosíme gákti. Barvy a zdobení napoví, odkud kdo pochází.`, den: ['Sámové', 'Původní obyvatelé severní Evropy žijí ve čtyřech státech. Odhady mluví asi o 80 000 lidí, zhruba polovina žije v Norsku. Soby tu chovají jen asi 3 000 z nich.', ['samiV', 'samiL', 'samiG']] },
          { id: 'omluva', q: 'Na co by Norsko raději zapomnělo?', s: `X: Přes sto let z nás chtěl stát udělat Nory. Ve školách a internátech zakazoval dětem mluvit sámsky. Mnoho rodin pak jazyk přestalo předávat.
S: V roce 2023 to popsala komise pravdy. V listopadu 2024 se parlament omluvil Sámům, Kvenům i Lesním Finům.
X: Omluva je důležitá. Jazyk ale nevrátí hlasování, vrátí ho učitelé. A těch je pořád málo.`, den: ['Násilná asimilace a omluva', 'Zhruba od poloviny 19. století do konce 70. let 20. století se stát snažil asimilovat Sámy, Kveny a Lesní Finy a potlačoval jejich jazyky. Popsala to komise pravdy, parlament se omluvil 12. listopadu 2024.', ['komise', 'norsteni', 'norsteniW']] },
          { id: 'parlament', q: 'Co je to za stavbu?', s: `X: Sámediggi, Sámský parlament. Zasedá od roku 1989 a tuhle budovu má od roku 2000. Ten vysoký sál připomíná lavvo, náš stan.
S: O čem rozhoduje?
X: Hlavně o jazyce, kultuře a vzdělávání. Když stát chystá něco, co se nás týká, musí to s námi projednat.
X: Projednat neznamená získat souhlas. Ale dřív jsme se to dozvídali až od bagrů.`, den: ['Sámský parlament', 'Sámediggi funguje od roku 1989, rozhoduje hlavně o jazyce, kultuře a vzdělávání a vláda s ním musí konzultovat. Budovu navrhli Stein Halvorsen a Christian Sundby, otevřel ji král Harald V. v roce 2000.', ['sparl', 'sparlB', 'sparlA', 'konz']] }
        ],
        outro: `X: Šťastnou cestu. A když potkáte na silnici soby, počkejte. Spěchat je nenaučíte.` }),
      { t: 'info', id: 'spory', x: 1862, again: 1, title: 'Dva spory o čistou energii', label: 'Nástěnka', kicker: 'Alta 1979, Fosen 2021', req: 1, top: 184, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#7f9fc9', '#e7d3d6'); g.fillRect(0, 0, w, h); K.hills(g, { L: w, seed: 12, y: 150, h: 50, w: 420, col: '#c3d0e6', haze: '#e6dfe8' }); K.windmill(g, 420, 160, .6, .7); K.windmill(g, 520, 152, .5, 1.6); K.windmill(g, 596, 158, .44, 2.4); K.path(g, '#8b97a8', 'M40 224L74 96L214 96L250 224Z'); K.path(g, '#6f7b8d', 'M150 224L158 96L214 96L250 224Z'); K.path(g, '#bfe0ee', 'M108 96L128 96L138 224L100 224Z'); K.rect(g, '#dfe8f4', 0, 188, w, 40); for (const [x, s] of [[312, .62], [366, .54], [480, .6]]) K.reindeer(g, x, 214, s, 1, 1, '#7d6b5a'); },
        text: 'Na přelomu 70. a 80. let protestovali Sámové a ochránci přírody proti **přehradě na řece Alta**. Přehrada nakonec stojí, spor ale změnil zákony a pomohl ke vzniku Sámského parlamentu.\n\nV říjnu 2021 rozhodl Nejvyšší soud, že povolení pro větrné parky na poloostrově **Fosen** jsou neplatná, protože zasahují do práva pastevců na jejich kulturu. Turbíny se točí dál. Vláda se v roce 2023 omluvila a pastevci s provozovateli později uzavřeli dohody. I čistá energie potřebuje půdu a ta někomu patří.',
        den: ['Alta a Fosen', 'Protesty proti přehradě na Altě (1979 až 1981) vedly k sámskému zákonu a parlamentu. V roce 2021 Nejvyšší soud označil povolení větrných parků na Fosenu za neplatná, dohody s pastevci vznikly v letech 2023 a 2024.', ['alta', 'altaN', 'fosenS', 'fosenV']] },
      { t: 'exit', id: 'dal', x: 2080, to: 'lofoty', label: 'Na Lofoty' }
    ]
  };

  /* ---------- Lofoty ---------- */
  const G2 = [[0, 556], [900, 560], [1240, 556], [1420, 560], [2500, 560]], y2 = vyska(G2);
  N.scenes.lofoty = {
    w: 2500, title: 'Lofoty, březen', start: 130, mood: 'more', floor: 'drevo', ground: G2, plat: [[824, 958, 470]], sky: [[0, '#5aa3c6'], [.6, '#b4dce3'], [1, '#eef4e6']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.12, 120, 1.7], [.55, 90, 2.1], [.9, 170, 1.4]]) K.cloud(g, w * x, top + y, s, 'rgba(255,255,255,.92)', 'rgba(205,226,234,.8)'); },
    layers: [
      { p: .1, y0: 40, y1: 580, draw(g, R) { let x = -160, i = 0; while (x < R.L) { K.mountain(g, { x, y: 548, w: 330 + i % 3 * 60, h: 250 + (i * 97) % 190, seed: 51 + i, col: '#54788e', haze: '#a9cfd8', rough: .2, ribs: 7, snow: .42, snowCol: '#f1f7fa', snowSh: '#b5cfdc', peak: .36 + (i * 37 % 28) / 100 }); x += 215; i++; } } },
      { p: .26, y0: 130, y1: 700, draw(g, R) { K.water(g, 0, R.L, 534, 700, '#8fd0cd', '#2f8f9c'); K.mountain(g, { x: 620, y: 552, w: 430, h: 390, seed: 77, col: '#41637a', haze: '#7fb0bd', rough: .2, ribs: 8, snow: .36, snowCol: '#ffffff', snowSh: '#bcd3e0', peak: .42 }); K.mountain(g, { x: 60, y: 550, w: 340, h: 230, seed: 79, col: '#41637a', haze: '#7fb0bd', rough: .2, ribs: 6, snow: .34, snowCol: '#ffffff', snowSh: '#bcd3e0' }); }, live(g, t) { K.glint(g, 0, 1500, 540, 680, t, 'rgba(255,255,255,.65)', 32, 3); K.boat(g, 480 + (t * 6) % 700, 590, .62, '#f1c232', t); } },
      { p: .62, y0: 330, y1: 760, draw(g, R) { K.path(g, '#6f8a80', 'M960 600C1000 566 1120 556 1220 562S1420 556 1500 570 1640 580 1700 610L1700 640L960 640Z'); for (const [x, w] of [[1010, '#b3261e'], [1130, '#c23a2a'], [1290, '#b3261e'], [1420, '#d9a531'], [1530, '#b3261e']]) K.rorbu(g, x, 590, .66, { wall: w }); K.water(g, 0, R.L, 606, 760, '#58b4b6', '#1f7383'); } },
      { p: 1, y0: 120, y1: 900, draw(g, R) {
        /* moře pod molem */ K.rect(g, K.vg(g, 610, 900, '#3f9fa6', '#124a5b'), 1330, 612, 1230, 300);
        for (const x of [330, 560]) if (R.has(x, 230)) K.rack(g, x, 562, 1.42); if (R.has(1090, 200)) K.house(g, 990, 562, 190, 112, 78, { wall: '#f2efe6', roof: '#4a5560', trim: '#9db4bb', nx: 3, door: '#2f6f86', di: 0, chim: .7 });
        if (R.has(890, 90)) { for (const [x, y, w] of [[828, 560, 62], [892, 560, 64], [858, 514, 62]]) K.crate(g, x, y, w, '#b98d58'); K.rect(g, '#8f6a40', 822, 470, 138, 8); }
        if (R.has(1290, 80)) K.sign(g, 1290, 562, ['Fjordy', 'a jak vznikly'], { w: 132, lh: 21, fs: 16, h: 90, bg: '#fbfaf5', edge: '#2f7f93' });
        K.earth(g, [[0, 556], [900, 560], [1240, 556], [1420, 560], [1452, 600], [1480, 720], [1500, 900], [2500, 900]], 2500, { a: '#8ea386', b: '#566a63', rim: '#e9f1ee', rw: 12 }); K.scatter(71, 40, 1400, 90, (x, r) => { const s = .7 + r() * .7; if (R.has(x, 40)) K.tuft(g, x, y2(x) + 8, s, '#b9ad7c'); }); K.scatter(72, 60, 1400, 210, (x, r) => { const s = .6 + r() * .8, q = r() * 50; if (R.has(x, 60)) K.rock(g, x, y2(x) + 26 + q, s, '#7b8b8c', '#dfe8e6'); });
        K.pier(g, 1430, 2520, 562, '#a98a63', 210); for (const [x, w, l] of [[1640, '#b3261e', 0], [1880, '#c23a2a', 1], [2070, '#d9a531', 0]]) if (R.has(x + 110, 180)) K.rorbu(g, x, 562, 1.22, { wall: w, lit: l }); if (R.has(1560, 70)) { K.barrels(g, 1540, 562, .8); } } }
    ],
    live(g, t) { for (let i = 0; i < 6; i++) K.gull(g, 700 + i * 300 + Math.sin(t * .35 + i) * 90, 240 + (i % 3) * 46 + Math.sin(t * .8 + i * 2) * 18, 1, t + i); K.boat(g, 1840, 700, 1.25, '#2f6f9f', t); K.boat(g, 2200, 712, 1.1, '#c8102e', t + 2); },
    over(g, t) { K.glint(g, 1500, 2500, 660, 880, t, 'rgba(255,255,255,.4)', 26, 9); },
    intro: `*: Lofoty, březen. Hory tu padají rovnou do moře a na dřevěných stojanech visí tisíce ryb.
T: Voní to tu.
S: To je hodně diplomatické slovo.`,
    items: [
      Object.assign({ t: 'npc', id: 'torstein', x: 706, req: 1, again: 1, face: -1 }, torstein, {
        intro: `X: Dobrý den. A nekrčte nos, takhle tu voní peníze.`,
        topics: [
          { id: 'skrei', q: 'Co je to za ryby?', s: `X: Skrei, tažná treska z Barentsova moře. Každou zimu připluje až tisíc kilometrů, aby se tady vytřela.
S: A vy na ni čekáte.
X: Celé Lofoty. Od konce ledna do dubna je na moři každý, kdo má loď. Kdo ji nemá, ten o ní aspoň mluví.`, den: ['Skrei', 'Treska z Barentsova moře táhne každou zimu zhruba 750 až 1 000 km k Lofotám, kde se tře. Hlavní sezona trvá od konce ledna do dubna.', ['skreiP', 'skreiV']] },
          { id: 'suseni', q: 'Proč ji sušíte venku?', s: `X: Protože to nic nestojí. V zimě je tu kolem nuly, takže ryba nezmrzne na kámen ani se nezkazí. Žádná sůl, jen vítr a čas od února do května.
T: A kdo to pak koupí?
X: Hlavně Itálie. V roce 2025 se vyvezly skoro tři tisíce tun za devět set milionů korun.
S: Na sušené tresce kdysi zbohatl celý Bergen. První norský vývoz, který nepotřeboval vrtnou plošinu.`, den: ['Stockfish', 'Treska se suší bez soli na dřevěných stojanech od února do května. V roce 2025 se vyvezlo 2 893 tun za 899 milionů norských korun, největšími trhy byly Itálie, Chorvatsko a Nigérie.', ['stockL', 'stockH', 'stockW']] },
          { id: 'more', q: 'Jak to, že moře nezamrzá?', s: `X: Od jihu sem teče teplá voda z Atlantiku. Drží pobřeží bez ledu až za Severní mys.
S: V Tromsø je v lednu průměrně jen kolem minus čtyř. Vědci se přou, kolik z toho má na svědomí proud a kolik teplo, které si moře uloží přes léto.
T: Takže Norsko má ústřední topení a neplatí účet.
X: Zato platíme naftu do lodí.`, den: ['Teplé moře', 'Teplý Severoatlantický proud udržuje norské pobřeží bez ledu i za polárním kruhem. V Tromsø je v lednu průměrně kolem −4 °C. Podíl proudu a tepla uloženého v moři se dál zkoumá.', ['moreW', 'moreU', 'moreT']] }
        ],
        outro: `X: Jestli chcete dál na sever, na konci mola čeká loď.` }),
      { t: 'info', id: 'fjord', x: 1290, again: 1, title: 'Jak vzniká fjord', label: 'Tabule o fjordech', kicker: 'Ledovec a moře', req: 1, top: 170, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#bfe0ea', '#e9f3f1'); g.fillRect(0, 0, w, h); K.path(g, '#6d8790', 'M0 40L120 30L190 60C214 150 250 200 320 204S430 150 452 60L540 26L640 44L640 224L0 224Z'); K.path(g, '#8ea5a8', 'M0 40L120 30L190 60L200 92L110 60L0 66Z'); K.path(g, '#587079', 'M452 60L540 26L640 44L640 224L400 224C430 180 444 110 452 60Z'); K.path(g, K.vg(g, 92, 206, '#5fc0c4', '#1c5f78'), 'M199 92C222 160 254 200 320 204S424 160 444 92Z'); K.rect(g, '#d9f3f1', 199, 91, 246, 3); g.setLineDash([7, 7]); K.stroke(g, '#ffffff', 2.6, 'M170 44C250 20 390 20 470 40'); g.setLineDash([]); K.text(g, 'hladina ledovce', 320, 20, 14, '#27435a', { w: 600 }); K.line(g, '#ffffff', 2, [320, 98, 320, 198]); K.text(g, '1 308 m', 364, 152, 17, '#ffffff', { w: 700 }); },
        text: 'Fjord je údolí, které vyhloubil **ledovec** a zalilo moře. Řeka se dokáže zaříznout zhruba jen k hladině moře, led ale tlačí dál a hloubí i hluboko pod ní.\n\nNejdelší a nejhlubší norský fjord je **Sognefjord**. Měří kolem 200 kilometrů a jeho dno leží až 1 308 metrů pod hladinou. U ústí bývá mělký práh, protože tam už led ztrácel sílu. Kdo chce klidnější fjord, ať zkusí Nærøyfjord. Spolu s Geirangerfjordem je od roku 2005 na seznamu UNESCO.',
        den: ['Fjordy', 'Fjord je ledovcem vyhloubené údolí zalité mořem. Sognefjord je dlouhý kolem 200 km (prameny uvádějí 190 až 205 km) a hluboký 1 308 m. Geirangerfjord a Nærøyfjord zapsalo UNESCO v roce 2005.', ['fjordS', 'fjordT', 'fjordN']] },
      { t: 'pero', id: 'hlavy', x: 890, y: 330, title: 'Nic nazmar', text: 'Hlavy tresek se suší zvlášť a končí hlavně v Nigérii, kde se z nich vaří polévky. Norsko má asi 91 % světového obchodu se sušenými hlavami.', zdroje: ['hlavyS', 'hlavyB'] },
      { t: 'pero', id: 'kdy', x: 1820, y: 330, title: 'Kdy na Lofoty', text: 'Slunce tu nezapadá zhruba od 28. května do 14. července. Polární záře bývá vidět od konce srpna do poloviny dubna. V září a v březnu si užijete denní světlo i tmavé noci.', zdroje: ['lofS', 'lofZ'] },
      { t: 'exit', id: 'dal', x: 2390, to: 'tromso', label: 'Lodí do Tromsø' }
    ]
  };

  /* ---------- Tromsø ---------- */
  const G3 = [[0, 560], [1300, 556], [2200, 560]], y3 = vyska(G3);
  N.scenes.tromso = {
    w: 2200, title: 'Tromsø, začátek ledna', start: 130, mood: 'sever', floor: 'snih', ground: G3, sky: [[0, '#071733'], [.5, '#163a6c'], [.84, '#4c69a3'], [1, '#a593b6']],
    back(g, t, sc) { const { w, top } = N.view; K.stars(g, w, 420, 110, t, 6, top); const it = sc.items.find(i => i.id === 'zare'); if (it && it.done) K.aurora(g, w, t, [['#5ff0a4', '#38c98a'], ['#5ff0a4', '#7a8cff']], { y: top + 330, h: 190, a: .9, n: 2 }); },
    layers: [
      { p: .1, y0: 200, y1: 600, draw(g, R) { let x = -200, i = 0; while (x < R.L) { K.mountain(g, { x, y: 545, w: 620, h: 170 + (i * 61) % 110, seed: 91 + i, col: '#2c4c7c', haze: '#54719f', snow: .75, snowCol: '#9db6d9', snowSh: '#7291bf', rough: .3 }); x += 420; i++; } } },
      { p: .3, y0: 360, y1: 700, draw(g, R) { K.water(g, 0, R.L, 536, 700, '#3d5f97', '#12284d'); K.scatter(17, 0, 1040, 15, (x, r) => { const w = 9 + r() * 9, h = 9 + r() * 15, c = ['#5d4a55', '#3f5678', '#6b5a4c', '#7a4a48'][Math.floor(r() * 4)], l = r(); K.rect(g, c, x, 536 - h, w, h); if (l > .3) K.rect(g, '#ffd98c', x + w * .3, 540 - h, 2.6, 3); });
        /* most */ K.stroke(g, '#7f97bd', 5, 'M560 520C700 470 860 470 1010 520'); for (let i = 0; i < 16; i++) { const u = i / 15, x = 566 + u * 438, y = 520 - Math.sin(u * Math.PI) * 38; K.rect(g, '#64799c', x, y, 3, 548 - y); } }, live(g, t) { K.glint(g, 0, 1200, 544, 690, t, 'rgba(255,214,140,.4)', 26, 5); } },
      { p: 1, y0: 170, y1: 900, draw(g, R) {
        for (const [x, w, c] of [[60, 180, '#a8443c'], [260, 150, '#d9b25a'], [430, 170, '#4f7d8f']]) if (R.has(x + w / 2, 140)) K.house(g, x, 562, w, 120, 80, { wall: K.mix(c, '#1c3560', .35), roof: '#dbe6f4', trim: '#cfdcec', nx: 3, door: '#26395c', di: 1, glass: '#ffd98c', chim: .7 }); for (const x of [650, 1240, 1980]) if (R.has(x, 60)) K.streetlamp(g, x, 562, 170, 1);
        if (R.has(1700, 300)) K.arctic(g, 1640, 562, 1.32); K.earth(g, G3, 2200, { a: '#c3d2ea', b: '#5b78ab', rim: '#eef4fc', rw: 15 }); K.scatter(8, 40, 2160, 170, (x, r) => { const a = 40 + r() * 70, q = r() * 60; if (R.has(x, 130)) K.ell(g, 'rgba(70,102,158,.34)', x, y3(x) + 34 + q, a, 7); });
        /* kamera na stativu */ if (R.has(1110, 60)) { K.line(g, '#1b2a45', 6, [1110, 470, 1084, 560]); K.line(g, '#1b2a45', 6, [1110, 470, 1136, 560]); K.line(g, '#1b2a45', 6, [1110, 470, 1112, 560]); K.rr(g, '#24385c', 1084, 440, 52, 34, 4); K.circ(g, '#101b30', 1126, 436, 15); K.circ(g, '#5b8fd0', 1130, 431, 7); K.rect(g, '#e2574c', 1090, 448, 7, 5); } } }
    ],
    live(g, t) { for (const x of [650, 1240, 1980]) K.circ(g, K.rg(g, x, 402, 120, 'rgba(255,220,150,.32)', 'rgba(255,220,150,0)'), x, 402, 120); },
    screen(g, t) { K.snowfall(g, N.view.w, N.view.h, t, 34, '#dfe9f8', 6); },
    intro: `*: Tromsø, začátek ledna, poledne. Slunce tu naposledy vyšlo v listopadu.
S: Oběd pod hvězdami. V jiných městech si za to připlatíte.`,
    items: [
      Object.assign({ t: 'npc', id: 'solveig', x: 850, req: 1, again: 1, face: -1 }, solveig, {
        intro: `X: Pojďte, dnes je jasno. Jen potřebuju někoho, kdo si umí poradit s velkým výbojem.
T: Myslím, že máte štěstí.`,
        topics: [
          { id: 'co', q: 'Co je vlastně polární záře?', s: `X: Slunce k nám stále posílá nabité částice. Magnetické pole Země je stáčí k pólům a tam narážejí do vzduchu.
X: Kyslík pak svítí zeleně, hodně vysoko červeně. Dusík modře a fialově.
T: Obří zářivka.
X: Skoro přesně. Jen ji nejde reklamovat, když se nerozsvítí.`, den: ['Polární záře', 'Částice ze Slunce narážejí v horní atmosféře do atomů a molekul. Kyslík svítí zeleně zhruba ve 100 až 200 km a červeně nad 200 km, dusík modrofialově převážně pod 120 km.', ['zareN', 'zareB', 'zareD']] },
          { id: 'birkeland', q: 'Kdo na to přišel?', s: `X: Kristian Birkeland. Kolem roku 1900 zavřel magnetickou kouli do vakuové komory, pustil na ni elektrony a vyrobil polární záři na stole.
S: A uvěřili mu?
X: Mnozí ne. Družice mu daly za pravdu až v 60. letech.
X: Zkoušel i elektromagnetické dělo. Zkratovalo. Z toho oblouku ale vznikla výroba dusíkatého hnojiva a firma Norsk Hydro.
T: Nejlepší nepovedený výbuch, o jakém jsem slyšel.`, den: ['Kristian Birkeland', 'Fyzik, který kolem roku 1900 napodobil polární záři ve vakuové komoře. Jeho teorii potvrdila družice v roce 1967. S inženýrem Samem Eydem stál u vzniku firmy Norsk Hydro (1905), která vyráběla hnojivo z dusíku ve vzduchu.', ['birkS', 'birkA', 'birkE']] },
          { id: 'noc', q: 'Jak se tu žije bez slunce?', s: `X: Nevychází zhruba od 27. listopadu do 15. ledna. Úplná tma ale není, kolem poledne máme pár hodin modrého světla.
X: Horší je léto. Od 20. května do 22. července slunce nezapadne, děti nechtějí spát a sousedi natírají plot o půlnoci.
S: V Ásgardu taky nikdo nechodí spát včas. Ale nemáme na to výmluvu.`, den: ['Polární noc a půlnoční slunce', 'Tromsø leží asi 350 km za polárním kruhem. Slunce nevychází přibližně od 27. listopadu do 15. ledna a nezapadá od 20. května do 22. července.', ['nocY', 'nocV']] }
        ],
        outro: `X: Kamera je připravená. Zkuste si záři namíchat sami.` }),
      { t: 'hra', id: 'zare', x: 1110, game: 'zare', need: ['solveig'], hide: 1, req: 1, label: 'Rozsvítit polární záři', name: 'kamera na záři', top: 160, opt: {}, after: `X: Zelená, fialová, červená. Tohle bych v grantu nevysvětlila.
S: Napište tam, že šlo o místní spolupráci.` },
      { t: 'pero', id: 'katedrala', x: 1640, y: 330, title: 'Katedrála, která není katedrála', text: 'Ishavskatedralen z roku 1965 je ve skutečnosti farní kostel. Navrhl ho Jan Inge Hovig a připomíná vrstvy ledu. Velká skleněná mozaika Victora Sparra přibyla v roce 1972, podle norské encyklopedie proti vůli architekta.', zdroje: ['ishS', 'ishV'] },
      { t: 'exit', id: 'dal', x: 2090, to: 'svalbard', label: 'Letadlem na Svalbard' }
    ]
  };

  /* ---------- Svalbard ---------- */
  const G4 = [[0, 560], [900, 556], [1500, 548], [2200, 556]], y4 = vyska(G4);
  N.scenes.svalbard = {
    w: 2200, title: 'Longyearbyen, březen', start: 130, mood: 'sever', floor: 'snih', ground: G4, sky: [[0, '#7f8fc6'], [.55, '#c5b6dc'], [.85, '#f6cfc4'], [1, '#fbe6cf']],
    back(g) { const { w, top } = N.view; K.circ(g, K.rg(g, w * .3, 470, 300, 'rgba(255,232,200,.8)', 'rgba(255,232,200,0)'), w * .3, 470, 300); K.cloud(g, w * .74, top + 130, 2, 'rgba(255,226,226,.7)', 'rgba(205,186,222,.6)'); },
    layers: [
      { p: .1, y0: 220, y1: 600, draw(g, R) { let x = -240, i = 0; while (x < R.L) { const h = 180 + (i * 53) % 70, w = 460; K.path(g, '#b9b8dc', `M${x} 560L${x + 90} ${560 - h}L${x + w - 100} ${566 - h}L${x + w} 560Z`); K.path(g, '#9a9cc8', `M${x + w - 170} ${565 - h}L${x + w - 100} ${566 - h}L${x + w} 560L${x + w - 210} 560Z`); for (let k = 1; k < 5; k++) K.line(g, 'rgba(110,112,164,.4)', 4, [x + 90 - k * 16, 560 - h + k * 34, x + w - 170 + k * 4, 566 - h + k * 34]); x += 390; i++; } } },
      { p: .4, y0: 420, y1: 700, draw(g, R) { K.hills(g, { L: R.L, seed: 5, y: 548, h: 30, w: 620, col: '#dddcf0', haze: '#bdbfe0' }); const c = ['#c4574a', '#d9a441', '#5f8f6f', '#4f7fa3', '#b5654a', '#d9b45a']; for (let i = 0; i < 10; i++) { const x = 190 + i * 70, y = 552 - (i % 2) * 3, w = c[i % 6]; K.poly(g, w, [x, y, x, y - 30, x + 27, y - 56, x + 54, y - 30, x + 54, y]); K.poly(g, K.dk(w, .16), [x + 38, y, x + 38, y - 46, x + 54, y - 30, x + 54, y]); K.stroke(g, '#f4f5fc', 6, `M${x - 5} ${y - 26}L${x + 27} ${y - 57}L${x + 59} ${y - 26}`); for (const q of [9, 24]) { K.rect(g, '#ffffff', x + q - 1, y - 27, 10, 13); K.rect(g, '#ffe2a6', x + q, y - 26, 8, 11); } K.rect(g, '#ffffff', x + 21, y - 43, 9, 9); } } },
      { p: 1, y0: 230, y1: 900, draw(g, R) {
        if (R.has(980, 70)) { K.bearsign(g, 980, 560, 1.15); K.rr(g, '#ffffff', 916, 456, 128, 22, 2); K.text(g, 'Gjelder hele Svalbard', 980, 471, 11.5, '#1b2333', { w: 700 }); }
        if (R.has(1540, 340)) { K.path(g, '#cfd2ea', 'M1240 556C1330 470 1420 430 1540 420S1760 480 1840 556Z'); K.vault(g, 1500, 552, 1.35); }
        if (R.has(330, 110)) { K.path(g, '#2b333b', 'M240 552C232 540 238 532 250 532L420 536L432 552Z'); K.path(g, '#d9531f', 'M270 534L300 500L352 498L396 520L420 536Z'); K.path(g, '#2b333b', 'M262 516L318 512L314 498L268 502Z'); K.line(g, '#2b333b', 5, [352, 500, 336, 476]); K.path(g, 'rgba(180,220,240,.8)', 'M352 498L374 472L382 512Z'); K.path(g, '#3c4650', 'M396 556L444 556C456 552 458 544 452 538L444 548L396 548Z'); }
        K.earth(g, G4, 2200, { a: '#eceefa', b: '#a3a8d3', rim: '#ffffff', rw: 15 }); K.scatter(9, 40, 2160, 160, (x, r) => { const a = 50 + r() * 70, q = r() * 60; if (R.has(x, 130)) K.ell(g, 'rgba(132,138,192,.3)', x, y4(x) + 34 + q, a, 7); }); K.scatter(19, 60, 2160, 300, (x, r) => { const s = .6 + r() * .7; if (R.has(x, 60) && Math.abs(x - 1500) > 240) K.rock(g, x, y4(x) + 14, s, '#8c8db0', '#ffffff'); }); } }
    ],
    live(g, t) { const g1 = Math.sin(t * 2) * .5 + .5; K.circ(g, K.rg(g, 1494, 330, 130, `rgba(140,240,224,${.2 + g1 * .16})`, 'rgba(140,240,224,0)'), 1494, 330, 130); },
    screen(g, t) { K.snowfall(g, N.view.w, N.view.h, t, 20, '#ffffff', 9); },
    intro: `*: Longyearbyen, Svalbard. Do Tromsø je to skoro tisíc kilometrů na jih, na severní pól asi tisíc tři sta na sever.
T: Konečně pořádná zima.
S: Přečti si nejdřív tu značku.`,
    items: [
      Object.assign({ t: 'npc', id: 'jonas', x: 720, req: 1, again: 1, face: -1 }, jonas, {
        intro: `X: Vítejte. Za značku jen se mnou. Medvěd přednost nedává.`,
        topics: [
          { id: 'smlouva', q: 'Komu Svalbard patří?', s: `X: Norsku, ale s háčkem. Smlouva z února 1920 mu dala svrchovanost a občanům všech smluvních států stejné právo tu lovit a podnikat. Těch států je dnes skoro padesát.
X: Daně, které se tu vyberou, musí zůstat na Svalbardu. Proto jsou nízké a neplatí se DPH.
S: Takže Norsko drží klíče a ostatní mají právo přijít.
T: Zní to jako naše rodinná chata.`, den: ['Svalbardská smlouva', 'Smlouva podepsaná 9. února 1920 platí od roku 1925. Norsku dává svrchovanost, občanům a firmám smluvních států rovná práva. Daně smějí krýt jen potřeby Svalbardu. Žije tu asi 2 500 lidí.', ['svalS', 'svalW', 'svalM']] },
          { id: 'medvedi', q: 'Kolik je tu medvědů?', s: `X: Na souostroví asi 250 až 300. Mimo osadu musíte mít s sebou něco na odplašení a hlavně se jim vyhnout. Rušit medvědy je zakázané.
X: Arktida se otepluje dvakrát až čtyřikrát rychleji než svět v průměru a mořský led mizí. Zdejší medvědi přesto od roku 2000 ztloustli, asi loví víc na pevnině.
S: Takže dobrá zpráva?
X: Zatím. To slovo zdůrazňují i vědci.`, den: ['Lední medvědi', 'Na Svalbardu žije asi 250 až 300 medvědů, v celé oblasti Barentsova moře kolem 2 650 (sčítání 2004). Podle studie z roku 2026 se jejich kondice od roku 2000 zlepšila, vědci ale varují před dalším úbytkem ledu.', ['medP', 'medE', 'medS']] }
        ],
        outro: `X: U trezoru si dejte pozor na ledovku. Uvnitř nic neroztaje, venku ano.` }),
      { t: 'info', id: 'trezor', x: 1500, again: 1, title: 'Trezor na semena', label: 'Dveře ve skále', kicker: 'Svalbard Global Seed Vault', req: 1, top: 300, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#33527a', '#6f8fb8'); g.fillRect(0, 0, w, h); K.poly(g, '#4a6890', [0, 0, 200, 40, 200, 184, 0, 224]); K.poly(g, '#3d5a80', [w, 0, 440, 40, 440, 184, w, 224]); K.poly(g, '#9fb7d3', [0, 224, 200, 184, 440, 184, w, 224]); K.rect(g, '#28466b', 200, 40, 240, 144); for (let s = 0; s < 2; s++) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const q = 1 - i * .2, x = s ? 640 - 20 - i * 44 - 40 * q : 20 + i * 44, y = 34 + i * 6 + j * 42 * q; K.rr(g, ['#d9a441', '#c4574a', '#5f9f8f', '#dfe5ea', '#7f8fc6'][(i * 3 + j + s) % 5], x, y, 38 * q, 30 * q, 3); K.rect(g, 'rgba(255,255,255,.75)', x + 6 * q, y + 8 * q, 20 * q, 8 * q); } K.rr(g, '#cfd9e4', 288, 74, 64, 110, 3); K.rect(g, '#9fb0c4', 319, 74, 2, 110); K.circ(g, '#4a6890', 312, 130, 3); K.circ(g, '#4a6890', 328, 130, 3); },
        text: 'Hluboko ve zmrzlé skále leží zálohy semen z genových bank celého světa. Trezor funguje od února **2008**, drží minus 18 stupňů a na podzim 2026 v něm bylo přes **1,4 milionu vzorků**.\n\nŘíká se mu trezor soudného dne. Poprvé ho ale neotevřel konec světa, nýbrž obyčejná válka. V roce 2015 si část záloh vyzvedlo středisko ICARDA, které přišlo o genovou banku v syrském Aleppu. Semena vypěstovalo v Libanonu a Maroku a v roce 2017 poslalo na Svalbard nové zásoby.',
        den: ['Světový trezor na semena', 'Trezor na Svalbardu funguje od 26. února 2008 a chrání přes 1,4 milionu vzorků. První výběr si vyžádala válka v Sýrii v roce 2015, o dva roky později se obnovená semena vrátila.', ['trezC', 'trezN', 'trezS']] },
      { t: 'pero', id: 'umirani', x: 1210, y: 330, title: 'Zakázáno umírat?', text: 'Na internetu se píše, že v Longyearbyenu je smrt proti zákonu. Není. Jen se tu od roku 1950 nepohřbívá do země, protože ve věčně zmrzlé půdě se těla nerozkládají. Vážně nemocní proto odjíždějí na pevninu.', zdroje: ['umirM', 'umirA'] },
      { t: 'kruh', id: 'kruh', x: 1840, need: ['jonas', 'trezor'], req: 1, label: 'Muninnova zkouška', name: 'Muninnova zkouška', title: 'Muninn se ptá na sever', top: 210,
        before: `M: Zebou mě drápy. Pojďme si to zopakovat rychle.`,
        otazky: [
          ['Kolik Sámů v Norsku se zhruba živí chovem sobů?', ['Asi 3 000', 'Asi 40 000', 'Všichni', 'Skoro nikdo, chov je zakázaný'], 'Sámů je v Norsku asi 40 000, soby chová jen menšina, zhruba 3 000 lidí.'],
          ['Odkud připlouvá skrei k Lofotám?', ['Z Barentsova moře', 'Z Baltského moře', 'Od pobřeží Skotska', 'Z Oslofjordu'], 'Táhne 750 až 1 000 km z Barentsova moře, aby se u Lofot vytřela.'],
          ['Co je potřeba k výrobě stockfishe?', ['Vítr, chlad a čas', 'Sůl a kouř', 'Ocet a cukr', 'Horkovzdušná trouba'], 'Treska se suší bez soli na dřevěných stojanech, teploty kolem nuly jsou ideální.'],
          ['Jak vzniká fjord?', ['Údolí vyhloubí ledovec a zalije ho moře', 'Pukne země při zemětřesení', 'Vymele ho řeka hluboko pod hladinu moře', 'Propadne se sopka'], 'Led dokáže hloubit i hluboko pod hladinou moře, řeka ne.'],
          ['Co svítí při nejběžnější zelené polární záři?', ['Kyslík zhruba ve 100 až 200 km', 'Dusík těsně nad zemí', 'Ledové krystalky v mracích', 'Odražené světlo měst'], 'Zelenou barvu vyzařuje kyslík, modrofialovou dusík.'],
          ['K čemu přivedl Birkelanda zkrat v elektromagnetickém děle?', ['K výrobě dusíkatého hnojiva', 'K vynálezu radaru', 'K objevu ropy', 'Ke stavbě ponorky'], 'Elektrický oblouk uměl vázat dusík ze vzduchu. Na tom vznikla firma Norsk Hydro.'],
          ['Proč se trezor na semena poprvé otevřel kvůli výběru?', ['Válka zasáhla genovou banku v Aleppu', 'Roztála skála', 'Došlo v něm místo', 'Semena měla prošlou lhůtu'], 'Středisko ICARDA si zálohy vyzvedlo v roce 2015 a později je vrátilo.']
        ],
        after: `M: Teplá voda, zmrzlá semena a světlo, které si nejdřív někdo vyrobil na stole.
M: Sever si pamatuju. Teď prosím někam, kde se topí.` },
      { t: 'exit', id: 'dal', x: 2090, label: 'K Bifröstu' }
    ]
  };

  N.chapters.sever = {
    cover: ['lofoty', 820], title: 'Nad polárním kruhem', short: 'Sever', where: 'Karasjok, Lofoty, Tromsø a Svalbard', min: 13, scenes: ['karasjok', 'lofoty', 'tromso', 'svalbard'], colors: ['#3c639c', '#f8dcc8'],
    about: 'Sámové a jejich parlament, tresky na Lofotách, polární záře nad Tromsø a trezor na semena.',
    sum: ['Sámové žijí ve čtyřech státech a soby chová jen menšina z nich.', 'Stát desítky let potlačoval jejich jazyk, v roce 2024 se za to parlament omluvil.', 'Teplý proud z Atlantiku drží norské pobřeží bez ledu i daleko za polárním kruhem.', 'Barvu polární záře určuje plyn a výška. Vysvětlil ji Kristian Birkeland.', 'Svalbard patří Norsku, ale občané všech smluvních států tu mají rovná práva.']
  };
})();
