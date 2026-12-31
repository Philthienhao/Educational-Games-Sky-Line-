/* ==========================================================================
   ChemLab Studio 2.5D — Procedural Laboratory Sound Engine (Web Audio API)
   100% Offline, zero external MP3/WAV dependencies, graceful headless no-op
   Synthesizes: bottle cork pop/clink, match strike, flame whoosh, sparks/pop,
   continuous dynamic fizzing/bubbling, liquid drops, powder pour, glass crack
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  let ctx = null;
  let noiseBuf = null;
  let enabled = true;
  let fizzGain = null;
  let fizzFilter = null;
  let fizzTarget = 0;
  let lastCrackleTime = 0;
  let lastDropTime = 0;

  try {
    const saved = global.localStorage && global.localStorage.getItem('nobookLab_sound');
    if (saved === 'off') enabled = false;
  } catch (_) {}

  function ensureContext() {
    if (!enabled) return null;
    const AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      try {
        ctx = new AC();
        buildNoiseBuffer();
        initContinuousFizz();
      } catch (_) {
        return null;
      }
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function buildNoiseBuffer() {
    if (!ctx) return;
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }

  function initContinuousFizz() {
    if (!ctx || !noiseBuf || fizzGain) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;

    fizzFilter = ctx.createBiquadFilter();
    fizzFilter.type = 'bandpass';
    fizzFilter.frequency.value = 3400;
    fizzFilter.Q.value = 1.6;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1400;

    fizzGain = ctx.createGain();
    fizzGain.gain.value = 0.0001;

    src.connect(fizzFilter);
    fizzFilter.connect(hp);
    hp.connect(fizzGain);
    fizzGain.connect(ctx.destination);
    src.start();
  }

  function isEnabled() { return enabled; }

  function setEnabled(val) {
    enabled = !!val;
    try { if (global.localStorage) global.localStorage.setItem('nobookLab_sound', enabled ? 'on' : 'off'); } catch (_) {}
    if (!enabled && fizzGain && ctx) {
      fizzGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
    }
    return enabled;
  }

  function toggle() { return setEnabled(!enabled); }

  function unlock() { ensureContext(); }

  // 1. Bottle stopper / lid OPEN — hollow cork/glass pop!
  function playBottleOpen() {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(210, t);
    osc.frequency.exponentialRampToValueAtTime(640, t + 0.055);
    osc.frequency.exponentialRampToValueAtTime(340, t + 0.095);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.24, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    osc.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + 0.12);

    // Subtle air puff
    if (noiseBuf) {
      const n = c.createBufferSource(); n.buffer = noiseBuf;
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1600; f.Q.value = 1.5;
      const ng = c.createGain();
      ng.gain.setValueAtTime(0.08, t + 0.01);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      n.connect(f); f.connect(ng); ng.connect(c.destination);
      n.start(t + 0.01); n.stop(t + 0.09);
    }
  }

  // 2. Bottle stopper / lid CLOSE — crisp glass/rubber seated thud + clink!
  function playBottleClose() {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    // Soft rubber/cork thud
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, t);
    osc.frequency.exponentialRampToValueAtTime(140, t + 0.075);
    g.gain.setValueAtTime(0.20, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
    osc.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + 0.09);

    // Glass rim clink harmonic
    const clink = c.createOscillator();
    const cg = c.createGain();
    clink.type = 'sine';
    clink.frequency.setValueAtTime(2150, t);
    cg.gain.setValueAtTime(0.055, t);
    cg.gain.exponentialRampToValueAtTime(0.0008, t + 0.09);
    clink.connect(cg); cg.connect(c.destination);
    clink.start(t); clink.stop(t + 0.10);
  }

  // 3. Glassware clink (docking test tube, clamping, resting on rack/bath)
  function playGlassClink(pitchScale) {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const p = pitchScale || 1;
    [1860 * p, 2780 * p].forEach((freq, idx) => {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(idx === 0 ? 0.06 : 0.03, t);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.085);
      osc.connect(g); g.connect(c.destination);
      osc.start(t); osc.stop(t + 0.095);
    });
  }

  // 4. Match strike friction scrape ("xoẹt") + ignition whoosh ("phụt")
  function playMatchStrike(ignited) {
    const c = ensureContext();
    if (!c || !noiseBuf) return;
    const t = c.currentTime;
    // Abrasive scrape burst
    const n = c.createBufferSource(); n.buffer = noiseBuf;
    const f = c.createBiquadFilter(); f.type = 'bandpass';
    f.frequency.setValueAtTime(2800, t);
    f.frequency.exponentialRampToValueAtTime(4600, t + 0.14);
    f.Q.value = 1.4;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.001, t);
    ng.gain.linearRampToValueAtTime(ignited ? 0.24 : 0.11, t + 0.025);
    ng.gain.exponentialRampToValueAtTime(0.001, t + (ignited ? 0.17 : 0.08));
    n.connect(f); f.connect(ng); ng.connect(c.destination);
    n.start(t); n.stop(t + 0.18);

    if (ignited) {
      // Flame ignition flare whoosh
      const w = c.createBufferSource(); w.buffer = noiseBuf;
      const lf = c.createBiquadFilter(); lf.type = 'lowpass';
      lf.frequency.setValueAtTime(950, t + 0.04);
      lf.frequency.exponentialRampToValueAtTime(280, t + 0.34);
      const wg = c.createGain();
      wg.gain.setValueAtTime(0.001, t + 0.04);
      wg.gain.linearRampToValueAtTime(0.28, t + 0.09);
      wg.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
      w.connect(lf); lf.connect(wg); wg.connect(c.destination);
      w.start(t + 0.04); w.stop(t + 0.38);
    }
  }

  // 5. Flame ignite / flare (spirit lamp lit, glowing splint burst in O2, ethanol dish lit)
  function playFlameIgnite(intensity) {
    const c = ensureContext();
    if (!c || !noiseBuf) return;
    const t = c.currentTime;
    const amp = Math.min(0.45, 0.22 * (intensity || 1));
    const n = c.createBufferSource(); n.buffer = noiseBuf;
    const lp = c.createBiquadFilter(); lp.type = 'bandpass';
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.exponentialRampToValueAtTime(1100, t + 0.08);
    lp.frequency.exponentialRampToValueAtTime(260, t + 0.34);
    lp.Q.value = 0.8;
    const g = c.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.045);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
    n.connect(lp); lp.connect(g); g.connect(c.destination);
    n.start(t); n.stop(t + 0.38);
  }

  // 6. Spark crackle (Fe + O2, Mg + O2, Na/Fe + Cl2, S + O2)
  function playSparkCrackle(strength) {
    const c = ensureContext();
    if (!c || !noiseBuf) return;
    const now = c.currentTime;
    if (now - lastCrackleTime < 0.045) return;
    lastCrackleTime = now;

    const n = c.createBufferSource(); n.buffer = noiseBuf;
    const hp = c.createBiquadFilter(); hp.type = 'highpass';
    hp.frequency.value = 2600 + Math.random() * 2400;
    const g = c.createGain();
    const vol = Math.min(0.28, (0.10 + Math.random() * 0.12) * (strength || 1));
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.032 + Math.random() * 0.025);
    n.connect(hp); hp.connect(g); g.connect(c.destination);
    n.start(now); n.stop(now + 0.065);
  }

  // 7. Small exothermic pop / crack-bang (Potassium K in water, violent ignition, H2 pop)
  function playPopExplosion(intensity) {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const scale = Math.min(1.5, intensity || 1);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160 * scale, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.18);
    g.gain.setValueAtTime(0.32 * scale, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    osc.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + 0.24);

    if (noiseBuf) {
      const n = c.createBufferSource(); n.buffer = noiseBuf;
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400;
      const ng = c.createGain();
      ng.gain.setValueAtTime(0.28 * scale, t);
      ng.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      n.connect(lp); lp.connect(ng); ng.connect(c.destination);
      n.start(t); n.stop(t + 0.28);
    }
  }

  // 8. Dropper bulb squeeze + liquid plop
  function playDropperSqueeze(isDraw) {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    if (isDraw) {
      osc.frequency.setValueAtTime(260, t);
      osc.frequency.exponentialRampToValueAtTime(520, t + 0.08);
    } else {
      osc.frequency.setValueAtTime(480, t);
      osc.frequency.exponentialRampToValueAtTime(240, t + 0.065);
    }
    g.gain.setValueAtTime(0.09, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    osc.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + 0.1);
  }

  function playLiquidDrop() {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    if (t - lastDropTime < 0.055) return;
    lastDropTime = t;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    const base = 740 + Math.random() * 240;
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 1.68, t + 0.048);
    g.gain.setValueAtTime(0.065, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 0.058);
    osc.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + 0.065);
  }

  // 9. Powder / solid granular pour ("rào rạo")
  function playPowderPour() {
    const c = ensureContext();
    if (!c || !noiseBuf) return;
    const t = c.currentTime;
    const n = c.createBufferSource(); n.buffer = noiseBuf;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 4200; bp.Q.value = 1.2;
    const g = c.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.10, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    n.connect(bp); bp.connect(g); g.connect(c.destination);
    n.start(t); n.stop(t + 0.17);
  }

  // 10. Glass crack / shatter (unpreheated wooden-clamped tube thermal shock!)
  function playGlassCrack() {
    const c = ensureContext();
    if (!c || !noiseBuf) return;
    const t = c.currentTime;
    const n = c.createBufferSource(); n.buffer = noiseBuf;
    const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800;
    const g = c.createGain();
    g.gain.setValueAtTime(0.32, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    n.connect(hp); hp.connect(g); g.connect(c.destination);
    n.start(t); n.stop(t + 0.26);

    [2600, 3420, 4180].forEach((freq, i) => {
      const osc = c.createOscillator();
      const og = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + i * 0.015);
      og.gain.setValueAtTime(0.08, t + i * 0.015);
      og.gain.exponentialRampToValueAtTime(0.0008, t + 0.18 + i * 0.02);
      osc.connect(og); og.connect(c.destination);
      osc.start(t + i * 0.015); osc.stop(t + 0.22);
    });
  }

  // 11. Mechanical switch click (DC Power Supply, Lemon Cell voltmeter)
  function playSwitchClick() {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(980, t);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.022);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.028);
    osc.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + 0.032);
  }

  // 12. Continuous fizzing / gas bubbling ambience driven by real-time bubble intensity (0..1)
  function updateFizzIntensity(level) {
    fizzTarget = enabled ? Math.max(0, Math.min(1, level || 0)) : 0;
    if (!ctx || !fizzGain) return;
    const targetGain = fizzTarget > 0.02 ? (0.015 + fizzTarget * 0.095) : 0.0001;
    fizzGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.08);
    if (fizzFilter) {
      fizzFilter.frequency.setTargetAtTime(2400 + fizzTarget * 2200, ctx.currentTime, 0.1);
    }
    // Occasional delicate bubble pop pings when fizzing strongly
    if (fizzTarget > 0.25 && Math.random() < fizzTarget * 0.22) {
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      const f = 920 + Math.random() * 980;
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 1.45, t + 0.024);
      g.gain.setValueAtTime(0.016 * fizzTarget, t);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 0.028);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t); osc.stop(t + 0.032);
    }
  }

  NS.Sound = {
    isEnabled,
    setEnabled,
    toggle,
    unlock,
    playBottleOpen,
    playBottleClose,
    playGlassClink,
    playMatchStrike,
    playFlameIgnite,
    playSparkCrackle,
    playPopExplosion,
    playDropperSqueeze,
    playLiquidDrop,
    playPowderPour,
    playGlassCrack,
    playSwitchClick,
    updateFizzIntensity
  };
})(window);
