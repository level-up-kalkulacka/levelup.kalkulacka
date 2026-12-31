/* Kapitola 9: Preikestolen, 17. květen v Ålesundu a Griegův dům. Příroda, zvyky, povaha a kultura. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  N.src({
    liZak: ['Norská vláda: zákon o pobytu v přírodě', 'https://www.regjeringen.no/en/documents/outdoor-recreation-act/id172932/'],
    liRoam: ['DNT: právo volného pohybu', 'https://www.dnt.no/en/Trips/Tips-and-tricks/The-right-to-roam/'],
    liKodS: ['Store norske leksikon: horský kodex', 'https://snl.no/fjellvettreglene'],
    liKodD: ['DNT: horský kodex (PDF)', 'https://www.dnt.no/contentassets/0e411308202a44c5b49374534759bc2b/fjellvettreglene_english.pdf'],
    liKvW: ['Wikipedie: Kvikk Lunsj', 'https://en.wikipedia.org/wiki/Kvikk_Lunsj'],
    liKvA: ['Atlas Obscura: Kvikk Lunsj', 'https://assets.atlasobscura.com/foods/kvikk-lunsj'],
    liFrJ: ['Norwegian Journal of Friluftsliv: Ibsenovo slovo (PDF)', 'https://norwegianjournaloffriluftsliv.com/doc/150_Years_later_college_students_conceptions_og_Henrik_Ibsens_Friluftsliv_for_my_thoughts_of_1859.pdf'],
    liFrT: ['The Local: friluftsliv', 'https://cms.thelocal.com/20201211/friluftsliv-or-the-reason-i-moved-to-sweden'],
    liChS: ['Statistics Norway: chaty a rekreační domy', 'https://www.ssb.no/bygg-bolig-og-eiendom/faktaside/hytter-og-ferieboliger'],
    liDnt: ['DNT: o horských chatách', 'https://www.dnt.no/en/Cabins/About-the-DNT-cabins/DNT-cabins/'],
    liDnV: ['DNT: jak se chovat na chatě', 'https://www.dnt.no/en/Cabins/About-the-DNT-cabins/The-cabin-visit/'],
    liDuK: ['King’s College London: důvěra mezi lidmi (PDF)', 'https://www.kcl.ac.uk/policy-institute/assets/the-state-of-social-trust.pdf'],
    liDuO: ['Our World in Data: důvěra', 'https://ourworldindata.org/trust'],
    liPrA: ['Atlas Obscura: jak se hlídá trhlina', 'https://assets.atlasobscura.com/articles/preikstolen-norway-cliff-crack-gap-monitoring'],
    liPrW: ['Wikipedie: Preikestolen', 'https://en.wikipedia.com/wiki/Prekestolen'],
    liPrF: ['Fjord Norway: Preikestolen', 'https://www.fjordnorway.com/en/attractions/preikestolen'],
    liLys: ['Wikipedie: Lysefjord', 'https://en.wikipedia.org/wiki/Lysefjord'],
    li17O: ['Město Oslo: 17. květen', 'https://oslo.kommune.no/english/welcome-to-oslo/norwegian-society/17-may-constitution-day'],
    li17K: ['Královský dvůr: oslavy 17. května', 'https://www.royalcourt.no/news/celebration-of-17-may-2008'],
    li17N: ['Norway.no: dětský průvod', 'https://www.norway.no/en/israel/norway-israel/culture/17th-of-may-and-the-childrens-parade'],
    liImS: ['Statistics Norway: přistěhovalci 2026', 'https://ssb.no/en/befolkning/innvandrere/statistikk/innvandrere-og-norskfodte-med-innvandrerforeldre'],
    liImL: ['The Local: děti přistěhovalců v číslech', 'https://www.thelocal.no/20261201/in-figures-how-many-residents-in-norway-were-born-to-immigrant-parents'],
    liSpN: ['Norský olympijský výbor: práva dětí ve sportu', 'https://idrettsforbundet.no/english/childrens-rights-in-sports'],
    liSpP: ['Norský olympijský výbor: pravidla dětského sportu (PDF)', 'https://www.idrettsforbundet.no/contentassets/b034b278300846a49afa033e42d8e829/20200320-bestemmelser-og-rettigheter-pa-engelsk.pdf'],
    liSpC: ['CNN/KRDO: proč Norsko vyhrává', 'https://krdo.com/news/2026/02/22/why-norway-is-dominating-the-winter-olympics-and-what-could-us-learn/'],
    liKla: ['NBC News: Klæbo a šest zlatých', 'https://www.nbcnews.com/sports/olympics/klaebo-6-golds-winter-games-rcna260032'],
    liOly: ['NBC: norská nadvláda na hrách 2026', 'https://www.nbcbayarea.com/olympics/2026-milan-cortina/norway-dominance-winter-games/4040520/'],
    liJaS: ['Store norske leksikon: Janteloven', 'https://snl.no/Janteloven'],
    liJaL: ['The Local: Janteloven', 'https://www.thelocal.no/20231221/norwegian-word-of-the-day-janteloven'],
    liStO: ['Oxford: nejšťastnější země 2026', 'https://wellbeing.hmc.ox.ac.uk/news/the-25-happiest-countries-in-the-world-according-to-the-2026-world-happiness-report/'],
    liStE: ['Expats.cz: Česko v žebříčku štěstí 2026', 'https://www.expats.cz/czech-news/article/what-czechia-s-top-20-happiness-ranking-says-about-real-quality-of-life'],
    liRoN: ['Severská rada: rodičovská v Norsku', 'https://www.norden.org/en/info-norden/parental-benefit-and-parental-leave-norway'],
    liRoW: ['Wikipedie: otcovská kvóta', 'https://en.wikipedia.org/wiki/Father%27s_quota'],
    liDgO: ['Město Oslo: dugnad', 'https://oslo.kommune.no/english/welcome-to-oslo/norwegian-society/cultural-building-blocks/dugnad'],
    liDgV: ['Visit Norway: dugnad', 'https://www.visitnorway.com/typically-norwegian/dugnad/'],
    liPoL: ['Life in Norway: požár Ålesundu', 'https://www.lifeinnorway.net/alesund-city-fire/'],
    liPoW: ['Wikipedie: požár Ålesundu', 'https://en.wikipedia.org/wiki/%C3%85lesund_fire'],
    liPoF: ['Fjord Norway: secesní Ålesund', 'https://www.fjordnorway.com/en/attractions/the-art-nouveau-town-alesund'],
    liBuI: ['Institut pro bunad: zápis UNESCO', 'https://bunadogfolkedrakt.no/en/the-bunad-has-been-inscribed-on-unescos-list'],
    liBuV: ['Visit Norway: bunad', 'https://www.visitnorway.com/typically-norwegian/bunad'],
    liBrW: ['Wikipedie: brunost', 'https://en.wikipedia.org/wiki/Brunost'],
    liBrF: ['Falstaff: norský karamelový sýr', 'https://www.falstaff.com/en/news/brunost-norways-caramel-cheese'],
    liMat: ['Life in Norway: matpakke', 'https://www.lifeinnorway.net/norwegian-matpakke/'],
    liTrW: ['Wikipedie: Troldhaugen', 'https://en.wikipedia.org/wiki/Troldhaugen'],
    liTrK: ['Muzeum KODE: Troldhaugen', 'https://kodebergen.no/en/museums/troldhaugen'],
    liGrW: ['Wikipedie: Edvard Grieg', 'https://EN.wikipedia.com/wiki/Grieg'],
    liPeC: ['Classic FM: hudba k Peeru Gyntovi', 'https://classicfm.com/composers/grieg/guides/story-behind-griegs-peer-gynt'],
    liPeW: ['Wikipedie: suity Peer Gynt', 'https://www.wikipedia.org/wiki/Peer_Gynt_suite'],
    liIbU: ['Univerzita v Oslu: Ibsenova Nora', 'https://hf.uio.no/is/english/services/virtual-ibsen-centre/on-ibsen-s-work/du'],
    liIbW: ['Wikipedie: Nora (Domeček pro panenky)', 'https://en.wikipedia.com/wiki/Nora_Helmer'],
    liMuN: ['Národní muzeum: nápis na Výkřiku', 'https://nasjonalmuseet.no/en/stories/explore-the-collection/munch-malet-av-gal-mann-engelsk'],
    liSlW: ['Wikipedie: pomalá televize', 'https://en.wikipedia.org/wiki/Slow_television'],
    liSlS: ['Store norske leksikon: sakte-TV', 'https://snl.no/sakte-TV'],
    liNoS: ['Store norske leksikon: norští nositelé Nobelovy ceny', 'https://snl.no/.temaside/norske-nobelprisvinnere'],
    liNoF: ['Nobelprize.org: Jon Fosse', 'https://www.nobelprize.org/prizes/literature/2023/fosse/facts'],
    liNoL: ['Knihovna Kongresu: nynorsk Jona Fosseho', 'https://blogs.loc.gov/international-collections/2024/10/nynorsk-the-literary-language-of-nobel-laureate-jon-fosse/']
  });

  const osoba = (g, x, y, s, look, t = 0) => { g.save(); g.translate(x, y); g.scale(Array.isArray(s) ? s[0] : s, Array.isArray(s) ? s[1] : s); N.person(g, look, { t }); g.restore(); };
  const marit = { name: 'Marit', role: 'průvodkyně turistického svazu', bg: '#4f7f8f', look: { skin: '#e8b693', hair: '#c98f4a', hs: 'braid', fem: true, hat: 'beanie', hc: '#c8102e', pom: 1, top: 'jacket', c1: '#d9702c', c2: '#f4efe2', c3: '#33424c', boots: '#4a3222', prop: 'staff', seed: .3 } };
  const ingrid = { name: 'Ingrid', role: 'učitelka ze třetí třídy', bg: '#2f6f8f', look: { skin: '#f0c4a4', hair: '#7a4a2a', hs: 'bun', fem: true, top: 'bunad', c1: '#1f3a5f', c2: '#fbfaf5', c3: '#1f3a5f', c4: '#c8102e', dress: -6, boots: '#1b1a1c', prop: 'flag', seed: .5 } };
  const arne = { name: 'Arne', role: 'dědeček s vaflemi', bg: '#8a5a32', look: { skin: '#e2ab86', hair: '#d9d6cf', hs: 'grey', old: true, beard: '#d9d6cf', bs: 'long', top: 'sweater', c1: '#24405f', c2: '#f4efe2', c3: '#3b3a3d', boots: '#2f2420', hat: 'cap', hc: '#4c4a46', seed: .7 } };
  const astrid = { name: 'Astrid', role: 'klavíristka', bg: '#5b4a78', look: { skin: '#c9946e', hair: '#1d1614', hs: 'curly', fem: true, top: 'coat', c1: '#2b2440', c2: '#e9c46a', c3: '#1d1a26', coat: 30, boots: '#17141c', prop: 'papers', seed: .1 } };
  const lipa = (g, x, y, h, c) => { K.stroke(g, '#5d4a3a', h * .05, `M${x} ${y}V${y - h * .56}M${x} ${y - h * .36}L${x - h * .15} ${y - h * .56}M${x} ${y - h * .4}L${x + h * .15} ${y - h * .6}`); for (const [a, b, r, k] of [[-.2, -.6, .2, 1], [.2, -.62, .2, 1], [0, -.8, .24, 0], [-.1, -.68, .2, 0], [.12, -.5, .15, 1]]) K.circ(g, K.dk(c, k * .1), x + a * h, y + b * h, r * h); };

  /* ---------- Preikestolen ---------- */
  const G1 = [[0, 560], [760, 560], [1000, 502], [1240, 470], [1480, 420], [2760, 420]];
  N.scenes.preikestolen = {
    w: 2760, max: 2200, title: 'Preikestolen, brzy ráno', start: 130, mood: 'more', floor: 'kamen', ground: G1, sky: [[0, '#3c7ab2'], [.42, '#9ecbdd'], [.7, '#f7e6c6'], [1, '#f8d6a4']],
    back(g) { const { w, top } = N.view; K.circ(g, K.rg(g, w * .78, 300, 300, 'rgba(255,246,214,.95)', 'rgba(255,246,214,0)'), w * .78, 300, 300); K.circ(g, '#fffaf0', w * .78, 300, 40); for (const [x, y, s] of [[.16, 110, 1.9], [.52, 70, 1.5], [.95, 130, 2]]) K.cloud(g, w * x, top + y, s, 'rgba(255,252,244,.94)', 'rgba(226,222,212,.8)'); },
    layers: [
      { p: .06, y0: 200, y1: 660, draw(g, R) { K.ridge(g, { L: R.L, y: 500, h: 190, seed: 27, col: '#8caec6', haze: '#e4e2d4', y1: 660, step: 170, rough: .14 }); } },
      { p: .16, y0: 200, y1: 720, draw(g, R) { for (const [x, w, h, s] of [[-120, 620, 330, 3], [360, 700, 260, 8], [860, 760, 350, 5]]) K.mountain(g, { x, y: 660, w, h, seed: s, col: '#5f87a0', haze: '#c3d3d2', rough: .16, ribs: 7, peak: .52, shade: '#4a7088' }); K.rect(g, K.vg(g, 540, 700, 'rgba(240,232,210,0)', 'rgba(240,232,210,.75)'), 0, 540, R.L, 180); } },
      { p: .34, y0: 260, y1: 960, draw(g, R) { K.water(g, 0, R.L, 640, 960, '#a9cdd2', '#235a78'); K.path(g, K.vg(g, 300, 760, '#6d8f86', '#3f6a70'), `M${R.L + 40} 268L${R.L - 90} 276L${R.L - 190} 330L${R.L - 226} 430L${R.L - 214} 540L${R.L - 262} 640L${R.L - 246} 742H${R.L + 40}Z`); K.path(g, 'rgba(22,52,66,.35)', `M${R.L + 40} 400L${R.L - 60} 420L${R.L - 96} 540L${R.L - 80} 742H${R.L + 40}Z`); K.stroke(g, 'rgba(255,255,255,.4)', 4, `M${R.L - 128} 420L${R.L - 140} 520L${R.L - 132} 740`); K.path(g, 'rgba(18,60,80,.35)', `M${R.L - 250} 742H${R.L + 40}V800H${R.L - 200}Z`); },
        live(g, t) { K.glint(g, 0, 1700, 660, 930, t, 'rgba(255,250,228,.7)', 46, 7); const x = 1180 - (t * 6) % 560; K.poly(g, 'rgba(255,255,255,.4)', [x + 30, 747, x + 190, 740, x + 190, 756]); K.ferry(g, x, 748, .3, t); } },
      { p: 1, y0: 90, y1: 960, draw(g, R) {
        K.scatter(61, 20, 1200, 105, (x, r) => { const h = 170 + r() * 120, b = r(); if ((x > 210 && x < 740) || !R.has(x, 130)) return; const y = N.lerp(562, 480, N.clamp((x - 760) / 480, 0, 1)); if (b > .4) K.pine(g, x, y, h, '#3f6b4c'); else K.birch(g, x, y, h * .8, '#8fae55'); });
        K.path(g, K.vg(g, 420, 920, '#aca698', '#64686e'), 'M-40 560L760 560L1000 502L1240 470L1480 420H2230L2226 452L2238 520L2222 600L2234 690L2216 800L2228 960H-40Z');
        K.path(g, '#77797c', 'M2230 420L2226 452L2238 520L2222 600L2234 690L2216 800L2228 960H2046L2064 820L2036 700L2066 590L2042 500L2060 442Z'); K.path(g, '#d2ccbd', 'M1480 420H2230L2227 436L2060 444L1900 434L1700 446L1500 438L1300 474L1240 470Z');
        for (const d of ['M1560 440L1574 520L1552 620L1566 760L1556 960', 'M1720 446L1708 540L1730 640L1712 780L1722 960', 'M1850 438L1862 560L1842 690L1856 860', 'M2130 440L2120 540L2142 650L2126 800']) K.stroke(g, 'rgba(48,50,56,.3)', 3.4, d); K.stroke(g, '#3b3e44', 7, 'M1986 420L1976 450L1990 510L1974 580L1986 660'); K.stroke(g, 'rgba(255,255,255,.28)', 2.4, 'M1992 420L1982 450L1996 510L1980 580');
        K.path(g, K.vg(g, 470, 640, '#7f9f56', '#56763f'), 'M-40 560L760 560L1000 502L1240 470L1360 446L1300 482L1200 500L1090 522L1000 548L900 566L800 600L640 612L460 604L280 622L120 610L-40 624Z'); K.stroke(g, '#a9c274', 7, 'M-40 562L760 562L1000 504L1240 472L1340 451');
        if (R.has(330, 90)) K.sign(g, 330, 562, ['Horský kodex', 'devět pravidel'], { w: 146, lh: 21, fs: 16, h: 104, bg: '#fbfaf5', edge: '#c8102e' }); if (R.has(590, 150)) K.hytte(g, 590, 562, 1.08, 1); if (R.has(800, 60)) K.sign(g, 800, 556, ['Preikestolen', '4 km'], { w: 126, lh: 19, fs: 15, h: 84, bg: '#8a5a34', edge: '#5a3a20', col: '#fff6e0' }); for (const [x, y, s] of [[1096, 490, .95], [1640, 422, 1]]) if (R.has(x, 60)) K.dnt(g, x, y, s); for (const [x, y, s] of [[930, 524, .7], [1380, 444, .8], [1430, 432, .5]]) if (R.has(x, 60)) K.rock(g, x, y, s, '#8f9291', '#c3c4ba');
        K.scatter(17, 10, 1300, 38, (x, r) => { const s = .6 + r() * .6, q = r(), u = r(); const y = x < 760 ? 563 : N.lerp(562, 456, (x - 760) / 580); if (!R.has(x, 40)) return; if (q > .72) K.flower(g, x, y + 4, u > .5 ? '#ffffff' : '#c86fa0', s); else K.tuft(g, x, y + 2, s, u > .5 ? '#8fae5a' : '#5f7f42'); }); } }
    ],
    live(g, t) {
      osoba(g, 1790, 421, .96, { skin: '#d9a27a', hair: '#2a1c16', hs: 'short', top: 'jacket', c1: '#2f7f8f', c2: '#fff', c3: '#3b4650', boots: '#4a3222', prop: 'tablet', seed: .2 }, t);
      /* dvojice sedící na hraně */ for (const [x, c, h, d] of [[2206, '#c8102e', '#e0b766', 0], [2172, '#f2c230', '#3a2720', 1.4]]) { const k = Math.sin(t * 1.6 + d) * 3, e = x > 2190; K.stroke(g, '#33424c', 11, e ? `M${x - 6} 414L${x + 24} 414L${x + 28 + k} 446` : `M${x - 6} 414L${x + 12} 398L${x + 22} 418`); K.path(g, c, `M${x - 20} 420C${x - 24} 392 ${x - 18} 372 ${x - 6} 370C${x + 6} 372 ${x + 8} 396 ${x + 4} 420Z`); K.circ(g, '#ecc0a0', x - 4, 356, 11); K.path(g, h, `M${x - 16} 358C${x - 18} 342 ${x + 2} 338 ${x + 7} 350C${x - 2} 350 ${x - 8} 354 ${x - 9} 364Z`); }
      K.gull(g, 2420 + Math.sin(t * .3) * 150, 520 + Math.sin(t * .5) * 30, 1.3, t, '#ffffff'); K.gull(g, 2560 + Math.sin(t * .24 + 2) * 120, 360, .9, t + 2, '#ffffff');
    },
    intro: `*: Stezka na Preikestolen, brzy ráno. Osm kilometrů tam a zpět a nahoře rovná skála nad fjordem.
T: Proč tam prostě nepřiletíme?
S: Protože pěšky se to počítá.`,
    items: [
      { t: 'info', id: 'kodex', x: 330, again: 1, title: 'Devět pravidel pro hory', label: 'Horský kodex', kicker: 'Tabule u stezky', req: 1, top: 190,
        text: 'Po tragických Velikonocích 1950 sepsaly turistický svaz a Červený kříž krátká pravidla pro hory. Vyšla v roce **1952** a s úpravami platí dodnes.\n\n**1.** Naplánuj cestu a někomu řekni, kam jdeš. **2.** Vyber ji podle svých sil. **3.** Sleduj počasí a varování před lavinami. **4.** Počítej s mrazem a bouří i na krátké túře. **5.** Měj výbavu pro sebe i na pomoc druhým. **6.** Choď bezpečnou trasou. **7.** Používej mapu a kompas. **8.** Vrať se včas, není to ostuda. **9.** Šetři síly a v nouzi hledej úkryt.',
        den: ['Horský kodex', 'Devět pravidel pro pohyb v horách vydaly v roce 1952 turistický svaz DNT a Červený kříž po tragických Velikonocích 1950. Po dalším neštěstí v roce 1967 následovala velká kampaň, dnešní podoba je z roku 2016.', ['liKodS', 'liKodD']],
        after: `T: Číslo osm je podezřelé. Vrátit se není ostuda?
S: Zkus si to říct nahlas. Pomáhá to.` },
      { t: 'hra', id: 'batoh', x: 590, game: 'batoh', need: ['kodex'], hide: 1, req: 1, label: 'Sbalit batoh', name: 'balení batohu', top: 190,
        opt: { items: [{ n: 'Nepromokavá bunda', ok: 1 }, { n: 'Vlněný svetr navíc', ok: 1 }, { n: 'Svačina a voda', ok: 1 }, { n: 'Mapa a nabitý telefon', ok: 1 }, { n: 'Lékárnička', ok: 1 }, { n: 'Čelovka', ok: 1 }, { n: 'Čepice a rukavice', ok: 1 },
          { n: 'Slunečník', say: 'Slunečník má ve větru nad fjordem krátkou kariéru.' }, { n: 'Reproduktor', say: 'Ticho je tu zadarmo a všichni si ho přišli užít.' }, { n: 'Litinová pánev', say: 'Nahoře se nevaří, nahoře se kouká.' }, { n: 'Bílé tenisky', say: 'Mokrá skála klouže. Pořádné boty už máte na nohou.' }, { n: 'Pocit, že to nějak dopadne', say: 'Ten nosí Thor všude. Do batohu ale nepatří.' }], end: 'Sedm věcí a nic navíc. Na čokoládu zbylo místo v kapse.' } },
      { t: 'pero', id: 'kvikk', x: 900, y: 292, title: 'Čokoláda s návodem', text: 'Oplatka Kvikk Lunsj se vyrábí od roku 1937 a od šedesátých let má na obalu natištěný horský kodex. O Velikonocích a na túře patří do kapsy skoro povinně.', zdroje: ['liKvW', 'liKvA'] },
      Object.assign({ t: 'npc', id: 'marit', x: 1230, req: 1, again: 1, face: -1 }, marit, {
        intro: `X: Dobrý den. Vidím pořádné boty, to mám ráda. Jen tu sekeru a kladivo prosím držte, nahoře je v kameni prasklina.
S: Slyšíš, Thore? Dneska bez hromů.`,
        topics: [
          { id: 'pravo', q: 'Komu tahle krajina patří?', s: `X: Někomu určitě. Ale chodit po ní smí každý.
X: Říká se tomu allemannsretten, právo všech. Je to starý zvyk a od roku 1957 zákon. Mimo pole a zahrady smíte jít, kam chcete, trhat borůvky a přespat pod stanem.
S: Bez podmínek?
X: Sto padesát metrů od nejbližšího domu, nejvýš dvě noci na jednom místě a po sobě uklidit.
T: To je celý zákoník? Vešel by se na pařez.`, den: ['Allemannsretten, právo všech', 'Zákon z roku 1957 dovoluje každému chodit volnou krajinou bez ohledu na vlastníka. Stanovat se smí nejméně 150 metrů od obydleného domu a bez svolení nejvýš dvě noci na jednom místě, daleko od obydlí a vysoko v horách i déle.', ['liZak', 'liRoam']] },
          { id: 'chaty', q: 'Má tu opravdu každý chatu?', s: `X: Skoro. V roce 2026 jich bylo 452 tisíc, tedy zhruba jedna na dvanáct lidí.
X: A kdo ji nemá, má náš svaz. Staráme se asi o 550 chat. V mnoha nikdo není: odemknete si, uvaříte ze spižírny, zaplatíte a uklidíte.
S: A kdo hlídá, jestli jste zaplatili?
X: Nikdo. Přes sedmdesát procent Norů si myslí, že většině lidí se dá věřit. Zatím to vychází.
T: V Ásgardu bychom do týdne přišli i o spižírnu.`, den: ['Chaty a důvěra', 'V roce 2026 bylo v Norsku 452 150 rekreačních chat, zhruba jedna na dvanáct obyvatel. Svaz DNT provozuje asi 550 horských chat a v samoobslužných si host vezme jídlo a sám zaplatí. Podle výzkumu hodnot věří druhým lidem 72 % Norů, jeden z nejvyšších podílů na světě.', ['liChS', 'liDnt', 'liDnV', 'liDuK', 'liDuO']] }
        ],
        outro: `X: Ještě kousek a jste nahoře. Fotit se dá i metr od hrany, vypadá to stejně.` }),
      { t: 'pero', id: 'friluft', x: 1580, y: 186, title: 'Slovo z básně', text: 'Friluftsliv znamená život pod širým nebem. Slovo použil Henrik Ibsen v básni z roku 1859 a Norové ho vzali vážně. Venku se dá podle nich vyřešit skoro všechno, hlavně neděle.', zdroje: ['liFrJ', 'liFrT'] },
      { t: 'info', id: 'skala', x: 1930, again: 1, title: '604 metrů kolmo dolů', label: 'Skála a fjord', kicker: 'Lysefjord', req: 1, top: 180,
        art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#a7d0e0', '#eef0dc'); g.fillRect(0, 0, w, h); for (const [x, ice] of [[0, 1], [w / 2, 0]]) { g.save(); g.beginPath(); g.rect(x, 0, w / 2, h); g.clip(); K.rect(g, K.vg(g, 30, h, '#8f9a98', '#4f5a62'), x, 34, w / 2, h); const U = `M${x + 66} 34C${x + 78} 150 ${x + 100} 196 ${x + 160} 196S${x + 242} 150 ${x + 254} 34Z`; if (ice) { K.path(g, K.vg(g, 10, 200, '#f4fbfd', '#8fc3da'), U); K.path(g, '#f4fbfd', `M${x + 40} 36C${x + 100} 8 ${x + 220} 8 ${x + 280} 36Z`); for (let i = 0; i < 4; i++) K.stroke(g, 'rgba(80,140,170,.4)', 3, `M${x + 96 + i * 12} ${66 + i * 30}C${x + 130} ${78 + i * 30} ${x + 190} ${78 + i * 30} ${x + 224 - i * 12} ${66 + i * 30}`); } else { K.path(g, '#cfe6ea', U); K.path(g, K.vg(g, 116, 200, '#4fa0bc', '#1f5676'), `M${x + 77} 112C${x + 88} 172 ${x + 112} 196 ${x + 160} 196S${x + 232} 172 ${x + 243} 112Z`); K.ferry(g, x + 160, 113, .22, 0); } g.restore(); } K.rect(g, '#fff', w / 2 - 2, 0, 4, h); K.text(g, 'doba ledová', 14, 22, 14, '#1b2f40', { w: 600, a: 'left' }); K.text(g, 'dnes', w / 2 + 14, 22, 14, '#1b2f40', { w: 600, a: 'left' }); },
        text: 'Pod vámi je **Lysefjord**, dlouhý 42 kilometrů a místy přes 400 metrů hluboký. U ústí má ale jen 13 metrů. Vyhloubil ho ledovec, který cestou k moři slábl a na konci po sobě nechal práh z kamení. Po něm přišlo moře.\n\nLed pomohl i téhle plošině, voda mrzla v puklinách a odlamovala bloky. Napříč skálou vede **trhlina**, která se měří od roku 1930. Jednou skála spadne, podle geologů ale ne v dohledné době. Ročně sem vyjde přes 300 tisíc lidí.',
        den: ['Preikestolen a Lysefjord', 'Skalní plošina leží 604 metrů nad Lysefjordem (42 km, hloubka až 422 m, u ústí jen 13 m). Údolí vyhloubil ledovec a zalilo moře. Trhlina ve skále se sleduje od roku 1930, zřícení se v dohledné době nečeká.', ['liPrW', 'liPrA', 'liPrF', 'liLys']],
        after: `T: Jednou. To je kdy?
S: Až dojíš svačinu.` },
      { t: 'exit', id: 'dal', x: 2110, to: 'alesund', label: 'Na 17. května do Ålesundu' }
    ],
    plat: []
  };

  /* ---------- Ålesund ---------- */
  /* Secesní dům: kamenný sokl, vlnitý štít, oblouková okna a někdy nárožní věž (tw = její šířka). x je levý okraj. */
  const dum = (g, x, y, w, h, o) => {
    const { wall, roof = '#55666c', tw = 0 } = o, tr = o.trim || '#fbf5e8', gl = o.glass || '#3a5464', sh = K.dk(wall, .16), W = w - tw, cx = x + W / 2, q = y - h, gw = Math.min(78, W * .36), st = '#99938a';
    K.path(g, roof, `M${x - 7} ${q}L${x + 16} ${q - 60}H${x + w - 16}L${x + w + 7} ${q}Z`); K.path(g, K.dk(roof, .22), `M${x + w * .8} ${q}L${x + w * .8 + 3} ${q - 60}H${x + w - 16}L${x + w + 7} ${q}Z`); K.rect(g, wall, x, q, w, h); K.rect(g, sh, x + w * .84, q, w * .16, h);
    const S = `M${cx - gw} ${q + 3}C${cx - gw} ${q - 34} ${cx - gw * .62} ${q - 28} ${cx - gw * .6} ${q - 60}C${cx - gw * .56} ${q - 108} ${cx + gw * .56} ${q - 108} ${cx + gw * .6} ${q - 60}C${cx + gw * .62} ${q - 28} ${cx + gw} ${q - 34} ${cx + gw} ${q + 3}`; K.path(g, wall, S + 'Z'); K.stroke(g, tr, 6, S); K.circ(g, tr, cx, q - 50, 18); K.circ(g, gl, cx, q - 50, 13); K.rect(g, tr, cx - 1.2, q - 64, 2.4, 28); K.rect(g, tr, cx - 13, q - 51.2, 26, 2.4);
    K.rect(g, tr, x - 5, q - 2, w + 10, 7); const rows = Math.max(2, Math.round((h - 80) / 92)), cols = Math.max(3, Math.round(W / 64)), sx = W / cols, sy = (h - 96) / rows;
    for (let i = 0; i < Math.floor(W / 34); i++) K.stroke(g, K.mix(wall, tr, .7), 3, `M${x + 12 + i * 34} ${q + 20}C${x + 18 + i * 34} ${q + 10} ${x + 28 + i * 34} ${q + 10} ${x + 30 + i * 34} ${q + 18}`);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = x + sx * (i + .5), b = q + 36 + j * sy, hh = Math.min(58, sy - 28), v = j === 0 ? `M${a - 18} ${b + hh + 4}V${b + 12}A18 18 0 0 1 ${a + 18} ${b + 12}V${b + hh + 4}Z` : `M${a - 18} ${b + hh + 4}V${b - 4}H${a + 18}V${b + hh + 4}Z`, u = j === 0 ? `M${a - 13} ${b + hh}V${b + 12}A13 13 0 0 1 ${a + 13} ${b + 12}V${b + hh}Z` : `M${a - 13} ${b + hh}V${b}H${a + 13}V${b + hh}Z`; K.path(g, tr, v); K.path(g, gl, u); K.rect(g, tr, a - 1.2, b, 2.4, hh); K.rect(g, tr, a - 13, b + hh * .4, 26, 2.4); K.rect(g, K.dk(tr, .12), a - 21, b + hh + 3, 42, 4); }
    K.rect(g, st, x, y - 60, w, 60); K.rect(g, K.dk(st, .18), x + w * .84, y - 60, w * .16, 60); K.rect(g, tr, x, y - 65, w, 6); for (let j = 0; j < 3; j++) for (let i = 0; i < w / 30; i++) K.rect(g, 'rgba(50,44,38,.17)', Math.min(x + w - 2, x + i * 30 + (j % 2) * 15), y - 60 + j * 20, 2, 20);
    const dr = (a, col) => { K.path(g, tr, `M${a - 23} ${y}V${y - 32}A23 23 0 0 1 ${a + 23} ${y - 32}V${y}Z`); K.path(g, col, `M${a - 17} ${y}V${y - 32}A17 17 0 0 1 ${a + 17} ${y - 32}V${y}Z`); }; dr(cx, o.door || '#3f6a5a'); if (W > 170) for (const a of [cx - 66, cx + 66]) { K.path(g, tr, `M${a - 23} ${y - 8}V${y - 34}A23 18 0 0 1 ${a + 23} ${y - 34}V${y - 8}Z`); K.path(g, '#ffe2a6', `M${a - 18} ${y - 12}V${y - 34}A18 14 0 0 1 ${a + 18} ${y - 34}V${y - 12}Z`); }
    if (tw) { const a = x + W - 6, b = tw + 14, th = h + 50, m = a + b / 2, z = y - th; K.rect(g, wall, a, z, b, th - 60); K.rect(g, sh, a + b * .62, z, b * .38, th - 60); K.rect(g, st, a, y - 60, b, 60); K.rect(g, K.dk(st, .18), a + b * .62, y - 60, b * .38, 60); K.rect(g, tr, a - 5, z - 3, b + 10, 8); K.rect(g, tr, a, y - 65, b, 6); for (let j = 0; j < Math.floor((th - 90) / 86); j++) { const v = z + 28 + j * 86; K.path(g, tr, `M${m - 17} ${v + 54}V${v + 12}A17 17 0 0 1 ${m + 17} ${v + 12}V${v + 54}Z`); K.path(g, gl, `M${m - 12} ${v + 50}V${v + 12}A12 12 0 0 1 ${m + 12} ${v + 12}V${v + 50}Z`); K.rect(g, tr, m - 1.2, v, 2.4, 50); } K.path(g, roof, `M${a - 9} ${z}C${a - 4} ${z - 46} ${m - 14} ${z - 48} ${m - 5} ${z - 112}L${m} ${z - 134}L${m + 5} ${z - 112}C${m + 14} ${z - 48} ${a + b + 4} ${z - 46} ${a + b + 9} ${z}Z`); K.path(g, K.dk(roof, .24), `M${m + 6} ${z}C${m + 8} ${z - 50} ${m + 2} ${z - 60} ${m} ${z - 134}L${m + 5} ${z - 112}C${m + 14} ${z - 48} ${a + b + 4} ${z - 46} ${a + b + 9} ${z}Z`); K.circ(g, '#e2b84a', m, z - 138, 5); }
  };
  const DETI = [{ hair: '#e2bd6a', skin: '#f1c8a8', hs: 'short', top: 'suit', c1: '#24405f', c2: '#fff', c3: '#24405f' }, { hair: '#2a1a14', skin: '#a8714c', hs: 'curly', fem: true, top: 'tunic', c1: '#c8102e', c2: '#fff', c3: '#c8102e', dress: -6 }, { hair: '#b5652f', skin: '#f3cfb3', hs: 'braid', fem: true, top: 'bunad', c1: '#2f6b57', c2: '#fbfaf5', c3: '#2f6b57', c4: '#c8102e', dress: -6 }, { hair: '#1c1412', skin: '#6f452e', hs: 'short', top: 'suit', c1: '#3b3f46', c2: '#fff', c3: '#3b3f46' }, { hair: '#f0d48c', skin: '#f3cdb0', hs: 'long', fem: true, top: 'bunad', c1: '#1f3a5f', c2: '#fbfaf5', c3: '#1f3a5f', c4: '#e2b84a', dress: -6 }, { hair: '#4a2f20', skin: '#e2ab84', hs: 'short', top: 'vest', c1: '#c8102e', c2: '#fbfaf5', c3: '#22262c' }].map((l, i) => Object.assign({ boots: '#1d1a1c', seed: i * .17 }, l));
  const prapor = (g, x, y, t, k) => { g.save(); g.translate(x, y - (1 - k) * 13); g.rotate((1 - k) * -.2); K.rect(g, '#8a5f34', -66, -214, 6, 214); K.rect(g, '#8a5f34', 60, -214, 6, 214); const v = Math.sin(t * 2.4) * 4; K.path(g, '#9e1b32', `M-62-210H62V-122C30${-112 + v} 0${-128 - v}-62-118Z`); K.stroke(g, '#e8c25a', 5, `M-62-120C0${-130 - v} 30${-114 + v} 62-124`); K.text(g, '17. MAI', 0, -172, 25, '#ffffff', { w: 800 }); K.text(g, 'Ålesund', 0, -146, 16, '#f6dc94', { w: 600 }); K.circ(g, '#e2b84a', -63, -217, 6); K.circ(g, '#e2b84a', 63, -217, 6); g.restore(); };
  const G2 = [[0, 560], [2500, 560]];
  N.scenes.alesund = {
    w: 2500, title: 'Ålesund, 17. května', start: 130, mood: 'leto', floor: 'kamen', ground: G2, sky: [[0, '#4a98cf'], [.6, '#c2e3ec'], [1, '#fdf1d6']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.2, 90, 1.8], [.6, 130, 2.2], [.93, 80, 1.7]]) K.cloud(g, w * x, top + y, s, 'rgba(255,255,255,.96)', 'rgba(214,232,238,.85)'); },
    layers: [
      { p: .08, y0: 160, y1: 640, draw(g, R) { for (const [x, w, h, s] of [[-160, 460, 300, 4], [180, 520, 360, 9], [560, 480, 290, 6], [900, 520, 340, 2]]) K.mountain(g, { x, y: 600, w, h, seed: s, col: '#7b9db6', haze: '#cfe0e2', rough: .2, ribs: 7, snow: .42, peak: .5 }); } },
      { p: .24, y0: 280, y1: 700, draw(g, R) { K.hills(g, { L: R.L, seed: 33, y: 500, h: 110, w: 560, col: '#6f9f6a', haze: '#b9d3a4' }); const r = N.rng(12); for (let i = 0; i < 46; i++) { const x = r() * R.L, y = 500 + r() * 70, c = ['#f3e2c0', '#d98f70', '#e9e9e2', '#c9a45f'][i % 4]; K.rect(g, c, x, y - 14, 18, 14); K.poly(g, '#6a5a55', [x - 2, y - 14, x + 9, y - 23, x + 20, y - 14]); } } },
      { p: .55, y0: 150, y1: 660, draw(g, R) { const c = ['#ecd9b4', '#c7d8d6', '#e6c0ae', '#d9d6c6', '#c4d2de']; let x = -30, i = 0; while (x < R.L) { const w = 150 + i * 47 % 60, h = 200 + i * 71 % 90; if (R.has(x + w / 2, w)) dum(g, x, 600, w, h, { wall: K.mix(c[i % 5], '#e4eeea', .42), roof: '#93a5aa', trim: '#f4f3ea', glass: '#92a9b3', tw: i % 3 === 1 ? 44 : 0, door: '#93a59b' }); x += w + 12; i++; } } },
      { p: 1, y0: 0, y1: 900, draw(g, R) {
        for (const [x, w, h, o] of [[-40, 250, 330, { wall: '#efd6a0' }], [222, 262, 370, { wall: '#bcd3cd', tw: 62, roof: '#4c6a66' }], [500, 270, 336, { wall: '#e7ac94', door: '#5b3a4a' }], [880, 280, 384, { wall: '#f3eee0', tw: 66, roof: '#7a4a42' }], [1172, 250, 340, { wall: '#a9c4da' }], [1436, 270, 356, { wall: '#ecc985', door: '#8a3a2f' }], [1960, 262, 380, { wall: '#dd9f97', tw: 62, roof: '#4c5f72' }], [2236, 300, 346, { wall: '#c9dcc4', door: '#2f4f6f' }]]) if (R.has(x + w / 2, w / 2 + 60)) dum(g, x, 562, w, h, o);
        for (const [x, h] of [[826, 210], [1752, 190], [1916, 210]]) if (R.has(x, 130)) lipa(g, x, 562, h, '#7fae55'); K.earth(g, G2, 2500, { a: '#c6bba8', b: '#857b6c', rim: '#ddd3c0', rw: 11 }); for (let j = 0; j < 9; j++) for (let i = 0; i < 64; i++) { const x = i * 40 + (j % 2) * 20; if (R.has(x, 40)) K.rr(g, 'rgba(70,58,44,.11)', x + 2, 578 + j * 22, 34, 17, 5); }
        if (R.has(1790, 110)) { K.stall(g, 1790, 562, 1.04, '#2f6f8f'); K.brunost(g, 1808, 490, .72); for (let i = 0; i < 4; i++) { K.circ(g, '#d9a050', 1730 + (i % 2) * 5, 486 - i * 5, 13); K.circ(g, '#eebf74', 1728 + (i % 2) * 5, 484 - i * 5, 10); } } for (const x of [470, 1430, 2230]) if (R.has(x, 60)) K.streetlamp(g, x, 562, 170, 0); } }
    ],
    live(g, t, sc) {
      const a = sc.cam.x - 90, b = sc.cam.x + N.view.w + 90, vid = x => x > a && x < b; for (const [x0, y0, x1, y1] of [[210, 270, 510, 262], [770, 262, 890, 250], [1160, 250, 1190, 262], [1700, 256, 1970, 246]]) if (vid(x0) || vid(x1)) K.bunting(g, x0, y0, x1, y1, Math.max(4, Math.round((x1 - x0) / 34)), t); for (const x of [110, 700, 1060, 1560, 2100, 2420]) if (vid(x)) K.flagNo(g, x, 96, 62, t + x, 90);
      const go = sc.pochod != null ? sc.t - sc.pochod : -1;
      if (go < 0) { for (let i = 0; i < 6; i++) { const x = 1330 + i * 46 + (i > 2 ? 150 : 0); if (vid(x)) K.kid(g, x, 560, .98, t * .5 + i, DETI[i]); } prapor(g, 1545, 562, t, 0); }
      else { const L = 3100; for (let i = 0; i < 16; i++) { const x = (1500 - i * 84 + go * 74 + L * 20) % L - 200; if (!vid(x)) continue; if (i % 8 === 0) { K.kid(g, x - 62, 560, .98, t, DETI[(i + 1) % 6]); K.kid(g, x + 62, 560, .98, t, DETI[(i + 4) % 6]); prapor(g, x, 562 - Math.abs(Math.sin(t * 5)) * 3, t, 1); } else if (i % 8 !== 1) K.kid(g, x, 560, .98, t + i, DETI[i % 6]); } }
      osoba(g, 620, 561, .97, { skin: '#c98d63', hair: '#1c1512', hs: 'long', fem: true, top: 'bunad', c1: '#5b2436', c2: '#fbfaf5', c3: '#5b2436', c4: '#e2b84a', dress: -6, boots: '#1b1a1c', prop: 'flag', seed: .2 }, t); osoba(g, 2330, 561, [-.97, .97], { skin: '#ecc3a3', hair: '#8a6a45', hs: 'short', top: 'suit', c1: '#2b3240', c2: '#fff', c3: '#2b3240', tie: '#c8102e', boots: '#17171a', prop: 'coffee', seed: .5 }, t + 1);
    },
    intro: `*: Ålesund, 17. května. Vlajky, dechovka a dlouhá fronta na zmrzlinu.
T: Státní svátek a nikde žádná armáda. Kde mají vojáky?
S: Vidíš ty děti s vlaječkami? Tak ty dneska velí.`,
    items: [
      { t: 'info', id: 'secese', x: 330, again: 1, title: 'Město, které shořelo za jednu noc', label: 'Secesní domy', kicker: 'Ålesund', req: 1, top: 200,
        text: 'V noci na **23. ledna 1904** tu začalo hořet a v silném větru lehl popelem skoro celý dřevěný střed města. O domov přišlo asi **deset tisíc lidí**, zahynula jediná žena. Lodě s pomocí poslal i německý císař Vilém II., který do kraje jezdil na dovolenou.\n\nZa tři roky stál Ålesund znovu, tentokrát z kamene a v **secesi**, tehdy nejmodernějším stylu. Norští architekti do ní přimíchali draky, vikingské ornamenty a motivy ze sloupových kostelů. I tohle je odpověď na otázku, proč je v Norsku tolik krásných domů: když se muselo stavět, zadalo se to pořádně.',
        den: ['Ålesund a secese', 'Požár 23. ledna 1904 zničil dřevěný střed Ålesundu a připravil o domov kolem 10 000 lidí, zahynul jeden člověk. Do roku 1907 vyrostlo nové město z kamene v secesním slohu s motivy ze severské mytologie a vikingského umění.', ['liPoL', 'liPoW', 'liPoF']],
        after: `T: Z popela dračí hlavy. To znám z domova.
S: U nás to trvalo déle než tři roky.` },
      Object.assign({ t: 'npc', id: 'ingrid', x: 1040, req: 1, again: 1, face: -1 }, ingrid, {
        intro: `X: Gratulerer med dagen! To je dneska správný pozdrav, blahopřejeme si ke dni ústavy. Nemáte vlaječku? Máme jich tu čtyři sta.`,
        topics: [
          { id: 'deti', q: 'Proč pochodují děti, a ne vojáci?', s: `X: To je nápad spisovatele Bjørnstjerna Bjørnsona. V roce 1870 vyšel v dnešním Oslu první velký dětský průvod.
X: Slavíme ústavu, tak ať jdou vepředu ti, kdo s ní budou žít nejdéle. V Oslu jim od roku 1906 mává královská rodina z balkonu.
T: Mávat z balkonu umím taky.
S: Ty jsi z něj házel kladivo.`, den: ['17. květen patří dětem', 'Na den ústavy se místo vojenských přehlídek konají dětské průvody. První velký vyšel v hlavním městě v roce 1870 z popudu spisovatele Bjørnstjerna Bjørnsona, královská rodina zdraví průvod z balkonu paláce od roku 1906.', ['li17O', 'li17K', 'li17N']] },
          { id: 'kdo', q: 'Kdo dneska v Norsku žije?', s: `X: Podívejte se na mou třídu. Víc než šestina obyvatel se narodila jinde a k tomu skoro čtvrt milionu dětí, které se narodily tady rodičům odjinud.
X: Ti rodiče přišli nejčastěji z Pákistánu, Polska a Somálska. V průvodu jdou všechny děti a zpívají stejnou písničku. Falešně, ale společně.
S: A v politice?
X: Tam se o tom hádají celý rok. Dneska mají volno.`, den: ['Kdo žije v Norsku', 'K 1. lednu 2026 tvořili přistěhovalci 17,5 % obyvatel (987 120 lidí) a děti přistěhovalců narozené v Norsku 4,2 % (238 507). Jejich rodiče pocházejí nejčastěji z Pákistánu, Polska a Somálska.', ['liImS', 'liImL']] },
          { id: 'sport', q: 'Proč pořád vyhráváte zimní olympiády?', s: `X: Možná proto, že do jedenácti let nesmíme zveřejnit výsledky.
T: Prosím?
X: V dětském sportu platí závazná pravidla. Žebříčky až od jedenácti, mistrovství od třinácti. Nikdo neskončí jen proto, že v osmi letech prohrával.
X: V roce 2026 z toho bylo osmnáct zlatých, šest z nich vyhrál běžec na lyžích Johannes Klæbo.
S: A teď se tím chlubíte.
X: Nesmím. Máme Janteloven, pravidla skromnosti ze starého románu. První zní: nemysli si, že jsi něco.
T: Tohle město není pro mě.`, den: ['Sport bez žebříčků a Janteloven', 'V norském dětském sportu se výsledkové listiny smějí zveřejňovat až od roku, kdy dětem je 11, mistrovství až od 13 let. Na zimních hrách 2026 získalo Norsko rekordních 18 zlatých a celkem 41 medailí. Janteloven je ironický soupis pravidel skromnosti z románu Aksela Sandemoseho (1933).', ['liSpN', 'liSpP', 'liSpC', 'liKla', 'liOly', 'liJaS', 'liJaL']] }
        ],
        outro: `X: Chybí nám dva lidé na školní prapor. Je těžký a musí se zvednout naráz. Vy dva vypadáte trénovaně.` }),
      { t: 'pero', id: 'bunad', x: 1250, y: 325, title: 'Kroj s adresou', text: 'Bunad je slavnostní kroj a jeho podoba se liší kraj od kraje, takže podle něj poznáte, odkud rodina pochází. Od prosince 2024 je jeho užívání na seznamu nehmotného dědictví UNESCO.', zdroje: ['liBuI', 'liBuV'] },
      { t: 'ukol', id: 'pruvod', x: 1545, who: 'both', need: ['ingrid'], req: 1, label: 'Zvednout prapor', name: 'školní prapor', top: 250,
        async run(sc, it) { it.done = true; sc.pochod = sc.t; if (N.sfx) N.sfx.play('done'); await N.wait(1900); await N.ui.say(`*: Prapor je nahoře, dechovka spustila a děti vyrazily. Nikdo nejde do kroku a nikomu to nevadí.
T: Nejlepší vojsko, jaké jsem kdy vedl.
S: Vedla ho ta holka v první řadě.`); N.ui.closeDlg(); } },
      Object.assign({ t: 'npc', id: 'arne', x: 1890, req: 1, again: 1, face: -1 }, arne, {
        intro: `X: Vafle! Výtěžek jde na nové trubky pro školní kapelu. Slyšíte ji? Tak si vezměte radši dvě.`,
        topics: [
          { id: 'dugnad', q: 'Vy tu prodáváte zadarmo?', s: `X: Samozřejmě, je to dugnad. Všichni přiloží ruku k něčemu, co patří všem. Natřít plot, uklidit dvůr, napéct vafle.
X: Slovo má kořeny ve staré norštině a v roce 2004 ho Norové zvolili národním slovem.
T: A kdo nepřijde?
X: Nic se mu nestane. Jenom o tom všichni vědí.`, den: ['Dugnad', 'Dugnad je společná dobrovolná práce sousedů, rodičů nebo spolku. V roce 2004 bylo zvoleno norským národním slovem a dodnes tak vznikají hřiště, kapely i čisté dvory.', ['liDgO', 'liDgV']] },
          { id: 'stesti', q: 'A jste tu šťastní?', s: `X: Šestí na světě, aspoň v roce 2026. První je Finsko a Česko je dvacáté, to taky není ostuda.
T: A Ásgard?
X: Tam se nikdo neptal.
X: Podle mě to dělá čas. Rodiče mají po narození dítěte dohromady 49 týdnů placeného volna a patnáct z nich je jen pro tátu. S kvótou pro otce začalo Norsko v roce 1993 jako první na světě.
S: Vy jste ji ještě neměl?
X: Já dostal půl dne volna a doutník.`, den: ['Štěstí a čas pro rodinu', 'Ve Světové zprávě o štěstí 2026 je Norsko šesté, Finsko první a Česko dvacáté. Rodiče mají 49 týdnů plně placené rodičovské, 15 týdnů je vyhrazeno otci. Otcovskou kvótu zavedlo Norsko v roce 1993 jako první země světa.', ['liStO', 'liStE', 'liRoN', 'liRoW']] }
        ],
        outro: `X: Na vafli patří hnědý sýr. Vím, jak to zní. Ochutnejte a pak se hádejte.` }),
      { t: 'pero', id: 'brunost', x: 2110, y: 325, title: 'Sýr, který chutná jako karamel', text: 'Hnědý brunost vzniká dlouhým vařením syrovátky s mlékem a smetanou, až cukr zkaramelizuje. Tuhle verzi podle tradice vymyslela kolem roku 1863 Anne Hov z údolí Gudbrandsdalen. Patří na vafle i do matpakke, krabičky se studeným obědem, kterou si Norové nosí do školy i do práce.', zdroje: ['liBrW', 'liBrF', 'liMat'] },
      { t: 'exit', id: 'dal', x: 2400, to: 'troldhaugen', label: 'Do Bergenu za Griegem' }
    ]
  };

  /* ---------- Troldhaugen ---------- */
  const G3 = [[0, 560], [2260, 560]];
  N.scenes.troldhaugen = {
    w: 2260, title: 'Troldhaugen u Bergenu, večer', start: 130, mood: 'finale', floor: 'trava', ground: G3, sky: [[0, '#2b4675'], [.4, '#8f7aa3'], [.7, '#f0a67c'], [1, '#ffdba4']],
    back(g, t) { const { w, top } = N.view; K.stars(g, w, 200, 40, t, 11, top); K.circ(g, K.rg(g, w * .62, 440, 340, 'rgba(255,226,170,.9)', 'rgba(255,226,170,0)'), w * .62, 440, 340); K.circ(g, '#fff0cc', w * .62, 440, 38); for (const [x, y, s] of [[.2, 170, 2.1], [.84, 130, 1.8]]) K.cloud(g, w * x, top + y, s, 'rgba(255,196,168,.7)', 'rgba(196,128,140,.6)'); },
    layers: [
      { p: .08, y0: 300, y1: 640, draw(g, R) { K.ridge(g, { L: R.L, y: 520, h: 130, seed: 44, col: '#7b7397', haze: '#e6ac93', y1: 640, step: 210, rough: .1 }); } },
      { p: .22, y0: 420, y1: 720, draw(g, R) { K.water(g, 0, R.L, 502, 720, '#f2b48f', '#54618c'); for (const [x, w] of [[180, 190], [760, 240], [1180, 160]]) { K.path(g, '#4a4a6a', `M${x} 520C${x + w * .2} 500 ${x + w * .8} 500 ${x + w} 520Z`); for (let i = 0; i < 6; i++) K.spruce(g, x + w * (.18 + i * .12), 512, 34 + i * 17 % 26, '#3d4260'); } }, live(g, t) { K.glint(g, 0, 1500, 520, 640, t, 'rgba(255,238,206,.85)', 50, 13); } },
      { p: .55, y0: 220, y1: 680, draw(g, R) { K.scatter(71, -20, R.L + 20, 150, (x, r) => { const h = 200 + r() * 120, b = r(), k = r(); if (k > .72 || !R.has(x, 130)) return; if (b > .5) K.pine(g, x, 620, h, '#3b4a58'); else K.birch(g, x, 620, h * .85, '#8a7a52'); }); K.rect(g, K.vg(g, 540, 660, 'rgba(70,78,84,0)', '#465058'), 0, 540, R.L, 140); } },
      { p: 1, y0: 60, y1: 900, draw(g, R) {
        for (const [x, h] of [[90, 250], [690, 230], [1250, 240], [1560, 220], [2180, 250]]) if (R.has(x, 140)) lipa(g, x, 562, h, '#5f7d4a'); if (R.has(420, 190)) K.villa(g, 420, 562, 1.26);
        /* pódium s klavírem */ K.rect(g, '#6b4a33', 930, 548, 290, 16); K.rect(g, '#8f6748', 930, 546, 290, 5); if (R.has(1100, 120)) K.piano(g, 1100, 548, 1.04);
        /* skladatelův domek */ if (R.has(1420, 130)) K.at(g, 1420, 562, 1.12, () => { K.rect(g, '#6d757a', -84, -10, 168, 12); K.rect(g, '#a34332', -78, -92, 156, 84); K.poly(g, '#a34332', [-78, -90, 0, -134, 78, -90]); K.rows(g, 'rgba(40,10,6,.2)', -78, 78, -88, -8, 10, 2); K.rect(g, 'rgba(40,10,6,.24)', 46, -92, 32, 84); K.poly(g, '#3b3639', [-98, -84, 0, -142, 98, -84, 92, -76, 0, -131, -92, -76]); K.rect(g, '#6a5a55', 34, -150, 16, 34); K.win(g, -60, -74, 62, 46, { f: '#f6f0e2', g: '#ffd68a', nx: 3, ny: 2 }); K.rect(g, '#f6f0e2', 16, -70, 32, 62); K.rect(g, '#3f5a4a', 20, -66, 24, 58); });
        /* hrob ve skále */ if (R.has(1790, 260)) { const x = 1790, y = 564; K.path(g, K.vg(g, 280, 564, '#8d8c97', '#565a68'), `M${x - 190} ${y}L${x - 172} ${y - 150}L${x - 116} ${y - 236}L${x - 16} ${y - 280}L${x + 96} ${y - 256}L${x + 172} ${y - 150}L${x + 210} ${y}Z`); K.path(g, 'rgba(30,32,48,.3)', `M${x + 96} ${y - 256}L${x + 172} ${y - 150}L${x + 210} ${y}H${x + 92}L${x + 110} ${y - 140}Z`); K.path(g, '#6f8a52', `M${x - 126} ${y - 226}L${x - 16} ${y - 286}L${x + 104} ${y - 260}L${x + 60} ${y - 244}L${x - 10} ${y - 256}L${x - 70} ${y - 222}Z`); K.rr(g, '#6b6d79', x - 74, y - 186, 140, 70, 3); K.rr(g, '#7c7e8a', x - 69, y - 181, 130, 60, 2); K.text(g, 'EDVARD OG', x - 4, y - 156, 16, '#f2ead8', { w: 700 }); K.text(g, 'NINA GRIEG', x - 4, y - 134, 16, '#f2ead8', { w: 700 }); }
        K.earth(g, G3, 2260, { a: '#66804c', b: '#2f4434', rim: '#a6b56a', rw: 11 }); K.scatter(19, 10, 2250, 34, (x, r) => { const s = .6 + r() * .6, q = r(), u = r(); if (!R.has(x, 40)) return; if (q > .78) K.flower(g, x, 566, u > .5 ? '#f3e3c4' : '#d98aa2', s); else K.tuft(g, x, 563, s, u > .5 ? '#8aa05a' : '#4f6a42'); }); for (const x of [860, 1290, 2030]) if (R.has(x, 60)) K.streetlamp(g, x, 562, 160, 1); if (R.has(760, 70)) K.bench(g, 760, 562, 1); } }
    ],
    live(g, t) { for (const x of [860, 1290, 2030]) K.circ(g, K.rg(g, x, 416, 90, 'rgba(255,220,150,.5)', 'rgba(255,220,150,0)'), x, 416, 90); osoba(g, 640, 561, .97, { skin: '#ecc3a3', hair: '#d9d6cf', hs: 'grey', old: true, fem: true, top: 'coat', c1: '#6b3f52', c2: '#fff', c3: '#3b3440', coat: 32, boots: '#2a2024', hat: 'scarf', hc: '#d9a12c', seed: .4 }, t); osoba(g, 690, 561, .97, { skin: '#dba57e', hair: '#5a3d28', hs: 'short', beard: '#5a3d28', bs: 'stubble', top: 'sweater', c1: '#2f5a4a', c2: '#f4efe2', c3: '#3a3f44', boots: '#3a2a20', seed: .9 }, t + 1); for (let i = 0; i < 9; i++) { const x = 300 + i * 220 + Math.sin(t * .5 + i * 2) * 40, y = 470 + Math.sin(t * .8 + i) * 34; K.circ(g, `rgba(255,236,150,${.35 + .35 * Math.sin(t * 2 + i * 1.7)})`, x, y, 3); } },
    intro: `*: Troldhaugen u Bergenu, večer. Vila na kopci, pod ní jezero a v zahradě klavír.
T: Kopec trollů. Kolik jich tu je?
S: Podle průvodce žádný. Jen skladatel.`,
    items: [
      { t: 'pero', id: 'slowtv', x: 260, y: 325, title: 'Televize, ve které se nic neděje', text: 'V roce 2009 odvysílala NRK celou sedmihodinovou jízdu vlakem z Bergenu do Osla. O dva roky později následovala plavba lodi Hurtigruten, živě asi 134 hodin, a v roce 2013 noc o palivovém dřevě i noc pletení. Dřevo sledoval skoro milion lidí. Muninna prý překvapilo jen to, že to někdy skončilo.', zdroje: ['liSlW', 'liSlS'] },
      Object.assign({ t: 'npc', id: 'astrid', x: 960, req: 1, again: 1, face: -1 }, astrid, {
        intro: `X: Pojďte blíž, klavír nekouše. Jen je po dešti trochu rozladěný. V Bergenu to znamená skoro pořád.`,
        topics: [
          { id: 'grieg', q: 'Kdo tu bydlel?', s: `X: Edvard Grieg se ženou Ninou, od roku 1885. On skládal, ona ty písně zpívala.
X: V domě byl na skládání moc hluk, tak si v roce 1891 postavil dole u vody domek s klavírem, stolem a výhledem.
X: Do velké hudby pustil norské lidové písničky a tance. Svět díky němu poznal, jak ta země zní. Oba leží tady ve skále nad jezerem.
S: To je hezčí než mohyla.
T: Mohyla má zase lepší akustiku.`, den: ['Edvard Grieg', 'Skladatel Edvard Grieg a zpěvačka Nina Griegová žili na Troldhaugenu od roku 1885. Domek ke komponování u jezera Nordåsvannet je z roku 1891. Grieg spojil evropskou hudbu s norskými lidovými melodiemi, oba manželé jsou pohřbeni ve skále u jezera.', ['liTrW', 'liTrK', 'liGrW']] },
          { id: 'umelci', q: 'Proč jsou norští umělci tak vážní?', s: `X: Nejsou vážní, jen říkají věci nahlas. Henrik Ibsen nechal v roce 1879 na jevišti odejít Noru od manžela i od dětí. Premiéra byla v Kodani, vyprodaná, a strhl se povyk.
X: A na nejstarší malbě Munchova Výkřiku je tužkou napsáno: Mohl to namalovat jen blázen. Muzeum v roce 2021 potvrdilo, že je to Munchovo písmo.
S: To je vlastně docela vtipné.
X: Norský humor. Poznáte ho podle toho, že se nikdo nesměje.`, den: ['Ibsen a Munch', 'Ibsenova hra Nora (Domeček pro panenky) měla premiéru 21. prosince 1879 v Kodani a patří k nejhranějším na světě. Tužkový nápis „Mohl to namalovat jen blázen“ na Výkřiku z roku 1893 napsal podle Národního muzea sám Edvard Munch.', ['liIbU', 'liIbW', 'liMuN']] }
        ],
        outro: `X: Zkuste si zahrát spolu. Ranní náladu znáte, i když si myslíte, že ne.` }),
      { t: 'hra', id: 'klavir', x: 1110, game: 'klavir', need: ['astrid'], hide: 1, req: 1, label: 'Zahrát čtyřručně', name: 'klavír', top: 170,
        den: ['Ranní nálada', 'Slavná skladba z Griegovy hudby k Ibsenovu Peeru Gyntovi (premiéra 24. února 1876) nezobrazuje svítání nad fjordem. V Ibsenově hře vychází slunce v severní Africe.', ['liPeW', 'liPeC']],
        after: `T: Nad pouští? Celý život jsem u toho viděl fjord.
S: Fjord je taky hezký. Jen má méně velbloudů.` },
      { t: 'pero', id: 'fosse', x: 1420, y: 325, title: 'Čtyři Nobelovy ceny za literaturu', text: 'Bjørnstjerne Bjørnson 1903, Knut Hamsun 1920, Sigrid Undsetová 1928 a Jon Fosse 2023. Fosse píše nynorskem, tou méně rozšířenou z obou psaných norštin, a je prvním laureátem, který v ní píše.', zdroje: ['liNoS', 'liNoF', 'liNoL'] },
      { t: 'kruh', id: 'kruh', x: 1980, need: ['astrid', 'klavir'], req: 1, label: 'Muninnova zkouška', name: 'Muninnova zkouška', title: 'Muninn se ptá na Nory', top: 210,
        before: `M: Tohle bude těžké. Skály a data si pamatuju snadno. Lidi ne.`,
        otazky: [
          ['Co dovoluje allemannsretten?', ['Chodit a stanovat ve volné přírodě', 'Lovit losy bez povolení', 'Parkovat zdarma', 'Vzít si první volnou chatu'], 'Právo volného pohybu platí i na cizích pozemcích, stan ale aspoň 150 metrů od domu.'],
          ['Co vyhloubilo Lysefjord?', ['Ledovec', 'Zemětřesení', 'Řeka plná lososů', 'Lidé při těžbě kamene'], 'Ledovec vyhloubil údolí a po jeho ústupu ho zalilo moře.'],
          ['Kdo jde 17. května v čele oslav?', ['Děti ze škol', 'Královská garda', 'Rybářské odbory', 'Loňští vítězové loterie'], 'Dětské průvody se konají od roku 1870, vojenské přehlídky tu ke dni ústavy nepatří.'],
          ['Co říká první pravidlo Janteloven?', ['Nemysli si, že jsi něco', 'Vždy jez vafle', 'Cizincům nevěř', 'Kdo dřív přijde, ten dřív jde'], 'Pravidla pocházejí z románu Aksela Sandemoseho z roku 1933 a myšlena byla ironicky.'],
          ['Proč je Ålesund skoro celý secesní?', ['V roce 1904 vyhořel a rychle se postavil znovu', 'Navrhl ho jediný architekt', 'Přestavěl se kvůli olympiádě', 'Je to filmová kulisa'], 'Po požáru vyrostlo nové město z kamene během tří let.'],
          ['Co je dugnad?', ['Společná dobrovolná práce', 'Vánoční pečivo', 'Druh lyží', 'Pokuta za hluk'], 'V roce 2004 ho Norové zvolili národním slovem.'],
          ['Kde vychází slunce v Griegově Ranní náladě?', ['V severní Africe', 'Nad Geirangerfjordem', 'Na Lofotách', 'V Praze'], 'Je to předehra ke čtvrtému dějství Ibsenova Peera Gynta, které začíná na pouštním pobřeží.'],
          ['Od kolika let se smí v dětském sportu zveřejňovat výsledky?', ['Od 11 let', 'Od 6 let', 'Od 18 let', 'Bez omezení'], 'Mistrovství se smí pořádat až pro děti od 13 let. Medailí má Norsko i tak dost.']
        ],
        after: `M: Skromní, důvěřiví, pořád venku a mají radši vlak v televizi než detektivku. Už si je vybavuju.
S: Detektivky mají taky. Ale to bys musel poznat jejich zimu.` },
      { t: 'exit', id: 'dal', x: 2140, label: 'K Bifröstu' }
    ]
  };

  N.chapters.lide = {
    cover: ['preikestolen', 1480], title: 'Lidé, kteří chodí pěšky', short: 'Lidé', where: 'Preikestolen, Ålesund a Troldhaugen', min: 16, scenes: ['preikestolen', 'alesund', 'troldhaugen'], colors: ['#5f87a0', '#f0a67c'],
    about: 'Skála nad fjordem, den ústavy s dětským průvodem a večer u Griegova klavíru. Čemu Norové věří a čemu se smějí.',
    sum: ['Po volné krajině smí chodit každý, i když patří někomu jinému.', 'Většina Norů si myslí, že lidem se dá věřit, a staví na tom i horské chaty.', 'Den ústavy patří dětem, ne vojákům.', 'Skromnost má v Norsku vlastní pravidla, i když vznikla jako ironie.', 'Grieg, Ibsen a Munch řekli světu, jak Norsko zní a co ho trápí.']
  };
})();
