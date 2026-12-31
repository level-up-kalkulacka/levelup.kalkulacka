/* Prolog: Ásgard a Yggdrasil. Mytické postavy tu mluvit můžou, fakta o pramenech jsou v deníku. */
'use strict';
(function () {
  const N = window.N, K = N.K;
  N.src({
    huginn: ['Wikipedie: Huginn a Muninn', 'https://en.wikipedia.org/wiki/Huginn_and_Muninn'],
    grimnismal: ['Voluspa.org: Grímnismál 16–20', 'https://voluspa.org/grimnismal16-20.htm'],
    edda: ['World History Encyclopedia: Edda', 'https://www.worldhistory.org/Edda/'],
    regius: ['Wikipedie: Codex Regius', 'https://www.wikipedia.org/wiki/Codex_Regius'],
    mimir: ['EBSCO: Mímir', 'https://ebsco.com/research-starters/religion-and-philosophy/mimir-deity'],
    oko: ['Norse Mythology: Why Odin Is One-Eyed', 'https://norse-mythology.org/?p=358'],
    sif: ['World History Encyclopedia: Sif', 'https://www.worldhistory.org/Sif/'],
    kladivo: ['Norse Mythology: The Creation of Thor’s Hammer', 'https://norse-mythology.org/tales/loki-and-the-dwarves/'],
    billy: ['Wikipedie: Beta Ray Bill', 'https://en.wikipedia.org/wiki/Beta_Ray_Bill'],
    storm: ['Screen Rant: Stormbreaker', 'https://screenrant.com/thors-stormbreaker-facts-hammer-left-out-infinity-war/'],
    kozliW: ['Wikipedie: Tanngrisnir a Tanngnjóstr', 'https://Www.wikipedia.org/wiki/Tanngrisnir'],
    kozliP: ['Encyclopedia Mythica: Tanngnjóstr a Tanngrisnir', 'https://pantheon.org/articles/t/tanngnjostr_and_tanngrisnir.html'],
    pas: ['Encyclopedia Mythica: Megingjörð', 'https://pantheon.org/articles/m/megingjord.html'],
    thorW: ['Wikipedie: Thor', 'https://Www.wikipedia.org/wiki/Thor'],
    ygg: ['Wikipedie: Yggdrasil', 'https://en.wikipedia.org/wiki/Yggdrasil'],
    yggC: ['The Collector: Yggdrasil', 'https://www.thecollector.com/yggdrasil-tree-nordic-cosmic-systems/'],
    dny: ['Vikingeskibsmuseet: názvy dnů', 'https://www.vikingeskibsmuseet.dk/en/professions/education/viking-age-people/the-names-of-the-weekdays'],
    dnyH: ['History.com: severští bohové v názvech dnů', 'https://www.history.com/articles/norse-god-weekday-names'],
    thrym: ['Sacred Texts: Þrymskviða', 'https://sacred-texts.com/book/the-poetic-edda/shell/thrymskvitha'],
    thrymN: ['Norse Mythology: Thor v převleku', 'https://norse-mythology.org/tales/thor-the-transvestite/'],
    heim: ['World History Encyclopedia: Heimdall', 'https://www.worldhistory.org/Heimdall/'],
    heimN: ['Norse Mythology: Heimdall', 'https://norse-mythology.org/gods-and-creatures/the-aesir-gods-and-goddesses/heimdall/']
  });

  const odin = N.odin = { name: 'Odin', role: 'otec bohů, dnes nevyspalý', bg: '#2c4a63', look: { skin: '#eabf9c', hair: '#d9d4ca', hs: 'grey', beard: '#e6e2d8', bs: 'long', old: true, oneEye: true, top: 'cloak', c1: '#27375a', c2: '#46597f', c3: '#1d2438', hat: 'brim', hc: '#27375a', prop: 'spear', coat: 16, h: 1.08, seed: .4 } };
  const brokk = { name: 'Brokk', role: 'trpaslík, kovář', bg: '#7a4526', look: { skin: '#dfa67e', hair: '#5a2f1c', hs: 'short', beard: '#7a3f22', bs: 'long', top: 'tunic', c1: '#6a4a32', c2: '#c9a24a', c3: '#3a2c24', boots: '#2c211b', prop: 'hammer', propHand: 'back', backArm: .4, backArm2: .9, tilt: .2, wide: 1.32, h: .74, seed: .9 } };
  const heimdall = { name: 'Heimdall', role: 'strážce Bifröstu', bg: '#a5772a', look: { skin: '#c98f68', hair: '#2b211c', hs: 'short', beard: '#2b211c', top: 'tunic', c1: '#d8a83c', c2: '#fff0c2', c3: '#6b5426', cape: '#f0ede2', hat: 'viking', hc: '#e2ab45', boots: '#6b4527', prop: 'spear', wide: 1.1, h: 1.06, seed: .1 } };
  const raven = (g, t, it) => { K.rect(g, '#7a5230', it.x - 4, 470, 8, 90); K.rect(g, '#8f6236', it.x - 46, 466, 92, 8); K.raven(g, it.x + 6, 466, 1.15, t, false, 1); };

  /* ---------- Ásgard ---------- */
  N.scenes.asgard = {
    w: 2620, title: 'Před Valhalou', start: 150, mood: 'asgard', floor: 'kamen',
    sky: [[0, '#0c2743'], [.38, '#1f5a70'], [.66, '#e0a657'], [1, '#f8e2ab']],
    tip: () => { const c = N.st.ctl; return (c.thor === 'keys' ? 'Thor chodí klávesami A a D, skáče W, akce je E. ' : 'Thor má ovladač vlevo dole. ') + (c.sif === 'keys' ? 'Ms Thor má šipky a Enter. ' : 'Ms Thor má ovladač vpravo dole. ') + 'Akci použijte u věcí se značkou.'; },
    back(g, t) { K.stars(g, view().w, 260, 70, t, 9, view().top); K.circ(g, K.rg(g, view().w * .7, 300, 260, 'rgba(255,236,190,.6)', 'rgba(255,236,190,0)'), view().w * .7, 300, 260); K.circ(g, '#fff3d2', view().w * .7, 300, 58); },
    layers: [
      { p: .08, y0: 180, y1: 640, draw(g, R) { K.ridge(g, { L: R.L, y: 520, h: 250, seed: 4, col: '#2f6f7f', haze: '#d8b27a', y1: 640, step: 130 }); } },
      { p: .2, y0: 150, y1: 640, draw(g, R) { K.scatter(12, 60, R.L, 380, (x, r) => { const s = .26 + r() * .2, h = 90 + r() * 130; K.poly(g, K.vg(g, 480 - h, 600, '#b77f35', '#efcf8f'), [x - 34 * s * 3, 620, x - 30 * s * 3, 500 - h * .6, x, 470 - h, x + 30 * s * 3, 500 - h * .6, x + 34 * s * 3, 620]); K.hall(g, x + 130, 560, s); }); K.rect(g, K.vg(g, 420, 640, 'rgba(248,222,165,0)', 'rgba(248,222,165,.85)'), 0, 420, R.L, 220); } },
      { p: .5, y0: 250, y1: 720, draw(g, R) { K.scatter(3, -40, R.L, 210, (x, r) => K.cloud(g, x, 540 + r() * 40, 1.1 + r() * 1.1, '#fff0cc', '#ecc98a')); K.scatter(6, 100, R.L, 330, (x, r) => { K.stroke(g, '#8a5f2a', 9, `M${x} 560C${x + 6} 500 ${x - 6} 470 ${x} 430`); for (const [a, b, q] of [[-34, 420, 34], [32, 424, 32], [0, 386, 42], [-14, 446, 24]]) { K.circ(g, '#d9992c', x + a, b, q); K.circ(g, '#f4c95a', x + a - 7, b - 8, q * .62); } }); } },
      { p: 1, y0: 60, y1: 900, draw(g, R) {
        K.earth(g, [[0, 560], [2620, 560]], 2620, { a: '#ecd8a8', b: '#a07a42', rim: '#fbf0cf', rw: 12 }); for (let i = 0; i < 34; i++) { const x = i * 80; if (R.has(x, 60)) { K.rect(g, 'rgba(120,85,35,.22)', x, 566, 2, 60); K.rect(g, 'rgba(120,85,35,.16)', x + 40, 626, 2, 90); } } K.rect(g, 'rgba(120,85,35,.2)', 0, 626, 2620, 2); K.rect(g, 'rgba(120,85,35,.14)', 0, 716, 2620, 2);
        if (R.has(700, 380)) K.hall(g, 700, 560, 1.02); for (const x of [250, 1180, 2060]) if (R.has(x, 60)) K.pillar(g, x, 560, 330, 38);
        /* kozí ohrada s vozem */ if (R.has(1370, 200)) { K.fence(g, 1290, 1500, 560, '#8f6236'); K.at(g, 1560, 560, 1, () => { K.path(g, '#7a4a28', 'M-52-34L62-34L52-78L-66-78Z'); K.path(g, '#c99a3a', 'M-66-78L52-78L54-70L-64-70Z'); K.line(g, '#7a4a28', 6, [-50, -30, -120, -22]); for (const q of [-22, 34]) { g.strokeStyle = '#4a2f1c'; g.lineWidth = 7; g.beginPath(); g.arc(q, -24, 22, 0, 7); g.stroke(); K.line(g, '#4a2f1c', 3.4, [q - 22, -24, q + 22, -24]); K.line(g, '#4a2f1c', 3.4, [q, -46, q, -2]); } }); }
        /* Brokkova kovárna */ if (R.has(1840, 200)) { K.at(g, 1840, 560, 1, () => { K.path(g, '#6d5a4c', 'M-150 0L-138-150L-60-214L60-214L138-150L150 0Z'); K.path(g, '#4e3f36', 'M50 0L50-214L60-214L138-150L150 0Z'); for (let j = 0; j < 7; j++) for (let i = -4; i < 5; i++) K.rect(g, 'rgba(20,10,6,.16)', i * 32 + (j % 2 ? 16 : 0), -204 + j * 29, 28, 1.6); K.rect(g, '#5a4a3f', 40, -300, 44, 100); K.path(g, '#241712', 'M-62 0L-62-70C-62-128 42-128 42-70L42 0Z'); K.path(g, K.vg(g, -90, 0, '#ffcf6b', '#e2541f'), 'M-46 0C-52-40-30-52-26-86C-8-66 0-60 2-40C10-46 10-54 14-62C28-40 34-20 28 0Z'); }); K.at(g, 1690, 560, 1, () => { K.path(g, '#4a3524', 'M-22 0L-18-34L18-34L22 0Z'); K.path(g, '#5b6570', 'M-40-62L34-62L22-46L14-46L18-34L-18-34L-14-46L-24-46Z'); K.path(g, '#8996a1', 'M-40-62L34-62L30-57L-36-57Z'); }); }
        if (R.has(2480, 160)) { K.pillar(g, 2400, 560, 390, 42); K.pillar(g, 2560, 560, 390, 42); K.path(g, '#f7d584', 'M2374 160C2420 92 2540 92 2586 160L2586 184C2540 124 2420 124 2374 184Z'); } } },
      { p: 1.35, y0: 560, y1: 900, draw(g, R) { K.scatter(9, 0, R.L, 340, (x, r) => K.cloud(g, x, 760 + r() * 50, 1.8 + r(), 'rgba(255,244,214,.92)', 'rgba(232,196,130,.8)')); } }
    ],
    live(g, t) { const f = 1 + Math.sin(t * 8) * .06; K.circ(g, K.rg(g, 1830, 520, 170 * f, 'rgba(255,170,70,.4)', 'rgba(255,170,70,0)'), 1830, 520, 170); K.goat(g, 1346, 560, 1.15, t, 1); K.goat(g, 1440, 560, 1.15, t + 3, -1, '#cdbfa6'); K.raven(g, 418, 470, 1.1, t, false, 1); K.rect(g, '#7a5230', 412, 470, 7, 90); K.rect(g, '#8f6236', 372, 468, 88, 7); },
    intro: `*: Ásgard, dnes ráno. Odin vstal brzy jako vždycky a čekal na své dva havrany.
H: Já jsem doletěl v pořádku. Muninn taky, ale něco je s ním špatně.
T: Jak špatně? Včera mi ještě přesně převyprávěl celý pořad o pletení, co v Norsku vysílají dvanáct hodin v kuse.
S: Zeptala jsem se ho na Norsko. Chvíli se díval před sebe a pak řekl: „To je to dlouhé?“
T: To je vlastně docela přesné.
S: Thore, on neví nic. Vikingy, válku, ropu ani Oslo. Pojďme za Odinem.`,
    items: [
      Object.assign({ t: 'npc', id: 'odin', x: 545, req: 1, face: -1 }, odin, {
        intro: `X: Thore, Sif. Jdete pozdě, ale aspoň oba.
S: Co se stalo Muninnovi?
X: Letěl přes Norsko a cestou ztratil paměť. Vrátil se celý, jen prázdný. V peří má mezery a v hlavě taky.
T: Na tohle asi Stormbreaker nebude.
X: Ne. Tohle silou nespravíš.`,
        ask: 'Ptejte se, dokud mám trpělivost.',
        topics: [
          { id: 'havrani', q: 'Proč máš vlastně dva havrany?', s: `X: Huginn znamená Myšlenka, Muninn Paměť. Každé ráno obletí svět, k snídani jsou zpátky a pošeptají mi do ucha, co viděli.
X: V básni Grímnismál to přiznávám docela otevřeně. Bojím se, že se jednou nevrátí Huginn, ale o Muninna se bojím ještě víc.
S: Protože bez paměti je myšlenka k ničemu?
X: Bez paměti máš pocit, že všechno vidíš poprvé. Znám pár takových vládců.`, den: ['Huginn a Muninn', 'Odinovi havrani se jmenují Myšlenka a Paměť. V básni Grímnismál (sloka 20) se Odin bojí o oba, o Muninna ale víc.', ['huginn', 'grimnismal']] },
          { id: 'ukol', q: 'Co máme udělat?', s: `X: Projděte Norsko. Devět míst, od vikinské osady po dnešní Oslo. Ptejte se, prohlížejte si věci a pamatujte si je.
X: Co zjistíte, to si Muninn vybaví. Na konci každého místa se vás na pár věcí zeptá a odpovíte mu společně.
T: A ta pírka, co prý trousí?
X: Na každém zůstala drobná vzpomínka, taková, co se nevejde do učebnice. Berte každé, které uvidíte.
S: A co když to zapomeneme my?
X: Všechno se vám samo zapíše do deníku, i s prameny. Jsem bůh moudrosti, ne důvěřivosti.` },
          { id: 'edda', q: 'Odkud o nás lidé vůbec vědí?', s: `X: Hlavně z Islandu. Kolem roku 1220 tam Snorri Sturluson sepsal Eddu, v podstatě příručku pro básníky.
X: Starší básně zachoval rukopis Codex Regius, zhruba z roku 1270. To už byl Sever dvě století křesťanský.
S: Takže o nás psali lidé, kteří v nás nevěřili.
X: A přesto nás napsali docela dobře. Vzpomeňte si na to, až vám někdo bude o vikinzích vyprávět s příliš velkou jistotou.`, den: ['Odkud známe severské mýty', 'Prozaickou Eddu sepsal Islanďan Snorri Sturluson kolem roku 1220, básně Poetické Eddy uchoval rukopis Codex Regius (asi 1270). Obojí vzniklo až v křesťanské době.', ['edda', 'regius']] },
          { id: 'oko', q: 'Bolelo to oko?', s: `X: Samozřejmě. U Mímiho studny jsem ho dal za jediný doušek. Ta voda dává vědění.
T: Dneska by ti stačila průkazka do knihovny.
X: Až uvidíš osloskou knihovnu Deichman, zjistíš, že jsi měl skoro pravdu.`, den: ['Odinovo oko', 'Odin obětoval oko za doušek z Mímiho studny, která dává moudrost. Zmiňuje se o tom Völuspá i Snorriho Gylfaginning.', ['oko', 'mimir']] }
        ],
        outro: `X: To stačí. Jděte k Yggdrasilu. Heimdall vám otevře Bifröst, když ho hezky poprosíte.
T: A když nehezky?
X: Taky. Ale bude to hlučnější.`
      }),
      { t: 'info', id: 'kozli', x: 1392, title: 'Tanngrisnir a Tanngnjóstr', label: 'Kozlové', kicker: 'Ohrada za Valhalou', req: 1,
        text: 'Thorův vůz netáhnou koně, ale dva kozlové. Jejich jména znamenají přibližně Cenící zuby a Skřípající zuby.\n\nPodle Snorriho Eddy je Thor může večer uvařit a sníst. Stačí nechat kosti celé, položit je na kůže a ráno je posvětit kladivem. Kozlové pak zase vstanou. Jednou ale syn hostitele rozlomil stehenní kost kvůli morku a kozel od té doby kulhal. Thor si jako náhradu odvedl do služby chlapce Þjálfiho i jeho sestru Röskvu.',
        den: ['Thorovi kozlové', 'Vůz boha hromu táhnou kozlové Tanngrisnir a Tanngnjóstr. Thor je může sníst a kladivem znovu oživit, pokud zůstanou celé kosti.', ['kozliW', 'kozliP']],
        after: `T: Nejlepší svačina na cesty. Každé ráno jako nová.
S: Kozlové na to mají jiný názor.` },
      Object.assign({ t: 'npc', id: 'brokk', x: 1770, req: 1, face: -1, top: 150 }, brokk, {
        intro: `X: Ale podívejme. Reklamace, nebo jen procházka?
S: Procházka, Brokku. Kladivo drží skvěle.
T: I když ta rukojeť...
X: Tu rukojeť mi nepřipomínej.`,
        topics: [
          { id: 'vlasy', q: 'Jak to bylo s vlasy Ms Thor?', s: `X: Loki ti je v noci ustřihl. Prý z legrace.
T: Já jsem mu vysvětlil, že mám taky smysl pro humor. A že jím umím lámat kosti.
X: Tak běžel k synům Ivaldiho a ti ukovali nové, ze zlata. Přirostly a rostou dál jako živé. K tomu přidali kopí Gungnir a loď Skíðblaðnir.
S: Od té doby ani jedna roztřepená špička. Zkuste to s jiným kadeřníkem.`, den: ['Sifiny zlaté vlasy', 'Loki ustřihl Sif vlasy a musel obstarat náhradu. Synové Ivaldiho jí ukovali vlasy ze zlata, k tomu kopí Gungnir a loď Skíðblaðnir.', ['sif', 'kladivo']] },
          { id: 'rukojet', q: 'Proč má Mjölnir tak krátkou rukojeť?', s: `X: Loki se se mnou vsadil o hlavu, že s bratrem nic lepšího neukováme. Tak jsme kovali.
X: Dul jsem do měchů a do víčka mě štípla moucha. Byl to Loki. Na okamžik jsem přestal a rukojeť vyšla krátká.
X: Bohové přesto rozhodli, že kladivo je ze všech darů nejlepší. Sázku jsem vyhrál.
T: A Loki na to, že hlava je tvoje, ale o krku řeč nebyla.
X: Tak jsem mu aspoň zašil pusu.
S: Nejklidnější odpoledne v dějinách Ásgardu.`, den: ['Krátká rukojeť Mjölniru', 'Loki v podobě mouchy rušil trpaslíky při kování, a proto je rukojeť krátká. Bohové kladivo i tak uznali za nejlepší dar.', ['kladivo', 'sif']] },
          { id: 'storm', q: 'A co říkáš na Stormbreaker?', s: `X: Tohle neznám. V žádné Eddě to není.
T: Je z komiksu. Marvel ho poprvé nakreslil v roce 1983, v 337. čísle Thora. Nosil ho Beta Ray Bill.
X: Kdo?
T: Mimozemšťan s koňskou hlavou. Dlouhý příběh, dobrý chlap.
S: Dohodli jsme se rozumně. Zbraň z kina má Thor, zbraň ze Snorriho mám já.
X: Takhle spořádaný majetkový poměr jsem v Ásgardu ještě neviděl.`, den: ['Stormbreaker není z mýtů', 'Zbraň vymyslel Walt Simonson pro komiks Marvelu, poprvé se objevila v Thor č. 337 v listopadu 1983. Ve filmu ji Thor dostal až roku 2018.', ['billy', 'storm']] }
        ],
        outro: `X: Pozdravujte dole. A to kladivo po dešti otřete, kov je kov.`
      }),
      { t: 'pero', id: 'pas', x: 1180, y: 330, title: 'Thorova výbava', text: 'Ke kladivu patří v Eddě ještě železné rukavice Járngreipr a pás Megingjörð. Když si ho Thor zapne, jeho síla se zdvojnásobí. V kině se na pás zapomíná.', zdroje: ['pas', 'thorW'] },
      { t: 'exit', id: 'ven', x: 2480, to: 'yggdrasil', label: 'K Yggdrasilu', top: 170 }
    ],
    plat: [[1120, 1240, 470]]
  };
  const view = () => N.view;

  /* ---------- Yggdrasil ---------- */
  N.scenes.yggdrasil = {
    w: 2700, title: 'U kořenů Yggdrasilu', start: 140, mood: 'titul', floor: 'trava',
    sky: [[0, '#081a34'], [.45, '#14506a'], [.8, '#5fae9f'], [1, '#c9e6c9']],
    ground: [[0, 560], [620, 560], [760, 548], [1280, 548], [1420, 560], [2700, 560]],
    back(g, t, sc) { const m = sc && sc.items.find(i => i.id === 'most'); K.stars(g, view().w, 420, 100, t, 5, view().top); if (m && m.done) K.aurora(g, view().w, t, [['#5ff0b0', '#3f9ad8']], { y: 220, h: 200, a: .6, n: 1 }); },
    layers: [
      { p: .1, y0: 160, y1: 640, draw(g, R) { K.ridge(g, { L: R.L, y: 520, h: 300, seed: 14, col: '#1d5a70', haze: '#7fc0ae', y1: 640, step: 150 }); } },
      { p: .35, y0: 200, y1: 680, draw(g, R) { K.scatter(8, 0, R.L, 74, (x, r) => K.spruce(g, x, 600, 130 + r() * 130, '#1f5a5c')); K.rect(g, K.vg(g, 440, 680, 'rgba(150,215,195,0)', 'rgba(150,215,195,.5)'), 0, 440, R.L, 240); } },
      { p: 1, y0: -420, y1: 900, vy: 1, draw(g, R) {
        K.scatter(5, 0, 2700, 150, (x, r) => { const h = 150 + r() * 90; if ((x < 560 || x > 1480) && R.has(x, 130)) K.birch(g, x, 562, h, '#5fa67a'); }); if (R.has(1020, 640)) K.trunk(g, 1020, 552, 1.0, '#6b5140', { crown: '#2f7f63' });
        K.earth(g, [[0, 560], [620, 560], [760, 548], [1280, 548], [1420, 560], [2700, 560]], 2700, { a: '#4f8f5f', b: '#1d4438', rim: '#8ecb7f', rw: 12 }); roots(g, R); K.scatter(2, 0, 2700, 46, (x, r) => { const a = .7 + r() * .6, b = r(); if (R.has(x, 30)) K.tuft(g, x, 562, a, b > .5 ? '#7fbf6f' : '#3f7f55'); }); K.scatter(22, 60, 2700, 170, (x, r) => { const y = 566 + r() * 20, b = r(); if (R.has(x, 20)) K.flower(g, x, y, b > .5 ? '#ffffff' : '#f4d35e', 1.1); });
        if (R.has(500, 120)) K.well(g, 500, 566, 1.05); if (R.has(2140, 90)) { K.runestone(g, 2140, 562, 1.25); } for (const [x, s] of [[1540, .9], [1790, 1.3], [2380, 1]]) if (R.has(x, 60)) K.rock(g, x, 566, s, '#6f8088', '#8fb59a'); } },
      { p: 1.4, y0: 420, y1: 900, draw(g, R) { K.scatter(7, 0, R.L, 420, (x, r) => { K.bush(g, x, 800, 3 + r() * 1.4, '#123c3a'); }); } }
    ],
    live(g, t, sc) { K.squirrel(g, 1218, 548, 1.05, t, false, -1); const it = sc.items.find(i => i.id === 'most'); if (it && it.done) rainbow(g, 2440, Math.min(1, (sc.t - (sc.rb || -9)) / 1.4)); K.rect(g, '#6b5140', 1816, 392, 130, 12); K.line(g, '#6b5140', 9, [1946, 398, 1984, 562]); K.raven(g, 1880, 392, 1.2, t, false, -1); },
    intro: `S: Tady se mi vždycky trochu zatočí hlava.
T: Jasan, na kterém drží devět světů. A podívej, kdo po něm zase běhá s drby.`,
    items: [
      { t: 'info', id: 'strom', x: 860, title: 'Strom světů', label: 'Yggdrasil', kicker: 'Yggdrasil, střed všeho', req: 1, top: 150,
        text: 'Yggdrasil je jasan, který spojuje celý svět. Má tři kořeny a každý vede k jiné studni. U Urdiny studny určují Norny osud, v Mímiho studni je uložené vědění a z Hvergelmiru pramení řeky. Kořeny ohlodává drak Níðhöggr, v koruně sedí orel.\n\nPrameny mluví o **devíti světech**, jejich úplný seznam ale nikde neuvádějí. Ten známý přehled s Ásgardem, Midgardem a dalšími jmény poskládali až pozdější badatelé.',
        den: ['Yggdrasil', 'Jasan se třemi kořeny a studnami Urd, Mímir a Hvergelmir. Devět světů prameny zmiňují, přesný seznam ale sestavili až badatelé.', ['ygg', 'yggC']] },
      { t: 'npc', id: 'veverka', x: 1218, name: 'Ratatoskr', role: 'veverka, pošta Yggdrasilu', bg: '#2f7a63', req: 1, top: 120, look: { animal: 'squirrel', ps: 1.05, s: 0 },
        intro: `X: Pozor, vzkaz! Drak dole tvrdí, že orel nahoře má zobák jako otvírák na konzervy.
S: A co na to orel?
X: Ještě to neví. Ale zvednu mu tep, od toho tady jsem.`,
        topics: [
          { id: 'posta', q: 'Čím se vlastně živíš?', s: `X: Nosím vzkazy po kmeni. Co řekne orel nahoře, to doručím drakovi Níðhöggrovi dole, a naopak.
T: Takže první sociální síť.
X: S lepší moderací. Nikdo se zatím nesežral.`, den: ['Ratatoskr', 'Veverka, která podle básně Grímnismál běhá po Yggdrasilu a nosí slova mezi orlem v koruně a drakem Níðhöggrem u kořenů.', ['ygg', 'yggC']] },
          { id: 'dny', q: 'Co po bozích zbylo lidem?', s: `X: Skoro celý týden! Norsky je úterý tirsdag po Týrovi, středa onsdag po Odinovi, čtvrtek torsdag po Thorovi a pátek fredag po Frigg, případně Freyje.
T: Čtvrtek je můj. Proto má člověk v ten den pocit, že už to nějak dopadne.
S: V angličtině taky, Thursday. A v češtině je to prostě čtvrtý den. Praktický národ.`, den: ['Bohové v kalendáři', 'Norské torsdag i anglické Thursday znamenají Thorův den. Onsdag patří Odinovi, tirsdag Týrovi a fredag Frigg nebo Freyje.', ['dny', 'dnyH']] },
          { id: 'nevesta', q: 'Který příběh Thor nerad slyší?', s: `X: Ten se svatbou! Obr Þrymr ukradl kladivo a chtěl za ně Freyju. Tak k němu poslali Thora ve svatebních šatech a Lokiho jako družičku.
T: Šlo o návrat strategického vybavení.
X: Při hostině nevěsta snědla celého vola, osm lososů a vypila tři sudy medoviny.
S: A pak jí do klína položili Mjölnir, aby svazek posvětil. To byla chyba.
T: Krátké manželství. Ale kladivo máme zpátky.`, den: ['Thor v roli nevěsty', 'Báseň Þrymskviða líčí, jak Thor převlečený za Freyju získal zpět ukradené kladivo od obra Þrymra. Prozradila ho málem jeho chuť k jídlu.', ['thrym', 'thrymN']] }
        ],
        outro: `X: Letím. Teda běžím. Heimdall stojí támhle vpravo, vyřiďte mu, že má na helmě listí.` },
      Object.assign({ t: 'npc', id: 'heimdall', x: 2010, req: 1, face: -1, top: 200 }, heimdall, {
        intro: `X: Slyším růst trávu i vlnu na ovcích. Takže ano, slyšel jsem i to vaše „a když nehezky“.
T: To byla nadsázka.
X: Bifröst vás vezme, kam potřebujete. Otevře ho ale jen úder dvou zbraní ve stejnou chvíli.
S: Kladivo a sekera naráz. To máme nacvičené.
X: Postavte se oba k runovému kameni a stiskněte akci zároveň.` }),
      { t: 'ukol', id: 'most', x: 2140, who: 'both', need: ['heimdall'], hide: 1, req: 1, label: 'Udeřit do kamene', name: 'runový kámen', top: 190, den: ['Heimdall a Bifröst', 'Heimdall hlídá konec duhového mostu Bifröst. Podle Snorriho slyší růst trávu na zemi a vlnu na ovcích a potřebuje méně spánku než pták.', ['heim', 'heimN']],
        async run(sc, it) {
          const h = N.heroes; h.thor.act = h.sif.act = .32; if (N.sfx) { N.sfx.play('thunder'); N.sfx.play('bifrost'); }
          sc.fx.push({ t: 0, d: .55, draw(g, k) { g.globalAlpha = 1 - k; for (const [x0, c] of [[h.thor.x, '#bfe3ff'], [h.sif.x, '#ffe9a8'], [it.x, '#ffffff']]) { const r = N.rng(Math.floor(k * 9) + x0); g.strokeStyle = c; g.lineWidth = 7 * (1 - k) + 1; g.beginPath(); let x = x0 + 90 * (r() - .5), y = -60; g.moveTo(x, y); while (y < 470) { y += 60; x += (it.x - x) * .22 + (r() - .5) * 60; g.lineTo(x, y); } g.lineTo(it.x, 480); g.stroke(); } K.circ(g, `rgba(255,255,255,${.8 * (1 - k)})`, it.x, 480, 60 + k * 260); } });
          sc.rb = sc.t; it.done = true; await N.wait(1500);
          await N.ui.say(`*: Kámen zazvonil jako zvon a nad paloukem se rozepjal duhový most.
T: Pořád lepší než čekat na trajekt.
S: Trajekty jsou tam prý elektrické. Uvidíme.
H: Ještě moment. Muninn si chce ověřit, jestli to takhle bude fungovat.`); N.ui.closeDlg();
        } },
      { t: 'kruh', id: 'zkouska', x: 1880, need: ['most'], hide: 1, req: 1, label: 'Muninnova zkouška', name: 'Muninnova zkouška', title: 'Muninn se ptá', top: 250,
        before: `M: Vy jste... ti dva. Hromový a ta s vlasy.
S: Pro začátek dobré. Zkus nám položit pár otázek, třeba se ti rozsvítí.`,
        otazky: [
          ['Co znamenají jména Odinových havranů?', ['Myšlenka a Paměť', 'Den a Noc', 'Pravda a Lež', 'Vítr a Moře'], 'Huginn je Myšlenka a Muninn Paměť. V básni Grímnismál se Odin o Muninna bojí víc.'],
          ['Proč má Mjölnir krátkou rukojeť?', ['Loki jako moucha vyrušil kováře', 'Thor ji ulomil o hlavu obra', 'Aby se kladivo vešlo do vozu', 'Trpaslíkům došlo zlato'], 'Loki štípl trpaslíka do víčka, měchy na chvíli vynechaly a rukojeť vyšla krátká.'],
          ['Odkud pochází Stormbreaker?', ['Z komiksu Marvelu z roku 1983', 'Ze Snorriho Prozaické Eddy', 'Z islandské ságy ze 13. století', 'Z opery Richarda Wagnera'], 'Poprvé se objevil v 337. čísle Thora. V severských mýtech po něm není ani stopa.'],
          ['Kdo kolem roku 1220 sepsal Prozaickou Eddu?', ['Islanďan Snorri Sturluson', 'norský král Harald Krásnovlasý', 'dramatik Henrik Ibsen', 'mniši z Lindisfarne'], 'Snorri ji napsal jako příručku pro básníky, v době, kdy byl Island dávno křesťanský.'],
          ['Který den v norském týdnu patří Thorovi?', ['torsdag, čtvrtek', 'tirsdag, úterý', 'onsdag, středa', 'lørdag, sobota'], 'Torsdag je Thorův den. Úterý patří Týrovi, středa Odinovi.'],
          ['Čím se živí veverka Ratatoskr?', ['Nosí vzkazy mezi orlem a drakem', 'Hlídá duhový most', 'Zásobuje Valhalu oříšky', 'Přede osud s Nornami'], 'Běhá po kmeni Yggdrasilu mezi orlem v koruně a drakem Níðhöggrem u kořenů.']
        ],
        after: `M: Počkat. Počkat! Veverka! Tu znám, ta mě loni nazvala kominíkem.
H: Funguje to. Každá vaše odpověď mu něco vrátí.
T: Tak jo. Norsko, jdeme na tebe.` },
      { t: 'pero', id: 'lod', x: 690, y: 330, title: 'Loď do kapsy', text: 'Skíðblaðnir, loď od synů Ivaldiho, pojme všechny bohy i s výzbrojí. Když není potřeba, Freyr ji složí jako ubrus a schová do vaku. Lodní konstruktéři na to zatím nepřišli.', zdroje: ['kladivo', 'sif'] },
      { t: 'exit', id: 'duha', x: 2500, need: ['zkouska'], hide: 1, label: 'Po Bifröstu do Norska', top: 170 }
    ],
    plat: [[600, 780, 452]]
  };
  /* Tři kořeny pod zemí a drak Níðhöggr, který je hlodá. */
  function roots(g, R) {
    for (const [w, d] of [[34, 'M1020 560C980 640 780 610 640 664S420 640 330 720'], [40, 'M1030 560C1040 660 1010 700 1090 760S1080 860 1160 920'], [32, 'M1050 560C1140 620 1300 600 1420 650S1720 640 1900 716']]) { K.stroke(g, '#2a4a3c', w + 10, d); K.stroke(g, '#5a4636', w, d); K.stroke(g, '#7a6250', w * .3, d); }
    if (!R.has(1230, 260)) return;
    K.at(g, 1230, 700, 1.2, () => { K.stroke(g, '#0f2c2c', 40, 'M-92 6C-60 60 30 62 70 22S150-16 176 30'); K.stroke(g, '#2c6a5e', 33, 'M-92 6C-60 60 30 62 70 22S150-16 176 30'); K.stroke(g, '#4f9a84', 8, 'M-86-4C-56 44 26 48 64 10S146-28 174 14'); K.path(g, '#2c6a5e', 'M-120-34L-74-46L-58-20L-70 14L-104 18L-140 4L-150-8Z'); K.path(g, '#1d4a44', 'M-150-8L-140 4L-104 18L-70 14L-66 0L-112 0Z'); K.path(g, '#4f9a84', 'M-88-44L-66-76L-62-34ZM-108-38L-96-66L-84-44Z'); for (const q of [-142, -130, -118]) K.poly(g, '#f4f1e4', [q, -6, q + 8, -4, q + 3, 7]); K.circ(g, '#f4d35e', -98, -22, 6); K.rect(g, '#0b1b1b', -99.4, -27, 2.8, 10); });
  }
  N.duha = rainbow;
  function rainbow(g, x, u) { g.save(); g.globalAlpha = .85 * u; ['#ba0c2f', '#e8863a', '#f2c230', '#3f9d62', '#2f7fd0', '#6a55b8'].forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 11; g.beginPath(); g.moveTo(x + i * 10, 566); g.bezierCurveTo(x + 40 + i * 10, 330, x + 190 + i * 9, 120, x + 420 + i * 8, -60 * u); g.stroke(); }); g.restore(); }

  N.chapters.prolog = {
    cover: ['yggdrasil', 380], title: 'Ásgard', short: 'Ásgard', where: 'Devět světů, mytický čas', min: 10, scenes: ['asgard', 'yggdrasil'], colors: ['#0c2743', '#d8a052'],
    about: 'Odinův havran Muninn se vrátil bez vzpomínek na Norsko. Zjistěte, co se stalo, a otevřete Bifröst, duhový most do světa lidí.',
    sum: ['Huginn je Myšlenka a Muninn Paměť. O Muninna se Odin bojí víc.', 'Severské mýty známe hlavně z islandských rukopisů ze 13. století, tedy z křesťanské doby.', 'Mjölnir má krátkou rukojeť, protože Loki rušil trpaslíky při práci. Stormbreaker vymyslel až Marvel.', 'Po bozích zůstaly v norštině názvy dnů, čtvrtek je torsdag, Thorův den.']
  };
})();
