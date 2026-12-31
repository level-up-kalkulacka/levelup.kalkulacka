/* Kapitola 1: vikingové. Osada u fjordu, plavba na západ a dnešní archeologie. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  N.src({
    vikSlovo: ['Oxford University Press: původ slova viking', 'https://blog.oup.com/2009/07/vikings/'],
    vikZivot: ['Life in Norway: všední den ve vikinské době', 'https://www.lifeinnorway.net/viking-lifestyle'],
    vikJidlo: ['National Geographic: co jedli vikingové', 'https://www.nationalgeographic.com/history/article/eat-like-viking-food-cooking-diet-fare'],
    zenyNM: ['Dánské národní muzeum: ženy ve vikinské době', 'https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-viking-age/the-people/women/'],
    zenyH: ['History.com: život žen ve vikinské době', 'https://www.history.com/articles/what-was-life-like-for-women-in-the-viking-age'],
    lindis: ['English Heritage: vikinský nájezd na Lindisfarne', 'https://www.english-heritage.org.uk/visit/places/lindisfarne-priory/history/viking-raid'],
    lindisWH: ['World History Encyclopedia: nájezdy na Británii', 'https://www.worldhistory.org/article/1197/viking-raids-in-britain/'],
    lodPBS: ['PBS Nova: tajemství vikinských lodí', 'https://www.pbs.org/wgbh/nova/article/viking-ships'],
    lodW: ['Wikipedie: vikinská loď', 'https://www.wikiwand.com/en/articles/Viking_ship'],
    gokstad: ['Wikipedie: loď z Gokstadu', 'https://en.wikipedia.org/wiki/Gokstad_ship'],
    replika: ['Wikipedie: replika Viking z roku 1893', 'https://en.wikipedia.com/wiki/Viking_(replica_Viking_longship)'],
    rohyNM: ['Dánské národní muzeum: přilby', 'https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-viking-age/weapons/helmets/'],
    rohyH: ['History.com: nosili vikingové rohy?', 'https://www.history.com/articles/did-vikings-really-wear-horned-helmets'],
    gulating: ['Wikipedie: Gulating', 'https://en.wikipedia.org/wiki/Gulating'],
    gulatingU: ['Univerzita v Bergenu: Gulating', 'https://landslovjubileet.uib.no/en/tingfarebolken/gulatinget'],
    shetland: ['Shetland.org: vikinské dědictví', 'https://www.shetland.org/blog/shetlands-viking-legacy'],
    uphelly: ['Shetland.org: Up Helly Aa', 'https://www.shetland.org/things/events/up-helly-aa/lerwick-up-helly-aa'],
    faery: ['Wikipedie: osídlení Faerských ostrovů', 'https://Www.Wikipedia.org/wiki/Norse_settlement_in_the_Faroe_Islands'],
    island: ['Národní park Þingvellir: osídlení Islandu', 'https://thingvellir.is/en/education/history/settlement-of-iceland'],
    islandWH: ['World History Encyclopedia: vikingové na Islandu', 'https://www.worldhistory.org/article/1310/the-vikings-in-iceland/'],
    gronsko: ['Smithsonian: proč zmizeli grónští vikingové', 'https://www.smithsonianmag.com/history/why-greenland-vikings-vanished-180962119/'],
    hvalsey: ['Wikipedie: kostel Hvalsey', 'https://en.wikipedia.org/wiki/Hvalsey_Church'],
    vinland: ['Nature: důkaz o pobytu Evropanů v Americe roku 1021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8770119'],
    vinlandS: ['Smithsonian: vikingové na Newfoundlandu', 'https://www.smithsonianmag.com/science-nature/new-dating-method-shows-vikings-occupied-newfoundland-in-1021-ce-180978903/'],
    modrozub: ['Bluetooth SIG: původ názvu', 'https://bluetooth.com/about-us/bluetooth-origin/'],
    modrozubS: ['Snopes: Bluetooth', 'https://www.snopes.com/bluetooth-etymology/'],
    oseberg: ['Wikipedie: loď z Osebergu', 'https://en.wikipedia.org/wiki/Oseberg_ship'],
    osebergK: ['Kulturhistorisk museum: nález z Osebergu', 'https://khm.uio.no/english/research/projects/saving-oseberg/oseberg-find'],
    osebergN: ['National Geographic: pohřeb v lodi', 'https://www.nationalgeographic.com/history/history-magazine/article/viking-oseberg-ship'],
    vikMuz: ['Bygg.no: otevření muzea se posouvá na 2028', 'https://www.bygg.no/oslo-statsbudsjett-statsbygg/apningen-av-vikingtidsmuseet-skyves-til-2028/2976057'],
    vikMuzD: ['Dagsavisen: Vikingtidsmuseet', 'https://www.dagsavisen.no/notice/10647603'],
    harald: ['Science Norway: existoval Harald Krásnovlasý?', 'https://www.sciencenorway.no/history-viking-age-vikings/did-the-legendary-viking-king-harald-fairhair-really-exist-historians-arent-so-sure/2652874'],
    haraldW: ['Wikipedie: bitva u Hafrsfjordu', 'https://EN.wikipedia.com/wiki/Battle_of_Hafrsfjord'],
    stikl: ['Velká norská encyklopedie: bitva u Stiklestadu', 'https://snl.no/Slaget_på_Stiklestad'],
    stiklM: ['Národní centrum Stiklestad', 'https://stiklestad.no/en/om-oss/historiske-stiklestad/'],
    pavi: ['Live Science: štíty z Gokstadu', 'https://www.livescience.com/1100-year-old-ceremonial-viking-shields-were-actually-used-in-battle-study-suggests'],
    paviU: ['University of Southern California: loď z Gokstadu', 'https://scalar.usc.edu/works/the-viking-world/gokstad-ship'],
    bygdoy: ['Visit Norway: muzea na Bygdøy', 'https://www.visitnorway.com/things-to-do/bygdoy/'],
    kontiki: ['Muzeum Kon-Tiki: plavba roku 1947', 'https://www.kon-tiki.no/en/heyerdahls-expeditions/kon-tiki']
  });

  const ragnhild = { name: 'Ragnhild', role: 'paní dvora, rok 990', bg: '#5b7a52', look: { skin: '#e9b995', hair: '#8a5a34', hs: 'braid', fem: true, top: 'tunic', c1: '#5a7a4a', c2: '#e8d9b0', c3: '#7a3d2a', dress: -6, hem: '#d8b45a', seed: .3 } };
  const ketil = { name: 'Ketil', role: 'stavitel lodí', bg: '#8a5a34', look: { skin: '#dfa67e', hair: '#9a5a2a', hs: 'short', beard: '#9a5a2a', bs: 'long', top: 'tunic', c1: '#4f6e86', c2: '#d8b45a', c3: '#4a4238', prop: 'wrench', boots: '#3b2c22', wide: 1.12, seed: .6 } };
  const ingrid = { name: 'Ingrid', role: 'archeoložka, dnešní Tønsberg', bg: '#3c6f8c', look: { skin: '#f0c8a6', hair: '#b5793f', hs: 'bun', fem: true, top: 'jacket', c1: '#e07a2c', c2: '#f7e6c8', c3: '#39434f', boots: '#5a4030', prop: 'tablet', seed: .8 } };
  const thing = (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#8cc7dc', '#f3e7c6'); g.fillRect(0, 0, w, h); K.mountain(g, { x: -40, y: 170, w: 360, h: 150, seed: 7, col: '#5f95a8', haze: '#b9d8d8', snow: .3 }); K.mountain(g, { x: 330, y: 170, w: 380, h: 130, seed: 9, col: '#5f95a8', haze: '#b9d8d8', snow: .3 }); K.rect(g, '#7a9f5a', 0, 158, w, 70); K.ell(g, '#6a8f4c', 320, 196, 300, 34); const L = [['#8a4a32', '#9a5a2a'], ['#4f6e86', '#d9d4ca'], ['#5a7a4a', '#3a2a22'], ['#7a5a80', '#c9a05a'], ['#a07a3a', '#8a5a34'], ['#39566e', '#5a4636'], ['#7a3d2a', '#d9d4ca']]; L.forEach(([c1, hair], i) => { const x = 96 + i * 75; g.save(); g.translate(x, 206 + Math.sin(i * 1.05) * -8); g.scale(i > 3 ? -.72 : .72, .72); N.person(g, { skin: '#e3ad86', hair, hs: 'short', beard: hair, bs: i % 2 ? 'long' : undefined, top: 'tunic', c1, c2: '#e8d9b0', c3: '#4a4238', prop: i === 3 ? 'staff' : null }, { t: i }); g.restore(); }); };

  /* ---------- osada u fjordu ---------- */
  const G1 = [[0, 560], [950, 560], [1150, 554], [1850, 556], [2050, 514], [2420, 512], [2620, 556], [3200, 556]];
  N.scenes.osada = {
    w: 3200, title: 'Osada u fjordu, asi rok 990', start: 150, mood: 'vikingove', floor: 'trava', ground: G1,
    sky: [[0, '#4f9dc2'], [.45, '#a9d6df'], [.8, '#f6e8c9'], [1, '#f6e8c9']],
    back(g) { const { w, top } = N.view; K.circ(g, K.rg(g, w * .2, 250, 240, 'rgba(255,246,214,.9)', 'rgba(255,246,214,0)'), w * .2, 250, 240); K.cloud(g, w * .72, top + 190, 1.5, 'rgba(255,255,255,.85)', 'rgba(210,228,232,.9)'); K.cloud(g, w * .42, top + 130, 1, 'rgba(255,255,255,.7)'); },
    layers: [
      { p: .08, y0: 60, y1: 560, draw(g, R) { let x = -160, i = 0; while (x < R.L) { K.mountain(g, { x, y: 540, w: 620, h: 270 + (i * 67) % 120, seed: 41 + i, col: '#6aa0b6', haze: '#cfe4e4', snow: .36, snowSh: '#c0d8e6' }); x += 360; i++; } } },
      { p: .2, y0: 120, y1: 580, draw(g, R) { let x = -220, i = 0; while (x < R.L) { K.mountain(g, { x, y: 560, w: 540, h: 240 + (i * 83) % 130, seed: 71 + i, col: '#4a8493', haze: '#a9cfcc', ribs: 5, rough: .34 }); x += 470; i++; } }, live(g, t) { K.waterfall(g, 356, 300, 13, 236, t); } },
      { p: .34, y0: 500, y1: 760, draw(g, R) { K.water(g, 0, R.L, 520, 760, '#8cc3c9', '#3c7f94'); K.path(g, '#5a8f73', 'M560 532C620 500 700 498 760 516S900 512 940 532Z'); K.scatter(4, 590, 920, 26, (x, r) => K.spruce(g, x, 520, 26 + r() * 20, '#3f7560')); }, live(g, t) { K.glint(g, 0, 1700, 526, 640, t, 'rgba(255,255,255,.6)', 30, 3); K.vikingShip(g, 260 + (t * 5) % 900, 540, .2, t, {}); } },
      { p: .6, y0: 420, y1: 760, draw(g, R) { K.hills(g, { L: R.L, seed: 6, y: 560, h: 46, w: 420, col: '#88ad5c', haze: '#6d9850' }); K.scatter(9, 0, R.L, 92, (x, r) => { const h = 60 + r() * 60, b = r(); if (b > .45) K.spruce(g, x, 566, h, '#467a57'); else K.birch(g, x, 566, h, '#93b95c'); }); } },
      { p: 1, y0: -60, y1: 900, draw(g, R) {
        K.scatter(15, 0, 2600, 190, (x, r) => { const h = 170 + r() * 90, b = r(); if (R.has(x, 120) && (x < 330 || x > 1900 || (x > 1120 && x < 1240))) { if (b > .4) K.spruce(g, x, 562, h, '#2f6a4c'); else K.birch(g, x, 562, h, '#86ad4f'); } });
        if (R.has(760, 420)) K.longhouse(g, 760, 562, 1.22); if (R.has(1530, 300)) K.shipyard(g, 1530, 516, 1.12);
        K.earth(g, [[0, 560], [950, 560], [1150, 554], [1850, 556], [2050, 514], [2420, 512], [2620, 556], [2700, 588], [2780, 690], [3200, 900]], 3200, { a: '#7ba353', b: '#4d6b3a', rim: '#a9c86c', rw: 13 });
        /* ječné pole */ for (let i = 0; i < 64; i++) { const x = 60 + i * 5.2; if (R.has(x, 12)) { K.line(g, '#c99c35', 1.8, [x, 574 + (i % 4) * 9, x + 2, 548 + (i % 4) * 9]); K.ell(g, '#ecc75c', x + 2.4, 545 + (i % 4) * 9, 2.2, 6, .2); } }
        K.scatter(18, 0, 2640, 58, (x, r) => { const s = .7 + r() * .7, y = 566 + r() * 10; if (R.has(x, 30)) K.tuft(g, x, x > 1850 ? gy(x) + 6 : y, s, r() > .5 ? '#a3c466' : '#5d8442'); }); K.scatter(27, 420, 2600, 140, (x, r) => { const c = ['#ffffff', '#f4d35e', '#d86f8a'][Math.floor(r() * 3)], y = gy(x) + 12 + r() * 40; if (R.has(x, 20)) K.flower(g, x, y, c, 1.1); });
        /* sněmoviště */ if (R.has(2240, 260)) { for (const [x, s, c] of [[2110, 1.05, '#8a969e'], [2180, .7, '#7a868e'], [2300, .75, '#7a868e'], [2372, 1.1, '#8a969e']]) K.rock(g, x, gy(x) + 4, s, c, '#a9bd8a'); K.runestone(g, 2240, 516, 1.3); K.pillar(g, 2076, 520, 200, 12, '#8a6238'); K.path(g, '#b8322b', 'M2082 322L2150 334L2130 352L2150 372L2082 366Z'); }
        /* sudy, prkna a sušák */ if (R.has(1330, 140)) { K.barrels(g, 1262, 560, .9); for (let i = 0; i < 4; i++) K.rect(g, i % 2 ? '#b98a4e' : '#a47640', 1720 + i * 5, 548 - i * 9, 150, 9); } if (R.has(2540, 180)) { K.rack(g, 2560, 556, .84); }
        /* voda a molo */ K.rect(g, K.vg(g, 610, 900, '#3f8598', '#164358'), 2712, 612, 540, 300); if (R.has(3000, 260)) K.pier(g, 2690, 3240, 556, '#9a7448', 110); } },
      { p: 1.36, y0: 640, y1: 900, draw(g, R) { K.scatter(5, 0, R.L * .78, 300, (x, r) => K.bush(g, x, 800, 2.6 + r() * 1.3, '#38603a')); } }
    ],
    live(g, t, sc) {
      for (let i = 0; i < 6; i++) { const u = (t * .16 + i / 6) % 1; K.circ(g, `rgba(235,235,230,${.42 * (1 - u)})`, 760 + Math.sin(u * 5 + i) * 14 + u * 46, 312 - u * 190, 12 + u * 26); }
      K.goat(g, 1190, 556, 1.1, t, -1); K.goat(g, 1106, 558, 1, t + 2, 1, '#b9a78c'); for (let i = 0; i < 4; i++) K.gull(g, 2500 + i * 170 + Math.sin(t * .4 + i) * 60, 250 + i * 26 + Math.sin(t * .7 + i * 2) * 20, .9, t + i);
      const wind = sc.items.find(i => i.id === 'vitr').done; if (!wind) { K.rect(g, '#6b4a2e', 2954, 248, 12, 340); K.line(g, '#6b4a2e', 7, [2820, 300, 3100, 300]); K.rr(g, '#d9c9a8', 2826, 300, 268, 20, 9); }
      K.vikingShip(g, 2960, 636, 1.18, t, { sail: wind ? 1 : 0 });
    },
    over(g, t) { K.pier(g, 2690, 3240, 560, '#9a7448', 0); K.glint(g, 2720, 3240, 640, 860, t, 'rgba(255,255,255,.35)', 18, 8); },
    intro: `*: Západní Norsko, zhruba rok 990. Ze střechy dlouhého domu stoupá kouř a u vody někdo tluče do dřeva.
T: Vůně kouře, moře a ovcí. Jako bych přijel k babičce.
S: Muninn si z téhle doby nepamatuje vůbec nic. Zkusme se zeptat paní u dveří.`,
    items: [
      Object.assign({ t: 'npc', id: 'ragnhild', x: 940, req: 1, again: 1 }, ragnhild, {
        intro: `X: Vítejte na dvoře. Jestli jdete loupit, nejbližší klášter je za mořem.
S: Jen se ptáme. Hledáme vzpomínky pro jednoho havrana.
X: Tak to ano. Ale mluvte u práce, ječmen nepočká.`,
        topics: [
          { id: 'kdo', q: 'Takže vy jste vikingové?', s: `X: Já jsem hospodyně. Viking je ten, kdo vyplul na výpravu, a takových je tu jen pár.
X: Ostatní sejí ječmen, starají se o dobytek a suší ryby. Většinu roku si nás splete s vikingy leda kostelník.
S: Takže spíš práce na sezonu než národ.
T: A odkud se to slovo vzalo?
X: O to se učenci hádají dodnes. Možná z vík, tedy zátoka. Možná úplně odjinud.`, den: ['Kdo byl viking', 'Slovo označovalo spíš účastníka námořní výpravy než celý národ. Většina lidí hospodařila, rybařila a obchodovala. Původ slova je sporný, často se spojuje s „vík“, zátoka.', ['vikSlovo', 'vikZivot', 'vikJidlo']] },
          { id: 'zeny', q: 'Co všechno tu řídíte vy?', s: `X: Dvůr. Zásoby, lidi, stříbro. Když je muž na moři, rozhoduju za oba.
X: Svobodná žena smí mít vlastní majetek a může se rozvést, třeba když ji muž bije nebo jeho rodina zchudne. O otrocích se ale bavíme jinak. Ti nerozhodují o ničem.
T: A ten klíč u pasu je odznak moci?
X: To napadlo i vaše badatele. Jenže pak spočítali hroby a klíč našli zhruba v každém dvacátém ženském.
S: Symbol se holt vystavuje líp než statistika.`, den: ['Ženy ve vikinské době', 'Svobodné ženy vedly hospodářství, mohly vlastnit majetek a za jistých podmínek se rozvést. Klíče jako symbol paní domu jsou zčásti mýtus: našly se asi v 5 % ženských hrobů.', ['zenyNM', 'zenyH']] },
          { id: 'proc', q: 'Proč muži odplouvají?', s: `X: Kvůli kořisti, obchodu a půdě. Orné země je tu mezi horami málo a synů bývá dost.
X: V roce 793 přepadli naši klášter Lindisfarne v Anglii. Od té doby tam nemáme nejlepší pověst.
S: Historici tím rokem začínají celou dobu vikinskou.
X: Protože ho někdo zapsal. Mniši psát uměli a zlobili se. My jsme si to jen vyprávěli.
T: Takže první recenze byla jedna hvězdička a zůstala navrchu tisíc let.`, den: ['Lindisfarne 793', 'Nájezd na anglický klášter v červnu 793 se tradičně bere jako začátek doby vikinské. Lákalo hlavně bohatství, později i půda. Písemné zprávy pocházejí většinou od přepadených.', ['lindis', 'lindisWH']] }
        ],
        outro: `X: Jestli máte namířeno na západ, zajděte za Ketilem. Staví nejlepší lodě v celém fjordu a sám vám to řekne.` }),
      { t: 'pero', id: 'sobota', x: 480, y: 318, title: 'Den mytí', text: 'Norská sobota se jmenuje lørdag, ze staroseverského laugardagr, tedy den mytí. Zatímco ostatní dny patří bohům, sobota patřila koupeli. Na zanedbané barbary to nevypadá.', zdroje: ['dny', 'dnyH'] },
      Object.assign({ t: 'npc', id: 'ketil', x: 1680, req: 1, again: 1, face: -1 }, ketil, {
        intro: `X: Kdo sáhne na prkno, ten brousí.
T: Jen se dívám.
X: To říkají všichni. A pak sáhnou.`,
        topics: [
          { id: 'lod', q: 'V čem je ta loď tak dobrá?', s: `X: Prkna kladu přes sebe jako šupiny a spojuju je železnými nýty. Trup je lehký a na vlnách se ohne, místo aby praskl.
X: Ponor má sotva metr. Vyjedete s ní až na pláž a po řece se dostanete hluboko do vnitrozemí.
S: A jak je rychlá?
X: Obvykle pět až deset uzlů. S dobrým větrem i přes patnáct.
T: To je skoro třicet kilometrů v hodině. Bez motoru, bez aplikace a s kozou na palubě.`, den: ['Čím vynikala vikinská loď', 'Trup z překládaných prken (klinkerová stavba) byl lehký a pružný, ponor měl kolem metru. Běžná rychlost byla 5 až 10 uzlů, ve špičce přes 15.', ['lodPBS', 'lodW']] },
          { id: 'atlantik', q: 'Přeplavila by i Atlantik?', s: `X: A proč ne?
S: V roce 1893 to zkusili znovu. Postavili věrnou kopii lodi z Gokstadu a kapitán Magnus Andersen s ní doplul z Bergenu na Newfoundland za 28 dní.
T: Pokračovali na světovou výstavu do Chicaga. Ta se konala na počest Kolumba.
X: Kdo je Kolumbus?
S: Přesně na tohle chtěli upozornit.`, den: ['Loď Viking 1893', 'Kopie gokstadské lodi přeplula s dvanáctičlennou posádkou z Bergenu na Newfoundland za 28 dní a pak zamířila na výstavu do Chicaga.', ['gokstad', 'replika']] },
          { id: 'rohy', q: 'Kde máš přilbu s rohy?', s: `X: S rohy? Koho bych do nich nabíral, seno?
T: Dnes je nosí hlavně sportovní fanoušci. A všichni si myslí, že po vás.
S: Přitom je proslavily až kostýmy pro Wagnerovy opery v Bayreuthu roku 1876. Nejzachovalejší vikinská přilba se našla v Gjermundbu v roce 1943 a je úplně hladká.
X: Rozumná. Rohy by se ti akorát zachytily v lanoví.`, den: ['Přilby bez rohů', 'Žádná nalezená vikinská přilba rohy nemá. Téměř celá se dochovala jediná, z norského Gjermundbu. Rohy zpopularizovaly kostýmy k Wagnerovu Prstenu z roku 1876.', ['rohyNM', 'rohyH']] }
        ],
        outro: `X: Loď je hotová, až na tři nýty nahoře na hraně. Zlomilo se mi kladivo. Neznáte někoho, kdo by měl nějaké po ruce?
T: Náhodou ano.` }),
      { t: 'ukol', id: 'nyty', x: 1480, who: 'sif', need: ['ketil'], hide: 1, req: 1, label: 'Zatlouct nýty', name: 'tři nýty na lodi', top: 180,
        async run(sc, it) { const h = N.heroes.sif; for (let i = 0; i < 3; i++) { h.act = .32; if (N.sfx) N.sfx.play('hammer'); sc.fx.push({ t: 0, d: .3, draw(g, u) { for (let k = 0; k < 7; k++) { const a = -Math.PI * (k + .5) / 7; K.circ(g, `rgba(255,214,110,${1 - u})`, it.x + 34 + Math.cos(a) * u * 70, 470 + Math.sin(a) * u * 56, 4 * (1 - u) + 1); } } }); await N.wait(430); }
          await N.ui.say(`X: Tři nýty, tři údery. Takové kladivo bych chtěl.
S: To už řekl jeden obr. Nedopadlo to dobře.
X: Loď je vaše. Teď ještě vítr a můžete jet.`, Object.assign({ id: 'ketil' }, ketil)); N.ui.closeDlg(); } },
      { t: 'info', id: 'snem', x: 2240, again: 1, title: 'Sněm zvaný ting', label: 'Sněmoviště', kicker: 'Kopec nad osadou', req: 1, top: 200, art: thing,
        text: 'Spory a zákony řeší svobodní muži na shromáždění, kterému říkají **ting**. Největší na západě je Gulating, který fungoval zhruba od roku 900 do roku 1300. Zpočátku na něj směli všichni svobodní sedláci, později posílali zástupce.\n\nZákony se dlouho předávaly zpaměti. Pozdější zákoník Gulatingu patří k nejstarším zapsaným zákonům v Norsku. A slovo přežilo: dnešní parlament se jmenuje **Storting**, velký sněm.',
        den: ['Gulating', 'Sněm svobodných sedláků na západě Norska (asi 900 až 1300) řešil spory a schvaloval zákony. Slovo ting žije dál v názvu parlamentu Storting, tedy velký sněm.', ['gulating', 'gulatingU']],
        after: `T: Celý zákoník zpaměti. Já si nepamatuju ani heslo k wifi.
S: Proto jsme tu kvůli Muninnovi, a ne kvůli tobě.` },
      { t: 'pero', id: 'modrozub', x: 2076, y: 262, title: 'Král v telefonu', text: 'Bezdrátová technologie Bluetooth má jméno po dánském králi Haraldu Modrozubovi z 10. století, protože prý také spojoval, co bylo rozdělené. Znak složili z run jeho iniciál H a B. Thor na to rád upozorňuje, kdykoli se mu nepřipojí sluchátka.', zdroje: ['modrozub', 'modrozubS'] },
      { t: 'ukol', id: 'vitr', x: 2790, who: 'thor', need: ['nyty'], hide: 1, req: 1, label: 'Přivolat vítr', name: 'vítr do plachty', top: 150,
        async run(sc) { const h = N.heroes.thor; h.act = .32; if (N.sfx) { N.sfx.play('axe'); N.sfx.play('thunder'); } sc.fx.push({ t: 0, d: 1.6, draw(g, u) { g.strokeStyle = `rgba(255,255,255,${.7 * (1 - u)})`; g.lineWidth = 3; g.lineCap = 'round'; for (let k = 0; k < 9; k++) { const x = 2560 + u * 620 + (k * 97) % 260, y = 300 + k * 26; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 60, y - 14, x + 90, y + 14, x + 150, y - 4); g.stroke(); } } }); await N.wait(700);
          await N.ui.say(`T: Hotovo. Pořádný vítr.
S: Thore, tenhle fouká na Švédsko.
T: Moment. Teď je to správně. Ten první byl zkušební.`); N.ui.closeDlg(); } },
      { t: 'hra', id: 'plavba', game: 'veslovani', x: 2960, need: ['nyty', 'vitr'], hide: 1, req: 1, label: 'Vyplout na západ', name: 'plavba na západ', top: 150,
        opt: { stops: [
          { short: 'Shetlandy', title: 'Shetlandy', kicker: 'První zastávka', text: 'Seveřané ostrovy osídlili zhruba v 9. století a zůstali dlouho. Pod skotskou vládu přešly až roku 1469. Severský původ má dodnes většina místních jmen.\n\nPoslední lednové úterý tu slaví Up Helly Aa. Průvod s pochodněmi táhne městem repliku dlouhé lodi a nakonec ji spálí. Je to tradice z konce 19. století, ne od vikingů, ale nikomu to nevadí.' },
          { short: 'Faerské ostrovy', title: 'Faerské ostrovy', kicker: 'Druhá zastávka', text: 'Seveřané sem dopluli kolem začátku 9. století. Jméno se nejčastěji vykládá jako Ovčí ostrovy a sedí i dnes: ovcí tu žije asi 70 000, lidí kolem 55 000.\n\nOstrovy patří k Dánskému království, ale mají vlastní vládu i parlament Løgting, který navazuje na sněm z vikinské doby.' },
          { short: 'Island', title: 'Island', kicker: 'Třetí zastávka', text: 'Osidlování začalo kolem roku 870. Lidi z Norska sem hnal nedostatek půdy i spory doma. V roce 930 se na pláni Þingvellir sešel **Althing**, sněm celého ostrova.\n\nIsland pak žil přes tři století bez krále, než se roku 1262 podřídil norské koruně. A právě tady lidé později zapsali příběhy o Odinovi, Thorovi a Sif.' },
          { short: 'Grónsko', title: 'Grónsko', kicker: 'Čtvrtá zastávka', text: 'Kolem roku 985 sem Erik Rudý přivedl osadníky z Islandu. Z pětadvaceti lodí jich podle vyprávění doplulo čtrnáct.\n\nOsady vydržely víc než čtyři století. Poslední písemná zpráva o nich je z roku 1408 a popisuje svatbu v kostele Hvalsey. Pak je ticho. Mluví se o ochlazení, izolaci i úpadku obchodu, jednu jistou příčinu ale nikdo nezná.' },
          { short: 'Newfoundland', title: 'L’Anse aux Meadows', kicker: 'Konec cesty: Amerika', text: 'Na severu Newfoundlandu stály domy Seveřanů. Vědci v roce 2021 ze stop po kovových nástrojích a z letokruhů určili, že dřevo tu někdo kácel přesně roku **1021**, tedy 471 let před Kolumbem.\n\nPomohla jim kosmická bouře z roku 993, kterou si stromy na celém světě zapsaly do letokruhů. Stačilo od ní napočítat 28 let ke kůře. Ságy tuhle zemi znají jako Vinland.' }
        ] },
        den: ['Cesta na západ', 'Seveřané postupně osídlili Shetlandy, Faerské ostrovy, Island a Grónsko. V L’Anse aux Meadows na Newfoundlandu káceli stromy roku 1021. Z Grónska je poslední zpráva z roku 1408.', ['vinland', 'vinlandS', 'island', 'islandWH', 'gronsko', 'hvalsey', 'shetland', 'uphelly', 'faery']],
        after: `T: Amerika. Půl tisíciletí před Kolumbem.
S: A pak ji zase opustili a nikomu nic neřekli. Nejskromnější objev v dějinách.
H: Muninnovi se vrátila mořská nemoc. Beru to jako pokrok.` },
      { t: 'exit', id: 'dnes', x: 3110, need: ['plavba'], hide: 1, to: 'mohyla', label: 'O tisíc let dál', top: 150 }
    ]
  };
  const gy = x => { for (let i = 1; i < G1.length; i++) if (x <= G1[i][0]) { const a = G1[i - 1], b = G1[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 556; };

  /* ---------- mohyla Oseberg dnes ---------- */
  const G2 = [[0, 560], [760, 560], [900, 530], [1040, 480], [1200, 456], [1360, 480], [1500, 530], [1640, 560], [2540, 560]];
  const clay = (g, w, h) => { g.fillStyle = '#6f8f4e'; g.fillRect(0, 0, w, h); K.path(g, '#5b4632', 'M0 40L640 40L640 220L0 220Z'); K.path(g, '#7d97a6', 'M0 84C160 66 480 66 640 84L640 220L0 220Z'); for (let i = 0; i < 40; i++) K.rect(g, 'rgba(255,255,255,.08)', (i * 97) % 640, 90 + (i * 41) % 124, 40, 2); for (let i = 0; i < 24; i++) K.tuft(g, i * 28 + 6, 42, .9, '#8fb35c'); K.at(g, 320, 196, .72, () => K.vikingShip(g, 0, 0, 1, 0, { sail: 0, shields: 0 })); K.at(g, 300, 140, 1, () => { K.path(g, '#a2703f', 'M-52 0L-46-24L46-24L52 0Z'); K.circ(g, '#5a381e', -30, 2, 12); K.circ(g, '#5a381e', 30, 2, 12); K.circ(g, '#a2703f', -30, 2, 7); K.circ(g, '#a2703f', 30, 2, 7); }); };
  N.scenes.mohyla = {
    w: 2540, title: 'Mohyla Oseberg u Tønsbergu, dnes', start: 140, mood: 'leto', floor: 'trava', ground: G2,
    sky: [[0, '#5ea9d8'], [.6, '#c6e4ee'], [1, '#eef3e2']],
    back(g, t) { const { w, top } = N.view; for (const [x, y, s] of [[.2, 170, 1.4], [.62, 120, 1.8], [.9, 230, 1.1]]) K.cloud(g, (w * x + t * 3) % (w + 240) - 120, top + y, s, '#ffffff', '#dbe9ef'); },
    layers: [
      { p: .1, y0: 340, y1: 620, draw(g, R) { K.hills(g, { L: R.L, seed: 3, y: 500, h: 70, w: 520, col: '#8fbccb', haze: '#c3dcd9' }); } },
      { p: .3, y0: 380, y1: 640, draw(g, R) { K.hills(g, { L: R.L, seed: 12, y: 540, h: 56, w: 460, col: '#7fae78', haze: '#a7c98a' }); K.scatter(2, 60, R.L, 420, (x, r) => { K.house(g, x, 548, 76, 34, 26, { wall: r() > .5 ? '#b3392f' : '#f4f1e8', roof: '#4a4a50', nx: 3, ww: 9, wh: 13, planks: 0 }); K.spruce(g, x + 100, 548, 60 + r() * 30, '#4f8a62'); }); } },
      { p: .6, y0: 380, y1: 720, draw(g, R) { K.hills(g, { L: R.L, seed: 22, y: 566, h: 26, w: 380, col: '#e2c765', haze: '#c9ad4d' }); K.scatter(7, 0, R.L, 260, (x, r) => K.birch(g, x, 574, 110 + r() * 40, '#7fae4f')); } },
      { p: 1, y0: 60, y1: 900, draw(g, R) {
        if (R.has(330, 260)) { K.house(g, 200, 562, 190, 74, 62, { wall: '#b3392f', roof: '#3f444d', nx: 4, door: '#ffffff', di: 1, ww: 22, wh: 30, chim: .7 }); K.car(g, 520, 562, 1, '#2f7f8f', { plug: 1 }); }
        if (R.has(1900, 200)) { K.sign(g, 1770, 560, ['Osebergmohyla', 'odkrytá roku 1904', 'pohřeb z roku 834'], { w: 190 }); } K.scatter(31, 2010, 2540, 170, (x, r) => { const h = 170 + r() * 70; if (R.has(x, 120)) K.birch(g, x, 562, h, '#8db552'); });
        K.earth(g, G2, 2540, { a: '#86b153', b: '#5d7c3c', rim: '#b5d470', rw: 13 });
        /* řez mohylou: drn, modrý jíl a loď */ if (R.has(1200, 460)) { K.path(g, '#5b4632', 'M850 560C960 500 1080 486 1200 486S1440 500 1550 560C1540 660 1420 730 1200 730S860 660 850 560Z'); K.path(g, '#7d97a6', 'M880 572C980 520 1090 508 1200 508S1420 520 1520 572C1500 650 1400 710 1200 710S900 650 880 572Z'); K.path(g, '#6a8494', 'M900 620C1000 690 1400 690 1500 620C1470 680 1380 710 1200 710S930 680 900 620Z'); K.at(g, 1200, 682, .92, () => K.vikingShip(g, 0, 0, 1, 0, { sail: 0, shields: 0 })); K.at(g, 1160, 616, 1, () => { K.path(g, '#a2703f', 'M-56 0L-48-26L48-26L56 0Z'); K.stroke(g, '#6b4a2e', 2, 'M-44-20C-20-6 20-22 44-8'); for (const q of [-32, 32]) { K.circ(g, '#4a2f1c', q, 2, 14); K.circ(g, '#a2703f', q, 2, 9); K.circ(g, '#4a2f1c', q, 2, 3); } }); K.at(g, 1290, 622, 1, () => { K.stroke(g, '#4a2f1c', 5, 'M-40 8L40 8C52 8 54-6 46-10'); K.rect(g, '#a2703f', -30, -18, 58, 16); }); }
        K.scatter(18, 0, 2540, 52, (x, r) => { const s = .7 + r() * .7, b = r(); if (R.has(x, 30)) K.tuft(g, x, gy2(x) + 5, s, b > .5 ? '#a9cc68' : '#648a42'); }); K.scatter(61, 40, 2540, 120, (x, r) => { const c = r() > .5 ? '#ffffff' : '#f4d35e', y = gy2(x) + 10; if (R.has(x, 20) && (x < 840 || x > 1560)) K.flower(g, x, y + r() * 40, c, 1.1); }); } },
      { p: 1.4, y0: 660, y1: 900, draw(g, R) { K.scatter(5, 0, R.L * .75, 330, (x, r) => K.bush(g, x, 806, 2.6 + r(), '#3f6b36')); } }
    ],
    live(g, t) { K.flagNo(g, 1905, 300, 96, t, 262); K.rect(g, '#7a5230', 2106, 474, 8, 90); K.rect(g, '#8f6236', 2062, 470, 96, 8); K.raven(g, 2112, 470, 1.2, t, false, -1); },
    intro: `*: Letní den u Tønsbergu, asi sto kilometrů jižně od Osla. Mezi poli stojí nízký kopec, který by leckdo přešel bez povšimnutí.
S: Pod tímhle drnem ležela jedna z nejkrásnějších lodí, jaké kdy kdo postavil.
T: A vedle parkuje elektromobil. Vítej v Norsku.`,
    items: [
      Object.assign({ t: 'npc', id: 'ingrid', x: 720, req: 1, again: 1, face: -1 }, ingrid, {
        intro: `X: Dobrý den. Pěkné kostýmy, vy jste z festivalu?
T: Tak nějak.
S: Zajímá nás, co se tu našlo. A čemu z těch starých příběhů se dá věřit.
X: Tak to jste na správném kopci.`,
        topics: [
          { id: 'nalez', q: 'Kdo tady ležel?', s: `X: Dvě ženy. Pohřbili je v roce 834 v lodi, která byla postavená asi kolem roku 820. Jedna zemřela ve vysokém věku.
X: Na cestu dostaly vyřezávaný vůz, čtyři saně, postele a textil. Bohatší hrob ženy z té doby v Norsku neznáme.
S: Byla jedna z nich královna?
X: Možná. Nebo kněžka. Druhá mohla být příbuzná, ale taky služebná. Kosti nám jméno neřeknou, a kdo tvrdí, že ho zná, ten si vymýšlí.`, den: ['Ženy z Osebergu', 'V lodi postavené asi kolem roku 820 byly roku 834 pohřbeny dvě ženy s mimořádnou výbavou: vozem, saněmi, postelemi a textilem. Kdo byly, se neví.', ['oseberg', 'osebergK', 'osebergN']] },
          { id: 'muzeum', q: 'Kde je loď teď?', s: `X: V Oslu na poloostrově Bygdøy, společně s loděmi z Gokstadu a Tune. Jen ji teď neuvidíte.
X: Staré muzeum zavřelo v roce 2021 a kolem lodí se staví nové. Otevření se už několikrát posunulo, naposledy na rok 2028.
T: Tisíc let v jílu a teď čeká na kolaudaci.
S: Zapiš si to do kalendáře. Tedy do deníku.`, den: ['Muzeum doby vikinské', 'Lodě z Osebergu, Gokstadu a Tune mají domov v Oslu na Bygdøy. Staré muzeum je od roku 2021 zavřené, nové se má podle posledního plánu otevřít v roce 2028.', ['vikMuz', 'vikMuzD']] },
          { id: 'harald', q: 'Kdo vlastně sjednotil Norsko?', s: `X: Ságy mají jasno: Harald Krásnovlasý. Přísahal, že se neostříhá, dokud nezíská celou zemi, a kolem roku 872 vyhrál bitvu u Hafrsfjordu.
T: To zní jako dobrý příběh.
X: Právě. Sepsali ho na Islandu zhruba tři sta let po smrti hlavního hrdiny. O roce se vědci přou, o rozsahu jeho říše taky a někteří pochybují i o něm.
S: Takže celá země má v učebnicích zakladatele, u kterého si nikdo není jistý.
X: Vítejte v oboru.`, den: ['Harald Krásnovlasý', 'Podle ság sjednotil Norsko po bitvě u Hafrsfjordu kolem roku 872. Prameny jsou ale o staletí mladší a část historiků pochybuje o datu, rozsahu říše i o samotném Haraldovi.', ['harald', 'haraldW']] },
          { id: 'kriz', q: 'Jak přišli staří bohové o práci?', s: `X: Pomalu. Nové náboženství sem vozili králové, kteří ho poznali v cizině, a často ho prosazovali silou.
X: V roce 1030 padl u Stiklestadu král Olav Haraldsson. Jeho protivníci byli většinou Norové. A přesto ho hned rok nato začali uctívat jako svatého.
T: Prohrál bitvu a vyhrál zemi. To se jen tak někomu nepovede.
S: A my dva jsme se přestěhovali do knížek.
T: Později i do kina. Nestěžuju si.`, den: ['Stiklestad 1030', 'Král Olav Haraldsson padl v červenci 1030 u Stiklestadu. O rok později byl v Norsku prohlášen za svatého a jeho kult pomohl upevnit křesťanství i království.', ['stikl', 'stiklM']] }
        ] }),
      { t: 'info', id: 'jil', x: 1200, again: 1, title: 'Proč se loď zachovala', label: 'Řez mohylou', kicker: 'Mohyla v řezu', req: 1, art: clay,
        text: 'Dřevo obvykle v zemi zetlí za pár desetiletí. Tady ho zachránila náhoda. Loď stála v jámě v **modrém jílu** a shora ji zakryly kameny a vrstvy rašelinného drnu. Dovnitř se skoro nedostal vzduch a bez něj se rozklad zpomalí.\n\nDokonalé to nebylo. Tíha mohyly loď rozdrtila na tisíce kusů. Archeologové ji roku 1904 vyzvedli a pak skládali přes dvacet let, a to skoro výhradně z původního dřeva.',
        den: ['Modrý jíl', 'Loď z Osebergu přežila tisíciletí, protože ji jíl a drn uzavřely téměř bez vzduchu. Tíha mohyly ji přesto rozdrtila a po vykopání v roce 1904 se musela skládat.', ['oseberg', 'osebergN', 'osebergK']] },
      { t: 'pero', id: 'pavi', x: 1410, y: 350, title: 'Pávi do hrobu', text: 'V jiné lodi, z Gokstadu, ležel muž s dvanácti koňmi, osmi psy a dvěma pávy. Pávi v Norsku nežijí a někdo je sem musel přivézt přes půl Evropy. Vikinské obchodní sítě byly delší, než by člověk čekal.', zdroje: ['pavi', 'paviU'] },
      { t: 'pero', id: 'jinythor', x: 300, y: 330, title: 'Ten druhý Thor', text: 'Na Bygdøy najdete i polární loď Fram a vor Kon-Tiki, na kterém Thor v roce 1947 doplul z Peru do Polynésie. Trvalo mu to 101 dní, a to na balzových kládách. Řeč je ovšem o Thoru Heyerdahlovi. Ten náš by letěl.', zdroje: ['bygdoy', 'kontiki'] },
      { t: 'kruh', id: 'kruh', x: 2110, need: ['ingrid', 'jil'], req: 1, label: 'Muninnova zkouška', name: 'Muninnova zkouška', title: 'Muninn se ptá na vikingy', top: 200,
        before: `M: Moře. Plno moře. A koza. Pomozte mi to srovnat.`,
        otazky: [
          ['Kde se vzaly rohy na vikinských přilbách?', ['Z kostýmů k Wagnerovým operám', 'Z nálezu v Gjermundbu', 'Z hrobu v Osebergu', 'Z kroniky mnichů z Lindisfarne'], 'Rohaté přilby proslavil Prsten Nibelungův v Bayreuthu roku 1876. Přilba z Gjermundbu žádné rohy nemá.'],
          ['Ve kterém roce prokazatelně káceli Seveřané stromy na Newfoundlandu?', ['1021', '793', '1066', '1492'], 'Rok určily letokruhy a stopa kosmické bouře z roku 993.'],
          ['Kdo byl pohřbený v lodi z Osebergu?', ['Dvě ženy', 'Král Harald Krásnovlasý', 'Stavitel lodi se synem', 'Mnich z Anglie'], 'Dvě ženy, pohřbené roku 834. Jejich jména neznáme.'],
          ['Co znamená Storting, název norského parlamentu?', ['Velký sněm', 'Královská rada', 'Dům lidu', 'Pevná skála'], 'Ting je sněm z vikinské doby, stor znamená velký.'],
          ['Čím se živila většina lidí ve vikinské době?', ['Zemědělstvím a rybolovem', 'Nájezdy na kláštery', 'Stavbou lodí', 'Těžbou stříbra'], 'Na výpravy jezdila jen část mužů. Většina lidí obdělávala pole, chovala dobytek a rybařila.'],
          ['Co se stalo roku 1030 u Stiklestadu?', ['Padl král Olav, pozdější svatý', 'Norsko přijalo první ústavu', 'Vikingové vypluli do Ameriky', 'Dánové dobyli Bergen'], 'Olav Haraldsson bitvu prohrál, ale o rok později už ho uctívali jako svatého.'],
          ['Jaký ponor měla typická vikinská loď?', ['Kolem jednoho metru', 'Kolem tří metrů', 'Kolem pěti metrů', 'Žádný, tahala se po břehu'], 'Díky malému ponoru přistála na pláži a vyplula daleko proti proudu řek.'],
          ['O čem vypráví poslední písemná zpráva z osad v Grónsku?', ['O svatbě v kostele Hvalsey', 'O bitvě s Inuity', 'O velkém požáru', 'O příjezdu Kolumba'], 'Svatba se konala roku 1408. Potom už o grónských osadnících není ani zmínka.']
        ],
        after: `M: Třicet vesel, sůl na zobáku a nějaká Ragnhild, která po mně hodila koštětem. Ano! Tohle jsem byl já.
S: Výborně. Pamatuješ si i něco dalšího?
M: Potom přišel rok, kdy bylo najednou všude ticho.` },
      { t: 'exit', id: 'konec', x: 2400, label: 'Zpátky na Bifröst', top: 170 }
    ],
    plat: [[196, 400, 424]]
  };
  const gy2 = x => { for (let i = 1; i < G2.length; i++) if (x <= G2[i][0]) { const a = G2[i - 1], b = G2[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 560; };

  N.chapters.vikingove = {
    cover: ['osada', 60], title: 'Vikingové', short: 'Vikingové', where: 'Západní fjordy a Oseberg, 793 až 1066', min: 13, scenes: ['osada', 'mohyla'], colors: ['#1f5f7f', '#d9b877'],
    about: 'Kdo byli vikingové doopravdy, proč odplouvali a jak daleko dopluli? A co se z jejich světa našlo pod norskou hlínou?',
    sum: ['Viking byl účastník výpravy. Většina lidí té doby hospodařila a rybařila.', 'Lehké lodě s malým ponorem doplavily Seveřany až na Newfoundland, kde stáli roku 1021.', 'Sněm ting přežil v názvu dnešního parlamentu Storting.', 'Přilby s rohy jsou vynález opery z 19. století.', 'V Osebergu byly roku 834 pohřbeny dvě ženy, jejichž jména neznáme.']
  };
})();
