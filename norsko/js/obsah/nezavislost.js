/* Kapitola 2: od moru k nezávislosti. Hanzovní Bergen, ústava v Eidsvollu a příjezd krále v roce 1905. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  N.src({
    mor: ['Wikipedie: černá smrt v Norsku', 'https://en.wikipedia.org/wiki/Black_Death_in_Norway'],
    morLN: ['Life in Norway: příběh moru v Norsku', 'https://www.lifeinnorway.net/black-death-in-norway'],
    kalmar: ['Medievalists.net: Kalmarská unie', 'https://www.medievalists.net/2021/01/medieval-scandinavia-kalmar-union/'],
    pustina: ['Wikipedie: opuštěné dvory', 'https://en.wikipedia.com/wiki/Deserted_farm'],
    odegaard: ['Geneanet: původ příjmení Ødegaard', 'https://en.geneanet.org/surnames/Odegaard'],
    bryggenRA: ['Norský památkový úřad: Bryggen', 'https://riksantikvaren.no/en/world-heritage/bryggen-in-bergen/'],
    bryggenW: ['Wikipedie: Bryggen', 'https://en.wikipedia.org/wiki/Bryggen'],
    hanza: ['Hanse.org: hanzovní kontory', 'https://hanse.org/en/the-medieval-hanseatic-league/die-kontore'],
    mundus: ['Mundus Maris: hanzovní Bergen', 'https://www.mundusmaris.org/?p=3299'],
    hanzaVN: ['Visit Norway: Hanzovní muzeum a Schøtstuene', 'https://www.visitnorway.com/listings/the-hanseatic-museum-and-sch%C3%B8tstuene-museum-vest/2583/'],
    hanzaHN: ['The Hidden North: hanza v Bergenu', 'https://thehiddennorth.com/the-hanseatic-league-bergen/'],
    destK: ['Kringom: Bergen, město deště', 'https://kringom.no/en/midthordland/bergen/bergen-rain-city'],
    destL: ['Life in Norway: počasí v Bergenu', 'https://www.lifeinnorway.net/bergen-weather/'],
    parDK: ['Store norske leksikon: Norgesparagrafen 1536', 'https://snl.no/Norgesparagrafen'],
    dansko: ['Store norske leksikon: dánské období', 'https://snl.no/dansketiden'],
    osloJm: ['Wikipedie: dějiny jména Oslo', 'https://en.wikipedia.org/wiki/History_of_Oslo%27s_name'],
    kristiania: ['Store norske leksikon: Kristiania', 'https://snl.no/Kristiania'],
    stave: ['World History Encyclopedia: sloupové kostely', 'https://www.worldhistory.org/article/1609/stave-churches-norways-national-treasures/'],
    urnes: ['Fortidsminneforeningen: kostel v Urnes', 'https://fortidsminneforeningen.no/en/museum/urnes-stave-church'],
    borgund: ['Wikipedie: kostel v Borgundu', 'https://en.wikipedia.org/wiki/Borgund_Stave_Church'],
    kiel: ['Wikipedie: Kielský mír', 'https://wikiwand.com/en/Treaty_of_Kiel'],
    e1814: ['Eidsvoll 1814: příběh roku 1814', 'https://eidsvoll1814.no/en/the-story-of-1814-in-123'],
    snl1814: ['Store norske leksikon: shromáždění v Eidsvollu', 'https://snl.no/Riksforsamlingen_p%C3%A5_Eidsvoll_1814'],
    valgkirke: ['Wikipedie: volební kostely 1814', 'https://en.wikipedia.org/wiki/Election_church'],
    ustava: ['Storting: brožura o ústavě (anglicky)', 'https://www.stortinget.no/globalassets/pdf/grunnlovsjubileet/brosjyre-engelsk.pdf'],
    vester: ['Vesterheim: zázračný rok 1814', 'https://issuu.com/vesterheim/docs/vol_11_no_2_-_1814_mir_year'],
    ustavaW: ['Wikipedie: norská ústava', 'https://EN.wikipedia.com/wiki/Constitution_of_Norway'],
    zidP: ['Store norske leksikon: paragraf o Židech', 'https://snl.no/J%C3%B8deparagrafen'],
    zidS: ['Storting: Wergeland a paragraf o Židech', 'https://stortinget.no/no/Stortinget-og-demokratiet/Grunnloven/grunnloven-18142014/wergeland-og-stortinget/wergeland-og-jodeparagrafen/'],
    moss: ['Wikipedie: konvence v Mossu', 'https://en.wikipedia.org/wiki/Convention_of_Moss'],
    valka14: ['Wikipedie: švédsko-norská válka 1814', 'https://www.Wikipedia.org/wiki/Swedish-Norwegian_War'],
    dovre: ['Lokalhistoriewiki: Enige og tro inntil Dovre faller', 'https://lokalhistoriewiki.no/wiki/Enige_og_tro_inntil_Dovre_faller'],
    karlj: ['Oslo byleksikon: Karl Johans gate', 'https://oslobyleksikon.no/side/Karl_Johans_gate_(English)'],
    bernad: ['Wikipedie: Karel XIV. Jan', 'https://en.wikipedia.org/wiki/Charles_XIV_John'],
    nynSSB: ['Statistický úřad: kolik dětí má nynorsk', 'https://www.ssb.no/utdanning/grunnskoler/artikler/kor-mange-har-nynorsk-som-hovudmal-i-noreg'],
    nynSR: ['Norská jazyková rada: nynorsk', 'https://www.sprakradet.no/Vi-og-vart/Om-oss/English-and-other-languages/English/Nynorsk_in_Norway/'],
    r1905: ['Store norske leksikon: rozpad unie 1905', 'https://snl.no/Unionsoppl%C3%B8sningen_i_1905'],
    ref1905: ['Wikipedie: referendum o unii 1905', 'https://en.wikipedia.org/wiki/1905_Norwegian_union_dissolution_referendum'],
    zeny05: ['Storting: podpisová akce žen 1905', 'https://www.stortinget.no/no/Stortinget-og-demokratiet/Historikk/kvinnestemmerett/underskriftsaksjonen1905/'],
    zeny05S: ['Store norske leksikon: podpisy žen 1905', 'https://snl.no/Kvinnenes_underskriftskampanje_i_1905'],
    rogstad: ['Storting: Anna Rogstad, první poslankyně', 'https://stortinget.no/en/In-English/Members-of-the-Storting/women-in-the-storting/anna-rogstad--the-first-woman-in-the-storting/'],
    kral05: ['Královský dvůr: volba krále 1905', 'https://www.royalcourt.no/artikkel.html?tid=30094'],
    mon05: ['Wikipedie: referendum o monarchii 1905', 'https://en.wikipedia.org/wiki/1905_Norwegian_monarchy_referendum'],
    nanDip: ['Norský polární institut: Nansen diplomat', 'https://nettarkiv.npolar.no/www.nansenamundsen.no/en/nansen/diplomat.html'],
    sloop: ['Norský národní archiv: šalupa Restauration', 'https://www.arkivverket.no/en/stories-from-the-archives/the-sloop-restauration'],
    vysteh: ['FamilySearch: norské vystěhovalectví', 'https://www.familysearch.org/en/blog/norwegian-immigration'],
    ctvrt: ['Science Norway: čtvrtina Norů žila v USA', 'https://www.sciencenorway.no/history-usa/at-one-point-a-quarter-of-all-norwegians-lived-in-the-usa-these-sailors-marked-the-beginning-of-mass-emigration/2294790'],
    nanNob: ['Nobelova cena: Fridtjof Nansen', 'https://www.nobelprize.org/nobel_prizes/peace/laureates/1922/nansen-article.html'],
    nanPas: ['Wikipedie: Nansenův pas', 'https://en.wikipedia.org/wiki/Nansen_passport'],
    gjoa: ['Royal Museums Greenwich: Severozápadní průjezd', 'https://www.rmg.co.uk/stories/maritime-history/roald-amundsen-north-west-passage-expedition-1903-06'],
    amund: ['Store norske leksikon: Roald Amundsen', 'https://snl.no/Roald_Amundsen'],
    norgeW: ['Wikipedie: původ jména Norsko', 'https://en.wikipedia.org/wiki/Etymology_of_Norway'],
    norgeS: ['Store norske leksikon: jméno Norge', 'https://snl.no/Norge_og_Noreg_-_etymologi']
  });

  const hinrich = { name: 'Hinrich', role: 'kupec z Lübecku, rok 1700', bg: '#8f4a2e', look: { skin: '#e8b48e', hair: '#6b4a2f', hs: 'long', beard: '#6b4a2f', bs: 'mustache', hat: 'brim', hc: '#2a2420', top: 'coat', c1: '#5a2f2a', c2: '#e8dcc0', c3: '#2f2a28', coat: 34, boots: '#241c18', prop: 'book', wide: 1.12, seed: .2 } };
  const jens = { name: 'Jens', role: 'úředník dánského krále, rok 1700', bg: '#3f5f7a', look: { skin: '#f0c8a6', hair: '#e4dfd2', hs: 'long', hat: 'brim', hc: '#1f2a3a', top: 'coat', c1: '#2f4a6b', c2: '#f4efe2', c3: '#d9d2c0', coat: 30, boots: '#1c1814', prop: 'papers', seed: .7 } };
  const peder = { name: 'Peder', role: 'sedlák a poslanec, květen 1814', bg: '#6f7d3c', look: { skin: '#e0a880', hair: '#a8783f', hs: 'short', beard: '#a8783f', hat: 'brim', hc: '#3a3226', top: 'vest', c1: '#5d6b3a', c2: '#f1e9d6', c3: '#4b4234', boots: '#2c221a', wide: 1.08, seed: .45 } };
  const signe = { name: 'Signe', role: 'učitelka z Kristianie, rok 1905', bg: '#6a4a72', look: { skin: '#f1cbb0', hair: '#7a4a2a', hs: 'bun', fem: true, hat: 'brim', hc: '#3a2a44', top: 'coat', c1: '#54406a', c2: '#e9e2ef', c3: '#33283f', coat: 42, dress: -6, boots: '#241c22', prop: 'papers', seed: .15 } };
  const lars = { name: 'Lars', role: 'vystěhovalec, rok 1905', bg: '#4f6878', look: { skin: '#eebd98', hair: '#d9b05c', hs: 'short', hat: 'cap', hc: '#4a4238', top: 'jacket', c1: '#6b5a44', c2: '#d9cdb6', c3: '#3d3a38', boots: '#2a211c', seed: .55 } };
  const osoba = (g, x, y, s, look, t = 0) => { g.save(); g.translate(x, y); g.scale(Array.isArray(s) ? s[0] : s, Array.isArray(s) ? s[1] : s); N.person(g, look, { t }); g.restore(); };

  /* ---------- Bergen ---------- */
  /* jekt: severská nákladní loď s jednou plachtou */
  const jekt = (g, x, y, s, t) => K.at(g, x, y + Math.sin(t * 1.1) * 3, s, () => {
    K.rect(g, '#5b4027', -6, -352, 12, 320); K.line(g, 'rgba(50,40,30,.7)', 2, [-218, -78, 0, -346, 226, -98]);
    K.path(g, '#e6dcc2', 'M-104-306L104-306C114-236 114-170 100-104C44-90-44-90-100-104C-114-170-114-236-104-306Z'); K.path(g, '#c9bd9d', 'M44-306L104-306C114-236 114-170 100-104L52-96C66-160 64-236 44-306Z'); for (const q of [-62, -20, 22, 64]) K.line(g, 'rgba(90,75,50,.28)', 2, [q, -304, q * 1.06, -98]); K.rect(g, '#5b4027', -114, -314, 228, 9);
    K.path(g, '#7a5230', 'M-236-84C-216-24-152 22-60 32L84 32C172 24 218-24 240-106C196-72 124-58 40-56L-60-54C-134-56-196-68-236-84Z'); K.path(g, '#55371f', 'M-206-30C-176 8-124 26-60 32L84 32C156 26 198-4 222-52C170-18 96-8 20-8C-70-8-150-14-206-30Z');
    for (let i = 0; i < 6; i++) { K.ell(g, i % 2 ? '#cdbb8c' : '#bda872', -150 + i * 22, -66 - (i % 3) * 6, 19, 11, .1); K.line(g, '#8a7448', 2, [-150 + i * 22, -77 - (i % 3) * 6, -150 + i * 22, -55 - (i % 3) * 6]); }
  });
  /* svazek sušené tresky */
  const treska = (g, x, y, s) => K.at(g, x, y, s, () => { for (let i = 0; i < 5; i++) K.path(g, i % 2 ? '#d6c592' : '#c2ad74', `M${-26 + i * 12} 0C${-34 + i * 12}-26 ${-30 + i * 12}-52 ${-22 + i * 12}-66L${-16 + i * 12}-66C${-10 + i * 12}-48 ${-10 + i * 12}-22 ${-16 + i * 12} 0Z`); K.rect(g, '#7a5a34', -30, -40, 62, 5); });
  const G1 = [[0, 560], [3000, 560]];
  N.scenes.bergen = {
    w: 3000, title: 'Bergen, rok 1700', start: 150, mood: 'stare', floor: 'drevo', ground: G1,
    sky: [[0, '#7f97a3'], [.5, '#b4c3c6'], [1, '#d9dcd3']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.12, 150, 1.9], [.42, 110, 2.3], [.74, 170, 2], [.96, 120, 1.8]]) K.cloud(g, w * x, top + y, s, 'rgba(214,222,224,.85)', 'rgba(150,166,174,.8)'); },
    layers: [
      { p: .1, y0: 60, y1: 580, draw(g, R) { let x = -200, i = 0; while (x < R.L) { K.mountain(g, { x, y: 570, w: 760, h: 300 + (i * 71) % 110, seed: 23 + i, col: '#7a919b', haze: '#bccacc', ribs: 4, rough: .24 }); x += 470; i++; } } },
      { p: .3, y0: 220, y1: 600, draw(g, R) { K.hills(g, { L: R.L, seed: 5, y: 470, h: 130, w: 620, col: '#5b7f72', haze: '#93aaa3' }); K.scatter(8, 0, R.L, 44, (x, r) => { const h = 34 + r() * 34, y = 470 + r() * 70; K.spruce(g, x, y, h, r() > .5 ? '#47695e' : '#3f6157'); }); K.scatter(12, 60, R.L, 190, (x, r) => { const y = 520 + r() * 40, k = r(); K.house(g, x, y, 62 + r() * 24, 34, 24, { wall: k > .6 ? '#efe9dc' : k > .3 ? '#b5542f' : '#c9a04a', roof: '#6b4a3e', nx: 3, ww: 9, wh: 12 }); }); } },
      { p: 1, y0: -60, y1: 900, draw(g, R) {
        /* zaniklý dvůr nad městem a cesta k nábřeží */ if (R.has(330, 330)) { K.path(g, '#4f6f5c', 'M-40 566L-40 470C90 440 250 452 372 500C440 526 500 552 560 566Z'); K.path(g, '#6b8a68', 'M-40 474C90 440 250 452 372 500L366 508C240 462 90 452-40 484Z'); K.house(g, 150, 474, 148, 62, 52, { wall: '#7d7468', roof: '#5e6a4e', nx: 3, door: '#3a332c', glass: '#2a2f33', trim: '#8d8478', grass: 1 }); K.line(g, '#5a4c3c', 5, [138, 474, 128, 420]); K.birch(g, 360, 500, 190, '#8a9a5c', 1); K.birch(g, 96, 468, 150, '#8a9a5c', 1); K.fence(g, 300, 470, 546, '#6b5a48', 44); }
        /* řada domů */ for (let i = 0; i < 8; i++) { const x = 640 + i * 176; if (R.has(x + 88, 130)) K.at(g, x, 562, 1.44, () => K.bryggen(g, 0, 0, i, i % 3 === 1 ? 226 : 212)); }
        if (R.has(2300, 260)) { K.at(g, 2120, 562, 1.3, () => K.gable(g, 0, 0, 240, 128, 92, { wall: '#7a5a3e', roof: '#4a3a34', trim: '#c9b48c', nx: 3, ny: 2, ww: 20, wh: 26, attic: 1, door: '#33261c', di: 1 })); K.rect(g, '#4a3a2c', 2130, 548, 292, 14); }
        /* voda a dřevěné molo */ K.rect(g, K.vg(g, 600, 900, '#4f717d', '#1c3643'), -60, 590, 3120, 330); K.pier(g, -60, 3060, 560, '#8d7253', 190); K.rect(g, 'rgba(255,255,255,.10)', -60, 560, 3120, 3);
        /* náklad na nábřeží */ if (R.has(700, 120)) { K.barrels(g, 700, 560, 1); K.crate(g, 762, 560, 52); } for (const x of [1066, 1112, 1158]) if (R.has(x, 60)) treska(g, x, 560, 1.05); if (R.has(1810, 160)) { for (let i = 0; i < 5; i++) K.path(g, i % 2 ? '#d9cba4' : '#c6b687', `M${1730 + i * 32} 560C${1722 + i * 32} 536 ${1730 + i * 32} 516 ${1744 + i * 32} 512C${1760 + i * 32} 516 ${1768 + i * 32} 538 ${1760 + i * 32} 560Z`); K.barrels(g, 1926, 560, .9); }
        if (R.has(2620, 160)) K.barrels(g, 2700, 560, 1.05);
        /* jeřáb */ if (R.has(2520, 200)) { K.rect(g, '#5a4128', 2512, 250, 20, 312); K.rect(g, '#3f2d1b', 2525, 250, 7, 312); K.line(g, '#5a4128', 13, [2520, 262, 2716, 214]); K.line(g, '#4a3520', 9, [2524, 380, 2638, 238]); K.circ(g, '#6b4e30', 2522, 480, 34); K.circ(g, '#3f2d1b', 2522, 480, 26); for (let i = 0; i < 4; i++) K.line(g, '#8a6a44', 5, [2522 + Math.cos(i * .785) * 40, 480 + Math.sin(i * .785) * 40, 2522 - Math.cos(i * .785) * 40, 480 - Math.sin(i * .785) * 40]); } } },
      { p: 1.34, y0: 660, y1: 900, draw(g, R) { K.scatter(5, 120, R.L, 720, (x) => { K.rect(g, '#3b2d22', x, 676, 26, 230); K.rect(g, '#2a2018', x + 17, 676, 9, 230); K.ell(g, '#4e3d2f', x + 13, 677, 13, 5); K.stroke(g, '#8a7450', 6, `M${x - 4} 726C${x + 8} 734 ${x + 20} 734 ${x + 30} 726M${x - 4} 738C${x + 8} 746 ${x + 20} 746 ${x + 30} 738`); }); } }
    ],
    step(sc, dt) { const z = sc.items.find(i => i.id === 'jerab'); sc.zved = N.clamp((sc.zved ?? (z.done ? 1 : 0)) + (sc.jede || z.done ? dt * .8 : 0), 0, 1); },
    live(g, t, sc) { const u = N.ease ? N.ease(sc.zved || 0) : sc.zved || 0, y = 530 - u * 190, x = 2704 + u * 4; jekt(g, 2870, 646, 1.05, t); K.line(g, '#2f2a24', 3, [2712, 216, x, y - 54]); K.crate(g, x - 34, y + 2, 66, '#a67c4a'); K.line(g, '#2f2a24', 2, [x - 32, y - 50, x, y - 76, x + 32, y - 50]); for (let i = 0; i < 4; i++) K.gull(g, 1900 + i * 210 + Math.sin(t * .4 + i) * 60, 230 + i * 22 + Math.sin(t * .8 + i * 2) * 16, .9, t + i); },
    over(g, t) { K.glint(g, 0, 3000, 690, 880, t, 'rgba(255,255,255,.26)', 46, 6); },
    screen(g, t) { K.rain(g, N.view.w, N.view.h, t, 90, 'rgba(236,244,247,.75)'); },
    intro: `*: Bergen, rok 1700. Prší, což je tu spíš zvyk než počasí.
S: Přeskočili jsme sedm set let. Vikingové zmizeli, vládne se z Kodaně a v přístavu obchodují Němci.
T: Chvíli je necháš o samotě a takhle to dopadne.`,
    items: [
      { t: 'info', id: 'mor', x: 330, again: 1, title: 'Loď z roku 1349', label: 'Opuštěný dvůr', kicker: 'Mor v Norsku', req: 1, top: 190, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#5d7282', '#c4c6c0'); g.fillRect(0, 0, w, h); K.mountain(g, { x: -60, y: 170, w: 420, h: 150, seed: 4, col: '#4a5f6d', haze: '#93a3a8', snow: .4 }); K.mountain(g, { x: 260, y: 170, w: 460, h: 130, seed: 8, col: '#4a5f6d', haze: '#93a3a8', snow: .4 }); K.rect(g, '#d7dcdb', 0, 164, w, 60); K.house(g, 130, 184, 150, 58, 48, { wall: '#6d645a', roof: '#dfe5e6', nx: 3, door: '#2c2722', glass: '#23282c', trim: '#80776c' }); K.house(g, 350, 178, 96, 40, 36, { wall: '#6d645a', roof: '#dfe5e6', nx: 2, glass: '#23282c', trim: '#80776c' }); K.birch(g, 500, 196, 130, '#888', 1); K.fence(g, 60, 560, 208, '#7a6c5c', 40); K.raven(g, 540, 90, .5, 1, 1, -1); },
        text: 'V roce 1349 dorazil do Norska mor. Podle tradičního výkladu ho přivezla **loď z Anglie**, která přistála v Bergenu. Do Osla se možná dostal jinou lodí ještě o pár týdnů dřív.\n\nZemřela nejméně polovina obyvatel, některé odhady mluví o **60 procentech**. Přesné číslo nikdo nezná a historici se o něm přou. Ze všech norských biskupů přežil jediný, zmizela velká část šlechty a po celé zemi zůstaly prázdné dvory. Počet lidí se na původní úroveň vrátil až v 17. století.',
        den: ['Mor 1349', 'Nákaza přišla po moři z Anglie a zabila nejméně polovinu obyvatel, podle některých odhadů až 60 %. Země přišla o velkou část elity, což usnadnilo pozdější vládu cizích králů.', ['mor', 'morLN']],
        after: `S: Tohle si Muninn pamatovat musí, i když nerad.
T: Teď už rozumím, proč tu tenkrát nezbyl skoro nikdo, kdo by zemi řídil.` },
      { t: 'pero', id: 'pustina', x: 560, y: 330, title: 'Pustý dvůr', text: 'Příjmení Ødegaard znamená pustý dvůr. Říkalo se tak statkům, které po moru zůstaly prázdné, a název jim vydržel, i když se do nich lidé zase nastěhovali. Dnes ho zná každý fotbalový fanoušek díky záložníkovi Martinu Ødegaardovi.', zdroje: ['odegaard', 'pustina'] },
      Object.assign({ t: 'npc', id: 'hinrich', x: 1240, req: 1, again: 1 }, hinrich, {
        intro: `X: Pozor na hlavu, nahoře visí treska.
T: Voní to tu výrazně.
X: To je vůně peněz, pane.`,
        topics: [
          { id: 'treska', q: 'Co tu vlastně obchodujete?', s: `X: Sušené tresky. Na severu je pověsí na tyče, vítr a mráz je vysuší na kost a pak vydrží roky.
X: My za ně vozíme žito, mouku, slad a pivo. Ryb má Norsko plné moře, ale chleba si pro všechny nevypěstuje.
S: Takže podmínky určuje ten, kdo má mouku.
X: Říkáme tomu výhodná poloha. Náš úřad, kontor, tu stojí od poloviny 14. století. Bývalo nás tu přes zimu na tisíc.
T: A Norové?
X: Norové loví.`, den: ['Hanza v Bergenu', 'Spolek severoněmeckých obchodních měst měl v Bergenu od poloviny 14. století do roku 1754 stálé zastoupení, kontor. Dovážel obilí a ovládal vývoz sušené tresky ze severu Norska.', ['bryggenRA', 'hanza', 'mundus']] },
          { id: 'muzi', q: 'Proč jsou tu samí muži?', s: `X: Pravidla kontoru. Kdo tu bydlí, nesmí se oženit. Učedníci přijíždějí ve čtrnácti a dřou šest let, než je pustíme ke zkoušce.
S: A co dělají v zimě po večerech?
X: Mrznou. V dřevěných domech se kvůli požárům nesmí topit ani svítit. Teplo je jen ve společných síních, kterým říkáme schøtstuene.
T: Celé město ze dřeva a oheň zakázaný. To zní rozumně.
X: Taky že ano. Nic se nám nemůže stát.
S: Thore, neříkej mu, co bude za dva roky.`, den: ['Život v kontoru', 'Obchodníci a učedníci museli zůstat svobodní. V dřevěných domech se netopilo, hřálo se a vařilo ve společných síních schøtstuene. Bryggen přesto v roce 1702 vyhořelo.', ['hanzaVN', 'mundus', 'hanzaHN']] },
          { id: 'domy', q: 'Vydrží ty domy?', s: `S: V roce 1702 celá čtvrť vyhoří. Postaví ji znovu na starém půdorysu, zase ze dřeva a zase nakřivo.
X: Nakřivo? Moje domy stojí rovně.
S: Dejte tomu tři sta let. Základy se propadají, ale stojí jich kolem šedesáti a od roku 1979 jsou na seznamu UNESCO.
T: Takže lidé budou platit za to, že se smějí projít tvým skladem.
X: Tomuhle já říkám obchod.`, den: ['Bryggen dnes', 'Domy z doby po požáru 1702 stojí na středověkém půdorysu. Zbývá jich asi šedesát, od roku 1979 patří na seznam světového dědictví UNESCO.', ['bryggenRA', 'bryggenW']] }
        ],
        outro: `X: Kdybyste neměli co dělat, vedle visí na jeřábu náklad pro Lübeck a nikdo na něj nestačí.` }),
      { t: 'pero', id: 'dest', x: 1560, y: 312, title: 'Dvě stě třicet dní deště', text: 'V Bergenu prší nebo sněží zhruba 230 dní v roce. Vlhký vzduch od Atlantiku narazí na hory kolem města a vyždímá se přímo nad přístavem. Rekord drží zima 2006 a 2007, kdy podle místních průvodců pršelo 85 dní v kuse.', zdroje: ['destK', 'destL'] },
      Object.assign({ t: 'npc', id: 'jens', x: 1840, req: 1, again: 1, face: -1 }, jens, {
        intro: `X: Jméno, původ a účel cesty.
T: Thor, Ásgard, hledám havrana.
X: Píšu „obchodník s drůbeží“.`,
        topics: [
          { id: 'kodan', q: 'Odkdy tu vládne Kodaň?', s: `X: V roce 1397 se v Kalmaru spojily tři severské koruny pod jedním panovníkem. Švédové odešli v roce 1523, Norsko zůstalo.
S: Zůstalo, nebo nemělo sílu odejít?
X: V roce 1536 král prohlásil, že Norsko už není samostatné království, a zrušil jeho říšskou radu. Od té doby sem posílá úředníky.
T: Rada zrušená, král v zahraničí a daně taky.
X: Ale listiny máte krásné. Všechny dánsky.`, den: ['Unie s Dánskem', 'Kalmarská unie spojila v roce 1397 Dánsko, Norsko a Švédsko. Švédsko odešlo v roce 1523, Norsko přišlo v letech 1536 až 1537 o vlastní radu a dalších skoro tři sta let ho řídila Kodaň.', ['kalmar', 'parDK', 'dansko']] },
          { id: 'christiania', q: 'Kam se podělo Oslo?', s: `X: Shořelo, v roce 1624. Král Kristián IV. nechal město postavit znovu, blíž k pevnosti Akershus, a pojmenoval ho Christiania.
S: Po sobě.
X: Po kom jiném?
S: Původní jméno se mu vrátí. Ale až na Nový rok 1925.
X: To si poznamenám. Do kolonky „nepravděpodobné“.`, den: ['Oslo, Christiania, Kristiania', 'Po požáru v roce 1624 dal Kristián IV. město přestavět a přejmenoval ho na Christiania, od roku 1877 se psalo i s K. Jméno Oslo se vrátilo 1. ledna 1925.', ['osloJm', 'kristiania']] }
        ],
        outro: `X: Razítko máte. Za drůbež se clo neplatí.` }),
      { t: 'ukol', id: 'jerab', x: 2470, who: 'both', need: ['hinrich'], hide: 1, req: 1, label: 'Otočit rumpálem', name: 'náklad na jeřábu', top: 330,
        async run(sc) { sc.jede = 1; for (let i = 0; i < 4; i++) { if (N.sfx) N.sfx.play('build'); await N.wait(330); }
          await N.ui.say(`X: Tohle obvykle točí šest učedníků. Nechcete tu zůstat? Strava, nocleh, celibát.
S: Jsme manželé.
X: To je ovšem překážka.`, Object.assign({ id: 'hinrich' }, hinrich)); N.ui.closeDlg(); } },
      { t: 'exit', id: 'dal', x: 2850, to: 'eidsvoll', label: 'Do vnitrozemí' }
    ]
  };

  /* ---------- Eidsvoll ---------- */
  const G2 = [[0, 560], [900, 552], [1150, 566], [1500, 566], [1720, 552], [3300, 552]];
  const gy2 = x => { for (let i = 1; i < G2.length; i++) if (x <= G2[i][0]) { const [a, b] = G2[i - 1], [c, d] = G2[i]; return b + (d - b) * (x - a) / (c - a); } return 552; };
  const poslanci = [{ skin: '#e8b48e', hair: '#7a5a3a', hs: 'short', hat: 'top', hc: '#22252c', top: 'coat', c1: '#2f3f5a', c2: '#f3efe4', c3: '#d8cfb8', coat: 30, boots: '#1c1a18' }, { skin: '#f0c8a6', hair: '#c9c4b8', hs: 'grey', old: 1, top: 'coat', c1: '#4a3f36', c2: '#f3efe4', c3: '#3a3834', coat: 34, boots: '#1c1a18', prop: 'papers' }, { skin: '#e3ad86', hair: '#3a2a20', hs: 'short', top: 'uniform', c1: '#a8322c', c2: '#e9d9a0', c3: '#f1ede2', boots: '#1c1a18' }, { skin: '#eebd98', hair: '#8a5a34', hs: 'short', beard: '#8a5a34', hat: 'brim', hc: '#3a3226', top: 'vest', c1: '#6b4a3a', c2: '#f1e9d6', c3: '#4b4234', boots: '#2c221a' }, { skin: '#e8b48e', hair: '#5a4030', hs: 'short', hat: 'top', hc: '#2c2a2e', top: 'coat', c1: '#4f5f3e', c2: '#f3efe4', c3: '#cfc6ae', coat: 30, boots: '#1c1a18' }];
  N.scenes.eidsvoll = {
    w: 3300, title: 'Eidsvoll, květen 1814', start: 140, mood: 'stare', floor: 'trava', ground: G2,
    sky: [[0, '#79b8dc'], [.5, '#c4e2ea'], [1, '#f3f0d8']],
    back(g) { const { w, top } = N.view; K.circ(g, K.rg(g, w * .22, 210, 230, 'rgba(255,250,224,.9)', 'rgba(255,250,224,0)'), w * .22, 210, 230); K.cloud(g, w * .62, top + 170, 1.5, 'rgba(255,255,255,.95)', 'rgba(214,232,240,.9)'); K.cloud(g, w * .9, top + 120, 1, 'rgba(255,255,255,.85)', 'rgba(220,236,242,.9)'); },
    layers: [
      { p: .1, y0: 200, y1: 590, draw(g, R) { let x = -240, i = 0; while (x < R.L) { K.mountain(g, { x, y: 580, w: 840, h: 190 + (i * 53) % 80, seed: 61 + i, col: '#8fb4bf', haze: '#cfe3df', ribs: 3, rough: .18, snow: .16 }); x += 520; i++; } } },
      { p: .32, y0: 360, y1: 620, draw(g, R) { K.hills(g, { L: R.L, seed: 14, y: 520, h: 90, w: 560, col: '#8fb878', haze: '#b9d3a8' }); K.scatter(21, 0, R.L, 38, (x, r) => { const y = 520 + r() * 60; K.spruce(g, x, y, 34 + r() * 34, r() > .5 ? '#6f9c74' : '#5f8d69'); }); } },
      { p: .62, y0: 400, y1: 700, draw(g, R) { K.hills(g, { L: R.L, seed: 32, y: 566, h: 50, w: 480, col: '#a3c56a', haze: '#7fa556' }); K.scatter(33, 0, R.L, 112, (x, r) => { const h = 90 + r() * 70, b = r(); if (b > .55) K.spruce(g, x, 580, h, '#4f8560'); else K.birch(g, x, 580, h, '#b4cf6a'); }); } },
      { p: 1, y0: -60, y1: 900, draw(g, R) {
        K.scatter(41, 0, 3300, 170, (x, r) => { const h = 200 + r() * 90, b = r(); if (R.has(x, 130) && !(x > 390 && x < 860) && !(x > 1760 && x < 3000)) { if (b > .5) K.spruce(g, x, gy2(x) + 2, h, '#3f7a57'); else K.birch(g, x, gy2(x) + 2, h, '#a6c65a'); } });
        if (R.has(620, 260)) { K.stave(g, 620, 558, 1.3); K.fence(g, 330, 420, 562, '#7a624a', 42); K.fence(g, 838, 930, 556, '#7a624a', 42); for (const [x, s] of [[372, .9], [880, 1], [924, .8]]) K.rock(g, x, 562, s * .7, '#8b9698', '#b4c39a'); }
        if (R.has(2360, 480)) { K.manor(g, 2360, 554, 1.5); K.path(g, '#e6dcc0', 'M2200 556L2520 556L2620 600L2090 600Z'); for (const x of [1890, 2830]) { K.rect(g, '#cfd3cc', x - 13, 470, 26, 88); K.rect(g, '#aeb4ae', x + 4, 470, 9, 88); K.rect(g, '#e7eae4', x - 18, 462, 36, 11); K.circ(g, '#dfe3dc', x, 452, 12); } for (let x = 1920; x < 2160; x += 46) K.bush(g, x, 558, 1.05, '#5f8f4a'); for (let x = 2590; x < 2810; x += 46) K.bush(g, x, 558, 1.05, '#5f8f4a'); }
        K.earth(g, G2, 3300, { a: '#8bb65a', b: '#557a3e', rim: '#b8d873', rw: 13 });
        /* cesta */ g.save(); g.beginPath(); g.moveTo(-40, 590); for (let x = 0; x <= 3340; x += 60) g.lineTo(x, gy2(x) + 26 + Math.sin(x * .006) * 5); for (let x = 3340; x >= -40; x -= 60) g.lineTo(x, gy2(x) + 58 + Math.sin(x * .005) * 7); g.closePath(); g.fillStyle = '#d6c79d'; g.fill(); g.restore();
        K.scatter(44, 0, 3300, 60, (x, r) => { const s = .7 + r() * .7, k = r() > .5; if (R.has(x, 30)) K.tuft(g, x, gy2(x) + 8, s, k ? '#b3d271' : '#6f9d4a'); }); K.scatter(47, 60, 3260, 92, (x, r) => { const c = ['#ffffff', '#f7d94c', '#8fb7e8', '#ffffff'][Math.floor(r() * 4)], y = gy2(x) + 72 + r() * 90; if (R.has(x, 20)) K.flower(g, x, y, c, 1.2); });
        if (R.has(1330, 260)) { K.path(g, '#6f9a4a', 'M1262 566L1398 566C1410 650 1470 760 1530 900L1150 900C1200 760 1250 650 1262 566Z'); K.path(g, K.vg(g, 566, 900, '#a9d6e2', '#4a92a8'), 'M1276 566L1384 566C1396 660 1450 770 1506 900L1174 900C1220 770 1264 660 1276 566Z'); for (const [x, y, q] of [[1300, 610, 30], [1340, 650, 44], [1290, 712, 38], [1392, 740, 46], [1262, 800, 54], [1370, 836, 60]]) K.rect(g, 'rgba(255,255,255,.55)', x, y, q, 3); for (const [x, y, q] of [[1262, 640, .5], [1424, 690, .6], [1212, 780, .7]]) K.rock(g, x, y, q, '#8b9698', '#b9c4a4'); for (const x of [1246, 1300, 1360, 1414]) K.rect(g, '#6a4c30', x - 4, 506, 8, 60); K.rect(g, '#7a5a3a', 1236, 508, 190, 7); K.rect(g, '#6a4c30', 1236, 532, 190, 5); K.rect(g, '#8d6a45', 1226, 560, 210, 12); K.rect(g, '#5a3f28', 1226, 572, 210, 7); }
        if (R.has(2960, 90)) { K.rect(g, '#7a5a3a', 2918, 498, 88, 8); K.rect(g, '#6a4c30', 2926, 506, 8, 50); K.rect(g, '#6a4c30', 2990, 506, 8, 50); K.poly(g, '#f6f0dc', [2930, 498, 2936, 470, 2992, 470, 2996, 498]); for (let i = 0; i < 4; i++) K.rect(g, '#8a8a86', 2942, 475 + i * 5, 40 - i * 5, 1.6); K.circ(g, '#b8322b', 2984, 492, 4.5); }
        poslanci.forEach((l, i) => { const x = [2120, 2196, 2520, 2588, 2652][i]; if (R.has(x, 60)) osoba(g, x, 556, [i % 2 ? -.94 : .94, .94], Object.assign({ seed: i * .2 }, l), i); }); } },
      { p: 1.36, y0: 640, y1: 900, draw(g, R) { K.scatter(9, 0, R.L * .78, 340, (x, r) => K.bush(g, x, 810, 2.6 + r(), '#4f7a3f')); } }
    ],
    live(g, t) { K.goat(g, 1120, 562, 1, t, 1); for (let i = 0; i < 3; i++) K.gull(g, 1500 + i * 60 + Math.sin(t * .3) * 200, 190 + i * 20, .7, t + i); },
    intro: `*: Vnitrozemí, květen 1814. Kostel u cesty stojí ve skutečnosti o pár údolí dál, poutníkům jsme ho přistrčili blíž.
T: Konečně jaro. A sucho.
S: A trochu nervózní jaro. V tom bílém domě píše sto dvanáct mužů ústavu země, která zatím oficiálně neexistuje.`,
    items: [
      { t: 'info', id: 'kostel', x: 620, again: 1, title: 'Sloupový kostel', label: 'Kostel u cesty', kicker: 'Stavby z 12. a 13. století', req: 1, top: 210, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#9cc7d8', '#f0ead0'); g.fillRect(0, 0, w, h); K.mountain(g, { x: 20, y: 190, w: 620, h: 150, seed: 14, col: '#7fa3ac', haze: '#c3d8d6', snow: .3 }); K.rect(g, '#86ad58', 0, 184, w, 40); for (const x of [70, 150, 520, 590]) K.spruce(g, x, 194, 90 + (x % 40), '#3f7a57'); K.stave(g, 320, 196, .4); },
        text: 'Kostel drží pohromadě svislé kmeny, norsky **stav**. Stojí na kamenné podezdívce, takže nehnijí od země, a trámy do sebe zapadají skoro bez hřebíků. Ve středověku jich v zemi bylo přes tisíc. Dnes jich zbývá **28**.\n\nNa štítech ční dračí hlavy podobné těm na lodích a mezi řezbami najdete vedle křížů i zvířata z časů, kdy se tu ještě obětovalo Thorovi. Nejstarší zachovaný kostel stojí v Urnes, pochází zhruba z roku 1130 a patří na seznam UNESCO.',
        den: ['Sloupové kostely', 'Dřevěné kostely nesené svislými sloupy (stav) se stavěly hlavně ve 12. a 13. století. Z více než tisíce jich zbývá 28. Urnes z doby kolem roku 1130 je na seznamu UNESCO.', ['stave', 'urnes', 'borgund']],
        after: `T: Kříž na věži, draci na střeše. Pojistka na obě strany.
S: Rozumní lidé.` },
      { t: 'pero', id: 'karljohan', x: 1030, y: 318, title: 'Maršál na hlavní třídě', text: 'Hlavní třída v Oslu se od roku 1852 jmenuje po králi Karlu III. Johanovi. Narodil se ve Francii jako Jean-Baptiste Bernadotte a byl Napoleonovým maršálem. V roce 1810 si ho Švédové zvolili za následníka trůnu a jeho potomci tam panují dodnes.', zdroje: ['karlj', 'bernad'] },
      Object.assign({ t: 'npc', id: 'peder', x: 1800, req: 1, again: 1, face: -1 }, peder, {
        intro: `X: Jestli jdete taky hlasovat, vezměte si polštář. Lavice jsou tvrdé.
S: Jen se díváme. Jak se sedlák dostane k psaní ústavy?
X: Zvolili mě. V kostele, po mši. Každý napřed přísahal, že za nezávislost položí život, a pak se vybíralo, kdo pojede.`,
        topics: [
          { id: 'kiel', q: 'Proč zrovna letos?', s: `X: Dánský král držel s Napoleonem a prohrál. V lednu podepsal v Kielu mír a Norsko přepsal na švédského krále. Island, Grónsko a Faerské ostrovy si nechal.
T: Celou zemi? Jako vypůjčený hrnec?
X: A nikdo se nás neptal. Dánský princ Kristián Frederik tu byl místodržícím a svolal nás sem. Asi osmdesát z nás chce samostatnost hned, třicet by radši unii se Švédskem.
S: A princ by rád byl králem.
X: Taky už to všem řekl. Mezi řečí. Několikrát.`, den: ['Kielský mír a Eidsvoll', 'Dánsko muselo v lednu 1814 postoupit Norsko Švédsku. Norové to odmítli a zvolili 112 zástupců: 33 za armádu a námořnictvo, 25 za města a 54 za venkov. Volilo se v kostelech.', ['kiel', 'snl1814', 'valgkirke']] },
          { id: 'obsah', q: 'Co v té ústavě stojí?', s: `X: Že moc vychází od lidu. Zákony a daně schvaluje Storting, král vládne a soudy na něm nejsou závislé.
S: Inspirace z Ameriky a z Francie.
X: Opisujeme od nejlepších. Volit bude zhruba čtyřicet procent mužů nad pětadvacet. V Evropě teď nikdo nemá víc.
S: A žen?
X: To nikdo nenavrhl.
S: Tak si to poznamenejte na rok 1913.`, den: ['Ústava ze 17. května 1814', 'Opřela se o svrchovanost lidu a dělbu moci a na svou dobu dala volební právo nezvykle velké části mužů. Po americké je to nejstarší platná psaná ústava na světě. Ženy získaly plné volební právo v roce 1913.', ['ustava', 'vester', 'ustavaW']] },
          { id: 'moss', q: 'Vydrží vám ta samostatnost?', s: `X: Doufám.
S: Do podzimu. V létě přijde krátká válka se Švédskem a v srpnu příměří v Mossu.
X: Takže to bylo všechno zbytečné?
S: Vůbec ne. Budete mít společného krále a společnou zahraniční politiku, ale ústava a vlastní parlament vám zůstanou.
T: Nejlepší kapitulace, o jaké jsem slyšel. Prohrajete válku a necháte si všechno papírování.
X: Pane, o to papírování nám celou dobu šlo.`, den: ['Moss a unie se Švédskem', 'Po krátké letní válce uzavřely strany 14. srpna 1814 v Mossu dohodu. Norsko vstoupilo do unie se Švédskem, ale ponechalo si vlastní ústavu, parlament a úřady.', ['moss', 'valka14', 'ustava']] }
        ],
        outro: `X: Vpravo na stole leží opis. Druhý paragraf si přečtěte pořádně. Zítra podepisujeme a pak se poprvé za ty týdny všichni shodneme.` }),
      { t: 'info', id: 'paragraf', x: 2960, again: 1, title: 'Kdo zůstal za dveřmi', label: 'Opis ústavy', kicker: 'Druhý paragraf', req: 1, top: 150, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#4a3a2e', '#2e241d'); g.fillRect(0, 0, w, h); K.rect(g, '#6b4e36', 0, 170, w, 60); K.at(g, 320, 112, 1, () => { K.poly(g, '#efe6cc', [-190, -92, 186, -98, 196, 84, -182, 92]); K.poly(g, '#dccfae', [150, -97, 186, -98, 196, 84, 160, 86]); K.text(g, '§ 2', 0, -52, 30, '#3a2c20'); for (let i = 0; i < 7; i++) K.rect(g, i === 4 ? '#9c2f28' : '#8b7a62', -150, -30 + i * 15, i === 6 ? 150 : i === 4 ? 246 : 290, i === 4 ? 4.5 : 3); K.circ(g, '#a8322c', 140, 62, 15); K.circ(g, '#7f231f', 140, 62, 9); }); },
        text: 'Druhý paragraf potvrdil státní luteránskou církev a zároveň stanovil, že **Židé mají nadále zakázán vstup do království**. Zakázal také jezuity a mnišské řády. Nebylo to nedopatření, znění připravili přední členové shromáždění.\n\nOd konce 30. let proti zákazu veřejně bojoval básník **Henrik Wergeland**, syn jednoho z nich. Zrušení v roce 1851 se nedožil. Za okupace v roce 1942 kolaborantská vláda zákaz obnovila, po osvobození přestal platit.',
        den: ['Paragraf proti Židům', 'Ústava z roku 1814 zakázala Židům vstup do Norska. Zákaz padl v roce 1851, hlavně díky kampani básníka Henrika Wergelanda. V letech 1942 až 1945 ho obnovil Quislingův režim.', ['zidP', 'zidS']],
        after: `S: Nejsvobodnější ústava v Evropě. A hned na začátku je napsáno, pro koho neplatí.
T: Trvalo sedmatřicet let, než to opravili.` },
      { t: 'pero', id: 'nynorsk', x: 2060, y: 306, title: 'Dvě norštiny', text: 'Norsko má dvě úřední podoby spisovného jazyka. Bokmål vyrostl z psané dánštiny, nynorsk sestavil v 19. století jazykovědec Ivar Aasen z venkovských nářečí. Rovnoprávné jsou od roku 1885. Nynorsk je dnes hlavním psaným jazykem pro 11 % školáků, většinou na západě země.', zdroje: ['nynSSB', 'nynSR'] },
      { t: 'ukol', id: 'retez', x: 2440, who: 'both', need: ['peder', 'paragraf'], hide: 1, req: 1, label: 'Podat si ruce', name: 'poslanci před domem', top: 196,
        async run(sc, it) { sc.fx.push({ t: 0, d: 1.6, draw(g, u) { for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2 + u; K.circ(g, `rgba(255,236,160,${.85 * (1 - u)})`, it.x + Math.cos(a) * (50 + u * 260), 460 + Math.sin(a) * (24 + u * 110), 5 * (1 - u) + 1.5); } } }); if (N.sfx) N.sfx.play('done'); await N.wait(700);
          await N.ui.say(`*: Dvacátého května se poslanci sešli naposledy. Vzali se za ruce a utvořili řetěz.
X: Jednotní a věrní, dokud se nezřítí Dovre!
T: Co je Dovre?
S: Pohoří uprostřed země. Je to zdvořilý výraz pro „nikdy“.
T: Hory jako záruka. To se mi líbí víc než drobné písmo.`, Object.assign({ id: 'peder' }, peder)); N.ui.closeDlg(); },
        den: ['Jednotní a věrní', 'Shromáždění se rozešlo 20. května 1814 s přísahou „Enige og troe, indtil Dovre falder“, jednotní a věrní, dokud se nezřítí Dovre. Rčení se používá dodnes.', ['dovre', 'e1814']] },
      { t: 'exit', id: 'dal', x: 3170, to: 'rok1905', label: 'Do roku 1905' }
    ]
  };

  /* ---------- Kristiania 1905 ---------- */
  const G3 = [[0, 560], [3100, 560]];
  const dav = [{ skin: '#f0c8a6', hair: '#c9a05a', hs: 'bun', fem: 1, hat: 'brim', hc: '#5a2f3a', top: 'coat', c1: '#6b3a44', c2: '#e9ddd0', c3: '#3a2a30', coat: 42, dress: -6, boots: '#241c1c' }, { skin: '#e8b48e', hair: '#4a3a2a', hs: 'short', beard: '#4a3a2a', bs: 'mustache', hat: 'top', hc: '#1f2228', top: 'coat', c1: '#2c3442', c2: '#eceae4', c3: '#2a2c32', coat: 38, boots: '#17181c' }, { skin: '#eebd98', hair: '#8a5a34', hs: 'short', hat: 'cap', hc: '#4a4438', top: 'jacket', c1: '#5a5548', c2: '#cfc6b4', c3: '#33343a', boots: '#241e1a' }, { skin: '#f1cbb0', hair: '#7a5030', hs: 'braid', fem: 1, hat: 'scarf', hc: '#b8322b', top: 'coat', c1: '#3f5a6b', c2: '#e8e2d4', c3: '#2c3640', coat: 40, dress: -6, boots: '#241c1c' }];
  N.scenes.rok1905 = {
    w: 3100, title: 'Kristiania, 25. listopadu 1905', start: 140, mood: 'stare', floor: 'snih', ground: G3,
    sky: [[0, '#93a6b8'], [.5, '#c9d3da'], [1, '#ece9e2']],
    back(g) { const { w, h, top } = N.view; K.rect(g, K.vg(g, top + 100, 560, 'rgba(240,243,245,0)', 'rgba(240,243,245,.7)'), 0, top + 100, w, h); },
    layers: [
      { p: .12, y0: 240, y1: 620, draw(g, R) { K.hills(g, { L: R.L, seed: 3, y: 480, h: 90, w: 640, col: '#a9b9c4', haze: '#cbd5da' }); K.scatter(6, 0, R.L, 40, (x, r) => K.spruce(g, x, 480 + r() * 40, 26 + r() * 22, '#93a7b2', 1)); } },
      { p: .4, y0: 150, y1: 640, draw(g, R) { K.water(g, 0, R.L, 548, 640, '#a4b6c1', '#7d95a4'); /* pevnost Akershus */ K.path(g, '#8b98a1', 'M120 560L150 470L240 450L760 446L880 480L930 560Z'); K.rect(g, '#9a8f8a', 250, 352, 420, 100); K.rect(g, '#857a76', 560, 352, 110, 100); K.poly(g, '#e8edf0', [238, 354, 276, 312, 648, 312, 684, 354]); for (const [x, y, w2, h2] of [[290, 250, 58, 200], [520, 232, 64, 220]]) { K.rect(g, '#a59a94', x, y, w2, h2); K.rect(g, '#8b807b', x + w2 * .66, y, w2 * .34, h2); K.poly(g, '#5e6f74', [x - 6, y + 2, x + w2 / 2, y - 62, x + w2 + 6, y + 2]); K.rect(g, '#4c565e', x + w2 / 2 - 7, y + 30, 14, 20); } for (let i = 0; i < 9; i++) K.rect(g, '#5a5f66', 268 + i * 44, 384, 13, 20); for (const [x, s2] of [[1120, 1], [1330, .8], [1560, 1.1], [1820, .9]]) K.at(g, x, 572, s2, () => { K.path(g, '#8597a3', 'M-110-26C-90 0-60 6 0 6C60 6 92-2 112-32C50-20-40-18-110-26Z'); for (const q of [-46, 28]) { K.rect(g, '#8597a3', q, -190, 5, 170); K.line(g, '#8597a3', 4, [q - 30, -150, q + 36, -150]); K.line(g, '#8597a3', 4, [q - 24, -108, q + 30, -108]); } K.line(g, 'rgba(120,138,150,.7)', 1.6, [-108, -28, -44, -188, 30, -188, 110, -34]); }); K.rect(g, K.vg(g, 170, 470, 'rgba(233,238,240,0)', 'rgba(233,238,240,.5)'), 0, 170, R.L, 470); } },
      { p: 1, y0: -60, y1: 900, draw(g, R) {
        /* domy ve městě */ for (const [x, w2, h2, wall, roof, sh] of [[-30, 250, 300, '#c9a26a', '#e9eef1', 1], [236, 210, 250, '#b7655a', '#e9eef1', 1], [980, 260, 310, '#d8cdb4', '#e9eef1', 1], [1256, 220, 262, '#8f9a78', '#e9eef1', 1], [1492, 250, 330, '#c08a62', '#e9eef1', 1]]) if (R.has(x + w2 / 2, w2 / 2 + 60)) K.block(g, x, 562, w2, h2, { wall, roof, rh: 40, nx: 5, ny: 4, shop: sh, lit: 1, seed: x + 60 });
        /* plakátový sloup */ if (R.has(1210, 60)) { K.rect(g, '#e6e0d0', 1174, 384, 76, 178); K.rect(g, '#c4bda9', 1226, 384, 24, 178); K.path(g, '#47616b', 'M1164 384C1172 350 1252 350 1260 384Z'); K.rect(g, '#f4f6f8', 1168, 376, 88, 8); K.rect(g, '#2c4a62', 1182, 404, 46, 62); K.text(g, 'NANSEN', 1205, 426, 10, '#ffffff'); K.path(g, '#ffffff', 'M1184 462L1200 440L1210 452L1218 444L1226 462Z'); K.rect(g, '#b8322b', 1182, 478, 46, 58); K.text(g, '7. JUNI', 1205, 512, 11, '#ffffff'); }
        for (const x of [560, 900, 1780, 2140, 2560]) if (R.has(x, 60)) K.streetlamp(g, x, 562, 190, 1);
        /* zem se sněhem a nábřežní hrana */ K.earth(g, G3, 3100, { a: '#e8eef2', b: '#9fb0bd', rim: '#ffffff', rw: 15 }); K.rect(g, '#6d7780', -40, 640, 3200, 30); K.rect(g, '#59636c', -40, 664, 3200, 12); K.rect(g, K.vg(g, 676, 900, '#5e7787', '#2b404f'), -40, 676, 3200, 240); K.scatter(9, 0, 3100, 210, (x, r) => { const a = r() * 6, b = r() * 26; if (R.has(x, 80)) K.ell(g, 'rgba(255,255,255,.7)', x, 648 + a, 40 + b, 6); });
        if (R.has(1830, 120)) K.immigrants(g, 1890, 562, 1.15);
        dav.concat(dav).forEach((l, i) => { const x = [2010, 2074, 2226, 2296, 2360, 2426, 2652, 2716][i]; if (R.has(x, 60)) osoba(g, x, 552, [i % 3 ? .9 : -.9, .9], Object.assign({ seed: i * .13 }, l, i % 2 ? { prop: 'flag', armUp: .8 } : {}), i); }); } },
      { p: 1.32, y0: 700, y1: 900, draw(g, R) { K.scatter(15, 40, R.L, 520, (x) => { K.rr(g, '#2b333b', x, 770, 60, 40, 8); K.rect(g, '#2b333b', x + 14, 800, 32, 70); K.path(g, '#f4f7f9', `M${x - 4} 774C${x + 10} 756 ${x + 50} 756 ${x + 64} 774Z`); }); } }
    ],
    live(g, t) { K.flagNo(g, 470, 306, 92, t, 256); K.flagNo(g, 2500, 306, 92, t + 1, 256); K.steamer(g, 2870, 642 + Math.sin(t * .8) * 3, 1.25, t, { hull: '#8d99a4', fun: '#6b7680' }); K.flagNo(g, 2562, 494 + Math.sin(t * .8) * 3, 56, t, 92); },
    screen(g, t) { K.snowfall(g, N.view.w, N.view.h, t, 120, '#ffffff', 26); },
    intro: `*: Kristiania, 25. listopadu 1905. Nad fjordem leží mlha, hustě sněží a na nábřeží čekají davy.
S: Uplynulo jedenadevadesát let od Eidsvollu. Norsko má zase vlastního krále, jen ještě nepřistál.
T: Sníh, mlha, čekání ve stoje a nikdo si nestěžuje. Tihle lidé se mi líbí čím dál víc.`,
    items: [
      Object.assign({ t: 'npc', id: 'signe', x: 760, req: 1, again: 1 }, signe, {
        intro: `X: Držte se za provazem a mávejte, až uvidíte loď.
S: Vy tu taky vítáte krále?
X: Hlavně hlídám, aby se nezapomnělo, koho se nikdo na nic neptal. Ale mávat budu.`,
        topics: [
          { id: 'unie', q: 'Jak skončila unie se Švédskem?', s: `X: Kvůli konzulům. Opravdu. Naše lodě plují po celém světě, ale úředníky v cizích přístavech nám řídil Stockholm.
X: Storting si odhlasoval vlastní, král Oscar odmítl zákon podepsat a 7. června prohlásil parlament unii za zrušenou. V srpnu o tom hlasoval lid. Pro bylo 368 208 mužů, proti 184.
T: Sto osmdesát čtyři tisíc?
X: Ne. Sto osmdesát čtyři.
T: Tolik nesouhlasu má i dobrá pizza.
S: V říjnu to uznalo i Švédsko. Nevystřelilo se ani jednou.`, den: ['Rozpad unie 1905', 'Spor o vlastní konzuláty vyvrcholil 7. června 1905, kdy Storting unii zrušil. V srpnovém referendu hlasovalo pro rozchod 368 208 lidí a proti 184. Švédsko konec unie v říjnu uznalo.', ['r1905', 'ref1905']] },
          { id: 'podpisy', q: 'Koho se tedy nikdo neptal?', s: `X: Žen. Žádaly jsme aspoň o tohle jedno hlasování a Storting to zamítl.
X: Tak jsme to udělaly po svém. Za necelé tři týdny jsme sesbíraly přes čtvrt milionu podpisů a donesly je poslancům na stůl.
S: Kolik mužů vlastně hlasovalo?
X: Necelých tři sta sedmdesát tisíc. A měli na to volební místnosti.
S: Za osm let budete volit všechny. A návrh projde bez jediného hlasu proti.
X: To bych ráda viděla. Tedy, to uvidím.`, den: ['Podpisy žen 1905', 'Ženy v referendu hlasovat nesměly, a tak samy sesbíraly podle různých pramenů 245 000 až 300 000 podpisů. Část žen volila od roku 1907, všechny od roku 1913. První poslankyní byla v roce 1911 Anna Rogstad.', ['zeny05', 'zeny05S', 'rogstad']] },
          { id: 'kral', q: 'Proč král, a ne prezident?', s: `X: Evropa je z nového státu nervózní a království ji uklidní. Dánský princ Karel má navíc za ženu dceru britského krále, a Británie se nám hodí.
X: Jenže si dal podmínku. Přijede, jen když si ho lidé odhlasují. V listopadu bylo pro království 79 procent.
T: Král, který chce napřed hlasování. To by v Ásgardu neprošlo.
X: Přijal staré norské jméno Haakon a z dvouletého Alexandra je teď Olav.
S: Přemlouvat ho do Kodaně jezdil i polárník Nansen. Kdo přešel Grónsko na lyžích, umí říct „nebude to tak zlé“ a znít věrohodně.`, den: ['Haakon VII.', 'Dánský princ Karel přijal trůn až po referendu, ve kterém bylo pro monarchii 259 563 hlasů proti 69 264. Do Kristianie připlul 25. listopadu 1905 s manželkou Maud a dvouletým synem Olavem.', ['kral05', 'mon05', 'nanDip']] }
        ],
        outro: `X: Jestli hledáte někoho, kdo nemává, u kufrů postává mladík. Ten dnes jede opačným směrem než král.` }),
      { t: 'info', id: 'polarnici', x: 1212, again: 1, title: 'Národ polárníků', label: 'Plakátový sloup', kicker: 'Nansen a Amundsen', req: 1, top: 236, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#1f4a6b', '#9cc6d8', '#f1e6d2'); g.fillRect(0, 0, w, h); K.mountain(g, { x: 340, y: 172, w: 360, h: 96, seed: 12, col: '#8fb3c6', haze: '#dce9ee', snow: .7 }); K.rect(g, '#eef5f8', 0, 160, w, 64); K.path(g, '#cfe0e9', 'M0 176C120 160 260 186 380 172S560 168 640 180L640 220L0 220Z'); K.at(g, 190, 168, .72, () => { K.path(g, '#4a3222', 'M-110-34C-90 4-50 14 0 14C50 14 94 4 112-40C60-24-60-20-110-34Z'); for (const q of [-56, 6, 62]) { K.rect(g, '#5b4027', q, -170, 6, 142); K.line(g, '#5b4027', 5, [q - 34, -138, q + 40, -138]); } K.line(g, 'rgba(40,30,20,.7)', 1.6, [-108, -36, -53, -166, 9, -166, 65, -166, 110, -40]); }); osoba(g, 430, 196, .74, { skin: '#e3ad86', hair: '#5a4030', hs: 'short', beard: '#5a4030', hat: 'hood', hc: '#5a4030', top: 'coat', c1: '#7a5a3a', c2: '#d9c4a0', c3: '#4a3a2c', coat: 26, boots: '#3a2c20', prop: 'staff' }); K.line(g, '#6b4a2e', 4, [392, 200, 470, 200]); K.flagNo(g, 548, 84, 52, 1, 112); },
        text: 'Mladý stát potřeboval hrdiny a našel je na ledu. **Fridtjof Nansen** jako první přešel v roce 1888 Grónsko, a to na lyžích. **Roald Amundsen** právě teď proplouvá s malou lodí Gjøa Severozápadním průjezdem, což před ním žádná loď nedokázala. A 14. prosince 1911 stane jako první člověk na jižním pólu.\n\nNansen svou slávu využil po první světové válce. Pomáhal vracet domů válečné zajatce a pro lidi bez státu prosadil cestovní doklad, **Nansenův pas**. Dostalo ho zhruba 450 000 uprchlíků a uznávaly ho desítky zemí. V roce 1922 za svou práci získal Nobelovu cenu míru.',
        den: ['Nansen a Amundsen', 'Nansen přešel v roce 1888 Grónsko a později pomáhal uprchlíkům, za což dostal v roce 1922 Nobelovu cenu míru. Amundsen proplul v letech 1903 až 1906 Severozápadní průjezd a 14. prosince 1911 stanul na jižním pólu.', ['nanNob', 'nanPas', 'gjoa', 'amund']],
        after: `T: Přešel Grónsko a pak se pustil do papírování. To druhé bych nedal.
S: To víme všichni.` },
      { t: 'pero', id: 'norge', x: 1440, y: 316, title: 'Cesta na sever', text: 'Jméno Norge se tradičně vykládá jako cesta na sever, podle plavební trasy kolem pobřeží. Část jazykovědců ale v první slabice slyší slovo nór, tedy úžina. Norsko by pak bylo země, kterou se proplouvá mezi ostrovy. Na mapě dávají smysl oba výklady.', zdroje: ['norgeW', 'norgeS'] },
      Object.assign({ t: 'npc', id: 'lars', x: 1810, req: 1, again: 1, face: -1 }, lars, {
        intro: `X: Nevíte, odkud jede loď do Ameriky? Dneska kvůli králi všechno stojí.
T: Ty odjíždíš zrovna dnes?
X: Lístek je lístek.`,
        topics: [
          { id: 'proc', q: 'Proč odjíždíš?', s: `X: Statek dostane starší bratr. Strýc píše z Minnesoty, že tam mají pole, kterým není vidět na konec.
S: Začalo to v roce 1825. Ze Stavangeru vyplula malá šalupa Restauration s dvaapadesáti lidmi. Jedni utíkali kvůli víře, druzí před chudobou.
X: Od té doby odjel z našeho údolí skoro z každého domu někdo.
T: Za sto let to bude přes osm set tisíc lidí.
S: Z tak malé země obrovská díra.`, den: ['Vystěhovalci do Ameriky', 'Od roku 1825, kdy ze Stavangeru vyplula šalupa Restauration s 52 lidmi, odešlo během sta let do Severní Ameriky přes 800 000 Norů. Hnala je chudoba, nedostatek půdy a zpočátku i víra.', ['sloop', 'vysteh', 'ctvrt']] },
          { id: 'chude', q: 'Bude ti Norsko chybět?', s: `X: Hory jo. Kamení v poli ne.
X: Kdo tu nemá půdu ani loď, ten má leda dobré plíce. Živíme se rybami, dřevem a mořem, a to pro všechny nestačí.
T: Zapamatuj si to, Sif. Až se budeme bavit o miliardách z ropy, začalo to takhle.
S: Šťastnou cestu, Larsi. A piš domů.
X: Budu. Matka si dopisy schovává v cukřence.` }
        ],
        outro: `X: Slyšíte děla z pevnosti? To už je on.` }),
      { t: 'hra', id: 'osa', x: 2160, game: 'osa', need: ['signe', 'lars'], hide: 1, req: 1, label: 'Časová osa', name: 'rozházené letopočty', top: 210,
        opt: { title: 'Od moru k nezávislosti', cards: [{ t: 'Loď z Anglie přiveze do Bergenu mor', d: '1349' }, { t: 'Kalmarská unie spojí tři severské koruny', d: '1397' }, { t: 'Norsko přijde o říšskou radu, vládne Kodaň', d: '1536' }, { t: 'Oslo vyhoří a vstane jako Christiania', d: '1624' }, { t: 'Shoří Bryggen v Bergenu a postaví se znovu', d: '1702' }, { t: 'V Eidsvollu vznikne ústava', d: '1814' }, { t: 'Restauration vypluje do Ameriky', d: '1825' }, { t: 'Nansen přejde na lyžích Grónsko', d: '1888' }, { t: 'Unie se Švédskem končí', d: '1905' }, { t: 'Amundsen stane na jižním pólu', d: '1911' }, { t: 'Volit smějí všechny ženy', d: '1913' }] },
        den: ['Od moru k nezávislosti v datech', '1349 mor, 1397 Kalmarská unie, 1536 konec norské říšské rady, 1624 Oslo přejmenováno na Christiania, 1814 ústava a unie se Švédskem, 1825 první vystěhovalci, 1905 samostatnost, 1913 volební právo všech žen.', ['mor', 'dansko', 'ustava', 'r1905']],
        after: `T: Pět set padesát let na jedné polici. Mít to doma, tak na to prášíme.
S: Teď Muninn. Ať má k čemu ta data přivázat.` },
      { t: 'kruh', id: 'kruh', x: 2590, need: ['osa'], req: 1, label: 'Muninnova zkouška', name: 'Muninnova zkouška', title: 'Muninn se ptá na cestu k nezávislosti', top: 210,
        before: `M: Vidím déšť na střechách. Pak inkoust a hodně sněhu. Pomozte mi to srovnat.`,
        otazky: [
          ['Za co hlavně směňovali hanzovní kupci norské sušené tresky?', ['Za obilí', 'Za zlato', 'Za dřevo', 'Za vlnu'], 'Norsko nemělo dost orné půdy. Kdo vozil mouku, mohl si diktovat podmínky.'],
          ['Proč se v dřevěných domech na Bryggen netopilo?', ['Ze strachu z požáru', 'Kvůli dani z komínů', 'Aby se nekazily ryby', 'Bylo tam dost teplo'], 'Hřálo se jen ve společných síních. V roce 1702 čtvrť stejně vyhořela.'],
          ['Kolik sloupových kostelů se v Norsku dochovalo?', ['28', '280', '112', '8'], 'Ve středověku jich stálo přes tisíc.'],
          ['Proč Dánsko v lednu 1814 přišlo o Norsko?', ['Stálo na straně poraženého Napoleona', 'Norové si to odhlasovali', 'Prodalo ho kvůli dluhům', 'Vyměnilo ho za Island'], 'Rozhodl o tom Kielský mír. Island, Grónsko a Faerské ostrovy zůstaly Dánsku.'],
          ['Čím je norská ústava z roku 1814 výjimečná?', ['Po americké je to nejstarší platná psaná ústava', 'Dala volební právo ženám', 'Zavedla republiku', 'Napsal ji švédský král'], 'Podepsali ji 17. května a ten den je dodnes státním svátkem.'],
          ['Kolik lidí hlasovalo v srpnu 1905 proti konci unie se Švédskem?', ['184', '18 400', '69 264', '184 000'], 'Pro bylo 368 208. Číslo 69 264 patří zastáncům republiky v listopadovém referendu.'],
          ['Co udělaly ženy, když v referendu 1905 nesměly hlasovat?', ['Sesbíraly přes čtvrt milionu podpisů', 'Vyhlásily stávku', 'Založily vlastní parlament', 'Odjely do Švédska'], 'Listy s podpisy předaly Stortingu. Všechny ženy směly volit od roku 1913.'],
          ['Jakou podmínku si dal princ Karel, než přijal norský trůn?', ['Referendum o království', 'Sídlo v Bergenu', 'Společnou armádu s Dánskem', 'Vyšší plat'], 'Pro monarchii hlasovalo 79 procent. Karel pak přijal jméno Haakon VII.'],
          ['Kolik Norů odešlo mezi lety 1825 a 1925 do Ameriky?', ['Přes 800 000', 'Asi 80 000', 'Asi 8 000', 'Přes 5 milionů'], 'V poměru k počtu obyvatel to byla jedna z největších vln v Evropě.']
        ],
        after: `M: Déšť, inkoust, sníh. Drží to pohromadě.
T: Dvě unie, jedna ústava a hromada ryb.
S: A země, která si poprvé po pěti stoletích řídí všechno sama. Bude jí to vydržet pětatřicet let.` },
      { t: 'exit', id: 'dal', x: 2920, label: 'K Bifröstu' }
    ]
  };

  N.chapters.nezavislost = {
    cover: ['bergen', 430], title: 'Od moru k nezávislosti', short: 'Nezávislost', where: 'Bergen, Eidsvoll a Oslo', min: 13, scenes: ['bergen', 'eidsvoll', 'rok1905'], colors: ['#7f97a3', '#b5542f'],
    about: 'Kupci z hanzy, pět století cizích králů, ústava napsaná za pár týdnů a referendum, ve kterém bylo proti 184 lidí.',
    sum: ['Mor v roce 1349 zabil nejméně polovinu lidí a oslabil celou zemi.', 'Od Kalmarské unie až do roku 1814 se o Norsku rozhodovalo hlavně v Kodani.', 'Ústava ze 17. května 1814 platí dodnes, zákaz vstupu Židů z ní zmizel až v roce 1851.', 'V roce 1905 se Norsko pokojně rozešlo se Švédskem a krále si odhlasovalo.', 'Do Ameriky odešlo za sto let přes 800 000 Norů, protože doma nebylo z čeho žít.']
  };
})();
