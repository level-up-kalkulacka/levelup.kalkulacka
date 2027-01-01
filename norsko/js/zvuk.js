/* Hudba a zvuky, vše se skládá za běhu přes Web Audio. Žádné nahrávky. */
'use strict';
(function () {
  const N = window.N, S = N.sfx = {};
  let A = null, out, mus, trim, low, fx, rev, noise, amb = null, timer = 0, cur = null, want = 'titul', bar = 0, nextT = 0;
  const f = m => 440 * Math.pow(2, (m - 69) / 12), R = Math.random;

  function boot() {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
    A = new C(); out = A.createDynamicsCompressor(); out.threshold.value = -16; out.ratio.value = 3.4;
    const lim = A.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .002; lim.release.value = .12; out.connect(lim); lim.connect(A.destination);
    mus = A.createGain(); trim = A.createGain(); low = A.createGain(); fx = A.createGain(); mus.connect(trim); trim.connect(low); low.connect(out); fx.connect(out);
    const n = Math.floor(A.sampleRate * 2.8), ir = A.createBuffer(2, n, A.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / n, 2.7); }
    rev = A.createConvolver(); rev.buffer = ir; const rg = A.createGain(); rg.gain.value = .3; rev.connect(rg); rg.connect(mus);
    noise = A.createBuffer(1, A.sampleRate * 3, A.sampleRate); const d = noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = b * .97 + (R() * 2 - 1) * .09; d[i] = b * 2.6 + (R() * 2 - 1) * .12; }
    S.volume(); return true;
  }
  S.volume = () => { if (!A) { S.unlock(); return; } const s = N.st.snd, t = A.currentTime; mus.gain.setTargetAtTime(s.music, t, .08); fx.gain.setTargetAtTime(s.fx * .8, t, .05); };
  S.unlock = () => { if (!A) { if (!(N.st.snd.music || N.st.snd.fx) || !boot()) return; S.mood(want); timer = setInterval(plan, 110); } if (A.state !== 'running' && !document.hidden) A.resume().catch(() => 0); };
  /* Prohlížeč pustí zvuk až po zásahu hráče. iPad uzná zvednutí prstu nebo klepnutí, ne samotný dotyk. */
  for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, S.unlock, { capture: true, passive: true });
  S.pause = h => { if (A) (h ? A.suspend() : A.resume()).catch(() => 0); };

  /* ---------- nástroje ---------- */
  function env(g, t, a, peak, d, end) { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); if (end) end.stop(t + a + d + .05); }
  function osc(type, fr, t, det) { const o = A.createOscillator(); o.type = type; o.frequency.setValueAtTime(fr, t); if (det) o.detune.value = det; o.start(t); return o; }
  const I = {
    /* drnkací nástroj, něco mezi harfou a langeleikem */
    pluck(m, t, v = 1, d = 1.5, to = mus) { const g = A.createGain(), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(f(m) * 7, t); lp.frequency.exponentialRampToValueAtTime(f(m) * 1.6, t + .5); const o = osc('triangle', f(m), t), p = osc('sawtooth', f(m), t, 4), pg = A.createGain(); pg.gain.value = .22; o.connect(lp); p.connect(pg); pg.connect(lp); lp.connect(g); g.connect(to); g.connect(rev); env(g, t, .006, .17 * v, d, o); p.stop(t + d + .1); },
    bell(m, t, v = 1, d = 3) { for (const [k, a, q] of [[1, .1, 1], [2.76, .03, .5], [5.4, .012, .25]]) { const g = A.createGain(), o = osc('sine', f(m) * k, t); o.connect(g); g.connect(mus); g.connect(rev); env(g, t, .004, a * v, d * q, o); } },
    pad(ms, t, d, v = 1, cut = 900) { for (const m of ms) { const g = A.createGain(), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cut; for (const q of [-7, 6]) { const o = osc('sawtooth', f(m), t, q); o.connect(lp); o.stop(t + d + 1.4); } lp.connect(g); g.connect(mus); g.connect(rev); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.026 * v, t + d * .35); g.gain.linearRampToValueAtTime(.0001, t + d + 1.3); } },
    /* smyčec s lehkým vibratem */
    fid(m, t, d, v = 1) { const g = A.createGain(), bp = A.createBiquadFilter(), o = osc('sawtooth', f(m), t), l = osc('sine', 5.4, t), lg = A.createGain(); lg.gain.value = f(m) * .006; l.connect(lg); lg.connect(o.frequency); bp.type = 'lowpass'; bp.frequency.value = 2100; bp.Q.value = 1.4; o.connect(bp); bp.connect(g); g.connect(mus); g.connect(rev); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.042 * v, t + .07); g.gain.setValueAtTime(.042 * v, t + d * .72); g.gain.linearRampToValueAtTime(.0001, t + d); o.stop(t + d + .05); l.stop(t + d + .05); },
    ep(m, t, v = 1, d = 1.8) { const g = A.createGain(), o = osc('sine', f(m), t), p = osc('sine', f(m) * 2, t), pg = A.createGain(); pg.gain.setValueAtTime(.32, t); pg.gain.exponentialRampToValueAtTime(.01, t + .5); o.connect(g); p.connect(pg); pg.connect(g); g.connect(mus); g.connect(rev); env(g, t, .008, .085 * v, d, o); p.stop(t + d + .1); },
    drum(t, v = 1, fr = 78) { const g = A.createGain(), o = osc('sine', fr * 1.8, t); o.frequency.exponentialRampToValueAtTime(fr * .7, t + .13); o.connect(g); g.connect(mus); env(g, t, .004, .3 * v, .34, o); },
    hat(t, v = 1) { burst(mus, t, .045, 'highpass', 6200, .06 * v); }
  };
  function burst(to, t, d, type, fr, v, fr2) { const s = A.createBufferSource(); s.buffer = noise; const bf = A.createBiquadFilter(), g = A.createGain(); bf.type = type; bf.frequency.setValueAtTime(fr, t); if (fr2) bf.frequency.exponentialRampToValueAtTime(fr2, t + d); s.connect(bf); bf.connect(g); g.connect(to); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.start(t, R() * 2); s.stop(t + d + .05); }

  /* ---------- skladby ---------- */
  /* Akordy v MIDI, melodie jako dvojice [doba v taktu, tón]. v vyrovnává hlasitost skladeb, amb je šum prostředí. */
  const M = {
    titul: { v: 1.05, bpm: 66, beats: 4, ch: [[38, 57, 62, 65], [36, 55, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62]], mel: [[[0, 74], [1.5, 77], [2, 76], [3, 74]], [[0, 72], [2, 67]], [[0, 69], [1, 72], [2, 74], [3, 77]], [[0, 74], [2.5, 71]]], ins: 'pluck', arp: 1, pad: 1, amb: ['wind', .06] },
    mapa: { v: 1.05, bpm: 84, beats: 4, ch: [[43, 59, 62, 67], [41, 57, 60, 65], [36, 55, 60, 64], [43, 59, 62, 67]], mel: [[[0, 74], [2, 71]], [[1, 72], [3, 69]], [[0, 67], [1, 72], [2.5, 76]], [[0, 74]]], ins: 'pluck', arp: 1, pad: .7, amb: ['sea', .045] },
    asgard: { v: 1.05, bpm: 72, beats: 4, ch: [[38, 57, 62, 66], [40, 59, 64, 68], [38, 57, 62, 66], [45, 57, 61, 64]], mel: [[[0, 78], [1, 81], [2, 86]], [[0, 80], [2, 76]], [[0, 78], [1.5, 74], [3, 76]], [[0, 73], [2, 69]]], ins: 'bell', arp: .8, pad: 1.1, amb: ['wind', .055] },
    vikingove: { v: 1.55, bpm: 88, beats: 4, ch: [[40, 52, 59, 64], [40, 52, 59, 64], [38, 50, 57, 62], [40, 52, 59, 64]], mel: [[[0, 76], [1, 79], [1.5, 78], [2, 76], [3, 74]], [[0, 71], [1, 74], [2, 76]], [[0, 74], [1, 78], [2, 81], [3, 78]], [[0, 76], [2, 71]]], ins: 'fid', drum: 1, pad: .5, arp: .4, amb: ['sea', .055] },
    stare: { v: .85, bpm: 108, beats: 3, ch: [[45, 57, 61, 64], [50, 57, 62, 66], [52, 56, 59, 64], [45, 57, 61, 64]], mel: [[[0, 73], [1, 76], [2, 81]], [[0, 78], [1.5, 76], [2, 74]], [[0, 76], [1, 74], [2, 71]], [[0, 69]]], ins: 'pluck', arp: .6, pad: .5, amb: ['rain', .05] },
    ticho: { v: 1.35, bpm: 44, beats: 4, ch: [[38, 53, 57], [36, 51, 55], [34, 53, 58], [33, 52, 57]], mel: [[], [[2, 67]], [], [[1, 64]]], ins: 'bell', arp: 0, pad: 1.1, cut: 520, amb: ['wind', .07] },
    sever: { v: 1.1, bpm: 58, beats: 4, ch: [[42, 54, 61, 66], [38, 57, 62, 66], [40, 56, 59, 64], [42, 54, 61, 66]], mel: [[[0, 85], [2, 81]], [[1, 78]], [[0, 80], [1.5, 83], [3, 88]], [[0, 85]]], ins: 'bell', arp: .4, pad: 1.1, amb: ['wind', .09] },
    more: { v: 1.5, bpm: 76, beats: 4, ch: [[36, 55, 60, 63], [32, 56, 60, 63], [39, 55, 58, 63], [34, 53, 58, 62]], mel: [[[0, 75], [3, 74]], [[0, 72]], [[1, 70], [2, 75]], [[0, 74]]], ins: 'ep', arp: .5, pad: .9, pulse: 1, amb: ['sea', .062] },
    mesto: { v: 1.65, bpm: 92, beats: 4, ch: [[40, 59, 63, 66, 68], [45, 56, 59, 61, 64], [37, 56, 59, 64, 68], [42, 57, 61, 64, 66]], mel: [[[.5, 75], [1.5, 73], [3, 71]], [[0, 68], [2.5, 71]], [[.5, 76], [2, 75]], [[1, 73], [3, 69]]], ins: 'ep', arp: .35, pad: .5, beat: 1, amb: ['city', .05] },
    leto: { v: 1.45, bpm: 112, beats: 3, ch: [[43, 55, 59, 62], [43, 55, 59, 62], [48, 55, 60, 64], [50, 57, 62, 66]], mel: [[[0, 79], [1, 83], [2, 81]], [[0, 79], [1, 78], [2, 74]], [[0, 76], [1, 79], [2, 84]], [[0, 81], [1.5, 78]]], ins: 'fid', arp: .8, pad: .4, amb: ['wind', .05] },
    finale: { v: .95, bpm: 70, beats: 4, ch: [[38, 57, 62, 66], [43, 59, 62, 67], [35, 59, 62, 66], [45, 57, 61, 64]], mel: [[[0, 74], [1.5, 78], [2, 76], [3, 74]], [[0, 71], [2, 67]], [[0, 69], [1, 74], [2, 78], [3, 81]], [[0, 76], [2.5, 73]]], ins: 'pluck', arp: 1, pad: 1.2, amb: ['wind', .06] }
  };
  function plan() {
    if (!A || A.state !== 'running' || !cur) return;
    while (nextT < A.currentTime + .4) {
      const m = cur, b = 60 / m.bpm, L = m.beats * b, i = bar % m.ch.length, ch = m.ch[i], t = Math.max(nextT, A.currentTime + .02), sec = Math.floor(bar / m.ch.length) % 4;
      if (N.st.snd.music > 0) {
        if (m.pad) I.pad(ch, t, L * .96, m.pad, m.cut || 900);
        if (m.arp) { const n = m.beats * 2, up = ch.slice(1); for (let k = 0; k < n; k++) if (R() < m.arp * (k % 2 ? .62 : .92)) I[m.ins === 'fid' ? 'pluck' : m.ins](up[(k + (bar % 3)) % up.length] + (k % 4 === 3 ? 12 : 0), t + k * b / 2 + R() * .012, .42 + (k ? 0 : .22), 1.3); }
        if (sec !== 1 || m.beats === 3) for (const [q, n] of m.mel[i] || []) I[m.ins](n - (sec === 3 ? 12 : 0), t + q * b, .92, m.ins === 'fid' ? b * 1.05 : undefined);
        if (m.drum) for (const [q, v] of [[0, .8], [1.5, .35], [2, .55], [3.5, .3]]) I.drum(t + q * b, v * .7);
        if (m.beat) { for (const q of [0, 2.5]) I.drum(t + q * b, .32, 58); for (let q = .5; q < 4; q++) I.hat(t + q * b, .7); }
        if (m.pulse) for (let q = 0; q < 8; q++) I.pluck(ch[0], t + q * b / 2, .26, .3);
      }
      bar++; nextT = t + L;
    }
  }
  function ambience(type, v) {
    if (amb) { const o = amb; o.g.gain.setTargetAtTime(.0001, A.currentTime, .5); setTimeout(() => { try { o.s.stop(); o.l.stop(); } catch (e) { /* už skončil */ } }, 2500); amb = null; }
    if (!type) return;
    const s = A.createBufferSource(); s.buffer = noise; s.loop = true; const bf = A.createBiquadFilter(), g = A.createGain(), l = A.createOscillator(), lg = A.createGain();
    const set = { wind: ['bandpass', 420, .11, 210], sea: ['lowpass', 620, .13, 330], rain: ['highpass', 1500, .3, 120], city: ['lowpass', 300, .07, 60] }[type]; bf.type = set[0]; bf.frequency.value = set[1]; l.frequency.value = set[2]; lg.gain.value = set[3]; l.connect(lg); lg.connect(bf.frequency); s.connect(bf); bf.connect(g); g.connect(fx);
    g.gain.value = .0001; g.gain.setTargetAtTime(v, A.currentTime, 1.2); s.start(); l.start(); amb = { s, l, g };
  }
  S.mood = k => { want = k; if (!A) return; const m = M[k] || M.titul; if (cur === m) return; cur = m; bar = 0; nextT = A.currentTime + .5; trim.gain.setTargetAtTime(m.v, A.currentTime, .2); ambience(m.amb && m.amb[0], m.amb && m.amb[1]); };
  /* Když hra předčítá, hudba ustoupí do pozadí. */
  S.duck = on => { if (A) low.gain.setTargetAtTime(on ? .22 : 1, A.currentTime, on ? .12 : .5); };
  S.hush = on => { if (A) mus.gain.setTargetAtTime(on ? 0 : N.st.snd.music, A.currentTime, .2); };

  /* ---------- zvuky ---------- */
  const FLOOR = { trava: ['lowpass', 900, .16], drevo: ['bandpass', 420, .34], kamen: ['bandpass', 1500, .2], snih: ['highpass', 2300, .13], kov: ['bandpass', 2300, .2], pisek: ['bandpass', 1100, .13] };
  const tone = (type, a, b, d, v, t) => { const o = osc(type, a, t), g = A.createGain(); if (b) o.frequency.exponentialRampToValueAtTime(b, t + d); o.connect(g); g.connect(fx); env(g, t, .005, v, d, o); };
  const F = {
    step(t, k) { const q = FLOOR[k] || FLOOR.trava; burst(fx, t, .07, q[0], q[1] * (.85 + R() * .3), q[2] * .55); },
    jump(t) { burst(fx, t, .16, 'bandpass', 500, .12, 1300); },
    axe(t) { burst(fx, t, .2, 'bandpass', 900, .2, 2600); tone('triangle', 190, 120, .22, .1, t + .05); },
    hammer(t) { burst(fx, t, .15, 'bandpass', 700, .18, 1800); tone('sine', 150, 60, .2, .24, t + .05); tone('sine', 1240, 1230, .5, .05, t + .06); },
    tap(t) { tone('sine', 520, 610, .09, .15, t); }, tick(t) { tone('sine', 760, 0, .035, .06, t); }, page(t) { burst(fx, t, .1, 'highpass', 2600, .05, 5200); },
    no(t) { tone('triangle', 230, 170, .2, .13, t); }, bad(t) { tone('triangle', 260, 210, .24, .12, t); tone('triangle', 196, 160, .3, .1, t + .13); },
    good(t) { [72, 76, 79].forEach((m, i) => I.pluck(m, t + i * .08, 1.1, .9, fx)); }, feather(t) { [81, 86, 88, 93].forEach((m, i) => tone('sine', f(m), 0, .5, .07, t + i * .07)); }, done(t) { [62, 66, 69, 74, 78].forEach((m, i) => I.pluck(m, t + i * .11, 1.2, 1.9, fx)); },
    bifrost(t) { for (let i = 0; i < 16; i++) tone('sine', f([62, 64, 66, 69, 71][i % 5] + 12 * Math.floor(i / 5)), 0, .8, .045, t + i * .055); burst(fx, t, 1.3, 'bandpass', 500, .1, 4200); },
    thunder(t) { burst(fx, t, .1, 'highpass', 1800, .3); burst(fx, t + .04, 1.9, 'lowpass', 420, .5, 70); tone('sine', 72, 32, 1.1, .24, t + .03); },
    splash(t) { burst(fx, t, .32, 'bandpass', 1500, .22, 520); }, build(t) { burst(fx, t, .06, 'bandpass', 900, .3); tone('square', 210, 150, .05, .07, t); }, coin(t) { tone('sine', 1180, 0, .12, .07, t); tone('sine', 1570, 0, .22, .07, t + .06); },
    note(t, m) { for (const [k, a, d] of [[1, .24, 1.9], [2, .08, 1.1], [3, .03, .7]]) tone('triangle', f(m) * k, 0, d, a, t); }
  };
  S.play = (k, a) => { if (!A || A.state !== 'running' || !N.st.snd.fx || !F[k]) return; F[k](A.currentTime + .005, a); };
})();
