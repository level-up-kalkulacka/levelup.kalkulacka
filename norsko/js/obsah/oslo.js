/* Kapitola 8: Bjørvika, radnice a Vigelandův park. Architektura, design a hospodaření Osla. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  N.src({
    opeS: ['Snøhetta: Opera v Oslu', 'https://snohetta.com/projects/norwegian-national-opera-and-ballet'],
    opeD: ['Dezeen: Opera v Oslu', 'https://www.dezeen.com/2008/04/09/opera-house-oslo-by-snohetta-2/'],
    opeZ: ['Stone World: mramor na Opeře', 'https://stoneworld.com/articles/86372-marble-landmark-rises-in-norway'],
    bjoW: ['Wikipedie: Bjørvika', 'https://en.wikipedia.org/wiki/Bj%C3%B8rvika'],
    fjoW: ['Wikipedie: Fjordbyen', 'https://en.wikipedia.com/wiki/Fjordbyen'],
    tunW: ['Wikipedie: tunel Bjørvika', 'https://en.wikipedia.org/wiki/Bj%C3%B8rvika_Tunnel'],
    havO: ['Oslo Triennale: HAV Eiendom', 'https://www.oslotriennale.no/contributors/hav-eiendom'],
    havN: ['HAV Eiendom: dvacet let od kontejnerů', 'https://kommunikasjon.ntb.no/pressemelding/18019607/fra-containerhavn-til-publikumsfavoritt-pa-20-ar?publisherId=17847389'],
    barW: ['Wikipedie: Barcode', 'https://en.wikipedia.org/wiki/Barcode_Project'],
    barN: ['Nordregio: spory o výškové domy v Oslu', 'https://archive.nordregio.org/en/Metameny/About-Nordregio/Journal-of-Nordregio/2009/Journal-of-Nordregio-no-2-2009/Bruising-high-rise-debates-in-Oslo/index.html'],
    archP: ['Norská architektonická politika 2009 (PDF)', 'https://www.bak.admin.ch/dam/bak/fr/dokumente/baukultur/strategien-in-europa/norwegen-norwegian-architectural-policy.pdf.download.pdf/Norway%20Norwegian%20Architectural%20Policy.%20architecture.now%20(2009).pdf'],
    archQ: ['Norská vláda: strategie Space for quality (PDF)', 'https://www.regjeringen.no/contentassets/51581ae7e8cc483ba4ce1ee8a370d677/en-gb/pdfs/nasjonal_arkitekturstrategi_eng.pdf'],
    archD: ['DOGA: nábytek a interiéry v Norsku', 'https://doga.no/en/activities/design-and-architecture-in-norway/design-in-norway/furniture-and-interior-design-in-Norway/furniture-and-interior-design'],
    archT: ['Turistické silnice: architektura a umění', 'https://www.nasjonaleturistveger.no/en/our-designers/architecture-and-art/'],
    deiI: ['Infodocket: nejlepší nová knihovna světa 2021', 'https://www.infodocket.com/2021/08/19/the-worlds-best-new-public-library-iflas-public-library-of-the-year-award-goes-to-deichman-bjorvika-oslo-public-library-in-norway/'],
    deiD: ['Dezeen: knihovna Deichman', 'https://www.dezeen.com/2020/07/02/deichman-bjorvika-library-atelier-oslo-lundhagem/'],
    futW: ['Smithsonian: Knihovna budoucnosti', 'https://www.smithsonianmag.com/travel/visit-norways-future-library-currently-baby-forest-form-180967056/'],
    futV: ['Visit Norway: Knihovna budoucnosti', 'https://www.visitnorway.com/things-to-do/art-culture/literature/the-future-library/'],
    uredd: ['Dezeen: odpočívadlo Ureddplassen', 'https://www.dezeen.com/2018/03/19/haugen-zohar-arkitekter-hza-wave-shaped-toilet-facility-norwegian-scenic-route/'],
    mjos: ['Dezeen: Mjøstårnet', 'https://www.dezeen.com/2023/03/28/mjostarnet-voll-arkitekter-timber-revolution/'],
    mjosA: ['ArchDaily: Mjøstårnet', 'https://www.archdaily.com/934374/mjostarnet-the-tower-of-lake-mjosa-voll-arkitekter'],
    munM: ['MUNCH: kde vidět Výkřik', 'https://munchmuseet.no/en/The-Scream/where-can-i-see-the-scream'],
    munB: ['MUNCH: stavba muzea', 'https://munchmuseet.no/en/this-is-munch/built-for-the-future'],
    munP: ['Metropolis: muzeum MUNCH', 'https://metropolismag.com/projects/munch-museum-oslo-norway/'],
    sauD: ['Deep Arrival: plovoucí sauna v Oslu', 'https://deeparrival.com/insights/money-life/oslo-langkaia-floating-sauna-shared-ticket/'],
    sauT: ['Things to do Oslo: sauny', 'https://thingstodooslo.com/oslo-saunas/'],
    nobN: ['Nobelprize.org: norský Nobelův výbor', 'https://nobelprize.org/the-norwegian-nobel-committee'],
    nobV: ['Visit Oslo: Nobelova cena míru', 'https://www.visitoslo.com/articles/nobel-peace-prize'],
    radS: ['Store norske leksikon: radnice v Oslu', 'https://snl.no/Oslo_r%C3%A5dhus'],
    elNe: ['Norled: elektrické trajekty', 'https://www.norled.no/en/?p=3605'],
    elRu: ['Ruter: cesta k dopravě bez emisí', 'https://aarsrapport2023.ruter.no/en/the-goal-is-emission-free-public-transport/'],
    bytE: ['Eiendomsmegler Norge: ceny bytů v listopadu 2026', 'https://www.eiendomsmeglernorge.no/nyheter/boligprisene-i-november-bergen-og-tromso-gikk-mot-strommen/'],
    bytP: ['Pris tavla: ceny bytů v Oslu', 'https://pristavla.no/bolig/oslo/'],
    rozO: ['OsloMet: Oslo, rozdělené město', 'https://www.oslomet.no/en/research/featured-research/oslo-divided-city'],
    rozL: ['The Local: východ a západ Osla', 'https://www.thelocal.no/20250407/what-is-oslos-traditional-east-west-divide-and-does-it-still-exist-today'],
    rozB: ['BMC: délka života podle čtvrtí', 'https://bmccardiovascdisord.biomedcentral.com/articles/10.1186/s12872-022-02880-7/tables/1'],
    regS: ['Statistics Norway: regionální účty', 'https://www.ssb.no/en/nasjonalregnskap-og-konjunkturer/statistikker/fnr'],
    regA: ['Statistics Norway: HDP podle krajů', 'https://www.ssb.no/en/nasjonalregnskap-og-konjunkturer/statistikker/fnr/aar/2014-12-18'],
    lidO: ['Město Oslo: Evropské hlavní zelené město 2019', 'https://www.oslo.kommune.no/english/oslo-european-green-capital-2019/'],
    zelE: ['Evropská komise: Oslo, zelené město 2019', 'https://commission.europa.eu/news/oslo-starts-its-year-european-green-capital-2019-2019-01-04_en'],
    desF: ['Fast Company: jak se proslavil severský design', 'https://fastcompany.com/3058244/how-world-war-ii-sparked-the-scandinavian-design-craze'],
    desS: ['Smashing Magazine: příběh severského designu', 'https://www.smashingmagazine.com/2011/06/the-story-of-scandinavian-design-combining-function-and-aesthetics/'],
    triD: ['Dwell: židle Tripp Trapp', 'https://www.dwell.com/article/stokke-tripp-trapp-chair-history-d2d65c8b'],
    triW: ['Wikipedie: Tripp Trapp', 'https://en.wikipedia.org/wiki/Tripp_Trapp'],
    luxW: ['Wikipedie: Luxo', 'https://en.wikipedia.org/wiki/Luxo'],
    luxC: ['Computer History Museum: Pixar a Luxo Jr.', 'https://computerhistory.org/blog/pixars-luxo-jr/'],
    vykW: ['Wikipedie: Výkřik', 'https://Www.Wikipedia.org/wiki/The_Scream'],
    vykN: ['National Geographic: krádeže Výkřiku', 'https://www.nationalgeographic.com/travel/article/screams'],
    vigM: ['Vigelandovo muzeum: Monolit', 'https://vigeland.museum.no/en/vigelandpark/monolith'],
    vigH: ['Vigelandovo muzeum: historie', 'https://vigeland.museum.no/en/vigelandmuseum/historie'],
    vigV: ['Visit Norway: Vigelandův park', 'https://www.visitnorway.com/things-to-do/art-culture/vigeland-sculpture-park/'],
    vigS: ['Store norske leksikon: Vigelandovo dílo', 'https://snl.no/Vigelandsanlegget'],
    vzt: ['Vigelandovo muzeum: Vztekloun', 'https://vigeland.museum.no/en/news/sinnataggens-historie'],
    vztN: ['The Local: poškozený Vztekloun', 'https://www.thelocal.com/20210407/vandals-damage-iconic-norwegian-sculpture'],
    cenR: ['Ruter: ceny jízdenek', 'https://osloposten.net/transport/ruter-billetter/']
  });

  const osoba = (g, x, y, s, look, t = 0) => { g.save(); g.translate(x, y); g.scale(Array.isArray(s) ? s[0] : s, Array.isArray(s) ? s[1] : s); N.person(g, look, { t }); g.restore(); };
  const vyska = G => x => { for (let i = 1; i < G.length; i++) if (x <= G[i][0]) { const [a, b] = G[i - 1], [c, d] = G[i]; return b + (d - b) * (x - a) / (c - a); } return G[G.length - 1][1]; };
  const kaja = { name: 'Kaja', role: 'architektka', bg: '#2f7f8f', look: { skin: '#e8b995', hair: '#22181a', hs: 'bob', fem: true, glass: 1, top: 'coat', c1: '#1f2c38', c2: '#f2efe6', c3: '#1b2027', coat: 30, boots: '#e9e4d8', prop: 'tablet', seed: .4 } };
  const fredrik = { name: 'Fredrik', role: 'kapitán trajektu na Nesodden', bg: '#1f8a5f', look: { skin: '#d99f78', hair: '#8b6b45', hs: 'short', beard: '#8b6b45', bs: 'mustache', hat: 'cap', hc: '#16324a', top: 'jacket', c1: '#16324a', c2: '#e9eef0', c3: '#22303c', boots: '#1d1a18', prop: 'coffee', seed: .6 } };
  const ragna = { name: 'Ragna', role: 'kurátorka Vigelandova muzea', bg: '#a9603f', look: { skin: '#e9b896', hair: '#a5532e', hs: 'braid', fem: true, top: 'jacket', c1: '#6f3f58', c2: '#efe3d2', c3: '#37313c', boots: '#4a2f24', hat: 'scarf', hc: '#d9a12c', seed: .2 } };

  /* Nábřeží: hrana z kamene a pod ní voda až dolů. */
  const voda = (g, w) => K.rect(g, K.vg(g, 640, 900, '#4fa3b8', '#1c5674'), -20, 588, w + 40, 332);
  const nabrezi = (g, R, a, b) => { K.rect(g, '#c9c1b2', a, 560, b - a, 62); K.rect(g, '#e6dfd1', a, 560, b - a, 9); K.rect(g, '#9b9384', a, 622, b - a, 26); K.rect(g, '#7d7669', a, 640, b - a, 8); for (let x = a + 60; x < b; x += 96) if (R.has(x, 60)) K.rect(g, 'rgba(60,50,40,.16)', x, 569, 2.4, 53); };

  /* ---------- Bjørvika ---------- */
  const G1 = [[0, 560], [300, 560], [760, 432], [960, 364], [1310, 364], [1560, 446], [1830, 560], [3000, 560]], y1 = vyska(G1);
  N.scenes.bjorvika = {
    w: 3000, title: 'Oslo, Bjørvika', start: 130, mood: 'leto', floor: 'kamen', ground: G1, sky: [[0, '#5a9fcb'], [.58, '#bfe0e6'], [1, '#fdeccb']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.18, 90, 1.7], [.55, 130, 2.1], [.9, 80, 1.6]]) K.cloud(g, w * x, top + y, s, 'rgba(255,255,255,.95)', 'rgba(210,230,236,.85)'); },
    layers: [
      { p: .1, y0: 380, y1: 650, draw(g, R) { K.hills(g, { L: R.L, seed: 41, y: 500, h: 74, w: 620, col: '#7fa98f', haze: '#c9dfcf' }); } },
      { p: .5, y0: 160, y1: 650, draw(g, R) { let x = -30, i = 0; const c = ['#d9cdb6', '#c7b9a2', '#dcc3a4', '#c9d0cf']; while (x < R.L) { const w = 110 + i * 43 % 70, h = 120 + i * 61 % 90; if (R.has(x + w / 2, w)) K.block(g, x, 590, w, h, { wall: K.mix(c[i % 4], '#dbe9ea', .3), seed: 60 + i, nx: Math.round(w / 28), ny: Math.round(h / 38), glass: '#8ea6b0' }); x += w + 5; i++; } if (R.has(1010, 400)) K.barcode(g, 1010, 592, 1.12); } },
      { p: 1, y0: 60, y1: 900, draw(g, R) {
        voda(g, 3000); nabrezi(g, R, -20, 330); nabrezi(g, R, 1800, 3020);
        if (R.x1 > 180 && R.x0 < 1980) {
          /* jevištní věž */ K.rect(g, '#e4eaed', 1066, 236, 178, 134); K.rect(g, '#c3ced5', 1196, 236, 48, 134); for (let i = 0; i < 17; i++) K.rect(g, 'rgba(90,110,125,.17)', 1072 + i * 10.4, 236, 2, 134); K.rect(g, '#f4f7f8', 1058, 228, 194, 10);
          /* střecha */ K.path(g, '#f8fafb', 'M300 560L760 432L960 364H1310L1560 446L1830 560L1700 648H440Z'); K.path(g, '#e7edf0', 'M960 364L760 432L880 452Z'); K.path(g, '#dce4e9', 'M1310 364L1560 446L1420 470Z'); K.path(g, '#e9eef1', 'M1560 446L1830 560L1470 562L1420 470Z');
          /* prosklené foyer s dubovou vlnou */ K.path(g, K.vg(g, 390, 562, '#8cc4d6', '#2c6480'), 'M872 456L986 394H1298L1400 468L1448 560H800Z'); K.path(g, '#bd8a55', 'M950 452C1010 432 1100 424 1170 426C1230 428 1276 436 1300 446V536C1230 522 1040 520 950 540Z'); K.path(g, '#95673a', 'M1170 426C1230 428 1276 436 1300 446V536C1262 526 1216 524 1170 523Z'); for (let i = 0; i < 24; i++) K.rect(g, 'rgba(70,40,15,.2)', 958 + i * 14.4, 430, 2, 100); for (const y of [470, 502]) K.path(g, '#e8c08a', `M944 ${y}C1040 ${y - 16} 1200 ${y - 18} 1306 ${y - 4}V${y + 3}C1200 ${y - 10} 1040 ${y - 8} 944 ${y + 8}Z`);
          for (let i = 0; i < 13; i++) K.line(g, 'rgba(255,255,255,.62)', 2.4, [998 + i * 24.6, 396, 822 + i * 51, 560]); K.path(g, 'rgba(255,255,255,.16)', 'M872 456L986 394H1080L920 560H800Z');
          K.path(g, '#fdfefe', 'M860 462L980 390H1304L1412 472L1310 364H960L760 432Z'); K.path(g, '#ccd6dc', 'M860 462L980 390H1304L1412 472L1404 474L1300 398H984L868 466Z');
          /* náměstí klesající do vody */ K.path(g, '#f1f5f6', 'M300 560H1830L1730 652H410Z'); K.path(g, '#e2e9ec', 'M300 560L700 652H410Z'); K.path(g, '#e6ecef', 'M1830 560L1300 652H1730Z'); K.path(g, '#fbfcfc', 'M800 560H1448L1180 652H760Z'); for (const [a, b, c, d] of [[520, 560, 640, 652], [980, 560, 900, 652], [1240, 560, 1290, 652], [1600, 560, 1500, 652]]) K.line(g, 'rgba(110,130,142,.28)', 2, [a, b, c, d]); K.path(g, 'rgba(20,70,95,.3)', 'M410 652H1730L1716 662H424Z');
          K.stroke(g, '#ffffff', 6, 'M300 561L760 433L960 365H1310L1560 447L1830 561'); K.stroke(g, 'rgba(120,140,152,.6)', 2, 'M300 565L760 437L960 369H1310L1560 451L1830 565'); }
        if (R.has(2110, 260)) K.deichman(g, 2110, 562, 1.24); if (R.has(2540, 220)) K.munch(g, 2540, 562, 1.12);
        for (const x of [170, 1912, 2330, 2790]) if (R.has(x, 60)) K.streetlamp(g, x, 562, 170, 0); if (R.has(2690, 70)) K.bench(g, 2690, 562, 1); if (R.has(80, 80)) K.sign(g, 86, 562, ['Bjørvika', 'pozor, umění'], { w: 122, lh: 20, fs: 15, h: 92, bg: '#fbfaf5', edge: '#2f7f8f' }); } }
    ],
    live(g, t) {
      for (const [x, l] of [[640, { skin: '#e9bd9b', hair: '#d8b46a', hs: 'long', fem: true, top: 'tunic', c1: '#e0a93a', c2: '#fff', c3: '#e0a93a', dress: -6, boots: '#e9e4d8', seed: .3 }], [1460, { skin: '#8f5f3f', hair: '#1a1412', hs: 'short', top: 'shirt', c1: '#f2efe6', c2: '#c8102e', c3: '#3b566b', boots: '#eceff0', prop: 'coffee', seed: .8 }]]) osoba(g, x, y1(x) + 1, .96, l, t + x);
      K.at(g, 230, 726 + Math.sin(t * .8) * 3, .86, () => { K.path(g, '#bfe3ec', 'M-86 0L-40-74L-6-30L26-96L64-22L92 0Z'); K.path(g, '#e8f6f9', 'M-40-74L-6-30L-20 0L-86 0Z'); K.path(g, '#8ec5d6', 'M26-96L64-22L40 0L10 0Z'); K.path(g, 'rgba(255,255,255,.5)', 'M-92 2H98L70 9H-60Z'); });
      K.ferry(g, 1000 + Math.sin(t * .05) * 300, 716, .8, t); K.sauna(g, 2360, 712, .96, t); K.sauna(g, 2800, 716, .9, t + 3); K.kayak(g, 2060 + Math.sin(t * .11) * 90, 712, .9, t); K.glint(g, 0, 3000, 672, 890, t, 'rgba(255,255,255,.55)', 48, 9); for (let i = 0; i < 3; i++) K.gull(g, 500 + i * 760 + Math.sin(t * .32 + i) * 110, 170 + i * 36, 1, t + i);
    },
    intro: `*: Oslo v červnu. Z vody vyrůstá bílá střecha a chodí po ní lidé.
T: Budova, na kterou se smí lézt. Konečně to někdo pochopil.
S: Tak pojď nahoru.`,
    items: [
      { t: 'pero', id: 'strecha', x: 880, y: 206, title: 'Mramor pod nohama', text: 'Střechu Opery tvoří bílý mramor z italské Carrary a norská žula. Studio Snøhetta ji od začátku navrhlo tak, aby se po ní chodilo. Otevřela se v dubnu 2008 a o rok později získala cenu Evropské unie za současnou architekturu.', zdroje: ['opeS', 'opeD', 'opeZ'] },
      Object.assign({ t: 'npc', id: 'kaja', x: 1130, req: 1, again: 1, face: -1 }, kaja, {
        intro: `X: Dobrý den! Vylezli jste sem po svých, nebo jste přiletěli?
T: Po svých. Je zakázáno tu přistávat s kladivem.
S: Není. Jen by to stálo hodně mramoru.`,
        topics: [
          { id: 'pristav', q: 'Co tu bylo dřív?', s: `X: Kontejnery a dálnice. Město mělo fjord, ale skoro se k němu nedostalo.
X: Opera otevřela v roce 2008, o dva roky později zmizela dálnice do tunelu pod vodou. Pak přibyl Barcode, dvanáct úzkých domů vedle sebe jako čárový kód.
S: A lidem se to líbilo?
X: Ani trochu. Petici proti nim podepsalo třicet tisíc lidí a v průzkumu bylo proti 71 procent Osla. Dnes se před nimi fotí.`, den: ['Z přístavu město', 'V Bjørvice stály kontejnery a vedla tudy dálnice E18, od roku 2010 je v podmořském tunelu. Proti dvanácti domům Barcode (2007 až 2016) se podepsalo přes 30 000 lidí. Dnes tu je kolem 5 000 bytů a 25 000 pracovních míst.', ['bjoW', 'fjoW', 'tunW', 'barW', 'barN']] },
          { id: 'proc', q: 'Proč má Norsko tolik dobré architektury?', s: `X: Protože ji někdo objedná. Stát i obce hodně stavějí a stát má od roku 2009 napsáno, že má jít příkladem.
X: Důležité stavby se navíc soutěží. A dostanou se k nim i mladí: na osmnácti turistických silnicích stavělo vyhlídky a odpočívadla přes šedesát architektů. I záchody.
T: Záchody?
X: Jeden má tvar vlny ze skla a betonu a v noci svítí. Stojí za polárním kruhem a píšou o něm časopisy.
X: Umíme taky dřevo. U jezera Mjøsa stojí osmnáctipatrová dřevěná věž, 85 metrů. V roce 2019 to byl nejvyšší dřevěný dům na světě.
X: A pak je tu zima. Když jste půl roku doma, začne vám záležet na světle a na dobré židli.
S: Takže peníze, pravidla a tma.
X: To si půjčím do přednášky.`, den: ['Proč je v Norsku tolik dobré architektury', 'Stát a obce hodně stavějí a podle architektonické politiky z roku 2009 má stát jít příkladem. Významné stavby vznikají v soutěžích, na 18 turistických silnicích dostalo příležitost přes 60 architektů. Dřevěná věž Mjøstårnet (85,4 m) byla v roce 2019 nejvyšší dřevostavbou světa. Dlouhé zimy vedou k důrazu na světlo, přírodní materiály a interiér.', ['archP', 'archQ', 'archD', 'archT', 'uredd', 'mjos', 'mjosA']] },
          { id: 'penize', q: 'Kdo to všechno zaplatil?', s: `X: Operu stát, 4,3 miliardy norských korun. Na zbytku vydělali i přispěli developeři.
X: Velká část pozemků patří firmě městského přístavu. Ta se s partnerem zavázala dát 4,6 miliardy na pláže, náměstí a sítě.
T: Takže když chci mrakodrap, musím k němu koupit pláž.
X: Kéž by to takhle stálo ve všech zákonech.`, den: ['Ekonomika nového nábřeží', 'Operu za 4,3 miliardy NOK zaplatil stát. Okolí rozvíjí firma HAV Eiendom, která patří městskému přístavu, se společností Oslo S Utvikling. Zavázaly se dát 4,6 miliardy NOK na pláže, veřejná prostranství a infrastrukturu.', ['opeD', 'havO', 'havN', 'fjoW']] }
        ],
        outro: `X: Dole je knihovna. Vezměte si něco na čtení, ale jedno patro vám nepůjčí nic až do roku 2114.` }),
      { t: 'info', id: 'deichman', x: 2060, again: 1, title: 'Knihovna, která čeká na rok 2114', label: 'Knihovna Deichman', kicker: 'Veřejná knihovna', req: 1, top: 200, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#c98f58', '#8a5a32'); g.fillRect(0, 0, w, h); const r = N.rng(21); for (let i = 0; i < 9; i++) { K.path(g, i % 2 ? '#b57c48' : '#d39d66', `M${i * 80 - 20} 0C${i * 80 + 20} 70 ${i * 80 - 40} 150 ${i * 80 + 10} ${h}H${i * 80 + 60}C${i * 80 + 20} 150 ${i * 80 + 80} 70 ${i * 80 + 30} 0Z`); } for (let i = 0; i < 100; i++) { const a = i % 25, b = Math.floor(i / 25), x = 46 + a * 22, y = 34 + b * 42, on = i < 12; K.rr(g, on ? '#fff0c4' : 'rgba(60,34,14,.34)', x, y, 15, 28, 3); if (on) K.circ(g, K.rg(g, x + 7, y + 14, 24, 'rgba(255,236,180,.5)', 'rgba(255,236,180,0)'), x + 7, y + 14, 24); } },
        text: 'Deichman otevřela v roce 2020 a hned další rok ji knihovníci vyhlásili **nejlepší novou veřejnou knihovnou světa**. Kromě knih má nahrávací studia, malé kino a 3D tiskárny. Vstup je zdarma.\n\nNahoře je Tichá místnost **Knihovny budoucnosti**. Od roku 2014 do ní každý rok přibude jeden rukopis, který nikdo nesmí číst. První byla Margaret Atwoodová. Všech sto vyjde najednou v roce **2114** a papír na ně zatím roste: tisíc smrků v lese nad Oslem.',
        den: ['Deichman a Knihovna budoucnosti', 'Knihovna v Bjørvice otevřela v červnu 2020 a v roce 2021 získala titul nejlepší nové veřejné knihovny světa. V Tiché místnosti se schraňuje sto rukopisů, které vyjdou v roce 2114 na papíře z tisíce smrků z Nordmarky.', ['deiI', 'deiD', 'futW', 'futV']],
        after: `T: Knížka, na kterou se čeká sto let.
S: My si počkáme.` },
      { t: 'pero', id: 'munch', x: 2500, y: 326, title: 'Obraz na směny', text: 'Muzeum MUNCH má třináct pater a tři verze Výkřiku: malbu, kresbu a grafiku. Vidět je vždycky jen jedna, ostatní dvě zatím odpočívají ve tmě. Papír a lepenka totiž světlo moc nesnášejí.', zdroje: ['munM', 'munB', 'munP'] },
      { t: 'pero', id: 'sauna', x: 2790, y: 326, title: 'Místo kontejneru sauna', text: 'V bývalém přístavu dnes kotví plovoucí sauny. Hodina a půl vychází zhruba na 260 korun a skáče se rovnou do fjordu. I v lednu.', zdroje: ['sauD', 'sauT'] },
      { t: 'exit', id: 'dal', x: 2900, to: 'radnice', label: 'Po nábřeží k radnici' }
    ]
  };

  /* ---------- Radnice a nábřeží ---------- */
  const G2 = [[0, 560], [2700, 560]];
  const strom = (g, x, y, h, c) => { K.stroke(g, '#5d4a3a', h * .05, `M${x} ${y}V${y - h * .56}M${x} ${y - h * .36}L${x - h * .15} ${y - h * .56}M${x} ${y - h * .4}L${x + h * .15} ${y - h * .6}`); for (const [a, b, r, k] of [[-.2, -.6, .2, 1], [.2, -.62, .2, 1], [0, -.8, .24, 0], [-.1, -.68, .2, 0], [.12, -.5, .15, 1]]) K.circ(g, K.dk(c, k * .1), x + a * h, y + b * h, r * h); };
  N.scenes.radnice = {
    w: 2700, title: 'Oslo, radniční nábřeží', start: 130, mood: 'mesto', floor: 'kamen', ground: G2, sky: [[0, '#6aa3c9'], [.55, '#cfe2dd'], [1, '#fbe3b8']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.22, 110, 2], [.68, 80, 1.6], [.98, 140, 1.9]]) K.cloud(g, w * x, top + y, s, 'rgba(255,250,240,.93)', 'rgba(222,220,206,.85)'); },
    layers: [
      { p: .3, y0: 200, y1: 650, draw(g, R) { K.hills(g, { L: R.L, seed: 52, y: 520, h: 60, w: 680, col: '#8fb196', haze: '#d9e2c6' }); if (R.has(330, 300)) K.akershus(g, 330, 594, .86, { wall: '#b3a08c', roof: '#6f7f80', hill: '#8aa37c' }); let x = 560, i = 0; const c = ['#d8c3a0', '#c99f80', '#d5cdb8', '#bf8f74']; while (x < R.L) { const w = 100 + i * 37 % 70, h = 130 + i * 53 % 80; if (R.has(x + w / 2, w)) K.block(g, x, 594, w, h, { wall: K.mix(c[i % 4], '#e6e6d6', .34), seed: 80 + i, nx: Math.round(w / 28), ny: Math.round(h / 40), roof: '#9a958a', rh: 18, glass: '#93a7ad' }); x += w + 4; i++; } } },
      { p: 1, y0: 60, y1: 900, draw(g, R) {
        voda(g, 2700); nabrezi(g, R, -20, 2720); if (R.has(430, 330)) K.cityhall(g, 430, 562, 1.42); for (const [x, h] of [[830, 214], [960, 236], [2130, 210]]) if (R.has(x, 130)) strom(g, x, 562, h, '#6f9f55'); if (R.has(1660, 420)) K.nasjonal(g, 1660, 562, 1.3);
        for (const [x, w, h, c, s] of [[2230, 150, 300, '#9c5a43', 3], [2388, 130, 360, '#5f7682', 5], [2526, 190, 280, '#c9b48e', 7]]) if (R.has(x + w / 2, w)) K.block(g, x, 562, w, h, { wall: c, seed: s, nx: Math.round(w / 30), ny: Math.round(h / 50), shop: 1, lit: .22, glass: '#3c5666' });
        for (const x of [740, 1080, 2070, 2500]) if (R.has(x, 60)) K.streetlamp(g, x, 562, 176, 0); if (R.has(2250, 80)) K.sign(g, 2250, 562, ['Mapa Osla', 'zóna 1'], { w: 122, lh: 20, fs: 15, h: 96, bg: '#fbfaf5', edge: '#c8102e' }); K.rect(g, '#8b8375', -20, 566, 2740, 3); K.rect(g, '#8b8375', -20, 574, 2740, 3); } }
    ],
    live(g, t) { const x = 3000 - (t * 150 + 900) % 4600; if (x > -300 && x < 3000) K.tram(g, x, 566, .98); osoba(g, 1330, 561, .96, { skin: '#c98d63', hair: '#2a1c16', hs: 'long', fem: true, top: 'jacket', c1: '#d9a12c', c2: '#fff', c3: '#37485a', boots: '#e9e4d8', prop: 'papers', seed: .2 }, t); osoba(g, 2440, 561, [-.96, .96], { skin: '#ecc3a3', hair: '#cbb489', hs: 'short', top: 'suit', c1: '#4a5b52', c2: '#f4efe2', c3: '#4a5b52', boots: '#5a3b26', prop: 'coffee', seed: .5 }, t + 1); K.ferry(g, 1190, 714, 1, t); K.ferry(g, 2060 + Math.sin(t * .06) * 260, 712, .72, t + 2); K.glint(g, 0, 2700, 672, 890, t, 'rgba(255,246,220,.6)', 44, 3); for (let i = 0; i < 3; i++) K.gull(g, 900 + i * 420 + Math.sin(t * .3 + i) * 90, 190 + i * 40, 1, t + i); },
    intro: `*: Radniční náměstí. Dvě cihlové věže, tramvaj a trajekt, který odplouvá skoro bez zvuku.
T: Ta radnice vypadá jako dva kusy hnědého sýra.
S: Tohle říkej jen česky.`,
    items: [
      { t: 'pero', id: 'nobel', x: 430, y: 324, title: 'Nobelova cena, která není ve Stockholmu', text: 'Cenu za mír předávají 10. prosince tady na radnici, od roku 1990. O laureátovi rozhoduje pětičlenný výbor, který jmenuje norský parlament. Proč Nobel svěřil zrovna tuhle cenu Norům, to nikdy nevysvětlil.', zdroje: ['nobN', 'nobV', 'radS'] },
      Object.assign({ t: 'npc', id: 'fredrik', x: 1190, req: 1, again: 1, face: -1 }, fredrik, {
        intro: `X: Nastupovat? Ne? Škoda. Odplouváme tak potichu, že nám lidé nestíhají mávat.`,
        topics: [
          { id: 'doprava', q: 'Opravdu to jezdí na elektřinu?', s: `X: Všechny tři lodě na Nesodden, od roku 2019. Vozíme asi 2,8 milionu cestujících ročně.
X: Na začátku roku 2024 bylo bez emisí i osmdesát procent městských autobusů. Celá doprava to má zvládnout do konce roku 2028.
X: V roce 2019 jsme byli Evropským hlavním zeleným městem. Pomohlo, že dvě třetiny obce jsou lesy, voda a pole.
T: A co dělá kapitán, když neslyší motor?
X: Slyší cestující. Zvykáte si dlouho.`, den: ['Doprava bez emisí', 'Tři trajekty na lince Oslo–Nesodden jezdí od roku 2019 na elektřinu a převezou asi 2,8 milionu lidí ročně. Začátkem roku 2024 bylo bez emisí 80 % autobusů, celá městská doprava má být do konce roku 2028. V roce 2019 bylo Oslo Evropským hlavním zeleným městem, přes dvě třetiny jeho rozlohy tvoří lesy, voda a pole.', ['elNe', 'elRu', 'lidO', 'zelE']] },
          { id: 'prace', q: 'Čím se Oslo živí?', s: `X: Hlavou. Ropa je na západě, tady sedí vláda, banky, univerzita a kanceláře. Žije tu 729 tisíc lidí.
X: Statistici před lety spočítali, že v Oslu je asi polovina norského bankovnictví a financí. A na jednoho pracujícího tu vznikne o čtvrtinu víc než v průměru celé země.
S: A zbytek země to uznává?
X: Zbytek země říká, že v Oslu nikdo nic nevyrábí. Mají pravdu obě strany.`, den: ['Ekonomika Osla', 'Oslo mělo 1. ledna 2026 728 714 obyvatel. Žije hlavně ze služeb, financí a veřejné správy. Podle statistického úřadu byla hodnota vyprodukovaná na jednoho pracujícího v roce 2018 o 24 % nad celostátním průměrem.', ['regS', 'regA', 'lidO']] },
          { id: 'bydleni', q: 'Kolik tu stojí bydlení?', s: `X: V listopadu 2026 průměrně 95 tisíc norských korun za metr, zhruba 219 tisíc českých. V celé zemi je to 54 tisíc.
S: A kde bydlíte vy?
X: Na druhé straně fjordu. Do práce jezdím lodí. Kterou řídím.
X: Město je rozdělené. Na západě je dražší, bohatší a žije se tam déle. Muži ve čtvrti Vestre Aker měli v letech 2013 až 2017 naději na dožití o šest let vyšší než v Grorudu na východě.`, den: ['Drahé a rozdělené město', 'Byt v Oslu stál v listopadu 2026 průměrně 95 323 NOK za metr čtvereční, v celé zemi 53 926 NOK. Mezi bohatším západem a východem města je velký rozdíl v příjmech i v délce života.', ['bytE', 'bytP', 'rozO', 'rozL', 'rozB']] }
        ],
        outro: `X: Kousek dál visí mapa. Naplánujte si volný den, ale hlídejte peníze. Tady utíkají rychleji než tramvaj.` }),
      { t: 'pero', id: 'vykrik', x: 1450, y: 326, title: 'Děkujeme za mizernou ochranku', text: 'Takový lístek nechali zloději, kteří v únoru 1994 odnesli Výkřik z Národní galerie. Našel se za tři měsíce. V roce 2004 zmizela při ozbrojené loupeži jiná verze z Munchova muzea. I ta je zpátky.', zdroje: ['vykW', 'vykN'] },
      { t: 'info', id: 'design', x: 1700, again: 1, title: 'Židle, která roste s dítětem', label: 'Výloha Národního muzea', kicker: 'Norský design', req: 1, top: 206, art: (g, w, h) => { g.fillStyle = '#e9ede9'; g.fillRect(0, 0, w, h); K.rect(g, '#d5dcd8', 0, 176, w, 48); K.circ(g, '#f6d9a0', 470, 92, 74); K.tripptrapp(g, 180, 190, 1.55); K.lampdesk(g, 440, 188, 1.6); K.rect(g, '#b98655', 380, 186, 160, 8); osoba(g, 300, 190, .8, { child: true, skin: '#efc4a4', hair: '#d9b25f', hs: 'short', top: 'sweater', c1: '#2450a8', c2: '#fff', c3: '#33414e', boots: '#c8102e', seed: .4 }); },
        text: 'V letech 1954 až 1957 objížděla Ameriku výstava Design in Scandinavia. Proslavila myšlenku **demokratického designu**: hezká věc má být i praktická a dostupná.\n\nNorským příkladem je **Tripp Trapp**. Peter Opsvik ji navrhl v roce 1972, protože jeho syn už vyrostl z dětské židličky a na velkou nedosáhl. Prodalo se jí přes 12 milionů. Lampu **Luxo L-1**, kterou v roce 1937 podle britského vzoru upravil Jac Jacobsen, zase znáte z kina: skáče v logu Pixaru.\n\nNorské centrum designu DOGA vysvětluje tu péči o domov podnebím. Kdo tráví dlouhé tmavé zimy doma, chce dobré světlo a pořádnou židli.',
        den: ['Norský design', 'Výstava Design in Scandinavia (1954–1957) proslavila ideál krásných, praktických a dostupných věcí. K norským klasikám patří židle Tripp Trapp Petera Opsvika (1972) a lampa Luxo L-1 Jaca Jacobsena (1937), předloha lampičky studia Pixar.', ['desF', 'desS', 'triD', 'triW', 'luxW', 'luxC', 'archD']] },
      { t: 'hra', id: 'den', x: 2250, game: 'den', need: ['fredrik'], hide: 1, req: 1, label: 'Mapa Osla', name: 'plán dne v Oslu', top: 190,
        opt: { items: [
          { n: 'Procházka po střeše Opery', c: 0, h: 1, g: ['architektura'] }, { n: 'Barcode a knihovna Deichman', c: 0, h: 1.5, g: ['architektura'] }, { n: 'Muzeum MUNCH', c: 220, h: 2, g: ['umění'] },
          { n: 'Národní muzeum', c: 220, h: 2.5, g: ['umění', 'architektura'] }, { n: 'Vigelandův park', c: 0, h: 2, g: ['umění', 'příroda'] }, { n: 'Trajekt na ostrovy a zpět', c: 92, h: 2.5, g: ['příroda'] },
          { n: 'Metrem do lesa na Frognerseteren', c: 92, h: 3, g: ['příroda'] }, { n: 'Plovoucí sauna', c: 260, h: 1.5, g: ['příroda'] }, { n: 'Oběd v levné restauraci', c: 235, h: 1, g: ['jídlo'] },
          { n: 'Burger ve stoje', c: 78, h: .5, g: ['jídlo'] }, { n: 'Cappuccino s výhledem', c: 58, h: .5, g: ['jídlo'] }, { n: 'Večeře a jedno pivo', c: 355, h: 2, g: ['jídlo'] }] },
        den: ['Den v Oslu', 'Zdarma je střecha Opery, knihovna Deichman i Vigelandův park. Orientační ceny z prosince 2026: jízdenka 46 NOK (platí i na trajekty na ostrovy), MUNCH a Národní muzeum kolem 220, plovoucí sauna 260, jídlo v levné restauraci asi 235, pivo 120 NOK.', ['cenR', 'pivo', 'munM', 'sauD']],
        after: `T: Nejlepší věci v nejdražším městě jsou zdarma.
S: Ty si pamatuješ jen Vigelanda, protože je tam sokl.` },
      { t: 'exit', id: 'dal', x: 2610, to: 'vigeland', label: 'Tramvají do Vigelandova parku' }
    ]
  };

  /* ---------- Vigelandův park ---------- */
  const G3 = [[0, 560], [1900, 560]];
  N.scenes.vigeland = {
    w: 1900, title: 'Vigelandův park, večer', start: 130, mood: 'leto', floor: 'kamen', ground: G3, sky: [[0, '#6b86ad'], [.45, '#e7b291'], [.75, '#fbd9a0'], [1, '#ffeec6']],
    back(g) { const { w, h, top } = N.view; K.circ(g, K.rg(g, w * .72, 430, 330, 'rgba(255,240,200,.9)', 'rgba(255,240,200,0)'), w * .72, 430, 330); K.circ(g, '#fff4d2', w * .72, 430, 46); for (const [x, y, s] of [[.2, 120, 1.9], [.86, 90, 1.7]]) K.cloud(g, w * x, top + y, s, 'rgba(255,226,196,.85)', 'rgba(226,170,146,.7)'); },
    layers: [
      { p: .3, y0: 260, y1: 640, draw(g, R) { K.scatter(8, -20, R.L + 20, 58, (x, r) => { const h = 150 + r() * 90, q = r(); if (R.has(x, 90)) strom(g, x, 590, h, q > .5 ? '#a58a4e' : '#96864e'); }); } },
      { p: 1, y0: 60, y1: 900, draw(g, R) {
        K.scatter(12, 30, 1240, 150, (x, r) => { const h = 236 + r() * 40, q = r(); if (Math.abs(x - 330) < 240 || !R.has(x, 140)) return; strom(g, x, 562, h, q > .5 ? '#7c8f45' : '#8b9447'); }); if (R.has(330, 260)) K.gate(g, 330, 562, 1.5); if (R.has(1490, 280)) K.monolith(g, 1490, 562, 1.08);
        K.rect(g, '#b9b3a4', 610, 530, 560, 32); K.rect(g, '#d7d1c2', 602, 522, 576, 10); for (const [x, k] of [[660, 0], [790, 1], [920, 2], [1120, 0]]) if (R.has(x, 70)) K.statue(g, x, 524, 1.16, k);
        /* Vztekloun */ if (R.has(1030, 60)) K.at(g, 1030, 524, 1.12, () => { const m = '#6a5a3e', q = '#8c7b57', n = '#4c402b'; K.rect(g, '#b9bfc1', -24, -52, 48, 52); K.rect(g, '#98a0a3', 11, -52, 13, 52); K.rect(g, '#cfd4d6', -28, -57, 56, 7); K.stroke(g, n, 9, 'M7-82L15-71L7-63'); K.stroke(g, m, 9.5, 'M-6-82L-6-61'); K.path(g, m, 'M-13-79C-16-100-12-112 0-112C12-112 15-100 12-79C6-74-7-74-13-79Z'); K.path(g, q, 'M-13-79C-16-100-12-112-2-112C-7-102-8-88-6-77C-9-77-11-78-13-79Z'); K.stroke(g, m, 7, 'M10-106L21-95L20-82'); K.stroke(g, q, 7, 'M-10-106L-22-95L-21-82'); K.circ(g, '#e2c06c', -21, -80, 5.4); K.circ(g, n, 20, -80, 5); K.circ(g, m, 0, -125, 15); K.path(g, q, 'M-14-120C-17-136-6-142 3-139C-6-134-9-124-7-112C-10-113-13-116-14-120Z'); K.ell(g, '#2f271a', 1, -117, 5.4, 3.6); K.line(g, '#2f271a', 2.2, [-9, -131, -2, -127]); K.line(g, '#2f271a', 2.2, [11, -131, 4, -127]); K.circ(g, '#2f271a', -4, -124, 1.6); K.circ(g, '#2f271a', 6, -124, 1.6); });
        K.earth(g, G3, 1900, { a: '#cbb894', b: '#7d6c50', rim: '#ead9b4', rw: 11 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 34; i++) { const x = i * 58 + (j % 2) * 29; if (R.has(x, 50)) K.rect(g, 'rgba(90,66,34,.13)', x, 586 + j * 24, 46, 2.4); } K.scatter(33, 20, 1880, 44, (x, r) => { const s = .5 + r() * .5, q = r(); if (Math.abs(x - 890) > 300 && Math.abs(x - 1490) > 260 && R.has(x, 40)) { if (q > .55) K.flower(g, x, 566, q > .78 ? '#c8102e' : '#f3d9c0', s); else K.tuft(g, x, 566, s, '#8a8f47'); } }); } }
    ],
    live(g, t) { osoba(g, 1290, 561, .96, { skin: '#e9bd9b', hair: '#5b4330', hs: 'short', top: 'sweater', c1: '#33566b', c2: '#f2efe6', c3: '#3a3f44', boots: '#3a2a20', seed: .7 }, t); osoba(g, 1334, 561, .94, { skin: '#c98d63', hair: '#1c1512', hs: 'long', fem: true, top: 'coat', c1: '#c26a4a', c2: '#fff', c3: '#2d3338', coat: 26, boots: '#2a1f18', seed: .1 }, t + 1); for (let i = 0; i < 2; i++) K.gull(g, 620 + i * 640 + Math.sin(t * .3 + i) * 90, 170 + i * 40, .9, t + i); },
    intro: `*: Večer ve Frogneru. Žula je po celém dni ještě teplá.
T: Tolik nahých lidí a nikdo nemá zbraň.
S: Říká se tomu umění.`,
    items: [
      Object.assign({ t: 'npc', id: 'ragna', x: 860, req: 1, again: 1, face: -1 }, ragna, {
        intro: `X: Přišli jste přesně včas. V tomhle světle vypadají skoro živí.`,
        topics: [
          { id: 'smlouva', q: 'Kdo to všechno vytvořil?', s: `X: Jediný člověk. Gustav Vigeland podepsal v roce 1921 s městem smlouvu: dostane ateliér a byt, a město za to všechno, co do smrti udělá.
T: A kdo na tom vydělal?
X: Rozhlédněte se. Přes dvě stě soch, otevřeno ve dne v noci, vstup zdarma.
S: Takže město koupilo umělce i s budoucností.
X: A on ho nechal zaplatit za žulu.`, den: ['Vigelandova smlouva', 'Gustav Vigeland se v roce 1921 dohodl s městem Oslo: za ateliér a byt mu odkázal celé své další dílo. V parku stojí přes 200 jeho soch, je stále otevřený a zdarma.', ['vigH', 'vigV', 'vigS']] },
          { id: 'monolit', q: 'Kolik lidí je na tom sloupu?', s: `X: Sto jednadvacet, z jednoho kusu žuly vysokého sedmnáct metrů. Třem kameníkům to trvalo třináct let.
S: A co znamená?
X: Vigeland řekl jen: ten sloup je moje náboženství. Zbytek nechal na vás.
T: Já v tom vidím frontu.
X: To říká hodně lidí. Většinou kolem poledne.`, den: ['Monolit', 'Sloup se 121 postavami je vytesaný z jednoho kusu žuly a podle muzea měří 17 metrů. Tři kameníci na něm pracovali od roku 1929 třináct let. Výklad nechal Vigeland na divácích.', ['vigM', 'vigV', 'vigS']] }
        ],
        outro: `X: Na konci aleje na vás čeká havran. Tváří se, že k vám nepatří.` }),
      { t: 'pero', id: 'vztekloun', x: 1030, y: 322, title: 'Vztekloun', text: 'Nejslavnější socha parku je naštvaný klučina, Sinnataggen. Na Silvestra 1991 ho někdo uřízl v kotníku a ukradl, našel se. Levou ruku má do zlata vyleštěnou, turisté ho za ni drží pro štěstí.', zdroje: ['vzt', 'vztN'] },
      { t: 'kruh', id: 'kruh', x: 1640, need: ['ragna'], req: 1, label: 'Muninnova zkouška', name: 'Muninnova zkouška', title: 'Muninn se ptá na Oslo', top: 210,
        before: `M: Pamatuju si tu dřevěnou osadu. Co se proboha stalo?`,
        otazky: [
          ['Co bylo na nábřeží Bjørvika před Operou?', ['Kontejnery a dálnice', 'Královský letohrádek', 'Mokřad s ptáky', 'Letiště'], 'Dálnice zmizela v roce 2010 do tunelu pod fjordem.'],
          ['Proč smíte chodit po střeše Opery?', ['Architekti ji tak od začátku navrhli', 'Zapomněli tam postavit plot', 'Je to dálnice', 'Jen jednou ročně, 17. května'], 'Studio Snøhetta chtělo, aby střecha patřila všem.'],
          ['Kdy vyjdou rukopisy z Knihovny budoucnosti?', ['V roce 2114', 'V roce 2030', 'Už vyšly', 'Nikdy'], 'Papír na ně roste v lese nad Oslem, tisíc smrků.'],
          ['Co žádá norská architektonická politika po státu?', ['Aby šel příkladem', 'Aby stavěl co nejlevněji', 'Aby nestavěl vůbec', 'Aby kopíroval Švédsko'], 'Stojí v ní od roku 2009. Stát i obce hodně stavějí a důležité stavby se soutěží.'],
          ['Proč Peter Opsvik vymyslel židli Tripp Trapp?', ['Syn nedosáhl na velkou židli', 'Potřeboval žebřík', 'Objednala si ji Opera', 'Prohrál sázku'], 'Vznikla v roce 1972 a dá se nastavovat, jak dítě roste.'],
          ['Čím Oslo hlavně vydělává?', ['Službami, financemi a správou', 'Těžbou ropy přímo ve městě', 'Rybolovem', 'Lyžařskými závody'], 'Ropa je u západního pobřeží. V Oslu sedí vláda, banky a kanceláře.'],
          ['Co dostalo město od Gustava Vigelanda za ateliér a byt?', ['Všechno jeho další dílo', 'Jednu sochu ročně', 'Deset procent ze vstupného', 'Jeho rodinný statek'], 'Smlouvu podepsali v roce 1921. Vstup do parku je zdarma.']
        ],
        after: `M: Dobře. Dřevěná osada, jen dražší.` },
      { t: 'exit', id: 'dal', x: 1790, label: 'K Bifröstu' }
    ]
  };

  N.chapters.oslo = {
    cover: ['bjorvika', 560], title: 'Město, které se vrátilo k vodě', short: 'Oslo', where: 'Bjørvika, radnice a Vigelandův park', min: 15, scenes: ['bjorvika', 'radnice', 'vigeland'], colors: ['#4fa3b8', '#fdeccb'],
    about: 'Procházka městem: Opera, Barcode, knihovna, design, ceny bydlení a den s rozpočtem v kapse.',
    sum: ['Z kontejnerového přístavu je čtvrť s Operou, knihovnou a muzeem MUNCH.', 'Dobrou architekturu objednává hlavně stát a obce, v soutěžích a podle vlastní politiky.', 'Severský design vyrostl z myšlenky, že hezké věci mají být pro všechny.', 'Oslo žije ze služeb, financí a správy, je drahé a dělí se na východ a západ.', 'Nejhezčí věci ve městě jsou zdarma: střecha Opery, knihovna i Vigelandův park.']
  };
})();
