/* Start hry a předání stavu při zveřejnění nové verze stránky. */
'use strict';
(function () {
  const N = window.N;
  function start(data) {
    const s = (data && N.store.adopt(data.st)) || N.store.load();
    if (s) N.st = s;
    if (data && Array.isArray(data.log)) N.log.list = data.log; else N.log.load();
    N.resize(); N.run(); N.voice.start(); N.title();
  }
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ st: N.st, log: N.log.list }));
  const go = d => (document.fonts && document.fonts.load ? Promise.race([document.fonts.load('700 18px "Schibsted Grotesk"'), N.wait(900)]).catch(() => 0) : Promise.resolve()).then(() => start(d));
  if (hot && hot.ready) hot.ready(go); else go(hot && hot.data);
})();
