/* Kapitola 5: ropa, plošiny a fond. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  N.src({
    ekoM: ['Norské muzeum ropy: objev, který změnil Norsko', 'https://ekofisk.industriminne.no/en/the-discovery-which-changed-norway'],
    ekoG: ['GeoExpro: první komerční nález v Severním moři', 'https://geoexpro.com/the-first-commercial-north-sea-oil-discovery/'],
    ekoR: ['Norská vláda: dějiny ropy za pět minut', 'https://www.regjeringen.no/en/topics/energy/oil-and-gas/norways-oil-history-in-5-min/id440538/'],
    ekoT: ['Teknisk Ukeblad: 50 let od nálezu', 'https://www.tu.no/artikler/50-ar-siden-ekofisk-funnet-starten-pa-det-norske-oljeeventyret/477134'],
    prikE: ['Dějiny Equinoru: deset ropných přikázání', 'https://equinor.industriminne.no/en/the-10-oil-commandments/'],
    prikS: ['Storting: deset ropných přikázání po 50 letech', 'https://stortinget.no/no/Hva-skjer-pa-Stortinget/Nyhetsarkiv/Hva-skjer-nyheter/2020-2021/de-ti-oljebud-vedtatt-for-50-ar-siden/'],
    statoil: ['Dějiny Equinoru: založení Statoilu', 'https://equinor.industriminne.no/en/den-norske-stats-oljeselskap-is-established/'],
    sodir: ['Norský direktorát pro šelf: 50 let', 'https://www.sodir.no/en/whats-new/news/general-news/2022/building-the-future-on-the-shoulders-of-history'],
    danR: ['Norskpetroleum: ropná daň', 'https://www.norskpetroleum.no/en/economy/petroleum-tax/'],
    danS: ['Norská daňová správa: ropná daň', 'https://www.skatteetaten.no/en/business-and-organisation/reporting-and-industries/industries-special-regulations/oil-and-gas-exploration-and-petroleum-tax/the-petroleum-tax-office-and-the-petroleum-tax-system/petroleum-tax-regulations'],
    farS: ['Store norske leksikon: Farouk al-Kasim', 'https://snl.no/Farouk_al-Kasim'],
    farN: ['The Namibian (FT): Farouk al-Kasim', 'https://www.namibian.com.na/how-farouk-al-kasim-saved-norway-from-its-oil/'],
    sardG: ['GPSmyCity: muzeum konzerv', 'https://www.gpsmycity.com/attractions/norwegian-canning-museum-62154.html'],
    sardI: ['Muzeum IDDIS: příběh sardinek (PDF)', 'https://www.iddis.no/uploads/im/AMAZING-STORY-OF-STAVANGER-SARDINES-ENGELSK-OVERSETTELSE.pdf'],
    oljeM: ['Norsk Oljemuseum: o muzeu', 'https://www.norskolje.museum.no/en/om-museet/'],
    oljeW: ['Structurae: Norské muzeum ropy', 'https://structurae.net/en/structures/norwegian-petroleum-museum'],
    trollE: ['Dějiny Equinoru: stěhování Trollu', 'https://equinor.industriminne.no/en/troll-a-giant-move-from-fjord-to-field'],
    trollW: ['Wikipedie: plošina Troll A', 'https://en.wikipedia.org/wiki/Troll_A_platform'],
    smenN: ['News in English: směny na moři', 'https://www.newsinenglish.no/2016/06/22/strike-averted-in-offshore-sector/'],
    smenE: ['Equinor: dohoda o směnách', 'https://www.equinor.com/en/news/archive/2002/06/17/OffshorePayDealAgreed.html'],
    odbory: ['Severská rada: podíl zaměstnanců v odborech', 'https://pub.norden.org/nord2025-001/changes-in-union-density-in-the-nordic-countries.html'],
    podil: ['Norskpetroleum: příjmy státu', 'https://www.norskpetroleum.no/en/economy/governments-revenues'],
    plyn: ['IFRI: norská energetická politika 2026 (PDF)', 'https://www.ifri.org/sites/default/files/2026-03/ifri_silseth_norway_energy_policy_2026.pdf'],
    vyvoz: ['Norskpetroleum: vývoz ropy a plynu', 'https://www.norskpetroleum.no/en/production-and-exports/exports-of-oil-and-gas/'],
    evN: ['EV Report: elektromobily 2025', 'https://theevreport.com/electric-cars-norway-95-percent-2025-registrations'],
    kielH: ['Úřad pro bezpečnost na moři: neštěstí z roku 1980', 'https://www.havtil.no/en/explore-technical-subjects2/technical-competence/features/2025/the-day-the-nation-fell-to-its-knees/'],
    kielJ: ['Journal of Petroleum Technology: 40 let poté', 'https://jpt.spe.org/40-years-later-disaster-led-important-and-lasting-changes'],
    kielW: ['Wikipedie: Alexander L. Kielland', 'https://en.wikipedia.org/wiki/Alexander_L._Kielland_(platform)'],
    melG: ['Guinness World Records: nejhlubší koncert', 'https://www.guinnessworldrecords.com/world-records/deepest-underwater-concert-contained'],
    melN: ['NPR: koncert na dně moře', 'https://www.npr.org/2006/10/04/6193903/singer-holds-concert-at-oceans-bottom'],
    fondQ: ['Norges Bank: fond ve 3. čtvrtletí 2026', 'https://www.nbim.no/en/news-and-insights/the-press/press-releases/2026/negative-return-in-the-third-quarter/'],
    fondP: ['European Pensions: 3. čtvrtletí 2026', 'https://www.europeanpensions.net/ep/Norways-GPFG-returns-neg-0-5pc-in-Q3.php'],
    fondC: ['CNBC: podíly norského fondu', 'https://www.cnbc.com/2026/02/27/norway-sovereign-wealth-fund.html'],
    fondZ: ['Norges Bank: 25 let od prvního vkladu', 'https://www.nbim.no/en/news-and-insights/the-press/press-releases/2021/government-pension-fund-global-twenty-fifth-anniversary/'],
    fondB: ['Norges Bank: výročí fondu', 'https://www.norges-bank.no/en/news-events/news-publications/News-items/2021/2021-05-26-gpfg/'],
    fond25: ['CNBC: výnos fondu za rok 2025', 'https://www.cnbc.com/2026/01/29/norway-sovereign-wealth-fund-2025-return-nbim-trillion-oil-stocks-tech-ai-banks-silver.html'],
    fondA: ['Norges Bank: o fondu', 'https://nbim.no/en/about-us/about-the-fund'],
    pravV: ['Norská vláda: rozpočtové pravidlo', 'https://www.regjeringen.no/en/topics/the-economy/norwegian-economy/the-norwegian-fiscal-policy-framework/id418083/'],
    pravN: ['NHH: jak Norsko přepsalo rozpočtové pravidlo', 'https://www.nhh.no/en/research/impact-cases/when-norway-rewrote-the-fiscal-rule'],
    etR: ['Rada pro etiku: vyřazené firmy', 'https://www.regjeringen.no/en/documents/annual-report-2025/id3152102/?ch=5'],
    etP: ['Norská vláda: prozatímní etická pravidla', 'https://www.regjeringen.no/en/documents/interim-ethical-guidelines-for-the-government-pension-fund-global/id3138527/'],
    milL: ['The Local: každý Nor je korunový milionář', 'https://www.thelocal.com/20140109/every-norwegian-becomes-a-kroner-millionaire'],
    milM: ['Maritime Executive (Reuters): norští milionáři', 'https://maritime-executive.com/article/All-Norwegians-are-Millionaires-Thanks-to-Oil-2014-01-14'],
    rada19: ['Norges Bank: výroční zpráva 2019 (PDF)', 'https://www.nbim.no/contentassets/3d447c795db84a18b54df8dd87d3b60e/spu_annual_report_2019_en_web.pdf'],
    rada25: ['Norges Bank: výroční zpráva 2025', 'https://nbim.no/en/news-and-insights/reports/2025/annual-report-2025'],
    radaS: ['Smarte penger: hodnota fondu po letech', 'https://www.smartepenger.no/div/780-oljefondet']
  });

  const osoba = (g, x, y, s, look, t = 0) => { g.save(); g.translate(x, y); g.scale(Array.isArray(s) ? s[0] : s, Array.isArray(s) ? s[1] : s); N.person(g, look, { t }); g.restore(); };
  const randi = { name: 'Randi', role: 'dřív balila sardinky, teď hledá místo', bg: '#c9772f', look: { skin: '#eac0a0', hair: '#7a4a2a', hs: 'bob', fem: true, hat: 'scarf', hc: '#e8b23a', top: 'coat', c1: '#c9601f', c2: '#6f3a1e', c3: '#5a3a2a', coat: 36, dress: -6, boots: '#5a2f1c', prop: 'papers', seed: .3 } };
  const marit = { name: 'Marit', role: 'technička na plošině Troll A', bg: '#3f6b76', look: { skin: '#e3b08c', hair: '#5a3a24', hs: 'bun', fem: true, hat: 'hard', hc: '#f2f3f1', top: 'overall', c1: '#e2701e', c2: '#22313c', c3: '#c45a12', boots: '#23262b', prop: 'wrench', seed: .5 } };
  const ingvild = { name: 'Ingvild', role: 'analytička ropného fondu', bg: '#27606b', look: { skin: '#dba883', hair: '#26201d', hs: 'bob', fem: true, glass: 1, top: 'suit', c1: '#1d4650', c2: '#f2f1ec', c3: '#1d4650', boots: '#1b1e22', prop: 'tablet', seed: .7 } };

  /* ---------- Stavanger 1972 ---------- */
  const G1 = [[0, 560], [2200, 560]];
  N.scenes.stavanger = {
    w: 2200, title: 'Stavanger, podzim 1972', start: 130, mood: 'more', floor: 'kamen', ground: G1, sky: [[0, '#37606b'], [.5, '#7a9a9b'], [.82, '#e3bd8c'], [1, '#f1d9ae']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.14, 110, 1.9], [.52, 160, 1.5], [.86, 100, 2.2]]) K.cloud(g, w * x, top + y, s, 'rgba(226,214,196,.85)', 'rgba(168,170,166,.75)'); },
    layers: [
      { p: .08, y0: 420, y1: 620, draw(g, R) { K.hills(g, { L: R.L, seed: 3, y: 520, h: 60, w: 780, col: '#7f9c9d', haze: '#c9bfa6' }); } },
      { p: .28, y0: 300, y1: 760, draw(g, R) { K.water(g, 0, R.L, 520, 760, '#8fb0ae', '#2c5a66'); }, live(g, t) { K.glint(g, 0, 1500, 530, 700, t, 'rgba(255,236,200,.6)', 34, 3); K.platform(g, 640, 556, .46, t); K.steamer(g, 1130, 566, .42, t, { hull: '#23424e' }); } },
      { p: .6, y0: 330, y1: 760, draw(g, R) { K.path(g, '#5f7d68', 'M0 566C140 520 340 500 560 512S980 540 1120 566L1120 760L0 760Z'); for (let r = 0; r < 3; r++) for (let i = 0; i < 9 - r; i++) { const x = 60 + r * 44 + i * 92 + (r % 2) * 20; K.gable(g, x, 566 - r * 30, 66, 34, 28, { wall: i % 5 === 3 ? '#e9dcc0' : '#f5f3ec', roof: r % 2 ? '#a9523a' : '#6c5a52', trim: '#cfd6d2', nx: 2, ny: 1, ww: 9, wh: 11 }); } K.water(g, 0, R.L, 588, 760, '#6d9a9c', '#23505c'); } },
      { p: 1, y0: 170, y1: 900, draw(g, R) {
        for (const [x, w, c] of [[40, 150, '#f6f4ee'], [206, 128, '#f0eadb'], [350, 150, '#f6f4ee']]) if (R.has(x + w / 2, 120)) K.gable(g, x, 562, w, 116, 74, { wall: c, roof: '#a3543c', trim: '#c9d2cf', nx: 3, ny: 2, ww: 18, wh: 22, door: '#2f6673', di: 1 });
        if (R.has(780, 260)) { K.canning(g, 780, 562, 1.28); for (const [x, y] of [[962, 562], [1010, 562], [986, 516]]) K.crate(g, x, y, 46, '#b98d58'); K.barrels(g, 598, 562, .7); }
        if (R.has(1440, 260)) { K.block(g, 1270, 562, 340, 240, { wall: '#d8cbb2', seed: 4, nx: 8, ny: 4, glass: '#3c5664' }); K.rect(g, '#23424e', 1290, 372, 300, 30); K.text(g, 'OLJEDIREKTORATET', 1440, 393, 19, '#f7ead0', { w: 800 }); }
        for (const x of [1090, 1700]) if (R.has(x, 60)) K.streetlamp(g, x, 562, 180, 0);
        K.earth(g, [[0, 560], [1740, 560], [1760, 600], [1775, 900], [2200, 900]], 2200, { a: '#8b8f8b', b: '#4c5a5d', rim: '#c4c3b6', rw: 12 }); for (let i = 0; i < 30; i++) if (R.has(20 + i * 60, 40)) K.rect(g, 'rgba(30,40,44,.16)', 20 + i * 60, 572 + (i % 3) * 5, 40, 3);
        if (R.x1 > 1700) { K.rect(g, K.vg(g, 640, 900, '#4f8288', '#173f4c'), 1766, 640, 520, 280); K.pier(g, 1740, 2200, 562, '#8f7a5e', 260); K.ell(g, '#d9d3c2', 2010, 563, 130, 9); K.text(g, 'H', 2010, 567, 15, '#5b6a75', { w: 800 }); } } }
    ],
    live(g, t) { for (let i = 0; i < 5; i++) K.gull(g, 500 + i * 380 + Math.sin(t * .3 + i) * 80, 210 + (i % 3) * 40 + Math.sin(t * .8 + i) * 16, 1, t + i); K.flagNo(g, 1640, 300, 84, t, 262); K.heli(g, 2010, 540, 1.5, t * .12, 1); osoba(g, 1150, 561, .98, { skin: '#e6b48f', hair: '#3a2a20', hs: 'short', bs: 'mustache', beard: '#3a2a20', top: 'suit', c1: '#6b5136', c2: '#efe2c4', c3: '#6b5136', tie: '#c9601f', boots: '#2b1d14', prop: 'papers', seed: .8 }, t); },
    intro: `*: Stavanger, podzim 1972. Město sardinek čeká, co s ním udělá ropa.
T: Vypadá to tu klidně.
S: Ještě rok, dva. Pak tu nenajdeš volnou postel.`,
    items: [
      Object.assign({ t: 'npc', id: 'randi', x: 1050, req: 1, again: 1, face: -1 }, randi, {
        intro: `X: Dobrý den. Nevíte, jestli ve Statoilu berou i lidi, kteří umějí jen sardinky?
S: V novém oboru je začátečník každý. To je vaše šance.
X: Děkuju. A máte moc odvážné kabáty.`,
        topics: [
          { id: 'nalez', q: 'Jak se ta ropa našla?', s: `X: Firma Phillips tu vrtala bez úspěchu a chtěla to zabalit. Licence jí ale předepisovala ještě jeden vrt, jinak by zaplatila asi milion dolarů.
X: Plošinu měla stejně pronajatou. Tak vrtala.
T: Norsko zbohatlo, protože se někomu nechtělo platit pokutu.
X: Na podzim 1969 našli pole Ekofisk a těsně před Vánoci to vyhlásili. Od loňského června se těží.`, den: ['Ekofisk', 'Phillips chtěl průzkum ukončit, licence však vyžadovala ještě jeden vrt. Na podzim 1969 narazil na obří pole Ekofisk, zpráva přišla těsně před Vánoci. Těžit se začalo v červnu 1971.', ['ekoM', 'ekoG', 'ekoR', 'ekoT']] },
          { id: 'stat', q: 'Komu ta ropa patří?', s: `X: Nám všem, aspoň to říkají v rádiu. Loni parlament schválil deset zásad, přezdívá se jim deset ropných přikázání. První zní: dohled a kontrolu má stát.
X: A letos v červnu poslanci jednomyslně založili Statoil a ropný direktorát. Oba sídlí tady u nás.
S: Firmy tedy smějí těžit, ale pravidla píše stát. Časem si vezme na daních 78 procent zisku.
X: To jim radši neříkejte, ještě odplavou.`, den: ['Deset ropných přikázání', 'Storting schválil 14. června 1971 zásady ropné politiky: nad těžbou má mít dohled a kontrolu stát. O rok později vznikl Statoil (dnes Equinor) a ropný direktorát, oba ve Stavangeru. Zisk z těžby se dnes daní 78 %.', ['prikE', 'prikS', 'statoil', 'sodir', 'danR', 'danS']] },
          { id: 'farouk', q: 'Kdo ta pravidla vymyslel?', s: `X: Spousta lidí. Úředníci, poslanci a taky jeden geolog z Iráku, Farouk al-Kasim.
X: V roce 1968 přijel s rodinou, protože syn potřeboval péči, jakou doma neměli. V Oslu zašel na ministerstvo průmyslu a nabídl jim své zkušenosti. Hned dostal na stůl data z vrtů.
S: Noviny jednou napíšou, že Norsko zachránil sám. To je přehnané. Ale bez něj by ta pravidla vypadala jinak.`, den: ['Farouk al-Kasim', 'Irácký geolog přišel do Norska v roce 1968 kvůli léčbě syna a sám nabídl pomoc ministerstvu průmyslu. V letech 1972 až 1990 řídil v ropném direktorátu odbor zásob. Že by Norsko zachránil jediný člověk, je ale zkratka.', ['farS', 'farN']] }
        ],
        outro: `X: Tak já jdu na ten pohovor. A kdyby to s ropou nevyšlo, sardinky se jedí vždycky.` }),
      { t: 'pero', id: 'sardinky', x: 760, y: 320, title: 'Město sardinek', text: 'Před ropou žil Stavanger z rybích konzerv. Kolem roku 1922 dávaly práci asi polovině města. V jedné z továren je dnes muzeum konzerv.', zdroje: ['sardG', 'sardI'] },
      { t: 'pero', id: 'muzeum', x: 1640, y: 320, title: 'Muzeum jako plošina', text: 'Norské muzeum ropy z roku 1999 stojí přímo ve stavangerském přístavu. Studio Lunde & Løvseth do něj vtisklo tři věci: norskou skálu, pobřeží a plošiny na moři.', zdroje: ['oljeM', 'oljeW'] },
      { t: 'exit', id: 'dal', x: 2010, to: 'plosina', label: 'Vrtulníkem na plošinu' }
    ]
  };

  /* ---------- Troll A ---------- */
  const G2 = [[0, 560], [1900, 560]];
  N.scenes.plosina = {
    w: 1900, title: 'Plošina Troll A, dnes', start: 330, mood: 'more', floor: 'kov', ground: G2, plat: [[1392, 1550, 470]], sky: [[0, '#2b4852'], [.5, '#587980'], [.85, '#aab7ab'], [1, '#dcbd8f']],
    back(g, t) { const { w, top } = N.view; for (const [x, y, s] of [[.1, 90, 2.3], [.42, 150, 2], [.78, 80, 2.6]]) K.cloud(g, w * x + Math.sin(t * .03 + s) * 30, top + y, s, 'rgba(120,146,150,.85)', 'rgba(74,102,110,.8)'); },
    layers: [
      { p: .1, y0: 420, y1: 1000, draw(g, R) { K.water(g, 0, R.L, 520, 1000, '#7b989a', '#16343f'); for (let i = 0; i < 60; i++) { const y = 540 + (i * 47 % 340), x = i * 173 % R.L; K.stroke(g, 'rgba(230,240,236,.28)', 2 + (y - 540) * .008, `M${x} ${y}q${20 + (y - 540) * .1} -${6 + (y - 540) * .02} ${40 + (y - 540) * .2} 0`); } }, live(g, t) { K.platform(g, 520, 560, .3, t); K.steamer(g, 1010, 548, .3, t, { hull: '#c33a22' }); } },
      { p: .55, y0: 660, y1: 1000, draw(g, R) { K.path(g, '#2f5a66', 'M0 760' + Array.from({ length: Math.ceil(R.L / 90) + 1 }, (_, i) => `q45 -${26 + i % 3 * 10} 90 0`).join('') + `V1000H0Z`); K.path(g, '#24495650'.slice(0, 7), 'M-40 810' + Array.from({ length: Math.ceil(R.L / 120) + 2 }, (_, i) => `q60 -${30 + i % 4 * 8} 120 0`).join('') + 'V1000H-40Z'); } },
      { p: 1, y0: 40, y1: 1000, draw(g, R) {
        for (const x of [260, 740, 1220, 1690]) if (R.has(x, 90)) { K.path(g, '#a9b2b3', `M${x - 58} 640L${x + 58} 640L${x + 74} 1000L${x - 74} 1000Z`); K.path(g, '#7f8b8f', `M${x + 14} 640L${x + 58} 640L${x + 74} 1000L${x + 26} 1000Z`); for (let i = 0; i < 6; i++) K.rect(g, 'rgba(40,54,60,.14)', x - 70, 690 + i * 52, 140, 3); }
        /* moduly */
        if (R.has(560, 200)) { K.rect(g, '#f1f3f1', 430, 330, 250, 232); K.rect(g, '#cbd3d3', 640, 330, 40, 232); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) K.rect(g, '#2c4358', 450 + i * 31, 350 + j * 50, 19, 24); K.rect(g, '#e2701e', 430, 318, 250, 14); K.text(g, 'TROLL A', 552, 314, 20, '#eef2f0', { w: 900 }); }
        if (R.has(1060, 260)) { K.rect(g, '#dba12a', 860, 420, 380, 142); K.rect(g, '#b07a10', 1190, 420, 50, 142); for (let i = 0; i < 9; i++) K.stroke(g, '#8c5f0c', 5, `M${868 + i * 41} 556L${900 + i * 41} 426`); K.stroke(g, '#c33a22', 9, 'M930 420L1010 96L1066 96L1146 420'); K.stroke(g, '#c33a22', 4, 'M944 366L1132 366M962 294L1114 294M978 226L1098 226M996 158L1080 158M944 366L1114 294L978 226L1080 158M1132 366L962 294L1098 226L996 158'); K.rect(g, '#46545f', 1000, 84, 76, 14); }
        if (R.has(800, 90)) for (let i = 0; i < 4; i++) K.stroke(g, ['#c9ced0', '#e2701e', '#c9ced0', '#5f8f9c'][i], 12, `M690 ${440 + i * 26}H${770 + i * 14}Q${790 + i * 14} ${440 + i * 26} ${790 + i * 14} ${462 + i * 26}V562`);
        for (const x of [1290, 1342]) if (R.has(x, 60)) K.wellhead(g, x, 562, 1.05);
        if (R.has(1470, 130)) { /* záchranný člun */ K.stroke(g, '#46545f', 9, 'M1400 562V470M1542 562V470'); K.rect(g, '#46545f', 1392, 466, 158, 10); K.path(g, '#f0641e', 'M1398 520C1396 494 1420 484 1450 484H1500C1530 484 1548 500 1546 520C1540 540 1410 542 1398 520Z'); K.path(g, '#c84c10', 'M1398 520C1410 542 1540 540 1546 520L1546 514H1398Z'); for (let i = 0; i < 4; i++) K.circ(g, '#22313c', 1434 + i * 26, 502, 6); }
        if (R.has(1730, 200)) { K.rect(g, '#5b6a75', 1716, 300, 26, 262); K.rect(g, '#e0a21c', 1700, 270, 58, 44); K.stroke(g, '#e0a21c', 12, 'M1716 286L1890 130'); K.stroke(g, '#b07a10', 3, 'M1730 262L1890 130M1750 300L1890 130'); }
        /* heliport */ if (R.has(180, 230)) { K.rect(g, '#46545f', 60, 528, 240, 34); K.ell(g, '#5f7a52', 180, 528, 150, 13); K.ell(g, '#ffffff', 180, 528, 92, 7); K.ell(g, '#5f7a52', 180, 528, 82, 5.6); K.text(g, 'H', 180, 534, 17, '#ffffff', { w: 900 }); }
        /* paluba */ K.rect(g, '#6c7a82', 0, 556, 1900, 26); K.rect(g, '#aeb9bd', 0, 556, 1900, 5); K.rect(g, '#e0a21c', 0, 582, 1900, 12); for (let i = 0; i < 64; i++) { const x = i * 30; if (R.has(x, 40)) { K.rect(g, 'rgba(20,30,36,.22)', x, 562, 3, 18); K.stroke(g, '#4f5d66', 7, `M${x} 594L${x + 30} 654M${x + 30} 594L${x} 654`); } } K.rect(g, '#3f4c54', 0, 650, 1900, 14);
        for (let x = 330; x < 1900; x += 74) if (R.has(x, 10)) K.rect(g, '#eab433', x, 506, 5, 52); K.rect(g, '#eab433', 330, 504, 1570, 5); K.rect(g, '#eab433', 330, 528, 1570, 4); } }
    ],
    live(g, t) { K.heli(g, 180, 500, 1.5, t * .14, 1); for (let i = 0; i < 4; i++) K.gull(g, 700 + i * 330 + Math.sin(t * .4 + i) * 90, 190 + i % 3 * 50 + Math.sin(t + i) * 20, 1, t + i); osoba(g, 1610, 558, .97, { skin: '#c98d66', hair: '#2b211b', hs: 'short', beard: '#2b211b', bs: 'stubble', hat: 'hard', hc: '#e9c52f', top: 'overall', c1: '#1f4a63', c2: '#e2701e', c3: '#163a4f', boots: '#23262b', prop: 'papers', seed: .1 }, t); },
    over(g, t) { g.fillStyle = 'rgba(24,62,74,.94)'; g.beginPath(); g.moveTo(-60, 1000); for (let x = -60; x <= 1960; x += 40) g.lineTo(x, 832 + Math.sin(x * .011 + t * 1.1) * 13 + Math.sin(x * .023 - t * .8) * 6); g.lineTo(1960, 1000); g.fill(); for (let i = 0; i < 16; i++) { const x = (i * 127 + t * 22) % 1960 - 20; K.ell(g, 'rgba(232,242,240,.5)', x, 838 + Math.sin(x * .011 + t * 1.1) * 13, 30, 3); } },
    screen(g, t) { K.rain(g, N.view.w, N.view.h, t, 46, 'rgba(226,238,240,.4)'); },
    intro: `*: Severní moře, plynová plošina Troll A. Prší z boku a paluba hučí.
T: Příjemné odpoledne.
S: Říká bůh hromu.`,
    items: [
      Object.assign({ t: 'npc', id: 'marit', x: 790, req: 1, again: 1, face: -1 }, marit, {
        intro: `X: Vítejte na palubě. Kladivo a sekeru prosím zajistit, padající nářadí je tu velký průšvih.
T: To naše se vrací samo.
X: Do formuláře napíšu „zvláštní případ“.`,
        topics: [
          { id: 'velikost', q: 'Jak velká je tahle stavba?', s: `X: Na výšku 472 metrů. Stojíme na čtyřech betonových nohách a většina z nich je pod hladinou.
X: V květnu 1995 ji remorkéry celý týden táhly z fjordu na místo. Nic vyššího lidé nikdy nepřesunuli.
T: My jsme jednou málem přestěhovali Yggdrasil.
S: Málem je v té větě hodně důležité slovo.`, den: ['Troll A', 'Betonová plynová plošina je vysoká 472 metrů. V květnu 1995 ji remorkéry odtáhly z fjordu asi 200 km daleko. Je to nejvyšší stavba, jakou kdy lidé přesunuli.', ['trollE', 'trollW']] },
          { id: 'prace', q: 'Jak se tu pracuje?', s: `X: Dva týdny, dvanáct hodin denně. Pak mám čtyři týdny volna.
S: S tím by se dalo žít.
X: Vybojovaly to odbory. V Norsku je v nich zhruba polovina zaměstnanců a firmy s nimi počítají.
X: První den doma mě vždycky zaskočí ticho. A že si musím sama uvařit.`, den: ['Práce na moři', 'Na norských plošinách se běžně střídají dva týdny dvanáctihodinových směn a čtyři týdny volna. Ujednaly to odbory, v nichž je asi polovina norských zaměstnanců.', ['smenN', 'smenE', 'odbory']] },
          { id: 'klima', q: 'Jde ropa dohromady s elektromobily?', s: `X: Doma jezdíme na proud z vody a ropu s plynem prodáváme do světa. Je to skoro polovina vývozu.
S: To zní trochu pokrytecky.
X: Říká to i spousta Norů. Jedni chtějí nová ložiska zastavit. Druzí připomínají, že skoro třetina plynu dováženého do Evropské unie teče odsud.
X: Mně plyn zaplatil dům a dcera chodí na demonstrace proti němu. Večeříme spolu každý den, kdy jsem doma.`, den: ['Norský ropný rozpor', 'Ropa a plyn tvořily v roce 2025 zhruba 21 % HDP, 48 % vývozu a 32 % příjmů státu. Norsko dodávalo asi 30 % plynu dováženého do EU, přitom 96 % nových aut doma bylo elektrických. O nová ložiska se vedou ostré spory.', ['podil', 'vyvoz', 'plyn', 'evN']] }
        ],
        outro: `X: Vrtulník letí za chvíli. U záchranných člunů je ale ještě jedna věc, kterou by měl znát každý, kdo sem vkročí.` }),
      { t: 'info', id: 'kielland', x: 1470, again: 1, title: 'Alexander L. Kielland', label: 'U záchranných člunů', kicker: '27. března 1980', req: 1, top: 216, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#6f858c', '#c9ccc4'); g.fillRect(0, 0, w, h); K.water(g, 0, w, 118, h, '#7f979c', '#2b4751'); K.glint(g, 0, w, 126, 210, 2, 'rgba(255,255,255,.4)', 22, 5); K.ell(g, 'rgba(20,40,48,.35)', 320, 172, 74, 12); g.lineWidth = 15; g.strokeStyle = '#3f6a4c'; g.beginPath(); g.ellipse(320, 164, 58, 15, 0, 0, Math.PI * 2); g.stroke(); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; K.circ(g, i % 3 ? '#f4f3ee' : '#b9323a', 320 + Math.cos(a) * 58, 163 + Math.sin(a) * 15, 5.5); } },
        text: 'Plošina Alexander L. Kielland sloužila jako ubytovna pro pracovníky pole Ekofisk. V bouři 27. března 1980 se jí kvůli únavové trhlině ve svaru utrhla jedna z pěti noh a krátce nato se převrátila. Zahynulo **123 lidí**. Je to nejhorší nehoda v dějinách norského ropného průmyslu.\n\nPo ní se změnila pravidla pro stavbu plošin, záchranné čluny i výcvik. Přeživší a pozůstalí se dlouhá léta domáhali, aby stát uznal svůj díl odpovědnosti. V červnu 2025 pro ně parlament schválil odškodnění.',
        den: ['Neštěstí Alexander L. Kielland', 'Ubytovací plošina se 27. března 1980 převrátila kvůli únavové trhlině ve svaru, zahynulo 123 lidí. Změnila se bezpečnostní pravidla, v červnu 2025 parlament schválil odškodnění.', ['kielH', 'kielJ', 'kielW']] },
      { t: 'pero', id: 'koncert', x: 1080, y: 325, title: 'Koncert pod mořem', text: 'V říjnu 2006 zazpívala Katie Melua pracovníkům Trollu A dole v noze plošiny, 303 metrů pod hladinou. Guinnessova kniha to vede jako nejhlubší koncert pod mořem.', zdroje: ['melG', 'melN'] },
      { t: 'exit', id: 'dal', x: 1810, to: 'fond', label: 'Do Osla, za penězi' }
    ]
  };

  /* ---------- kancelář fondu ---------- */
  const G3 = [[0, 560], [1900, 560]], ZED = '#e6e0d3';
  const roky = Array.from({ length: 28 }, (_, i) => 1998 + i), hodnoty = [172, 222, 386, 614, 609, 845, 1016, 1399, 1784, 2019, 2275, 2640, 3077, 3312, 3816, 5038, 6431, 7475, 7510, 8488, 8256, 10088, 10914, 12340, 12429, 15765, 19742, 21268];
  N.scenes.fond = {
    w: 1900, title: 'Kancelář fondu v Oslu', start: 120, mood: 'mesto', floor: 'drevo', ground: G3, sky: [[0, ZED], [1, ZED]],
    layers: [
      { p: .3, y0: 128, y1: 442, draw(g, R) { g.save(); g.beginPath(); g.rect(0, 130, R.L, 310); g.clip(); g.fillStyle = K.vg(g, 130, 400, '#8fb9cc', '#f0dcb8'); g.fillRect(0, 130, R.L, 310); K.hills(g, { L: R.L, seed: 6, y: 376, h: 60, w: 520, col: '#7f9f97', haze: '#d9cfae' }); K.water(g, 0, R.L, 392, 446, '#8fb8c0', '#4f8494'); K.barcode(g, 330, 396, .56); K.opera(g, 760, 404, .42); K.munch(g, 1010, 398, .42); K.barcode(g, 1260, 396, .5); g.restore(); } },
      { p: 1, y0: 96, y1: 900, draw(g, R) {
        const rec = (x0, x1) => { K.rect(g, '#f6f3ea', x0 - 12, 118, x1 - x0 + 24, 12); K.rect(g, '#b99a6b', x0 - 18, 438, x1 - x0 + 36, 12); const n = Math.round((x1 - x0) / 150); for (let i = 0; i <= n; i++) K.rect(g, '#f6f3ea', x0 + (x1 - x0) * i / n - 6, 128, 12, 312); };
        K.rect(g, ZED, 0, 128, 60, 314); K.rect(g, ZED, 720, 128, 520, 314); K.rect(g, ZED, 1840, 128, 60, 314); rec(60, 720); rec(1240, 1840);
        /* velká obrazovka */ if (R.has(980, 260)) { K.rr(g, '#142a38', 770, 160, 420, 246, 8); K.rr(g, '#1d3a4c', 782, 172, 396, 222, 4); for (let i = 0; i < 4; i++) K.rect(g, 'rgba(200,226,236,.14)', 800, 214 + i * 42, 360, 2); g.lineJoin = 'round'; K.stroke(g, '#f0a14a', 5, 'M804 372L850 366L894 360L930 346L966 350L1004 330L1040 312L1072 296L1104 262L1130 222L1156 200'); K.circ(g, '#f0a14a', 1156, 200, 7); K.text(g, 'HODNOTA FONDU', 868, 200, 15, '#cfe3ea', { w: 700 }); }
        /* stoly, lampy, křesla */ for (const x of [300, 1420]) if (R.has(x, 200)) { K.rect(g, '#c6a274', x - 120, 486, 240, 12); K.rect(g, '#a4804f', x + 40, 486, 80, 12); for (const q of [-104, 92]) K.poly(g, '#8a6a42', [x + q, 498, x + q + 12, 498, x + q + (q < 0 ? -4 : 16), 562, x + q + (q < 0 ? -12 : 8), 562]); K.lampdesk(g, x - 74, 488, .8); K.rr(g, '#22313c', x - 6, 424, 86, 54, 4); K.rect(g, '#3f7f92', x - 1, 429, 76, 44); K.rect(g, '#22313c', x + 32, 478, 10, 8); K.stroke(g, '#dff1ee', 2.4, `M${x + 4} 464L${x + 22} 450L${x + 38} 456L${x + 66} 436`); K.rr(g, '#d9691f', x + 128, 470, 14, 54, 6); K.rr(g, '#d9691f', x + 88, 518, 54, 12, 6); K.rect(g, '#8a6a42', x + 96, 530, 6, 32); K.rect(g, '#8a6a42', x + 130, 530, 6, 32); }
        /* regál a květiny */ if (R.has(1130, 90)) { K.rect(g, '#b99a6b', 1060, 452, 150, 110); K.rect(g, '#8f7246', 1068, 460, 134, 44); K.rect(g, '#8f7246', 1068, 512, 134, 44); for (let i = 0; i < 14; i++) K.rect(g, ['#24576a', '#d9691f', '#e9e4d6', '#5f8f7a'][i * 3 % 4], 1072 + (i % 7) * 18, i < 7 ? 466 : 518, 14, 38); } for (const x of [736, 1246]) if (R.has(x, 70)) { K.poly(g, '#f4f1e8', [x - 20, 520, x + 20, 520, x + 15, 562, x - 15, 562]); for (const [a, b] of [[-34, -76], [-16, -104], [6, -112], [26, -90], [38, -58]]) K.path(g, a < 0 ? '#4f8a63' : '#3b7350', `M${x} 522Q${x + a * .2} ${522 + b * .6} ${x + a} ${522 + b}Q${x + a * .9 + 12} ${522 + b * .5} ${x + 4} 522Z`); }
        K.rect(g, '#d2b283', 0, 556, 1900, 344); K.rect(g, '#efe9dc', 0, 546, 1900, 12); for (let j = 0; j < 8; j++) { const y = 574 + j * (14 + j * 5); K.rect(g, 'rgba(96,66,28,.18)', 0, y, 1900, 2.5); for (let i = 0; i < 16; i++) { const x = (i * 137 + j * 61) % 1900; if (R.has(x, 10)) K.rect(g, 'rgba(96,66,28,.18)', x, y, 2.5, 14 + j * 6); } } } }
    ],
    live(g, t) { osoba(g, 1560, 560, .98, { skin: '#a56b46', hair: '#1d1714', hs: 'curly', top: 'sweater', c1: '#5f8f7a', c2: '#efe9da', c3: '#2f3a45', boots: '#2b2320', prop: 'coffee', seed: .4 }, t); },
    intro: `*: Oslo, centrální banka. Odsud se spravuje největší státní fond na světě.
S: Čekala jsem trezor.
T: Já draka. Na velkém pokladu vždycky leží drak.`,
    items: [
      Object.assign({ t: 'npc', id: 'ingvild', x: 560, req: 1, again: 1, face: -1 }, ingvild, {
        intro: `X: Drak tu není, jen tabulky. Ale umějí být podobně nepříjemné.`,
        topics: [
          { id: 'kolik', q: 'Kolik peněz tu spravujete?', s: `X: Na konci září 2026 to bylo 22 bilionů norských korun. Na každého obyvatele vychází asi 3,9 milionu.
T: Kde si o ně můžou říct?
X: Nikde. Patří i lidem, kteří se ještě nenarodili.
X: Máme podíly zhruba v sedmi tisících firem. Dohromady asi 1,5 procenta všech akcií, se kterými se na světě obchoduje.
S: Takže když si koupím telefon, kousek vydělá i Norsko.`, den: ['Ropný fond v číslech', 'K 30. září 2026 měl fond hodnotu 22 014 miliard norských korun, asi 3,9 milionu na obyvatele. Vlastní podíly zhruba v 7 200 firmách, kolem 1,5 % světových akcií.', ['fondQ', 'fondP', 'fondC']] },
          { id: 'proc', q: 'Proč ty peníze prostě neutratíte?', s: `X: Protože by nám zničily zbytek ekonomiky. Podražila by koruna i práce a firmy mimo ropu by nepřežily. Ekonomové tomu říkají holandská nemoc.
X: Proto fond investuje jen v zahraničí. A do rozpočtu smí jít zhruba jen to, co má dlouhodobě vydělat. Od roku 2001 to byla čtyři procenta ročně, dnes tři.
S: Berete ovoce a strom necháváte stát.
X: Přesně. Jen politici před volbami rádi navrhují i nějakou větev.`, den: ['Rozpočtové pravidlo', 'Do rozpočtu má z fondu dlouhodobě plynout jen jeho očekávaný reálný výnos: od roku 2001 4 % ročně, od rozpočtu na rok 2018 3 %. Fond investuje pouze mimo Norsko, aby nepřehřál domácí ekonomiku.', ['pravV', 'pravN', 'fondA']] },
          { id: 'etika', q: 'Kupujete akcie úplně všeho?', s: `X: Ne. Fond vyřadil třeba výrobce tabáku, velké uhelné firmy nebo výrobce některých zbraní.
X: Hodně se o to hádáme. Od listopadu 2025 platí prozatímní pravidla a politici hledají nová.
T: Jsou na seznamu i kouzelné sekery?
X: Zatím ne. Předám to dál.`, den: ['Etika fondu', 'Fond neinvestuje například do výrobců tabáku, velkých uhelných firem a některých zbraní. V listopadu 2025 Storting dosavadní pravidla pro vyřazování nahradil prozatímními a jedná se o nových.', ['etR', 'etP']] }
        ],
        outro: `X: Chcete si zkusit fond řídit? Tady na obrazovce je simulace. Kávu dostanete, až to nepokazíte.` }),
      { t: 'pero', id: 'vklad', x: 330, y: 320, title: 'První vklad', text: 'Zákon o fondu vznikl v roce 1990, první peníze přišly až 30. května 1996: necelé dvě miliardy korun. V roce 2025 fond tolik vydělal v průměru za sedm hodin.', zdroje: ['fondZ', 'fondB', 'fond25'] },
      { t: 'pero', id: 'milionari', x: 1330, y: 320, title: 'Pět milionů milionářů', text: 'V lednu 2014 dosáhl fond milionu korun na každého obyvatele. Noviny psaly, že milionářem je teď každý Nor. Teoreticky, protože vybrat si ty peníze nemohl nikdo.', zdroje: ['milL', 'milM'] },
      { t: 'hra', id: 'simulace', x: 860, game: 'fond', need: ['ingvild'], hide: 1, req: 1, label: 'Řídit ropný fond', name: 'velkou obrazovku', top: 210, opt: {}, den: ['Simulace fondu', 'Model od roku 1996 ukazuje, jak spolu souvisí podíl akcií, roční čerpání a hodnota fondu. Výnosy v něm jsou modelové. Skutečné Norsko v krizi 2008 a 2009 akcie dokupovalo a jejich podíl zvýšilo ze 40 na 60 %.', ['pravV', 'rada19']], after: `X: Třicet let za pět minut. V kanceláři to trvalo o něco déle.` },
      { t: 'ukol', id: 'graf', x: 1040, need: ['simulace'], hide: 1, req: 1, label: 'Skutečné hodnoty fondu', name: 'skutečná čísla', top: 210, den: ['Jak fond rostl', 'Na konci roku 1998 měl fond 172 miliard NOK, na konci roku 2025 už 21 268 miliard. Rok 2008 přinesl výnos −23,3 %, rok 2009 +25,6 %. Průměrný roční výnos od roku 1998 je kolem 6,9 %.', ['rada19', 'rada25', 'radaS']],
        async run() { await N.ui.card({ title: 'Od dvou miliard k jednadvaceti bilionům', kicker: 'Skutečné hodnoty fondu', text: 'Fond začal v roce 1996 s necelými dvěma miliardami. Nejhorší byl rok **2008** s výnosem −23,3 %. Hodnota fondu ale i tehdy vzrostla, protože přitékaly nové peníze z ropy a oslabila koruna. Rok **2009** pak přinesl 25,6 %. V průměru fond od roku 1998 vydělává kolem 6,9 % ročně.', sources: ['rada19', 'rada25', 'radaS'], node: N.ui.chart({ title: 'Hodnota fondu na konci roku,', sub: 'tisíce miliard norských korun', x: roky, xticks: [1998, 2004, 2010, 2016, 2025], ticks: [0, 5, 10, 15, 20], max: 22.5, h: 230, fmt: v => N.num(v, v % 1 ? 1 : 0), series: [{ n: 'Fond', c: '#2450a8', v: hodnoty.map(v => Math.round(v / 100) / 10) }] }) }); } },
      { t: 'kruh', id: 'kruh', x: 1610, need: ['graf'], req: 1, label: 'Muninnova zkouška', name: 'Muninnova zkouška', title: 'Muninn se ptá na peníze', top: 210,
        before: `M: Poklad bez draka. Pořád si na to zvykám. Zkoušíme?`,
        otazky: [
          ['Proč Phillips v roce 1969 vrtal ještě jednou?', ['Předepisovala mu to licence', 'Přikázal to král', 'Geologové si byli jistí nálezem', 'Spletl si souřadnice'], 'Firma chtěla skončit, ale bez posledního vrtu by musela platit. Tak se našel Ekofisk.'],
          ['Co stojí v prvním z deseti ropných přikázání?', ['Dohled a kontrolu nad těžbou má stát', 'Ropa se nesmí vyvážet', 'Těžit smějí jen norské firmy', 'Zisk se dělí mezi těžaře'], 'Storting je schválil 14. června 1971. O rok později vznikl Statoil a ropný direktorát.'],
          ['Kolik procent zisku z těžby odvádějí firmy na daních?', ['78 %', '22 %', '50 %', '95 %'], 'Běžných 22 % a k tomu zvláštní ropná daň, dohromady 78 %.'],
          ['Kolik smí podle pravidla ročně jít z fondu do rozpočtu?', ['Zhruba 3 % jeho hodnoty', 'Zhruba 10 % jeho hodnoty', 'Celý zisk z ropy', 'Nic'], 'Od roku 2001 platila 4 %, od rozpočtu na rok 2018 platí 3 %.'],
          ['Proč fond kupuje akcie jen v zahraničí?', ['Aby nepřehřál domácí ekonomiku', 'Norsko nemá burzu', 'Zakazuje to Evropská unie', 'Norské firmy o peníze nestojí'], 'Peníze utracené doma by zdražily korunu i práci a poškodily firmy mimo ropu.'],
          ['Čím je výjimečná plošina Troll A?', ['Je to nejvyšší stavba, jakou lidé přesunuli', 'Je celá ze dřeva', 'Plave po celém Severním moři', 'Řídí ji jediný člověk'], 'Měří 472 metrů a v roce 1995 ji remorkéry táhly na místo celý týden.'],
          ['Z čeho žil Stavanger před ropou?', ['Z rybích konzerv', 'Z těžby stříbra', 'Z výroby lyží', 'Z pěstování jablek'], 'Kolem roku 1922 pracovala v konzervárnách asi polovina města.']
        ],
        after: `M: Strom, ovoce, tři procenta. Konečně pohádka, která končí státním rozpočtem.
M: Draka mi ale chybí.` },
      { t: 'exit', id: 'dal', x: 1790, label: 'K Bifröstu' }
    ]
  };

  N.chapters.ropa = {
    cover: ['plosina', 155], title: 'Poklad pod mořem', short: 'Ropa a fond', where: 'Stavanger, plošina Troll A a Oslo', min: 14, scenes: ['stavanger', 'plosina', 'fond'], colors: ['#37606b', '#e3a35f'],
    about: 'Jak Norsko našlo ropu, kdo napsal pravidla a proč peníze neutratilo.',
    sum: ['Ekofisk se našel na podzim 1969 při vrtu, který firma dělat nechtěla.', 'Od začátku platilo, že nad ropou má dohled stát. Ze zisku si bere 78 %.', 'Fond má hodnotu kolem 22 bilionů norských korun a investuje jen v zahraničí.', 'Rozpočet smí ročně použít zhruba tři procenta fondu, tedy to, co má dlouhodobě vydělat.', 'Ropa má i stinné stránky: neštěstí z roku 1980 a spor o klima.']
  };
})();
