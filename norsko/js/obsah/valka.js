/* Kapitola 3: druhá světová válka. Bez miniher, bodů a humoru. Průvodci jsou smyšlení, události ne. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  N.src({
    birger: ['Store norske leksikon: Birger Eriksen', 'https://snl.no/Birger_Eriksen'],
    drobak: ['Wikipedie: bitva v průlivu Drøbak', 'https://en.wikipedia.org/wiki/Battle_of_Dr%C3%B8bak_Sound'],
    dvur40: ['Královský dvůr: válečná léta', 'https://www.royalcourt.no/artikkel.html?tid=28689'],
    zlato: ['Store norske leksikon: transport zlata', 'https://snl.no/gulltransporten'],
    zlatoW: ['Wikipedie: útěk norského státního pokladu', 'https://en.wikipedia.org/wiki/Flight_of_the_Norwegian_National_Treasury'],
    ushmmN: ['USHMM: německá invaze a Narvik', 'https://encyclopedia.ushmm.org/content/en/film/german-invasion-of-norway-narvik'],
    tazeni: ['Wikipedie: norské tažení 1940', 'https://en.wikipedia.com/wiki/Norway_1940'],
    quis: ['USHMM: Vidkun Quisling', 'https://encyclopedia.ushmm.org/content/en/article/vidkun-quisling-1'],
    ns: ['Wikipedie: Nasjonal Samling', 'https://en.wikipedia.org/wiki/Nasjonal_Samling'],
    quisR: ['Wikipedie: Quislingův režim', 'https://en.wikipedia.org/wiki/Quisling_regime'],
    narvik: ['Store norske leksikon: bitva o Narvik', 'https://snl.no/slaget_om_Narvik'],
    kneii: ['Store norske leksikon: královo ne', 'https://snl.no/Kongens_nei'],
    bombE: ['Lokalhistoriewiki: bombardování Elverumu', 'https://lokalhistoriewiki.no/wiki/Bombinga_av_Elverum_1940'],
    devon: ['Naval Historical Society: Devonshire a král Haakon', 'https://navyhistory.au/hms-devonshire-and-king-haakon-vii/'],
    exil: ['Norská vláda: Norsko ve válce', 'https://www.regjeringen.no/en/the-government/previous-governments/governments/norway-at-war/id410079'],
    h7: ['Wikipedie: znak H7', 'https://en.wikipedia.org/wiki/H7_(monogram)'],
    ntship: ['Wikipedie: Nortraship', 'https://en.wikipedia.org/wiki/Nortraship'],
    gunner: ['Nuclear Museum: operace Gunnerside', 'https://ahf.nuclearmuseum.org/ahf/history/operation-gunnerside/'],
    gunnerS: ['Scientific American: operace Gunnerside', 'https://www.scientificamerican.com/article/operation-gunnerside-the-norwegian-attack-on-heavy-water-that-deprived-the-nazis-of-the-atomic-bomb/'],
    hydroT: ['Norsk Hydro: hrdinové z Telemarku', 'https://www.hydro.com/en/about-hydro/history/1929---1945/1943-the-heroes-of-telemark/'],
    sfhydro: ['Wikipedie: trajekt Hydro', 'https://en.wikipedia.org/wiki/SF_Hydro'],
    shetB: ['Wikipedie: Shetlandský autobus', 'https://en.wikipedia.org/wiki/Shetland_bus'],
    shetA: ['Atlas Obscura: památník Shetlandského autobusu', 'https://assets.atlasobscura.com/places/the-shetland-bus-memorial'],
    gormley: ['Antony Gormley: Místo vzpomínky', 'https://www.antonygormley.com/works/sculpture/permanent/place-of-remembrance'],
    holoS: ['Store norske leksikon: holokaust v Norsku', 'https://snl.no/Holocaust_i_Norge'],
    holoU: ['USHMM: Norsko', 'https://encyclopedia.ushmm.org/content/en/article/norway'],
    temny: ['Královský dvůr: temný den norských dějin', 'https://www.royalcourt.no/news/a-dark-day-in-norwegian-history'],
    nhjelp: ['Wikipedie: Nansenhjelpen', 'https://en.wikipedia.org/wiki/Nansenhjelpen'],
    domov: ['Wikipedie: židovský dětský domov v Oslu', 'https://en.wikipedia.org/wiki/Jewish_Children%27s_Home_in_Oslo'],
    hasvold: ['Jad Vašem: Nina Hasvold a další', 'https://collections.yadvashem.org/en/righteous/5084219'],
    ucitel: ['Norwegian SciTech News: 1 100 učitelů', 'https://norwegianscitechnews.com/2023/10/when-1100-teachers-defied-hitler-and-won/'],
    ucitelB: ['Barents Observer: odpor učitelů', 'https://www.thebarentsobserver.com/culture/70-years-anniversary-for-teachers-resistance/235474'],
    sponka: ['Memory & Action (USHMM): kancelářské sponky', 'https://medium.com/memory-action/why-did-norwegian-teachers-wear-paper-clips-during-world-war-ii-5a9aa379e293'],
    spalena: ['Norsk Folkemuseum: spálená země', 'https://norskfolkemuseum.no/en/scorched-earth-'],
    spalenaB: ['Barents Observer: vypálení a osvobození Finnmarku', 'https://barentsobserver.com/en/society/2014/10/scorching-and-liberation-finnmark-short-introduction-14-10'],
    osvF: ['Wikipedie: osvobození Finnmarku', 'https://en.wikipedia.org/wiki/Liberation_of_Finnmark'],
    bjorne: ['Store norske leksikon: Bjørnevatn', 'https://snl.no/Bjørnevatn'],
    odchod: ['Barents Observer: odchod sovětských vojsk', 'https://www.thebarentsobserver.com/society/70-years-since-last-soviet-troops-left-norway/268586'],
    ocista: ['Wikipedie: poválečné soudy v Norsku', 'https://en.wikipedia.org/wiki/Legal_purge_in_Norway_after_World_War_II'],
    zenyN: ['Smithsonian: omluva „německým holkám“', 'https://www.smithsonianmag.com/smart-news/norway-apologizes-persecuting-wwii-german-girls-180970592/'],
    zenyK: ['Kjønnsforskning: potrestány bez soudu', 'https://kjonnsforskning.no/en/2015/08/punished-without-trial-sleeping-germans-during-war'],
    zenyE: ['Euronews: norská omluva 2018', 'https://www.euronews.com/2018/10/18/norway-apologises-for-post-wwii-mistreatment-of-german-girls'],
    obnovaF: ['Norsk Folkemuseum: domy z obnovy Finnmarku', 'https://norskfolkemuseum.no/en/reconstruction-houses-from-finnmark'],
    obnovaN: ['Nord-Norge: architektura poválečné obnovy', 'https://nordnorge.com/en/artikkel/reconstruction-architecture-defines-north-troms-and-finnmark/'],
    nato: ['NATO: Norsko a NATO', 'https://nato.int/en/about-us/nato-history/history-by-theme/my-country-and-nato/norway-and-nato'],
    natoF: ['Norské ozbrojené síly: naše dějiny', 'https://forsvaret.no/en/about-us/our-history']
  });

  const anders = { name: 'Anders', role: 'voják pevnosti Oscarsborg', bg: '#33475a', look: { skin: '#e3ad86', hair: '#6b4a2f', hs: 'short', hat: 'cap', hc: '#4f5a4c', top: 'uniform', c1: '#5a6655', c2: '#a89a6a', c3: '#4a5346', boots: '#1f1d1a', seed: .3 } };
  const ingeborg = { name: 'Ingeborg', role: 'učitelka z Elverumu', bg: '#4a5a6b', look: { skin: '#f0c8a6', hair: '#8a5f3a', hs: 'bun', fem: true, top: 'coat', c1: '#5b4a5e', c2: '#e6dfe4', c3: '#322b36', coat: 40, dress: -6, boots: '#2a2226', seed: .7 } };
  const einar = { name: 'Einar', role: 'železničář z Rjukanu', bg: '#3b4a5c', look: { skin: '#dfa880', hair: '#5a4632', hs: 'short', beard: '#5a4632', bs: 'stubble', hat: 'cap', hc: '#2a3038', top: 'coat', c1: '#3c4651', c2: '#8a8f96', c3: '#2c3138', coat: 26, boots: '#1a1a1c', prop: 'lantern', seed: .5 } };
  const miriam = { name: 'Miriam', role: 'průvodkyně, dnešní Oslo', bg: '#5a6a74', look: { skin: '#edc3a2', hair: '#3a2a22', hs: 'bob', fem: true, top: 'coat', c1: '#3f4a55', c2: '#dfe3e6', c3: '#2b3036', coat: 34, boots: '#26282c', prop: 'book', seed: .2 } };
  const berit = { name: 'Berit', role: 'rybářka z východního Finnmarku', bg: '#56636e', look: { skin: '#e2ab86', hair: '#b9b2a4', hs: 'braid', fem: true, hat: 'scarf', hc: '#6b5548', top: 'coat', c1: '#5a5148', c2: '#cfc6b8', c3: '#37322e', coat: 36, dress: -6, boots: '#2a2420', old: 1, seed: .85 } };

  /* ---------- pevnost Oscarsborg ---------- */
  const G1 = [[0, 552], [420, 560], [1200, 560], [1500, 552], [2100, 556]], gy = (G, x) => { for (let i = 1; i < G.length; i++) if (x <= G[i][0]) { const [a, b] = G[i - 1], [c, d] = G[i]; return b + (d - b) * (x - a) / (c - a); } return G[G.length - 1][1]; };
  N.scenes.oscarsborg = {
    w: 2100, title: 'Oslofjord, 9. dubna 1940', start: 140, mood: 'ticho', floor: 'kamen', ground: G1, quiet: true, tint: 'rgba(14,26,44,.24)',
    sky: [[0, '#0b1524'], [.55, '#1f364c'], [1, '#54697a']],
    back(g, t) { const { w, top } = N.view; K.stars(g, w, 420, 46, t, 7, top); },
    layers: [
      { p: .1, y0: 300, y1: 600, draw(g, R) { K.hills(g, { L: R.L, seed: 9, y: 500, h: 120, w: 620, col: '#2a3f52', haze: '#3d5466' }); } },
      { p: .3, y0: 240, y1: 760, draw(g, R) { K.water(g, 0, R.L, 520, 760, '#3f566a', '#152638'); K.fort(g, 300, 536, .72); }, live(g, t) {
        const x = 720; K.circ(g, K.rg(g, x + 40, 470, 250, `rgba(255,150,60,${.34 + Math.sin(t * 5) * .04})`, 'rgba(255,150,60,0)'), x + 40, 470, 250); K.cruiser(g, x, 540, .5, '#0c141f'); for (const [q, h] of [[-90, 40], [10, 62], [84, 36]]) K.path(g, '#e8772f', `M${x + q - 14} 498C${x + q - 18} ${490 - h * .4} ${x + q - 4} ${486 - h * .6} ${x + q + Math.sin(t * 7 + q) * 6} ${494 - h}C${x + q + 14} ${488 - h * .4} ${x + q + 16} 494 ${x + q + 12} 498Z`); for (let i = 0; i < 8; i++) { const u = (t * .07 + i / 8) % 1; K.circ(g, `rgba(24,28,36,${.5 * (1 - u)})`, x + 10 + u * 130 + Math.sin(i) * 12, 470 - u * 210, 14 + u * 46); }
        K.rect(g, K.vg(g, 540, 600, 'rgba(232,119,47,.34)', 'rgba(232,119,47,0)'), x - 150, 540, 320, 60); K.glint(g, 0, 1400, 540, 700, t, 'rgba(170,196,214,.28)', 30, 3); } },
      { p: 1, y0: 80, y1: 900, draw(g, R) {
        K.scatter(12, 0, 2100, 230, (x, r) => { const h = 210 + r() * 90; if (R.has(x, 130) && (x < 420 || x > 1720)) K.pine(g, x, gy(G1, x) + 3, h, '#24403d'); });
        if (R.has(640, 200)) K.gun(g, 640, 560, 1.7); if (R.has(1010, 200)) K.gun(g, 1010, 560, 1.7);
        if (R.has(1480, 200)) { K.house(g, 1330, 556, 230, 104, 62, { wall: '#5f5648', roof: '#2f3a42', trim: '#8a8272', nx: 3, door: '#2c2722', di: 0, glass: '#f2c26a', chim: .8 }); K.rect(g, '#4a3f33', 1590, 516, 92, 8); K.rect(g, '#3c3329', 1598, 524, 8, 34); K.rect(g, '#3c3329', 1666, 524, 8, 34); K.rr(g, '#5a3f2a', 1604, 470, 62, 46, 6); K.rect(g, '#e0b46a', 1612, 480, 26, 22); K.circ(g, '#2a1d12', 1652, 486, 6); K.circ(g, '#2a1d12', 1652, 502, 4); }
        K.earth(g, G1, 2100, { a: '#5b6b74', b: '#26333d', rim: '#a9bac4', rw: 12 }); K.scatter(15, 20, 2080, 130, (x, r) => { const s = .5 + r() * .8; const dy = r() * 40; if (R.has(x, 120)) K.rock(g, x, gy(G1, x) + 12 + dy, s, '#4c5a63', '#7d8f99'); }); K.scatter(16, 40, 2060, 210, (x, r) => { const a = 40 + r() * 60; if (R.has(x, 130)) K.ell(g, 'rgba(214,226,234,.55)', x, gy(G1, x) + 8, a, 7); }); } }
    ],
    intro: `*: Oslofjord, 9. dubna 1940, před svítáním. V dálce hoří loď.
*: Lidé, které v této kapitole potkáte, jsou smyšlení. Události ne.
S: Norsko vyhlásilo neutralitu. Dnes v noci ho Německo přesto napadlo.
T: Tady budeme hlavně poslouchat.`,
    items: [
      Object.assign({ t: 'npc', id: 'anders', x: 830, req: 1, again: 1 }, anders, {
        intro: `X: Pomalu, kolem děl je led. Ještě v noci jsme si mysleli, že je to cvičení.`,
        topics: [
          { id: 'blucher', q: 'Co se tu stalo?', s: `X: Ve tmě se k nám blížila velká loď. Nikdo nevěděl jistě, čí je, a z velení nepřišel žádný rozkaz.
X: Velitel pevnosti, plukovník Birger Eriksen, nechal ve čtyři jednadvacet vypálit. Dvě rány ze starých děl a potom torpéda.
S: Byl to těžký křižník Blücher. Vezl vojáky a úředníky, kteří měli ráno převzít Oslo.
X: Potopil se kousek odsud. Zahynuly stovky lidí, přesné číslo asi nikdo nezjistí.`, den: ['Potopení křižníku Blücher', 'V noci na 9. dubna 1940 pevnost Oscarsborg pod velením Birgera Eriksena potopila v Oslofjordu těžký křižník Blücher. Německé ztráty se odhadují na několik set mužů.', ['birger', 'drobak']] },
          { id: 'hodiny', q: 'Co tím pevnost změnila?', s: `X: Získala pár hodin.
S: Stačily. V sedm třiadvacet odjel z Osla vlak s královskou rodinou, vládou a poslanci. Nákladní auta mezitím odvážela asi padesát tun zlata z národní banky.
X: Kdyby loď doplula, skončili by ještě dopoledne v zajetí.
T: Jeden člověk nečekal na rozkaz, a stát měl kdo vést dál.`, den: ['Pár hodin náskoku', 'Zdržení německých lodí umožnilo odjezd krále, vlády a parlamentu z Osla. Z města odvezli i asi 50 tun zlata centrální banky, které se přes Tromsø dostalo do Británie a pak do Ameriky.', ['dvur40', 'zlato', 'zlatoW']] },
          { id: 'proc', q: 'Proč Německo zaútočilo?', s: `X: Kvůli železu. Švédská ruda pro německé ocelárny jezdí v zimě vlakem do Narviku a odtud po moři kolem našeho pobřeží.
S: A kvůli přístavům, které nezamrzají. O Narviku přitom uvažovali i Britové.
X: Takže nám neutralita nepomohla. To si budeme pamatovat.`, den: ['Proč právě Norsko', 'Německý průmysl závisel na švédské železné rudě, která se v zimě vyvážela přes norský Narvik. Námořnictvo navíc chtělo přístavy u Atlantiku. Útok zčásti předběhl plány Spojenců.', ['ushmmN', 'tazeni']] }
        ],
        outro: `X: Král prý odjel na sever. Snad je v bezpečí.` }),
      { t: 'info', id: 'rozhlas', x: 1636, again: 1, title: 'Převrat v rozhlase', label: 'Rádio', kicker: 'Večer 9. dubna 1940', req: 1, top: 130, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#2b3743', '#1a222b'); g.fillRect(0, 0, w, h); K.rect(g, '#4a3a2c', 0, 176, w, 50); K.rr(g, '#6b4a30', 196, 48, 248, 130, 14); K.rr(g, '#5a3d27', 372, 48, 72, 130, 14); K.rr(g, '#2f2318', 214, 66, 132, 78, 6); for (let i = 0; i < 11; i++) K.rect(g, '#8a6a48', 220, 72 + i * 6.4, 120, 2.6); K.rect(g, '#f0c878', 360, 70, 66, 30); for (let i = 0; i < 6; i++) K.rect(g, '#5a3d27', 366 + i * 10, 76, 1.6, 18); K.circ(g, '#2a1d12', 376, 128, 11); K.circ(g, '#2a1d12', 412, 128, 11); K.circ(g, K.rg(g, 392, 86, 130, 'rgba(255,210,130,.25)', 'rgba(255,210,130,0)'), 392, 86, 130); },
        text: 'Ještě ten večer promluvil v rozhlase **Vidkun Quisling**, předseda malé strany Nasjonal Samling, která neměla v parlamentu jediného poslance. Prohlásil se předsedou vlády a nařídil zastavit odpor. Historici to označují za první pokus o převrat provedený rozhlasem.\n\nV letech 1942 až 1945 stál v čele vlády, která sloužila okupantům. Jeho jméno se v mnoha jazycích stalo slovem pro zrádce. Po osvobození ho soud odsoudil k smrti a 24. října 1945 byl popraven.',
        den: ['Vidkun Quisling', 'Předseda strany Nasjonal Samling se 9. dubna 1940 v rozhlase prohlásil předsedou vlády. Později vedl kolaborantský režim, v říjnu 1945 byl popraven. Jeho jméno se stalo označením pro zrádce.', ['quis', 'quisR', 'ns']] },
      { t: 'exit', id: 'dal', x: 1960, to: 'elverum', label: 'Za králem na sever' }
    ]
  };

  /* ---------- Elverum ---------- */
  const G2 = [[0, 560], [2000, 560]];
  N.scenes.elverum = {
    w: 2000, title: 'Elverum, 10. dubna 1940', start: 140, mood: 'ticho', floor: 'snih', ground: G2, quiet: true, tint: 'rgba(18,28,46,.16)',
    sky: [[0, '#2b3d52'], [.6, '#5f7488'], [1, '#a9b3b8']],
    layers: [
      { p: .15, y0: 280, y1: 620, draw(g, R) { K.hills(g, { L: R.L, seed: 19, y: 500, h: 80, w: 560, col: '#54697c', haze: '#72879a' }); K.scatter(8, 0, R.L, 30, (x, r) => K.spruce(g, x, 500 + r() * 60, 40 + r() * 34, '#4a6072', 1)); } },
      { p: .5, y0: 260, y1: 640, draw(g, R) { K.scatter(28, 0, R.L, 56, (x, r) => { const h = 150 + r() * 110; K.spruce(g, x, 590, h, '#3a5160', 1); }); K.rect(g, '#b9c6d0', 0, 566, R.L, 80); } },
      { p: 1, y0: 60, y1: 900, draw(g, R) {
        if (R.has(1130, 420)) { K.house(g, 760, 562, 740, 200, 130, { wall: '#c9b48c', roof: '#dfe7ec', trim: '#f3efe4', nx: 9, ny: 2, ww: 34, wh: 48, door: '#4a3a2c', di: 4, glass: '#f0c878', chim: .24 }); K.rect(g, '#dfe7ec', 1078, 366, 120, 8); K.rect(g, '#8a7a5e', 1086, 374, 6, 186); K.rect(g, '#8a7a5e', 1184, 374, 6, 186); K.path(g, '#dfe7ec', 'M1062 372L1138 326L1214 372Z'); K.rect(g, '#8f8672', 1094, 556, 90, 8); }
        K.scatter(34, 0, 2000, 170, (x, r) => { const h = 240 + r() * 110; if (R.has(x, 140) && (x < 560 || x > 1740)) K.spruce(g, x, 564, h, '#2f4552', 1); });
        if (R.has(1650, 80)) { K.rect(g, '#5a4636', 1600, 420, 8, 144); K.rect(g, '#5a4636', 1692, 420, 8, 144); K.rect(g, '#6b5542', 1590, 416, 120, 84); K.rect(g, '#8a7258', 1597, 423, 106, 70); for (const [x, y, w, h, c] of [[1604, 430, 40, 54, '#f1ece0'], [1650, 432, 46, 26, '#e6dcc4'], [1652, 464, 40, 24, '#f1ece0']]) { K.rect(g, c, x, y, w, h); for (let i = 0; i < h / 8 - 2; i++) K.rect(g, '#8f8a7e', x + 5, y + 7 + i * 7, w - 12, 1.6); } }
        K.earth(g, G2, 2000, { a: '#cfd9e1', b: '#7f92a3', rim: '#f2f6f9', rw: 14 }); for (let i = 0; i < 46; i++) { const x = 160 + i * 38; if (R.has(x, 20)) K.ell(g, 'rgba(110,130,150,.45)', x, 582 + (i % 2) * 9, 8, 3.2, .1); } } }
    ],
    screen(g, t) { K.snowfall(g, N.view.w, N.view.h, t, 60, '#ffffff', 10); },
    intro: `*: Elverum, 10. dubna 1940. Král, vláda a poslanci ujeli před německými jednotkami na severovýchod od Osla.
S: V té škole dnes jednal král Haakon VII. s německým vyslancem.
T: A venku čekali lidé, jak to dopadne.`,
    items: [
      Object.assign({ t: 'npc', id: 'ingeborg', x: 650, req: 1, again: 1 }, ingeborg, {
        intro: `X: Učím tu dějepis. Netušila jsem, že si pro látku stačí vyjít před dveře.`,
        topics: [
          { id: 'ne', q: 'Co od krále chtěli?', s: `X: Aby zastavil odpor a jmenoval předsedou vlády Quislinga.
X: Král potom řekl ministrům, že to udělat nemůže, protože Quislingovi nevěří lid ani parlament. A kdyby vláda rozhodla jinak, vzdá se trůnu.
S: Nerozhodl za ně. Řekl jen, co sám podepsat nedokáže.
X: Vláda se za něj postavila. Druhý den nám Němci město rozbombardovali.`, den: ['Královo ne', 'Dne 10. dubna 1940 odmítl Haakon VII. německé ultimátum a jmenování Quislinga předsedou vlády. Kabinet ho podpořil. Následujícího dne německé letectvo zničilo střed Elverumu.', ['kneii', 'bombE', 'dvur40']] },
          { id: 'boje', q: 'Jak dlouho se Norsko bránilo?', s: `X: Dva měsíce. Na pomoc přišli Britové, Francouzi a Poláci.
S: Na konci května dobyli Spojenci zpět Narvik. Jenže Francie padala a vojáky odvolali.
X: Sedmého června odplul král s vládou z Tromsø do Británie. O tři dny později boje skončily.
S: Do Osla se vrátil 7. června 1945. Přesně po pěti letech.`, den: ['Dva měsíce bojů a exil', 'Boje v Norsku trvaly od 9. dubna do 10. června 1940. Král a vláda odpluli 7. června 1940 z Tromsø a po celou válku řídili odpor z Londýna. Haakon VII. se vrátil 7. června 1945.', ['tazeni', 'narvik', 'devon', 'exil']] },
          { id: 'londyn', q: 'Co mohl král dělat z Londýna?', s: `X: Mluvit. V létě 1940 ho vedení parlamentu pod německým nátlakem požádalo, aby se vzdal trůnu. Odmítl podruhé, tentokrát v rozhlase.
X: Lidé pak malovali na zdi jeho znak, písmeno H a sedmičku. Za to hrozilo vězení.
T: Jedno písmeno a jedna číslice. A režim se jich bál.`, den: ['Znak H7', 'Monogram krále Haakona VII. se stal symbolem věrnosti a odboje. Lidé ho psali na zdi a do sněhu, režim ho zakázal a trestal vězením.', ['h7', 'dvur40']] }
        ],
        outro: `X: Na nástěnce visí zprávy z moře. Bez těch lodí by se odtud válčit nedalo.` }),
      { t: 'info', id: 'lode', x: 1650, again: 1, title: 'Námořníci', label: 'Zprávy na nástěnce', kicker: 'Flotila Nortraship', req: 1, top: 176, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#54687a', '#93a3ad', '#c2c9ca'); g.fillRect(0, 0, w, h); K.water(g, 0, w, 140, 224, '#5d7384', '#2a3d4e'); for (const [x, y, s] of [[110, 146, .26], [290, 152, .3], [560, 144, .22]]) K.steamer(g, x, y, s, 0, { hull: '#4b5a66', fun: '#5b6872' }); K.steamer(g, 420, 184, .5, 0, { hull: '#38454f', fun: '#4b5863' }); K.glint(g, 0, w, 150, 220, 2, 'rgba(230,238,242,.5)', 22, 5); },
        text: 'Norské obchodní loďstvo patřilo na začátku války k největším na světě. Exilová vláda řídila lodě, které zůstaly mimo dosah okupantů, pod názvem **Nortraship**. Zhruba tisíc lodí a třicet tisíc námořníků vozilo Spojencům palivo, potraviny a zbraně.\n\nPřes čtyři tisíce z nich zahynulo. Ti, kteří přežili, čekali na uznání desítky let. Stát se jim omluvil až v roce 2013.',
        den: ['Nortraship', 'Exilová vláda řídila asi tisíc obchodních lodí s 30 000 námořníky, které zásobovaly Spojence. Přes 4 000 norských válečných námořníků zahynulo, stát se přeživším omluvil v roce 2013.', ['ntship', 'exil']] },
      { t: 'exit', id: 'dal', x: 1880, to: 'vemork', label: 'Do Telemarku' }
    ]
  };

  /* ---------- Vemork ---------- */
  const G3 = [[0, 486], [380, 492], [620, 570], [880, 648], [1040, 660], [1240, 660], [1400, 640], [1600, 560], [1740, 526], [2600, 522]];
  N.scenes.vemork = {
    w: 2600, title: 'Vemork, noc na 28. února 1943', start: 130, mood: 'ticho', floor: 'snih', ground: G3, quiet: true, tint: 'rgba(12,22,42,.22)',
    sky: [[0, '#0a1322'], [.6, '#1f3750'], [1, '#456079']],
    back(g, t) { const { w, top } = N.view; K.stars(g, w, 460, 90, t, 3, top); K.circ(g, K.rg(g, w * .78, top + 170, 170, 'rgba(220,232,244,.35)', 'rgba(220,232,244,0)'), w * .78, top + 170, 170); K.circ(g, '#e8eef4', w * .78, top + 170, 26); },
    layers: [
      { p: .1, y0: 60, y1: 620, draw(g, R) { K.mountain(g, { x: -180, y: 600, w: 900, h: 420, seed: 31, col: '#3f5870', haze: '#54708a', snow: .7, snowCol: '#a9bfd2', snowSh: '#7f98ae', peak: .55 }); K.mountain(g, { x: 520, y: 600, w: 820, h: 340, seed: 33, col: '#3f5870', haze: '#54708a', snow: .7, snowCol: '#a9bfd2', snowSh: '#7f98ae' }); K.rect(g, K.vg(g, 430, 620, 'rgba(40,62,86,0)', 'rgba(40,62,86,.95)'), 0, 430, R.L, 200); } },
      { p: .55, y0: 220, y1: 900, draw(g, R) {
        K.path(g, '#33495d', 'M-20 380L420 372L470 420L500 520L560 640L640 900L-20 900Z'); K.path(g, '#26394b', 'M420 372L470 420L500 520L560 640L640 900L520 900L440 620L400 460Z'); K.path(g, '#9fb4c6', 'M-20 380L420 372L446 396L300 392L-20 402Z');
        K.path(g, '#33495d', `M${R.L + 40} 376L1010 380L960 430L920 540L850 660L780 900L${R.L + 40} 900Z`); K.path(g, '#26394b', 'M1010 380L960 430L920 540L850 660L780 900L900 900L980 640L1040 470Z'); K.path(g, '#9fb4c6', `M${R.L + 40} 376L1010 380L986 404L1140 398L${R.L + 40} 396Z`);
        /* visutý most */ for (const x of [430, 1000]) { K.rect(g, '#1b2835', x - 5, 276, 10, 104); K.rect(g, '#1b2835', x + 13, 276, 10, 104); K.rect(g, '#1b2835', x - 7, 276, 32, 8); } g.strokeStyle = '#1b2835'; g.lineWidth = 3; g.beginPath(); g.moveTo(330, 372); g.lineTo(438, 280); g.quadraticCurveTo(720, 430, 1008, 280); g.lineTo(1110, 376); g.stroke(); K.rect(g, '#1b2835', 400, 370, 640, 7); for (let i = 1; i < 22; i++) { const u = i / 22, y = (1 - u) * (1 - u) * 280 + 2 * (1 - u) * u * 430 + u * u * 280; K.rect(g, '#1b2835', 438 + 570 * u, y, 1.6, 372 - y); }
        K.scatter(40, 0, R.L, 44, (x, r) => { const h = 40 + r() * 46; if (x < 380 || x > 1060) K.spruce(g, x, 382, h, '#22364a', 1); }); }, live(g, t) { const x = 560 + (Math.sin(t * .18) + 1) * 150; K.circ(g, K.rg(g, x, 358, 46, 'rgba(255,220,140,.5)', 'rgba(255,220,140,0)'), x, 358, 46); K.circ(g, '#ffe2a0', x, 358, 3); K.rect(g, '#101a25', x - 7, 346, 5, 24); } },
      { p: 1, y0: -40, y1: 900, draw(g, R) {
        if (R.has(2230, 420)) { K.path(g, '#2a3d50', 'M1880 524L1960 330L2120 250L2340 210L2640 190L2640 524Z'); K.path(g, '#93a9bc', 'M1960 330L2120 250L2340 210L2640 190L2640 214L2340 236L2130 276L1984 350Z'); K.pipes(g, 2330, 230, 2270, 330, 6); K.vemork(g, 2200, 524, 1.5); }
        K.scatter(51, 0, 2600, 150, (x, r) => { const h = 170 + r() * 90, y = gy(G3, x); if (R.has(x, 120) && (x < 360 || (x > 640 && x < 900) || (x > 1420 && x < 1700))) K.spruce(g, x, y + 4, h, '#20343f', 1); });
        K.earth(g, G3, 2600, { a: '#9db1c3', b: '#3c5267', rim: '#dbe6ef', rw: 14 }); if (R.has(1140, 220)) { K.path(g, '#7d99ae', 'M1000 676C1080 666 1200 666 1290 676L1330 900L960 900Z'); K.path(g, '#a9c2d3', 'M1040 684L1130 678L1180 700L1100 716ZM1190 730L1270 722L1290 760L1210 768Z'); }
        /* trať */ if (R.has(2100, 480)) { for (let x = 1760; x < 2600; x += 26) K.rect(g, '#4a3f38', x, 531, 15, 5); K.rect(g, '#2b333b', 1750, 527, 860, 4); }
        K.scatter(53, 100, 1740, 170, (x, r) => { const s = .7 + r() * .9; const dy = r() * 26; if (R.has(x, 130)) K.rock(g, x, gy(G3, x) + 24 + dy, s, '#4d6175', '#c9d7e3'); }); } }
    ],
    screen(g, t) { K.snowfall(g, N.view.w, N.view.h, t, 34, '#e4edf5', 6); },
    intro: `*: Vemork u města Rjukan, noc na 28. února 1943. Cesta vede dolů do rokle a zase nahoru. Jděte spolu.
S: Na skále před námi stojí elektrárna a továrna. Vyrábí se tu těžká voda, kterou chce Německo pro jaderný výzkum.`,
    items: [
      { t: 'info', id: 'rokle', x: 300, again: 1, title: 'Devět mužů', label: 'Rokle', kicker: 'Operace Gunnerside', req: 1, top: 130, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#13233a', '#4d6982'); g.fillRect(0, 0, w, h); K.stars(g, w, 120, 34, 1, 5, 0); K.path(g, '#2b4056', 'M0 70L190 66L250 130L290 224L0 224Z'); K.path(g, '#b9cbd9', 'M0 70L190 66L210 84L0 92Z'); K.path(g, '#2b4056', 'M640 60L430 66L390 120L340 224L640 224Z'); K.path(g, '#b9cbd9', 'M640 60L430 66L416 84L640 84Z'); K.at(g, 540, 66, .5, () => K.vemork(g, 0, 0, 1)); for (let i = 0; i < 9; i++) { const u = i / 8, x = 356 + u * 66, y = 208 - u * 128; K.circ(g, '#f4f7fa', x, y - 13, 3.6); K.path(g, '#eef3f7', `M${x - 5} ${y}L${x - 4} ${y - 10}L${x + 4} ${y - 10}L${x + 5} ${y}Z`); } K.path(g, '#89a4b8', 'M286 224L300 208L340 208L346 224Z'); },
        text: 'První pokus skončil v listopadu 1942 katastrofou. Dva britské kluzáky ztroskotaly a muže, kteří přežili, Němci popravili.\n\nV únoru 1943 to zkusilo **devět Norů** vycvičených v Británii. Most hlídali strážní, a tak sestoupili do rokle, přešli zamrzlou řeku a vyšplhali k železniční vlečce. V suterénu zničili zhruba 500 kilogramů těžké vody. Nepadl jediný výstřel a všem se podařilo uniknout.',
        den: ['Sabotáž ve Vemorku', 'V noci na 28. února 1943 zničilo devět norských parašutistů asi 500 kg těžké vody v továrně Norsk Hydro. Předchozí britský pokus v listopadu 1942 skončil havárií kluzáků a popravami.', ['gunner', 'gunnerS', 'hydroT']] },
      Object.assign({ t: 'npc', id: 'einar', x: 1840, req: 1, again: 1 }, einar, {
        intro: `X: Mluvte tiše. Jezdím tudy s vlaky roky a dnes je tu poprvé ticho, které něco znamená.`,
        topics: [
          { id: 'voda', q: 'K čemu ta voda byla?', s: `X: Nám řekli jen to, že je důležitá. Továrna Norsk Hydro ji jako jediná uměla vyrábět ve velkém.
S: Měla zpomalovat neutrony v reaktoru, ze kterého by šlo získat plutonium pro bombu.
T: Bylo k ní Německo opravdu blízko?
S: O tom se historici přou. Program byl roztříštěný a špatně řízený. Jenže to v roce 1943 nikdo zvenčí nevěděl.`, den: ['Těžká voda', 'Vemork byl jediným místem, kde se těžká voda vyráběla ve velkém. Měla sloužit jako moderátor v reaktoru. Jak moc sabotáže německý program zdržely, je mezi historiky sporné.', ['gunner', 'gunnerS']] },
          { id: 'trajekt', q: 'Tím to skončilo?', s: `X: Ne. O rok později chtěli zbytek zásob odvézt do Německa. Sudy měly 20. února 1944 přeplout jezero Tinnsjø na trajektu Hydro.
X: Odboj na loď v noci uložil nálož. Potopila se. Zahynulo osmnáct lidí a čtrnáct z nich byli Norové. Cestující a posádka.
T: Věděli předem, že tam budou?
X: Věděli.
S: Některá rozhodnutí nemají dobrou možnost. Jen horší a ještě horší.
X: U nás se o tom dodnes mluví potichu.`, den: ['Trajekt Hydro', 'Dne 20. února 1944 potopil odboj na jezeře Tinnsjø trajekt se zbytkem těžké vody. Zahynulo 18 lidí, z toho 14 Norů.', ['sfhydro', 'hydroT']] }
        ],
        outro: `X: Jděte podél kolejí. Na konci je vidět až k moři, tedy skoro. Tam měl odboj druhou cestu.` }),
      { t: 'info', id: 'autobus', x: 2340, again: 1, title: 'Shetlandský autobus', label: 'Druhá cesta', kicker: 'Severní moře, 1941 až 1945', req: 1, top: 150, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#1a2a3d', '#4a6074'); g.fillRect(0, 0, w, h); K.stars(g, w, 90, 24, 1, 8, 0); K.path(g, '#2f485c', 'M0 150C80 130 140 168 230 148S400 130 480 152S600 140 640 150L640 224L0 224Z'); K.at(g, 320, 150, 1.05, () => { K.path(g, '#e9e4d6', 'M-86-34C-74 0-50 16 0 17C50 16 78 0 92-42C56-26-44-22-86-34Z'); K.path(g, '#8f3b2f', 'M-74-8C-56 12-34 16 0 17C44 16 70 6 84-16C50-2-40 0-74-8Z'); K.rr(g, '#d9d3c2', -54, -62, 44, 34, 3); K.rect(g, '#2c4a62', -46, -54, 12, 12); K.rect(g, '#2c4a62', -28, -54, 12, 12); K.rect(g, '#5a4636', 14, -110, 5, 84); K.line(g, 'rgba(230,236,240,.6)', 1.4, [-84, -34, 16, -108, 90, -42]); }); K.path(g, '#22384a', 'M0 178C90 158 170 196 260 176S420 160 520 180S610 170 640 178L640 224L0 224Z'); },
        text: 'Od konce srpna 1941 pluly ze Shetland k norskému pobřeží obyčejné rybářské lodě. Jezdily v noci a hlavně v zimě, kdy je tma nejdelší. Vozily agenty, zbraně a vysílačky, zpátky braly uprchlíky.\n\nŘíkalo se tomu **Shetlandský autobus**. Lodě podnikly 198 plaveb a 44 členů posádek zahynulo. Na konci roku 1943 trasu převzaly tři rychlé stíhače ponorek a další ztráty už nepřišly. Kapitán Leif Larsen vyplul dvaapadesátkrát.',
        den: ['Shetlandský autobus', 'Od srpna 1941 spojovaly Shetlandy a okupované Norsko rybářské čluny s agenty, zbraněmi a uprchlíky. Uskutečnily 198 plaveb, zahynulo při nich 44 členů posádek.', ['shetB', 'shetA']] },
      { t: 'exit', id: 'dal', x: 2500, to: 'nabrezi', label: 'Na nábřeží v Oslu' }
    ]
  };

  /* ---------- nábřeží s osmi židlemi ---------- */
  const G4 = [[0, 560], [2000, 560]];
  N.scenes.nabrezi = {
    w: 2000, title: 'Oslo, Akershuskaia, dnes', start: 130, mood: 'ticho', floor: 'kamen', ground: G4, quiet: true,
    sky: [[0, '#9fb0bb'], [.6, '#cdd6da'], [1, '#e8e9e6']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.2, 130, 2], [.62, 170, 2.4], [.95, 110, 1.8]]) K.cloud(g, w * x, top + y, s, 'rgba(232,237,239,.8)', 'rgba(190,202,209,.7)'); },
    layers: [
      { p: .12, y0: 380, y1: 640, draw(g, R) { K.hills(g, { L: R.L, seed: 27, y: 512, h: 50, w: 640, col: '#a5b5bd', haze: '#bccacf' }); K.water(g, 0, R.L, 530, 640, '#aebfc8', '#8098a5'); } },
      { p: .6, y0: 40, y1: 700, draw(g, R) { K.akershus(g, 520, 600, 1.15, { wall: '#a8988c', roof: '#6a7a7c', hill: '#87968a' }); K.scatter(9, 60, 1000, 74, (x, r) => { const s = 1 + r() * .7; K.bush(g, x, 604, s, r() > .5 ? '#8f9f78' : '#9aa97e'); }); } },
      { p: 1, y0: 200, y1: 900, draw(g, R) {
        K.earth(g, G4, 2000, { a: '#a9b1a4', b: '#6f7a76', rim: '#c9cfc4', rw: 12 }); K.rect(g, '#9aa3a8', -40, 640, 2100, 22); K.rect(g, '#7f898f', -40, 662, 2100, 14); K.rect(g, K.vg(g, 676, 900, '#6f8794', '#3a5160'), -40, 676, 2100, 230);
        for (const [x, d] of [[800, 1], [880, 1], [1010, 1], [1120, -1], [1216, 1], [1340, 1], [1450, 1], [1530, 1]]) if (R.has(x, 60)) { K.ell(g, 'rgba(40,52,60,.22)', x + 6, 566, 42, 6); K.chair(g, x, 562, 1.16, d); }
        if (R.has(1730, 80)) { K.rect(g, '#59646c', 1690, 440, 6, 122); K.rect(g, '#59646c', 1766, 440, 6, 122); K.rr(g, '#f4f5f3', 1676, 424, 112, 78, 3); K.rect(g, '#38454f', 1686, 434, 60, 5); for (let i = 0; i < 6; i++) K.rect(g, '#aab2b6', 1686, 446 + i * 8, i === 5 ? 48 : 92, 2.4); } } }
    ],
    live(g, t) { K.glint(g, 0, 2000, 700, 880, t * .6, 'rgba(255,255,255,.4)', 34, 5); for (let i = 0; i < 2; i++) K.gull(g, 1300 + i * 220 + Math.sin(t * .2 + i) * 120, 220 + i * 40, .8, t * .7 + i); },
    intro: `*: Oslo, nábřeží Akershuskaia, dnes. Osm prázdných židlí stojí čelem k vodě.
S: Zůstaňme tu chvíli.`,
    items: [
      Object.assign({ t: 'npc', id: 'miriam', x: 640, req: 1, again: 1 }, miriam, {
        intro: `X: Dobrý den. Lidé tudy často projdou a ani si nevšimnou, že ty židle nemají sedáky.`,
        topics: [
          { id: 'zidle', q: 'Co ty židle znamenají?', s: `X: Je to Místo vzpomínky sochaře Antonyho Gormleyho. Nedá se na nich odpočinout a nikdo se na ně nevrátil.
X: Odtud 26. listopadu 1942 vyplula loď Donau. Vezla 529 lidí, mužů, žen a dětí. Ze Štětína je vlak odvezl do Osvětimi.
T: Kolik se jich vrátilo?
X: Z Norska bylo deportováno 773 Židů. Přežilo jich osmatřicet, některé prameny uvádějí čtyřiatřicet.`, den: ['Deportace norských Židů', 'Loď Donau odvezla 26. listopadu 1942 z Osla 529 lidí, celkem bylo deportováno 773 Židů. Přežilo jich 38, podle jiných pramenů 34. Na nábřeží je od roku 2000 připomíná osm prázdných židlí.', ['holoS', 'holoU', 'temny', 'gormley']] },
          { id: 'kdo', q: 'Kdo je zatýkal?', s: `X: Norská policie. Na rozkaz okupantů a Quislingova režimu, ale norští policisté, podle norských seznamů.
S: Trvalo dlouho, než to stát vyslovil nahlas.
X: Předseda vlády Jens Stoltenberg se omluvil 27. ledna 2012. Skoro sedmdesát let po tom ránu.`, den: ['Omluva roku 2012', 'Zatýkání Židů provedla norská policie. Za podíl Norů na deportacích se 27. ledna 2012 omluvil předseda vlády Jens Stoltenberg, v listopadu téhož roku i vedení policie.', ['temny', 'holoS']] },
          { id: 'deti', q: 'Dalo se někomu pomoct?', s: `X: Kolem tisíce lidí uteklo s pomocí odboje do Švédska. Často pěšky, v zimě, s dětmi.
X: Jeden příběh začíná v Praze. V roce 1939 přivezla organizace Nansenhjelpen do Norska asi sedmatřicet židovských dětí z Prahy a z Bratislavy. Část se jich ještě před okupací vrátila k rodičům.
S: A ty, které zůstaly?
X: Bydlely v dětském domově v Oslu. V listopadu 1942 je vychovatelka Nina Hasvold s přáteli tajně převedla přes hranici. Čtrnáct dětí, všechny přežily.
X: Z těch, které se vrátily domů, většina ne.`, den: ['Děti z Prahy a Bratislavy', 'Nansenhjelpen přivezla v roce 1939 do Norska asi 37 židovských dětí z Prahy a Bratislavy. Čtrnáct dětí z osloského domova odvedla v listopadu 1942 Nina Hasvold s pomocníky do Švédska. Získali titul Spravedliví mezi národy.', ['nhjelp', 'domov', 'hasvold']] }
        ],
        outro: `X: Děkuju, že jste se zastavili.` }),
      { t: 'info', id: 'sponka', x: 1730, again: 1, title: 'Kancelářská sponka', label: 'Informační tabule', kicker: 'Odpor učitelů, 1942', req: 1, top: 170, art: (g, w, h) => { g.fillStyle = '#3d4a56'; g.fillRect(0, 0, w, h); K.path(g, '#4a5966', 'M0 0L250 0L330 224L0 224Z'); K.path(g, '#33404b', 'M250 0L330 224L390 224L330 0Z'); for (let i = 0; i < 26; i++) K.line(g, 'rgba(255,255,255,.05)', 2, [i * 26, 0, i * 26 - 40, 224]); K.at(g, 214, 112, 2.1, () => { K.stroke(g, '#1f2830', 6, 'M-9 22L-9-20C-9-34 13-34 13-20L13 18C13 28-3 28-3 18L-3-14C-3-21 7-21 7-14L7 12'); K.stroke(g, '#dfe6ec', 4, 'M-10 20L-10-22C-10-36 12-36 12-22L12 16C12 26-4 26-4 16L-4-16C-4-23 6-23 6-16L6 10'); }); },
        text: 'V únoru 1942 nařídil Quislingův režim učitelům vstoupit do jednotného svazu a vychovávat děti v duchu jeho strany. Drtivá většina to odmítla. Přes **1 100 učitelů** režim zatkl a stovky z nich poslal na nucené práce až do Kirkenes u sovětské hranice.\n\nRodiče posílali úřadům protestní dopisy a učitelé neustoupili. Ustoupil režim, na podzim je propustil. Lidé tehdy nosili na klopě obyčejnou kancelářskou sponku. Znamenala: držíme spolu.',
        den: ['Odpor učitelů', 'V roce 1942 většina norských učitelů odmítla učit podle nacistického režimu. Přes 1 100 jich bylo zatčeno, režim ale nakonec ustoupil. Kancelářská sponka na klopě znamenala „držíme spolu“.', ['ucitel', 'ucitelB', 'sponka']] },
      { t: 'exit', id: 'dal', x: 1900, to: 'finnmark', label: 'Do Finnmarku' }
    ]
  };

  /* ---------- Finnmark ---------- */
  const G5 = [[0, 560], [700, 552], [1300, 560], [2200, 556]];
  N.scenes.finnmark = {
    w: 2200, title: 'Finnmark, jaro 1945', start: 130, mood: 'ticho', floor: 'snih', ground: G5, quiet: true,
    sky: [[0, '#6f8498'], [.55, '#b7bfc8'], [.82, '#ecd3c0'], [1, '#f3dcc4']],
    back(g) { const { w } = N.view; K.circ(g, K.rg(g, w * .7, 470, 260, 'rgba(255,214,170,.75)', 'rgba(255,214,170,0)'), w * .7, 470, 260); },
    layers: [
      { p: .1, y0: 340, y1: 620, draw(g, R) { K.hills(g, { L: R.L, seed: 35, y: 512, h: 60, w: 760, col: '#a8b4c2', haze: '#c5cbd2' }); K.water(g, 0, R.L, 520, 620, '#c9b9b0', '#8fa0ae'); } },
      { p: .5, y0: 400, y1: 700, draw(g, R) { K.hills(g, { L: R.L, seed: 44, y: 566, h: 26, w: 520, col: '#d5dce3', haze: '#b7c3cf' }); for (const [x, s] of [[190, .5], [330, .44], [610, .52], [760, .42], [980, .5]]) K.chimney(g, x, 568, s); } },
      { p: 1, y0: 100, y1: 900, draw(g, R) {
        for (const [x, s] of [[330, 1.25], [880, 1.4], [1160, 1.1]]) if (R.has(x, 110)) { K.chimney(g, x, gy(G5, x) + 4, s); for (const [a, b, q] of [[-90, -46, 60], [70, -60, 50], [104, -30, 44]]) K.line(g, '#2f2a2a', 8 * s, [x + a * s, gy(G5, x) + 2, x + (a + 18) * s, gy(G5, x) - q * s]); K.path(g, '#3a3434', `M${x - 120 * s} ${gy(G5, x) + 4}L${x - 100 * s} ${gy(G5, x) - 12}L${x + 116 * s} ${gy(G5, x) - 10}L${x + 134 * s} ${gy(G5, x) + 4}Z`); }
        /* nový dům */ if (R.has(1560, 260)) { const y = 558; K.house(g, 1400, y, 300, 128, 96, { wall: '#d9b25a', roof: '#5b4a44', trim: '#fbf7ec', nx: 4, ww: 30, wh: 40, door: '#3f6a5a', di: 1, chim: .7, glass: '#5f7a8c' }); for (let i = 0; i < 4; i++) K.rect(g, i % 2 ? '#d9b98a' : '#c9a672', 1740 + i * 6, y - 8 - i * 9, 130, 9); K.line(g, '#a9824f', 7, [1708, y, 1690, y - 150]); K.line(g, '#a9824f', 7, [1734, y, 1716, y - 150]); for (let i = 0; i < 5; i++) K.line(g, '#a9824f', 5, [1704 - i * 3.6, y - 24 - i * 27, 1730 - i * 3.6, y - 24 - i * 27]); }
        K.earth(g, G5, 2200, { a: '#e6ebef', b: '#93a5b4', rim: '#fdf6ee', rw: 15 }); K.scatter(61, 40, 2160, 120, (x, r) => { const s = .5 + r() * .6; if (R.has(x, 50)) K.tuft(g, x, gy(G5, x) + 10, s, '#a59a7c'); });
        if (R.has(1980, 40)) { K.rock(g, 1980, 560, 1.1, '#7c8890', '#f1f4f6'); } } }
    ],
    live(g, t, sc) { const on = sc.items.find(i => i.id === 'lucerna').done || sc.svit; K.raven(g, 1160, 392, .62, t, 0, 1); if (on) K.circ(g, K.rg(g, 1980, 500, 130, 'rgba(255,206,120,.55)', 'rgba(255,206,120,0)'), 1980, 500, 130); K.rect(g, '#2b333b', 1966, 486, 28, 42); K.rect(g, on ? '#ffdf9a' : '#8f9aa2', 1971, 492, 18, 30); K.rect(g, '#2b333b', 1962, 482, 36, 5); K.stroke(g, '#2b333b', 3, 'M1970 482C1970 464 1990 464 1990 482'); },
    intro: `*: Východní Finnmark, jaro 1945. Z vesnice zůstaly stát komíny.
S: Je to nejsevernější kraj Norska. Osvobodili ho jako první. Napřed ho ale spálili.`,
    items: [
      Object.assign({ t: 'npc', id: 'berit', x: 620, req: 1, again: 1 }, berit, {
        intro: `X: Tady stál náš dům. Teď vařím mezi komínem a plachtou.`,
        topics: [
          { id: 'ohen', q: 'Kdo vám dům vypálil?', s: `X: Němci, když na podzim ustupovali před Rudou armádou. Nechtěli jí nechat jedinou střechu.
X: Spálili kolem jedenácti tisíc domů, k tomu školy, kostely a čluny. Přes padesát tisíc lidí odvezli násilím na jih.
X: Dalších asi pětadvacet tisíc se schovalo v jeskyních a v horách. My taky. Začínala polární noc.`, den: ['Spálená země 1944', 'Při ústupu na podzim 1944 německá armáda vypálila Finnmark a sever Tromsu, asi 11 000 domů. Násilně evakuovala 50 000 až 75 000 lidí, zhruba 25 000 se jich ukrylo v jeskyních a horách.', ['spalena', 'spalenaB']] },
          { id: 'kirkenes', q: 'Kdo vás osvobodil?', s: `X: Kirkenes osvobodila Rudá armáda 25. října 1944. Na tři tisíce lidí tam přečkalo boje v dole v Bjørnevatnu. Narodilo se v něm i několik dětí.
S: V září 1945 sovětská vojska odešla.
X: Báli jsme se, že zůstanou. Nezůstala.`, den: ['Osvobození Kirkenes', 'Rudá armáda dobyla Kirkenes 25. října 1944. Několik tisíc obyvatel přečkalo boje v železnorudném dole Bjørnevatn. Sovětské jednotky odešly z Norska v září 1945.', ['osvF', 'bjorne', 'odchod']] },
          { id: 'konec', q: 'Jak skončila válka jinde?', s: `S: Osmého května 1945 a bez boje. V zemi tehdy bylo přes tři sta tisíc německých vojáků, zhruba jeden na devět obyvatel.
X: Potom přišly soudy. Popravili pětadvacet Norů, mezi nimi Quislinga.
S: A přišla i pomsta. Ženy, které měly vztah s německým vojákem, lidé ponižovali a tisíce z nich úřady zavřely do táborů bez soudu. Jejich děti to poznamenalo na celý život.
X: I to patří k osvobození.
S: Stát se dětem omluvil v roce 2000. Ženám až v roce 2018.`, den: ['Po osvobození', 'Válka v Norsku skončila 8. května 1945. Poválečné soudy vynesly i tresty smrti, popraveno bylo 25 Norů. Nejméně 5 000 žen, které měly vztah s německými vojáky, skončilo bez soudu v internačních táborech. Vláda se jim omluvila v říjnu 2018.', ['ocista', 'zenyK', 'zenyE', 'zenyN']] }
        ],
        outro: `X: Vidíte ten nový dům? Je první. Podle plánu jich bude tisíce.` }),
      { t: 'info', id: 'obnova', x: 1500, again: 1, title: 'Nový dům a nová politika', label: 'Rozestavěný dům', kicker: 'Po roce 1945', req: 1, top: 236, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#a9bccb', '#f1e2d2'); g.fillRect(0, 0, w, h); K.hills(g, { L: w, seed: 6, y: 160, h: 40, w: 400, col: '#a7b8c6', haze: '#c9d3da' }); K.rect(g, '#eef2f5', 0, 172, w, 54); const c = ['#d9b25a', '#b5503c', '#e9e4d6', '#7f9a7a', '#d9b25a']; for (let i = 0; i < 5; i++) K.house(g, 32 + i * 118, 182, 92, 42, 36, { wall: c[i], roof: '#5b4a44', trim: '#ffffff', nx: 3, ww: 13, wh: 18, door: '#4a3a32', di: 1, chim: .7 }); },
        text: 'Finnmark a sever Tromsu se stavěly znovu podle jednotných plánů. Stát nechal navrhnout jednoduché dřevěné domy s několika typovými půdorysy a stavbu financoval hlavně přes státní bytovou banku. Práce trvaly až do začátku 60. let a domy tam stojí dodnes.\n\nDruhé poučení bylo politické. Neutralita Norsko neochránila, a tak v roce **1949** patřilo k zakládajícím členům NATO. Jako jediné z nich tehdy sousedilo se Sovětským svazem.',
        den: ['Obnova severu a NATO', 'Finnmark a sever Tromsu se obnovovaly podle typových plánů až do začátku 60. let. Zkušenost z roku 1940 vedla Norsko k opuštění neutrality a 4. dubna 1949 patřilo k zakladatelům NATO.', ['obnovaF', 'obnovaN', 'nato', 'natoF']] },
      { t: 'ukol', id: 'lucerna', x: 1980, who: 'both', need: ['berit', 'obnova'], req: 1, label: 'Rozsvítit lucernu', name: 'lucerna', top: 140,
        async run(sc) { sc.svit = 1; await N.wait(900); await N.ui.say(`M: Tohle bych raději zapomněl.
S: Právě proto nesmíš.
M: Osm židlí. Jedna sponka. Jedno „ne“. Komíny ve sněhu.
M: Ponesu to.`); N.ui.closeDlg(); } },
      { t: 'exit', id: 'dal', x: 2100, label: 'K Bifröstu' }
    ]
  };

  N.chapters.valka = {
    cover: ['finnmark', 520], title: 'Pět let okupace', short: 'Válka', where: 'Oslofjord, Rjukan, Oslo a Finnmark, 1940 až 1945', min: 13, solemn: true, scenes: ['oscarsborg', 'elverum', 'vemork', 'nabrezi', 'finnmark'], colors: ['#1f364c', '#a9b3b8'],
    about: 'Německý útok, královo ne, odboj, deportace norských Židů a vypálený sever. Kapitola je bez miniher a bez bodů.',
    sum: ['Norsko bylo neutrální, Německo ho přesto 9. dubna 1940 napadlo kvůli rudě a přístavům.', 'Král Haakon VII. odmítl jmenovat Quislinga a s vládou vedl odpor z Londýna.', 'Z Norska bylo deportováno 773 Židů. Zatýkala je norská policie a stát se za to v roce 2012 omluvil.', 'Odboj měl mnoho podob, od sabotáže ve Vemorku po učitele, kteří odmítli sloužit režimu.', 'Německá armáda při ústupu vypálila Finnmark. Po válce země opustila neutralitu a vstoupila do NATO.']
  };
})();
