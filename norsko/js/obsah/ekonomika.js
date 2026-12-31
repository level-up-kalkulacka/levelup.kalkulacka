/* Kapitola 6: vodní energie, losos, burza, mzdy a srovnání s Českem. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  N.src({
    elR: ['Norská vláda: vodní energie za pět minut', 'https://www.regjeringen.no/en/topics/energy/renewable-energy/the-history-of-norwegian-hydropower-in-5-minutes/id2346106'],
    elW: ['Wikipedie: elektřina v Norsku', 'https://en.wikipedia.org/wiki/Electricity_sector_in_Norway'],
    elV: ['NVE: kdo vlastní elektrárny', 'https://www.nve.no/energy-supply/ownership-of-power-plants/'],
    elF: ['Energifakta: vlastnictví elektráren', 'https://energifaktanorge.no/en/om-energisektoren/eierskap-i-kraftsektoren/'],
    konW: ['Wikipedie: koncesní zákony', 'https://en.wikipedia.org/wiki/Concession_laws'],
    rjuW: ['Wikipedie: Rjukan a Notodden', 'https://en.wikipedia.org/wiki/Rjukan%E2%80%93Notodden_Industrial_Heritage_Site'],
    kraft: ['Visit Norway: muzeum elektrárny Tyssedal', 'https://www.visitnorway.com/listings/kraftmuseet/22999/'],
    hydS: ['Hydro: závod Sunndal', 'https://hydro.com/en/about-hydro/hydro-worldwide/europe/norway/sunndal'],
    hydN: ['NFEA: Hydro Sunndal', 'https://nfea.no/medlemsbedrifter/hydro-aluminium-sunndal/'],
    evE: ['Electrive: rekordní podíl elektromobilů', 'https://www.electrive.com/2025/12/01/norway-sets-new-record-with-near-100-electric-vehicle-registrations-in-november/'],
    evD: ['Electrive: daňové úlevy pro elektromobily', 'https://www.electrive.com/2025/12/04/norway-to-keep-tax-breaks-for-electric-cars-a-little-longer'],
    losS: ['Norwegian Seafood Council: vývoz 2025', 'https://en.seafood.no/news-and-media/news-archive/price-growth-for-wild-fish-and-increased-salmon-volume-resulted-in-record-value-for-norwegian-seafood-exports-in-2025-/'],
    losF: ['SeafoodSource: rekordní vývoz 2025', 'https://www.seafoodsource.com/news/supply-trade/norway-s-seafood-export-value-hits-record-in-2025-despite-a-myriad-of-challenges'],
    losH: ['Norwegian Seafood Council: 50 let chovu lososa', 'https://en.seafood.no/news-and-media/news-archive/celebrating-50-years-of-modern-aquaculture/'],
    losD: ['Norská daňová správa: daň z chovu lososa', 'https://www.skatteetaten.no/en/business-and-organisation/reporting-and-industries/industries-special-regulations/agriculture-forestry-and-fisheries/akvakultur-og-havbruk/resource-rent-tax-on-aquaculture'],
    losT: ['The Fish Site: daň z lososa 25 %', 'https://thefishsite.com/articles/norway-sets-salmon-tax-at-25-percent'],
    losV: ['Fish Farming Expert: vši a semafor', 'https://www.fishfarmingexpert.com/biomass-fish-farming-norway/lice-linked-incentives-could-add-29000-tonnes-to-norway-standing-biomass/1957174'],
    sushiT: ['The Fish Site: jak vzniklo lososové sushi', 'https://thefishsite.com/articles/raw-talent-how-the-advent-of-salmon-sushi-in-japan-created-a-global-megatrend'],
    sushiJ: ['Japan Up Close: norský losos v Japonsku', 'https://japanupclose.web-japan.org/culture/c20191004_1.html'],
    ampN: ['Norled: deset let trajektu Ampere', 'https://www.norled.no/en/nyhet/mf-ampere-marks-its-10th-anniversary-a-world-first-that-started-a-green-revolution/'],
    ampG: ['Guinness World Records: elektrický trajekt', 'https://www.guinnessworldrecords.com/world-records/455697-first-scheduled-electric-car-ferry'],
    burS: ['Store norske leksikon: Oslo Børs', 'https://snl.no/Oslo_B%C3%B8rs'],
    burL: ['Lokalhistoriewiki: Oslo Børs', 'https://lokalhistoriewiki.no/wiki/Oslo_B%C3%B8rs'],
    burF: ['StockAnalysis: největší norské firmy', 'https://stockanalysis.com/list/largest-companies-in-norway/'],
    statV: ['Norská vláda: co vlastní stát', 'https://www.regjeringen.no/en/topics/business-and-industry/state-ownership/hva-staten-eier/id2604524/'],
    lodeR: ['Svaz norských rejdařů: přehled 2026 (PDF)', 'https://www.rederi.no/contentassets/4eef0bd6cd654e66ae09ad812c14a143/kr2026-eng-web-oppdatert.pdf'],
    lodeT: ['TradeWinds: norská flotila', 'https://www.tradewindsnews.com/finance/norwegian-shipowners-command-100bn-fleet-as-oslo-capital-markets-surge/2-1-2040414?zephr_sso_ott=bS6vIT'],
    mzdyS: ['Samfunnprep: jak se v Norsku vyjednávají mzdy', 'https://samfunnprep.no/en/articles/lonnsforhandling-norge'],
    mzdyL: ['The Local: mzdová vyjednávání 2026', 'https://www.thelocal.no/20260323/key-dates-when-will-know-the-outcome-of-norways-wage-negotiations-this-year'],
    mzdyA: ['Norský úřad inspekce práce: minimální mzda', 'https://inte.arbeidstilsynet.no/en/pay-and-engagement-of-employees/pay-and-minimum-rates-of-pay/minimum-wage'],
    danW: ['Wikipedie: daně v Norsku', 'https://en.wikipedia.org/wiki/Taxation_in_Norway'],
    danC: ['Country Tax Calc: daň z příjmu 2026', 'https://www.countrytaxcalc.com/tax-guides/norway-income-tax-guide-2026/'],
    danP: ['PwC: norská DPH', 'https://taxsummaries.pwc.com/norway/corporate/other-taxes'],
    seznam: ['Norská daňová správa: hledání v seznamech', 'https://www.skatteetaten.no/en/forms/search-the-tax-lists'],
    dluhF: ['Finanstilsynet: výhled rizik 2026', 'https://www.finanstilsynet.no/en/news-archive/news/2026/risk-outlook--june-2026/'],
    dluhO: ['OECD: ekonomický přehled Norska 2026 (PDF)', 'https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/06/oecd-economic-surveys-norway-2026_a4156dfb/5cc02644-en.pdf#page=19'],
    pivo: ['Numbeo: ceny v Oslu', 'https://www.numbeo.com/restaurant-prices/in/Oslo'],
    bohN: ['NHO: práce v národním bohatství (PDF)', 'https://nho.no/contentassets/37b2d28b6ac94ab5a124ce1fb989cadd/oo-4-24-temadel---arbeidskraftloftet.pdf'],
    bohS: ['Statistics Norway: lidský kapitál', 'https://www.ssb.no/en/nasjonalregnskap-og-konjunkturer/artikler-og-publikasjoner/measuring-human-capital-for-norway-2007-2014'],
    bohR: ['Norská vláda: využití ropných příjmů', 'https://www.regjeringen.no/no/tema/okonomi-og-budsjett/norsk_okonomi/bruk-av-oljepenger-/id449281/'],
    srMz: ['Statistics Norway: mzdy', 'https://www.ssb.no/en/lonnansatt'],
    srCz: ['ČSÚ: průměrné mzdy 2025', 'https://csu.gov.cz/rychle-informace/prumerne-mzdy-4-ctvrtleti-2025'],
    srCe: ['IndexBox: cenové hladiny v Evropě 2025', 'https://www.indexbox.io/blog/european-price-level-disparities-2025-iceland-switzerland-lead-north-macedonia-lowest/'],
    srCk: ['Kurzy.cz: cenová hladina v Česku', 'https://zpravy.kurzy.cz/850451-cenova-hladina-v-cesku-je-pod-prumerem-eu/'],
    srBm: ['Big Mac Index 2026', 'https://bigmacindex.app/blog/big-mac-index-2026-complete-breakdown/'],
    srBp: ['Prices Abroad: Big Mac Index 2026', 'https://pricesabroad.com/guides/big-mac-index-2026'],
    srEv: ['fDrive: evropský trh aut 2025', 'https://fdrive.cz/clanky/elektromobilita-meni-evropu-a-diesel-klesa-na-historicka-minima-automobilovy-trh-eu-v-roce-2025-16029'],
    srHo: ['Wikipedie: odpracované hodiny podle zemí', 'https://en.wikipedia.org/wiki/List_of_countries_by_average_annual_labor_hours'],
    srNe: ['FX Macro Data: norská nezaměstnanost', 'https://fxmacrodata.com/norway/unemployment/announcements/nok_unemployment_2026-11-05'],
    srNc: ['Investiční web: nezaměstnanost v Česku', 'https://www.investicniweb.cz/aktuality/316063-mira-nezamestnanosti-v-cesku-v-listopadu-vzrostla-na-33'],
    srDn: ['Morningstar DBRS přes Norges Bank (PDF)', 'https://www.norges-bank.no/contentassets/65ed68bc853049f7bb671568e77a1489/norway-kingdom-of_credit-rating-report_september_11_2026.pdf?v=15092026101018'],
    srDc: ['ČSÚ: vládní dluh 2025', 'https://csu.gov.cz/rychle-informace/notification-of-government-deficit-and-debt-2025-second-notification-data-notified-by-eurostat-'],
    srSt: ['Oxford: žebříček štěstí 2026', 'https://wellbeing.hmc.ox.ac.uk/news/the-25-happiest-countries-in-the-world-according-to-the-2026-world-happiness-report/'],
    srSe: ['Expats.cz: Česko v žebříčku štěstí', 'https://www.expats.cz/czech-news/article/what-czechia-s-top-20-happiness-ranking-says-about-real-quality-of-life']
  });

  const osoba = (g, x, y, s, look, t = 0) => { g.save(); g.translate(x, y); g.scale(Array.isArray(s) ? s[0] : s, Array.isArray(s) ? s[1] : s); N.person(g, look, { t }); g.restore(); };
  const olav = { name: 'Olav', role: 'průvodce ve staré elektrárně', bg: '#3f7f6b', look: { skin: '#dfa883', hair: '#d8d2c6', hs: 'grey', beard: '#d8d2c6', glass: 1, old: 1, hat: 'cap', hc: '#2c4f63', top: 'sweater', c1: '#23506b', c2: '#f2efe4', c3: '#4a4038', boots: '#4a3626', seed: .2 } };
  const eskil = { name: 'Eskil', role: 'makléř na burze v Oslu', bg: '#7a5a3a', look: { skin: '#e2ab86', hair: '#c79a55', hs: 'short', beard: '#b98a48', bs: 'stubble', top: 'suit', c1: '#26364a', c2: '#f4f3ee', c3: '#26364a', tie: '#c9601f', boots: '#2a1d14', prop: 'papers', seed: .5 } };
  const tereza = { name: 'Tereza', role: 'inženýrka z Olomouce, sedm let v Oslu', bg: '#a4503f', look: { skin: '#edc3a5', hair: '#8a4a26', hs: 'curly', fem: true, top: 'jacket', c1: '#d9a12c', c2: '#22313c', c3: '#2b3f52', boots: '#5a3a28', prop: 'coffee', seed: .8 } };

  /* ---------- Hardangerfjord ---------- */
  const G1 = [[0, 560], [1500, 560], [2200, 560]];
  const jablon = (g, x, y, s, r) => { K.stroke(g, '#5d4636', 6 * s, `M${x} ${y}Q${x - 3 * s} ${y - 26 * s} ${x} ${y - 44 * s}M${x} ${y - 30 * s}L${x - 18 * s} ${y - 52 * s}M${x} ${y - 34 * s}L${x + 18 * s} ${y - 56 * s}`); for (const [a, b, q, c] of [[-20, -58, 20, '#f3c9d0'], [18, -62, 22, '#f9dfe2'], [0, -78, 24, '#fbeaea'], [-8, -56, 18, '#f7d6da'], [26, -48, 14, '#f3c9d0']]) K.circ(g, c, x + a * s, y + b * s, q * s); };
  N.scenes.vodopad = {
    w: 2200, title: 'Hardangerfjord, květen', start: 130, mood: 'leto', floor: 'trava', ground: G1, sky: [[0, '#6fb0cc'], [.65, '#c8e4e2'], [1, '#f2f0d8']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.2, 110, 1.6], [.62, 80, 2], [.92, 170, 1.3]]) K.cloud(g, w * x, top + y, s, 'rgba(255,255,255,.94)', 'rgba(206,228,232,.85)'); },
    layers: [
      { p: .08, y0: 60, y1: 580, draw(g, R) { let x = -200, i = 0; while (x < R.L) { K.mountain(g, { x, y: 560, w: 560, h: 330 + (i * 71) % 110, seed: 12 + i, col: '#6b93a0', haze: '#bcd8d6', rough: .24, ribs: 7, snow: .3, snowCol: '#f6fafa', snowSh: '#c6dde2', peak: .4 + (i % 3) * .1 }); x += 380; i++; } } },
      { p: .26, y0: 170, y1: 760, draw(g, R) { K.water(g, 0, R.L, 536, 760, '#8ccbd0', '#2f7f92'); for (const [x, w, h, s] of [[-140, 700, 330, 31], [430, 420, 210, 32], [1010, 760, 360, 33]]) K.mountain(g, { x, y: 556, w, h, seed: s, col: '#5c8f6d', haze: '#a9cba6', rough: .25, ribs: 6, peak: .46 }); }, live(g, t) { K.waterfall(g, 1330, 262, 26, 292, t); K.waterfall(g, 190, 300, 20, 256, t + 3); K.glint(g, 0, 1600, 548, 700, t, 'rgba(255,255,255,.7)', 30, 4); K.ferry(g, 720 + Math.sin(t * .05) * 180, 578, .42, t); } },
      { p: .62, y0: 380, y1: 760, draw(g, R) { K.hills(g, { L: R.L, seed: 9, y: 566, h: 54, w: 640, col: '#7fae67', haze: '#b9d291' }); K.scatter(5, 20, R.L - 20, 74, (x, r) => { const s = .62 + r() * .26, y = 560 + r() * 26; if (R.has(x, 60)) jablon(g, x, y, s); }); } },
      { p: 1, y0: -60, y1: 900, draw(g, R) {
        /* skála a vodopád */ if (R.has(300, 340)) { K.path(g, '#5f7568', 'M-40 -40L330 -40L366 60L352 170L398 280L388 420L430 562L-40 562Z'); K.path(g, '#6f8a78', 'M-40 -40L250 -40L226 90L262 210L214 350L240 562L-40 562Z'); K.path(g, '#7f9c86', 'M-40 -40L120 -40L96 160L140 330L88 562L-40 562Z'); for (const [x, y] of [[60, -20], [130, 180], [30, 330], [200, 60]]) K.bush(g, x, y, 1.1, '#5c8f52'); K.path(g, '#6a9a55', 'M-40 -52C80 -64 250 -58 340 -38L330 -22L-40 -26Z'); }
        /* přivaděče a elektrárna */ if (R.x1 > 380 && R.x0 < 900) { for (const q of [0, 22, 44]) K.line(g, q === 44 ? '#5d6b70' : '#8b9aa0', 13, [392 + q, 40 + q * .4, 700 + q, 400]); K.rect(g, '#75858b', 372, 20, 96, 34); }
        if (R.has(870, 330)) K.powerhouse(g, 870, 562, 1.18); if (R.has(1236, 110)) K.pylon(g, 1236, 562, 1.4);
        K.scatter(17, 1290, 1500, 90, (x, r) => { const s = .95 + r() * .2; if (R.has(x, 70)) jablon(g, x, 562, s); });
        K.earth(g, [[0, 560], [1512, 560], [1540, 610], [1560, 900], [2200, 900]], 2200, { a: '#86b35f', b: '#3f6b45', rim: '#a9cf79', rw: 14 }); K.scatter(7, 30, 1490, 46, (x, r) => { const s = .6 + r() * .6, q = r(); if (!R.has(x, 40)) return; if (q > .6) K.flower(g, x, 566, q > .8 ? '#ffffff' : '#f2c53d', s); else K.tuft(g, x, 566, s, '#6f9e4d'); }); K.scatter(27, 60, 1460, 220, (x, r) => { const s = .5 + r() * .6, q = r() * 60; if (R.has(x, 60)) K.rock(g, x, 604 + q, s, '#8f9c93'); });
        if (R.x1 > 1500) { K.rect(g, K.vg(g, 636, 900, '#55a3ae', '#1a5266'), 1548, 636, 720, 280); K.pier(g, 1520, 2220, 562, '#a98a63', 250); if (R.has(1650, 80)) K.sign(g, 1650, 562, ['Losos', 'z fjordu'], { w: 116, lh: 21, fs: 16, h: 92, bg: '#fbfaf5', edge: '#d9691f' }); if (R.has(1960, 130)) K.house(g, 1880, 562, 170, 92, 60, { wall: '#c4453a', roof: '#4f5a60', trim: '#fff', nx: 3, door: '#f2efe6', di: 1 }); } } }
    ],
    live(g, t) { K.waterfall(g, 236, -30, 92, 596, t); for (let i = 0; i < 6; i++) K.circ(g, `rgba(255,255,255,${.16 + .05 * Math.sin(t * 2 + i)})`, 210 + i * 30, 548 + Math.sin(t * 1.6 + i * 2) * 5, 34); K.car(g, 1416, 562, .92, '#2f7f8f', { dir: -1 }); K.fishpen(g, 1740, 716, 1.05, t); K.fishpen(g, 2090, 736, 1, t + 2); for (let i = 0; i < 3; i++) K.gull(g, 1650 + i * 190 + Math.sin(t * .4 + i) * 60, 250 + i * 34 + Math.sin(t + i) * 14, 1, t + i); },
    over(g, t) { K.glint(g, 1570, 2200, 660, 880, t, 'rgba(255,255,255,.45)', 20, 6); },
    intro: `*: Hardangerfjord v květnu. Kvetou jabloně, ze skály padá voda a vedle ní stojí elektrárna jako katedrála.
S: Tady začala norská moderní ekonomika. Dávno před ropou.
T: Vodopádem. To se mi líbí.`,
    items: [
      Object.assign({ t: 'npc', id: 'olav', x: 1130, req: 1, again: 1, face: -1 }, olav, {
        intro: `X: Vítejte ve staré elektrárně Tyssedal. Dnes je to muzeum, jinak se tu toho moc nezměnilo. Voda pořád padá dolů.`,
        topics: [
          { id: 'zdroj', q: 'Odkud má Norsko elektřinu?', s: `X: Z vody. V roce 2025 to bylo skoro 90 procent, zbytek hlavně vítr.
X: A asi devět desetin kapacity vodních elektráren patří státu, krajům a obcím. Takže když prší, vydělává skoro každý.
T: Rádo se stalo.
S: Nech ho být, tohle mu někdo měl říct už dávno.`, den: ['Vodní energie', 'V roce 2025 vyrobilo Norsko asi 162 TWh elektřiny, z toho skoro 90 % z vody. Zhruba 90 % kapacity vodních elektráren vlastní stát, kraje a obce, největším výrobcem je státní Statkraft.', ['elR', 'elW', 'elV', 'elF']] },
          { id: 'koncese', q: 'Proč vodopády nevlastní cizí firmy?', s: `X: Skoro je vlastnily! V roce 1906 drželi cizinci přes tři čtvrtiny využitých vodopádů.
X: Čerstvě nezávislý stát se vyděsil a rychle schválil zákon, kterému se dodnes říká panický. Pak přidal další: soukromník smí vodu využívat jen na čas a potom ji i s elektrárnou zdarma odevzdá státu.
S: Poslyš, to znám. O šedesát let později to samé zopakovali s ropou.
X: Přesně. Norsko mělo na ropu pravidla nacvičená dřív, než nějakou našlo.`, den: ['Koncesní zákony', 'V roce 1906 drželi cizinci přes tři čtvrtiny využitých vodopádů. „Panický zákon“ z téhož roku a zákony z let 1909 a 1917 zavedly koncese na omezenou dobu, po které přecházely vodopády i elektrárny na stát. Stejná logika se později použila na ropu.', ['elR', 'konW']] },
          { id: 'prumysl', q: 'Co s tolika elektřinou?', s: `X: Nejdřív karbid, hnojiva a kovy. Továrny vyrostly hned vedle vodopádů, Rjukan a Notodden jsou kvůli tomu na seznamu UNESCO.
X: Dnes hliník, data a auta. V roce 2025 bylo z nových aut 96 procent elektrických.
T: To auto támhle je vaše?
X: Moje. A nabil jsem ho vodopádem.`, den: ['Levná elektřina a průmysl', 'Vodní energie přitáhla továrny na hnojiva, karbid a kovy. Průmyslová města Rjukan a Notodden zapsalo UNESCO v roce 2015. Elektromobily tvořily v roce 2025 95,9 % nových osobních aut.', ['rjuW', 'kraft', 'evN', 'evE']] }
        ],
        outro: `X: U mola uvidíte klece. To je náš druhý velký vývoz po ropě a plynu. A plave.` }),
      { t: 'pero', id: 'hlinik', x: 870, y: 318, title: 'Elektřina v tuhém stavu', text: 'Na výrobu hliníku je potřeba obrovské množství proudu, proto se dělá tam, kde je levný. Závod Sunndal popisuje jeho majitel Hydro jako největší hliníkovou huť v Evropě, s kapacitou 450 000 tun ročně.', zdroje: ['hydS', 'hydN'] },
      { t: 'info', id: 'losos', x: 1650, again: 1, title: 'Ryba, která vydělává skoro jako plošina', label: 'Tabule o lososech', kicker: 'Chov lososa', req: 1, top: 176, art: (g, w, h) => { g.fillStyle = K.vg(g, 0, h, '#8fd0d2', '#16495c'); g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1.6; for (let i = 0; i <= 26; i++) { g.beginPath(); g.moveTo(60 + i * 20, 26); g.quadraticCurveTo(90 + i * 17.7, 130, 150 + i * 13, 214); g.stroke(); } for (let j = 0; j < 7; j++) { g.beginPath(); g.moveTo(60 + j * 14, 40 + j * 28); g.lineTo(580 - j * 14, 40 + j * 28); g.stroke(); } K.rr(g, '#22313c', 46, 18, 548, 12, 6); for (const [x, y, s, d] of [[180, 82, 1.1, 1], [330, 70, 1.3, 1], [470, 96, 1, -1], [250, 132, 1.35, 1], [410, 146, 1.15, 1], [330, 184, .95, -1]]) K.salmon(g, x, y, s, d); },
        text: 'V květnu 1970 vypustili bratři Grøntvedtovi u ostrova Hitra mladé lososy do plovoucí osmiboké klece. Dnes se to bere jako začátek moderního chovu. V roce 2025 vyvezlo Norsko **1,4 milionu tun lososa** za 125 miliard korun. To jsou víc než dvě třetiny hodnoty všech vyvezených mořských plodů.\n\nZadarmo to není. Chovy trápí mořské vši, které škodí i divokým lososům. Stát proto každé dva roky přiděluje oblastem **semafor**: zelená smí růst, červená musí ubrat. A od roku 2023 platí chovatelé zvláštní daň 25 %. Moře patří všem, podobně jako vodopády.',
        den: ['Losos', 'Vývoz mořských plodů dosáhl v roce 2025 rekordních 181,5 miliardy NOK, z toho losos 124,7 miliardy. Růst chovů řídí semafor podle výskytu vší. Od roku 2023 platí efektivní daň 25 % z chovu v moři.', ['losS', 'losF', 'losH', 'losD', 'losT', 'losV']] },
      { t: 'pero', id: 'sushi', x: 1820, y: 330, title: 'Norský vynález v japonské restauraci', text: 'Syrového lososa Japonci tradičně nejedli, báli se parazitů. V 80. letech proto Norsko spustilo Project Japan a přesvědčilo je, že chovaný losos je bezpečný. Lososové sushi je tedy z velké části norský nápad.', zdroje: ['sushiT', 'sushiJ'] },
      { t: 'pero', id: 'trajekt', x: 2010, y: 330, title: 'Trajekt na baterky', text: 'V roce 2015 začal přes Sognefjord jezdit Ampere, první plně elektrický trajekt pro auta na světě. O deset let později jich mělo Norsko 68.', zdroje: ['ampN', 'ampG'] },
      { t: 'exit', id: 'dal', x: 2120, to: 'burza', label: 'Do Osla na burzu' }
    ]
  };

  /* ---------- Oslo Børs ---------- */
  const G2 = [[0, 560], [2500, 560]], LISTI = ['#e08a2e', '#d9691f', '#efb23c', '#c9502a'];
  const strom = (g, x, y, h, c) => { K.stroke(g, '#5a4433', h * .05, `M${x} ${y}V${y - h * .55}M${x} ${y - h * .36}L${x - h * .14} ${y - h * .56}M${x} ${y - h * .4}L${x + h * .15} ${y - h * .6}`); for (const [a, b, r, k] of [[-.2, -.6, .2, 1], [.2, -.62, .2, 1], [0, -.8, .24, 0], [-.1, -.68, .2, 0], [.12, -.5, .15, 1]]) K.circ(g, K.dk(c, k * .1), x + a * h, y + b * h, r * h); };
  const poradi = v => N.num(v) + '. místo', proc = v => N.num(v, v % 1 ? 1 : 0) + ' %';
  N.scenes.burza = {
    w: 2500, title: 'Oslo, burza v říjnu', start: 130, mood: 'mesto', floor: 'kamen', ground: G2, plat: [[1176, 1344, 452]], sky: [[0, '#86aec4'], [.62, '#dfe0cf'], [1, '#f4dfb4']],
    back(g) { const { w, top } = N.view; for (const [x, y, s] of [[.16, 120, 1.7], [.58, 90, 2.1], [.9, 150, 1.5]]) K.cloud(g, w * x, top + y, s, 'rgba(255,250,240,.9)', 'rgba(222,214,198,.8)'); },
    layers: [
      { p: .1, y0: 300, y1: 600, draw(g, R) { K.hills(g, { L: R.L, seed: 14, y: 520, h: 90, w: 760, col: '#8fa58e', haze: '#d8d5b6' }); K.scatter(3, 0, R.L, 26, (x, r) => { const w = 18 + r() * 20, h = 26 + r() * 54, c = ['#c4bba6', '#b5a994', '#cfc5ae'][Math.floor(r() * 3)]; if (R.has(x, 40)) K.rect(g, c, x, 560 - h, w, h); }); } },
      { p: .42, y0: 200, y1: 620, draw(g, R) { let x = -30, i = 0; const c = ['#d9c39a', '#c98f6a', '#cfc6b0', '#b9a07a', '#d6b18a']; while (x < R.L) { const w = 120 + i * 37 % 70, h = 170 + i * 53 % 90; if (R.has(x + w / 2, w)) K.block(g, x, 566, w, h, { wall: K.mix(c[i % 5], '#cfd2c4', .3), seed: 20 + i, nx: Math.round(w / 30), ny: Math.round(h / 44), roof: '#8a7f74', rh: 24, glass: '#7f8f96' }); x += w + 6; i++; } } },
      { p: 1, y0: 90, y1: 900, draw(g, R) {
        for (const [x, w, h, c, s] of [[30, 210, 320, '#e2c48e', 3], [246, 180, 280, '#c9805a', 5], [1420, 250, 330, '#d7c7a6', 7], [1676, 200, 292, '#b96f52', 9], [2140, 220, 330, '#dfc796', 11], [2366, 160, 280, '#a9b5ae', 13]]) if (R.has(x + w / 2, w)) K.block(g, x, 562, w, h, { wall: c, seed: s, nx: Math.round(w / 36), ny: Math.round(h / 60), roof: '#6d6058', rh: 34, shop: 1, glass: '#4b606b' });
        if (R.has(800, 340)) { K.exchange(g, 800, 562, 1.2); } for (const [x, h, c] of [[476, 210, 0], [1112, 226, 1], [1372, 200, 2], [1936, 220, 0], [2060, 196, 1]]) if (R.has(x, 120)) strom(g, x, 562, h, LISTI[c]);
        /* novinový stánek */ if (R.has(1260, 110)) { K.rect(g, '#23506b', 1190, 470, 140, 92); K.rect(g, '#1a3d52', 1296, 470, 34, 92); K.rect(g, '#f4efe0', 1204, 484, 84, 44); for (let i = 0; i < 4; i++) { K.rect(g, ['#ffffff', '#f3c9b0', '#dfe9ec', '#f6e3a8'][i], 1208 + i * 20, 490, 16, 30); K.rect(g, '#8a8f92', 1210 + i * 20, 496, 11, 2); K.rect(g, '#8a8f92', 1210 + i * 20, 501, 11, 2); } K.path(g, '#c9502a', 'M1176 452H1344L1332 474H1188Z'); K.rect(g, '#f4efe0', 1204, 536, 84, 26); K.text(g, 'AVISER', 1246, 555, 15, '#23506b', { w: 800 }); }
        /* kavárna */ if (R.has(1550, 160)) { K.path(g, '#22594f', 'M1430 470H1660L1676 502H1414Z'); for (let i = 0; i < 8; i++) K.poly(g, 'rgba(255,255,255,.55)', [1430 + i * 29, 470, 1444 + i * 29, 470, 1447 + i * 32, 502, 1430 + i * 32, 502]); for (const x of [1470, 1650]) { K.rect(g, '#3a4650', x - 2, 516, 4, 46); K.ell(g, '#e9e2d2', x, 516, 26, 5); K.ell(g, '#3a4650', x, 562, 14, 3); K.stroke(g, '#3a4650', 4, `M${x + 34} 562L${x + 32} 530H${x + 52}L${x + 56} 498M${x + 52} 530V562`); } }
        for (const x of [360, 1130, 2010]) if (R.has(x, 60)) K.streetlamp(g, x, 562, 190, 0); if (R.has(1880, 60)) K.bench(g, 1864, 562, 1);
        K.earth(g, G2, 2500, { a: '#c5bba8', b: '#7f776c', rim: '#e2dac8', rw: 11 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 44; i++) { const x = i * 58 + (j % 2) * 29; if (R.has(x, 50)) K.rect(g, 'rgba(70,58,44,.13)', x, 584 + j * 24, 46, 2.4); } K.scatter(31, 20, 2480, 24, (x, r) => { const a = r() * 3, c = LISTI[Math.floor(r() * 4)], q = r() * r() * 90; if (R.has(x, 12)) K.ell(g, c, x, 570 + q, 6, 3, a); }); } }
    ],
    live(g, t) { K.flagNo(g, 800, 176, 74, t, 118); osoba(g, 1690, 561, [-.97, .97], { skin: '#8f5f3f', hair: '#1d1613', hs: 'bun', fem: true, top: 'coat', c1: '#2f5f57', c2: '#e9e2d2', c3: '#2b2f33', coat: 34, boots: '#2a2320', prop: 'tablet', seed: .6 }, t); osoba(g, 2230, 561, .97, { skin: '#e6b48f', hair: '#b9a98f', hs: 'short', hat: 'cap', hc: '#4c5b52', top: 'coat', c1: '#6f5a45', c2: '#d9cdb4', c3: '#3a3f44', coat: 32, boots: '#33261c', seed: .15 }, t + 1); },
    screen(g, t) { const { w, h } = N.view; for (let i = 0; i < 16; i++) { const x = (i * 173 + t * (18 + i % 5 * 5) + Math.sin(t + i) * 24) % (w + 60) - 30, y = (i * 97 + t * (34 + i % 4 * 10)) % (h + 40) - 20; K.ell(g, LISTI[i % 4], x, y, 6, 3, t * 1.4 + i); } },
    intro: `*: Oslo, říjen. Před burzou se válí listí a lidé jdou z práce ve chvíli, kdy jinde teprve končí oběd.
T: Kolik je hodin?
S: Půl čtvrté.`,
    items: [
      Object.assign({ t: 'npc', id: 'eskil', x: 600, req: 1, again: 1, face: -1 }, eskil, {
        intro: `X: Dobré odpoledne. Hledáte býka, nebo medvěda?
T: Medvěda jsme potkali na Svalbardu.
X: Tak to jste na burzu připravení.`,
        topics: [
          { id: 'firmy', q: 'Které firmy jsou tu největší?', s: `X: Equinor, banka DNB a zbrojovka Kongsberg. A ve všech třech má velký podíl stát: 67, 34 a 50 procent.
T: Takže kapitalismus, kde jako hlavní akcionář sedí ministr.
X: Sedí, ale firmu neřídí. Chová se jako každý jiný akcionář a chce dividendu.
X: Mimo ropu tu najdete lososy, hliník a hlavně lodě. Norská flotila je podle hodnoty pátá na světě.`, den: ['Oslo Børs a stát', 'Největší firmy burzy byly v listopadu 2026 Equinor, DNB a Kongsberg. Stát vlastní 67 % Equinoru, 34 % DNB, 50 % Kongsbergu, 54 % Telenoru a 34 % Hydra. Norská obchodní flotila je podle hodnoty pátá na světě.', ['burF', 'statV', 'lodeR', 'lodeT']] },
          { id: 'mzdy', q: 'Kdo rozhoduje o platech?', s: `X: Začíná exportní průmysl. Odbory a zaměstnavatelé dohodnou, kolik ještě unese zahraniční konkurence, a ostatní se podle toho řídí. Říká se tomu frontfag. V roce 2026 vyšlo 4,4 procenta.
S: Takže kdyby si banky přidaly dvacet...
X: ...dostanou velmi norský pohled.
X: Všeobecnou minimální mzdu v zákoně nemáme. Kolektivní smlouvy ale kryjí asi tři čtvrtiny zaměstnanců.`, den: ['Norský model mezd', 'O růstu mezd jako první vyjednává exportní průmysl (frontfag), ostatní obory se výsledkem řídí. V roce 2026 to bylo 4,4 %. Obecná zákonná minimální mzda neexistuje, jen v několika oborech. Kolektivní smlouvy kryjí zhruba tři čtvrtiny zaměstnanců.', ['mzdyS', 'mzdyL', 'mzdyA', 'odbory']] },
          { id: 'dane', q: 'Jsou daně opravdu tak vysoké?', s: `X: Základ je 22 procent. K tomu přirážka podle příjmu a pojistné. Z té poslední vydělané koruny odevzdáte nejvýš 47,4 procenta. Platí se i daň z majetku a DPH je 25 procent.
S: A co za to?
X: Školy, nemocnice a třeba 49 týdnů placené rodičovské. Stěžujeme si na ně jako všude, jen o něco tišeji.
T: V Ásgardu se platí jen úctou.
S: A ty jsi s ní v prodlení.`, den: ['Daně v Norsku', 'Příjem se daní základní sazbou 22 %, stupňovitou přirážkou 1,7 až 17,8 % a pojistným 7,6 %, nejvyšší mezní sazba je 47,4 % (2026). Majetková daň činí 1,0 až 1,1 %, DPH 25 %, na potraviny 15 %.', ['danW', 'danC', 'danP']] }
        ],
        outro: `X: Jestli jste z Česka, u kavárny sedí Tereza. Ta to umí vysvětlit na knedlících.` }),
      { t: 'pero', id: 'grosch', x: 800, y: 322, title: 'Burza dřív než železnice', text: 'V Oslu se na burze obchoduje od dubna 1819. Budovu z roku 1828 navrhl Christian Heinrich Grosch a považuje se za první monumentální stavbu moderního Norska. Od roku 2019 patří burza skupině Euronext.', zdroje: ['burS', 'burL'] },
      { t: 'info', id: 'proc', x: 1260, again: 1, title: 'Proč je Norsko bohaté', label: 'Novinový stánek', kicker: 'Odpověď na dvě minuty', req: 1, top: 180, art: (g, w, h) => { g.fillStyle = '#dfe9e6'; g.fillRect(0, 0, w, h); const S = [['Práce lidí', 65, '#2450a8'], ['Všechno ostatní', 35, '#d9691f']]; let x = 40; for (const [n, v, c] of S) { const q = v / 100 * 560; K.rr(g, c, x, 74, q - 4, 74, 4); K.text(g, v + ' %', x + 16, 121, 30, '#ffffff', { w: 800, a: 'left' }); K.text(g, n, x + 2, 176, 15, '#22313c', { w: 600, a: 'left' }); x += q; } K.text(g, 'Z čeho se skládá norské národní bohatství', 40, 46, 19, '#0b1b33', { w: 700, a: 'left' }); K.text(g, 'Ostatní: ropný fond, zásoby ropy a plynu, stavby a stroje.', 40, 197, 12, '#4c5b66', { w: 500, a: 'left' }); K.text(g, 'Odhad svazu NHO podle vládní zprávy z roku 2024.', 40, 213, 12, '#4c5b66', { w: 500, a: 'left' }); },
        text: 'Ropa je jen část odpovědi. Největší položkou národního bohatství je **práce lidí**, svaz zaměstnavatelů NHO ji podle vládních výpočtů odhaduje na 65 %.\n\nPomohly i **pravidla starší než ropa**: voda, ryby i nafta patří v zásadě všem, soukromník za jejich využití platí. K tomu **důvěra a dohoda** mezi odbory, firmami a státem. A nakonec **trpělivost**: ropné peníze skončily ve fondu, ne v jednom volebním období. Štěstí na ložisko mělo víc zemí. Na pravidla už méně.',
        den: ['Proč je Norsko bohaté', 'Největší část národního bohatství tvoří práce lidí, podle NHO asi 65 %. K ní se přidaly přírodní zdroje, pravidla pro jejich společné využití, dohoda mezi odbory a firmami a uložení ropných příjmů do fondu.', ['bohN', 'bohS', 'bohR', 'konW']] },
      Object.assign({ t: 'npc', id: 'tereza', x: 1560, req: 1, again: 1, face: -1 }, tereza, {
        intro: `X: Ahoj! Konečně někdo, s kým můžu mluvit česky. Tereza, těší mě.
T: Nás taky. Umíme všechny jazyky, ale skloňování mě děsí.`,
        topics: [
          { id: 'prekvapeni', q: 'Co vás v Norsku překvapilo?', s: `X: Že když někdo sedí v práci do sedmi, nikdo ho neobdivuje. Spíš se ptají, jestli to nestíhá.
X: A daně souseda. Seznamy jsou veřejné, stačí se přihlásit a hledat. Jenže on uvidí, že jste ho hledali.
S: Velmi elegantní způsob, jak zkrotit zvědavost.`, den: ['Veřejné daňové seznamy', 'Kolik kdo vydělal a zaplatil na daních, lze v Norsku po přihlášení vyhledat. Dotyčný se ale dozví, kdo hledal. Seznamy jsou online vždy rok.', ['seznam', 'danW']] },
          { id: 'horsi', q: 'Co je tu horší než doma?', s: `X: Hypotéky. Norské domácnosti dluží v průměru přes dvojnásobek ročního příjmu, což patří k nejvyšším číslům v celé OECD. A centrální banka má sazbu 4,5 procenta.
X: A pivo. O tom radši nemluvme.
T: O tom mluvme.
X: Půllitr kolem 120 norských korun.
T: Už chápu tu úctu k práci.`, den: ['Dluhy a drahé pivo', 'Dluh norských domácností dosahuje zhruba 213 % ročního příjmu po zdanění a patří k nejvyšším v OECD. Základní sazba je od září 2026 4,5 %. Točené pivo stojí v Oslu kolem 120 NOK.', ['dluhF', 'dluhO', 'pivo']] }
        ],
        outro: `X: Pojďte, srovnáme si obě země pořádně. Každý drží jednu hranici odhadu a pak se uvidí.` }),
      { t: 'hra', id: 'srovnani', x: 1780, game: 'odhad', need: ['tereza'], hide: 1, req: 1, label: 'Norsko a Česko v číslech', name: 'srovnání s Českem', top: 200,
        opt: { items: [
          { q: 'Průměrná hrubá mzda za měsíc, 2025', min: 0, max: 200, step: 5, cz: 49, no: 143, fmt: v => N.num(v) + ' tisíc Kč', note: 'Norsko 62 070 NOK, Česko 49 215 Kč. Přepočteno kurzem 2,30 Kč za norskou korunu.' },
          { q: 'Ceny běžného života, průměr EU = 100, 2025', min: 50, max: 200, step: 5, cz: 89, no: 129, fmt: v => N.num(v), note: 'Norsko 128,6, Česko 89,4. Část té vysoké mzdy tedy zůstane u pokladny.' },
          { q: 'Podíl elektromobilů na nových autech, 2025', min: 0, max: 100, step: 2, cz: 6, no: 96, fmt: v => N.num(v) + ' %', note: 'Norsko 95,9 %, Česko 5,6 %, průměr EU 17,4 %. Norsko elektromobily dlouho osvobozovalo od daní, zato běžná auta zdaňuje hodně.' },
          { q: 'Nezaměstnanost na podzim 2026', min: 0, max: 12, step: .5, cz: 3.3, no: 4.5, fmt: proc, note: 'Tady vede Česko. V obou zemích jde o číslo z výběrového šetření pracovních sil.' },
          { q: 'Odpracované hodiny za rok na jednoho pracujícího, 2025', min: 1000, max: 2200, step: 25, cz: 1824, no: 1386, fmt: v => N.num(v) + ' h', note: 'Rozdíl je přes 400 hodin ročně. Roli hrají i částečné úvazky a OECD varuje, že se země dají srovnat jen zhruba.' },
          { q: 'Hrubý veřejný dluh, 2025', min: 0, max: 120, step: 5, cz: 44, no: 44, fmt: v => N.num(v) + ' % HDP', note: 'Skoro stejné: Česko 44,2 %, Norsko podle zdroje 43 až 45 %. Norsko má ovšem vedle dluhu i ropný fond s 22 biliony norských korun.' },
          { q: 'Big Mac, léto 2026', min: 50, max: 300, step: 5, cz: 115, no: 180, fmt: v => N.num(v) + ' Kč', note: 'V Norsku 78 NOK. Z průměrné hrubé mzdy by si jich Nor koupil skoro 800, Čech asi 430. Nezkoušejte to.' },
          { q: 'Místo v žebříčku štěstí, 2026', min: 1, max: 40, step: 1, cz: 20, no: 6, fmt: poradi, note: 'První je Finsko. Nižší číslo je lepší, i když Norové by vám kvůli němu nejdřív řekli, že to nic neznamená.' }
        ] },
        den: ['Norsko a Česko', 'Mzda 143 a 49 tisíc Kč, ceny 129 a 89 (EU = 100), elektromobily 96 a 6 %, nezaměstnanost 4,5 a 3,3 %, odpracované hodiny 1 386 a 1 824, dluh kolem 44 % HDP v obou zemích, štěstí 6. a 20. místo. První číslo vždy patří Norsku.', ['srMz', 'srCz', 'srCe', 'srCk', 'srEv', 'evD', 'srNe', 'srNc', 'srHo', 'srDn', 'srDc', 'srBm', 'srBp', 'srSt', 'srSe']],
        after: `X: Vidíte? Víc peněz, dražší nákup a kratší pracovní den. Zbytek je otázka vkusu.
T: A knedlíků.
X: Ty si dělám sama.` },
      { t: 'pero', id: 'lode', x: 1936, y: 324, title: 'Námořníci v oblecích', text: 'Norsko má asi 5,6 milionu obyvatel, a přesto je jeho obchodní flotila podle hodnoty pátá na světě. V Evropě má cennější lodě jen Řecko.', zdroje: ['lodeR', 'lodeT'] },
      { t: 'kruh', id: 'kruh', x: 2160, need: ['eskil', 'proc', 'srovnani'], req: 1, label: 'Muninnova zkouška', name: 'Muninnova zkouška', title: 'Muninn se ptá na bohatství', top: 210,
        before: `M: Vodopády, ryby, lodě a daně. V mé době se bohatství měřilo na dobytek.`,
        otazky: [
          ['Odkud pochází skoro 90 % norské elektřiny?', ['Z vody', 'Z plynu', 'Z větru', 'Z jádra'], 'Zbytek dodává hlavně vítr. Ropu a plyn Norsko většinou vyváží.'],
          ['Co zařídily koncesní zákony ze začátku 20. století?', ['Vodopády se po čase vracely státu', 'Zakázaly stavět elektrárny', 'Rozdaly vodopády sedlákům', 'Prodaly je do ciziny'], 'V roce 1906 držely cizí firmy přes tři čtvrtiny využitých vodopádů.'],
          ['Kdo v Norsku vyjednává o mzdách jako první?', ['Exportní průmysl', 'Parlament', 'Bankéři', 'Lékaři'], 'Říká se tomu frontfag. Ostatní obory se výsledkem řídí.'],
          ['Co tvoří největší část norského národního bohatství?', ['Práce lidí', 'Ropa pod mořem', 'Zlato v trezoru', 'Lesy'], 'Podle odhadu NHO asi 65 %. Víc než ropa, fond a budovy dohromady.'],
          ['V čem v našem srovnání vedlo Česko?', ['V nižší nezaměstnanosti', 've mzdách', 'v podílu elektromobilů', 'v kratší pracovní době'].map(x => x[0].toUpperCase() + x.slice(1)), 'Na podzim 2026 mělo Česko 3,3 % a Norsko 4,5 %.'],
          ['Kdo přesvědčil Japonce, aby jedli lososa v sushi?', ['Norsko v rámci Project Japan', 'Americká restaurace', 'Japonský císař', 'Nikdo, jedli ho odjakživa'], 'Báli se parazitů. Norové od 80. let prosazovali chovaného lososa.'],
          ['Co se stane, když v daňovém seznamu vyhledáte souseda?', ['Dozví se, že jste hledali', 'Zaplatíte pokutu', 'Nic, je to anonymní', 'Soused dostane slevu na dani'], 'Seznamy jsou veřejné, ale hledání není anonymní.']
        ],
        after: `M: Vodopád, který se vrací státu. Tohle si zapíšu dvakrát.` },
      { t: 'exit', id: 'dal', x: 2390, label: 'K Bifröstu' }
    ]
  };

  N.chapters.ekonomika = {
    cover: ['vodopad', 60], title: 'Kde se berou peníze', short: 'Ekonomika', where: 'Hardangerfjord a burza v Oslu', min: 15, scenes: ['vodopad', 'burza'], colors: ['#5c8f6d', '#f4dfb4'],
    about: 'Voda, lososi, lodě, mzdy a daně. A srovnání Norska s Českem v číslech.',
    sum: ['Skoro 90 % elektřiny je z vody a většina elektráren patří veřejnosti.', 'Pravidla pro vodopády z let 1906 až 1917 se stala vzorem pro ropu.', 'O mzdách vyjednává jako první exportní průmysl, ostatní se přidají.', 'Největší část národního bohatství je práce lidí, ne ropa.', 'Proti Česku má Norsko vyšší mzdy i ceny, kratší pracovní dobu a víc zadlužené domácnosti.']
  };
})();
