/* ==========================================================================
   Chưng cất ethanol 2.5D — Procedural Web Audio Engine (100% Offline)
   ========================================================================== */
(function (global) {
  'use strict';

  let ctx = null;
  let enabled = true;
  let boilNode = null, boilGain = null;

  function getCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      try { ctx = new AC(); } catch (_) { return null; }
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function unlock() { getCtx(); }
  function setEnabled(v) {
    enabled = !!v;
    if (!enabled && boilGain && ctx) {
      try { boilGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05); } catch (_) {}
    }
  }
  function isEnabled() { return enabled; }

  function clink(freq) {
    const c = getCtx(); if (!c) return;
    const now = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq || 1420, now);
    o.frequency.exponentialRampToValueAtTime((freq || 1420) * 0.68, now + 0.085);
    g.gain.setValueAtTime(0.065, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
    o.connect(g); g.connect(c.destination);
    o.start(now); o.stop(now + 0.1);
  }

  function snapJoint() {
    const c = getCtx(); if (!c) return;
    const now = c.currentTime;
    // Crisp ground-glass / clamp seat double-click
    [0, 0.038].forEach((delay, idx) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(idx === 0 ? 780 : 1180, now + delay);
      o.frequency.exponentialRampToValueAtTime(idx === 0 ? 520 : 880, now + delay + 0.045);
      g.gain.setValueAtTime(0.075, now + delay);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.05);
      o.connect(g); g.connect(c.destination);
      o.start(now + delay); o.stop(now + delay + 0.055);
    });
  }

  function knobTick(temp) {
    const c = getCtx(); if (!c) return;
    const now = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(420 + (temp - 25) * 4.5, now);
    g.gain.setValueAtTime(0.022, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
    o.connect(g); g.connect(c.destination);
    o.start(now); o.stop(now + 0.025);
  }

  function click(on) {
    const c = getCtx(); if (!c) return;
    const now = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(on ? 560 : 350, now);
    g.gain.setValueAtTime(0.06, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    o.connect(g); g.connect(c.destination);
    o.start(now); o.stop(now + 0.055);
  }

  function dropPlink() {
    const c = getCtx(); if (!c) return;
    const now = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(540, now);
    o.frequency.exponentialRampToValueAtTime(1240, now + 0.068);
    g.gain.setValueAtTime(0.075, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    o.connect(g); g.connect(c.destination);
    o.start(now); o.stop(now + 0.095);
  }

  function pourBlip() {
    const c = getCtx(); if (!c) return;
    const now = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(300 + Math.random() * 210, now);
    o.frequency.exponentialRampToValueAtTime(650 + Math.random() * 200, now + 0.048);
    g.gain.setValueAtTime(0.028, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.056);
    o.connect(g); g.connect(c.destination);
    o.start(now); o.stop(now + 0.06);
  }

  function setSimmerIntensity(level) {
    if (!enabled || level <= 0.02) {
      if (boilGain && ctx) {
        try { boilGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08); } catch (_) {}
      }
      return;
    }
    const c = getCtx(); if (!c) return;
    if (!boilNode) {
      try {
        const len = c.sampleRate * 2;
        const buf = c.createBuffer(1, len, c.sampleRate);
        const d = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          last = (last + 0.06 * w) / 1.06;
          d[i] = last * 2.4;
        }
        const src = c.createBufferSource();
        src.buffer = buf; src.loop = true;
        const bp = c.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.value = 620; bp.Q.value = 1.1;
        boilGain = c.createGain();
        boilGain.gain.value = 0.0001;
        src.connect(bp); bp.connect(boilGain); boilGain.connect(c.destination);
        src.start();
        boilNode = src;
      } catch (_) { return; }
    }
    if (boilGain) {
      try { boilGain.gain.setTargetAtTime(Math.min(0.032, level * 0.028), c.currentTime, 0.1); } catch (_) {}
    }
  }

  global.DistillAudio = {
    unlock, setEnabled, isEnabled,
    clink, snapJoint, knobTick, click, dropPlink, pourBlip, setSimmerIntensity
  };
})(window);
