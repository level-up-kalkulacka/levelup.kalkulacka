/* Start hry a předání stavu při zveřejnění nové verze stránky. */
'use strict';
(function () {
  const N = window.N;
  function start(data) {
    const s = data && data.st ? Object.assign(N.store.fresh(), data.st) : N.store.load();
    if (s) N.st = s;
    N.resize(); N.run(); N.title();
  }
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ st: N.st }));
  const go = d => (document.fonts && document.fonts.load ? Promise.race([document.fonts.load('700 18px "Schibsted Grotesk"'), N.wait(900)]).catch(() => 0) : Promise.resolve()).then(() => start(d));
  if (hot && hot.ready) hot.ready(go); else go(hot && hot.data);
})();
