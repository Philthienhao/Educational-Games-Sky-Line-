/* ==========================================================================
   ChemLab Studio 2.5D — Photorealistic 2.5D Canvas2D Renderer & Hit-Tester
   Supports all KNTT 8–12 glassware, instruments, flames, 2-phase & gas visuals
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  let canvas = null, ctx = null, resizeObserver = null, dpr = 1;

  function init(canvasEl) {
    canvas = canvasEl;
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    syncCanvasSize();
    if (typeof global.ResizeObserver !== 'undefined' && canvas.parentElement) {
      if (resizeObserver) resizeObserver.disconnect();
      resizeObserver = new global.ResizeObserver(() => syncCanvasSize());
      resizeObserver.observe(canvas.parentElement);
    }
  }

  function syncCanvasSize() {
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(280, Math.round(rect.height));
    dpr = Math.min(global.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    }
    if (NS.Engine && NS.Engine.state) {
      NS.Engine.state.benchDims.width = w;
      NS.Engine.state.benchDims.height = h;
    }
  }

  function screenToWorld(sx, sy) {
    const cam = (NS.Engine && NS.Engine.state.camera) || { zoom: 1, panX: 0, panY: 0 };
    const z = Math.max(0.4, cam.zoom || 1);
    return { x: (sx - cam.panX) / z, y: (sy - cam.panY) / z };
  }

  function worldToScreen(wx, wy) {
    const cam = (NS.Engine && NS.Engine.state.camera) || { zoom: 1, panX: 0, panY: 0 };
    const z = Math.max(0.4, cam.zoom || 1);
    return { x: wx * z + cam.panX, y: wy * z + cam.panY };
  }

  // =========================================================================
  // HIT-TESTING (STRICT PRIORITY ORDER)
  // =========================================================================

  function hitTestMatchstick(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.matchsticks.length - 1; i >= 0; i--) {
      const ms = st.matchsticks[i];
      if (wx >= ms.x - 36 && wx <= ms.x + 36 && wy >= ms.y - 8 && wy <= ms.y + 11) return { kind: 'matchstick', entity: ms };
    }
    return null;
  }

  function hitTestDropperBulb(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.tools.length - 1; i >= 0; i--) {
      const tl = st.tools[i];
      if (tl.type === 'dropper' && Math.hypot(wx - tl.x, wy - (tl.y - 38)) <= 21) return { kind: 'dropper_bulb', entity: tl };
      if (tl.type === 'pipette' && Math.hypot(wx - tl.x, wy - (tl.y - 54)) <= 20) return { kind: 'pipette_bulb', entity: tl };
    }
    return null;
  }

  function hitTestPourHandles(wx, wy) {
    const st = NS.Engine.state;
    // 1. Poised reagent bottles: touching the bottom zone grabs the bottom lift handle!
    for (let i = st.bottles.length - 1; i >= 0; i--) {
      const b = st.bottles[i];
      if (!b.pourReady || !b.isOpen || b.state !== 'liquid') continue;
      const g = NS.Engine.getBottlePourGeom(b);
      if (Math.hypot(wx - g.botX, wy - g.botY) <= 28) return { kind: 'bottle_pour_bottom', entity: b };
      const loc = g.toLocal(wx, wy);
      const ux = g.pivX + loc.lx, uy = g.pivY + loc.ly;
      if (ux >= b.x - b.w * 0.60 && ux <= b.x + b.w * 0.60 && uy >= b.y - 38 && uy <= b.y + 16) {
        return { kind: 'bottle_pour_bottom', entity: b };
      }
    }
    // 2. Poised beakers / flasks / graduated cylinders: touching the bottom zone grabs the bottom lift handle!
    for (let i = st.vessels.length - 1; i >= 0; i--) {
      const v = st.vessels[i];
      if (!v.pourReady || (v.kind !== 'beaker' && v.kind !== 'erlenmeyer' && v.kind !== 'grad_cylinder')) continue;
      const g = NS.Engine.getBeakerPourGeom(v);
      if (Math.hypot(wx - g.botX, wy - g.botY) <= 30) return { kind: 'vessel_pour_bottom', entity: v };
      const loc = g.toLocal(wx, wy);
      const ux = g.pivX + loc.lx, uy = g.pivY + loc.ly;
      if (Math.abs(ux - v.x) <= v.bounds.w * 0.58 && uy >= v.y - 40 && uy <= v.y + 16) {
        return { kind: 'vessel_pour_bottom', entity: v };
      }
    }
    return null;
  }

  function hitTestToolItem(wx, wy) {
    const st = NS.Engine.state;
    for (let i = (st.accessories || []).length - 1; i >= 0; i--) {
      const ac = st.accessories[i];
      if (Math.abs(wx - ac.x) <= ac.w * 0.56 && wy >= ac.y - ac.h - 6 && wy <= ac.y + 8) return { kind: 'accessory', entity: ac };
    }
    for (let i = st.ptWires.length - 1; i >= 0; i--) {
      const pw = st.ptWires[i];
      if (Math.abs(wx - pw.x) <= 18 && wy >= pw.y - 24 && wy <= pw.y + pw.len + 12) return { kind: 'pt_wire', entity: pw };
    }
    for (let i = st.ironWires.length - 1; i >= 0; i--) {
      const iw = st.ironWires[i];
      if (Math.abs(wx - iw.x) <= 20 && wy >= iw.y - 26 && wy <= iw.y + iw.len + 12) return { kind: 'iron_wire', entity: iw };
    }
    for (let i = st.splints.length - 1; i >= 0; i--) {
      const sp = st.splints[i];
      if (wx >= sp.x - 66 && wx <= sp.x + 68 && Math.abs(wy - sp.y) <= 16) return { kind: 'splint', entity: sp };
    }
    for (let i = st.instruments.length - 1; i >= 0; i--) {
      const ins = st.instruments[i];
      if (ins.type === 'scale') continue; // Scale tested below vessels!
      if (ins.type === 'ph_meter' && Math.abs(wx - ins.x) <= 24 && wy >= ins.y - 54 && wy <= ins.y + 56) return { kind: 'instrument', entity: ins };
      if (ins.type === 'conductivity' && Math.abs(wx - ins.x) <= 28 && wy >= ins.y - 54 && wy <= ins.y + 52) return { kind: 'instrument', entity: ins };
      if (ins.type === 'magnet' && Math.abs(wx - ins.x) <= 36 && Math.abs(wy - ins.y) <= 18) return { kind: 'instrument', entity: ins };
    }
    for (let i = st.tools.length - 1; i >= 0; i--) {
      const tl = st.tools[i];
      if (tl.type === 'dropper' && Math.abs(wx - tl.x) <= 14 && wy >= tl.y - 24 && wy <= tl.y + 66) return { kind: 'tool', entity: tl };
      if (tl.type === 'pipette' && Math.abs(wx - tl.x) <= 15 && wy >= tl.y - 40 && wy <= tl.y + 72) return { kind: 'tool', entity: tl };
      if (tl.type === 'spatula' && Math.abs(wx - tl.x) <= 24 && wy >= tl.y - 54 && wy <= tl.y + 54) return { kind: 'tool', entity: tl };
      if (tl.type === 'forceps' && Math.abs(wx - tl.x) <= 22 && wy >= tl.y - 48 && wy <= tl.y + 52) return { kind: 'tool', entity: tl };
      if (tl.type === 'stir_rod') {
        const dx = wx - tl.x, dy = wy - tl.y;
        const cos = Math.cos(-(tl.angle || 0.14)), sin = Math.sin(-(tl.angle || 0.14));
        const lx = dx * cos - dy * sin, ly = dx * sin + dy * cos;
        if (Math.abs(lx) <= 14 && ly >= -62 && ly <= 62) return { kind: 'tool', entity: tl };
      }
      if (tl.type === 'wooden_clamp') {
        if (tl.clampedVesselUid) {
          const v = st.vessels.find((item) => item.uid === tl.clampedVesselUid);
          if (v) {
            const dx = wx - v.heldX, dy = wy - v.heldY;
            const cos = Math.cos(-v.tilt), sin = Math.sin(-v.tilt);
            const lx = dx * cos - dy * sin, ly = dx * sin + dy * cos;
            if (lx >= 24 && lx <= 140 && Math.abs(ly) <= 22) return { kind: 'tool', entity: tl };
          }
        } else if (wx >= tl.x - 24 && wx <= tl.x + 132 && Math.abs(wy - tl.y) <= 22) {
          return { kind: 'tool', entity: tl };
        }
      }
    }
    return null;
  }

  function hitTestPaperStrip(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.paperStrips.length - 1; i >= 0; i--) {
      const ps = st.paperStrips[i];
      if (Math.abs(wx - ps.x) <= ps.w * 0.55 && Math.abs(wy - ps.y) <= 14) return { kind: 'paper_strip', entity: ps };
    }
    return null;
  }

  function hitTestBottleCap(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.bottles.length - 1; i >= 0; i--) {
      const b = st.bottles[i];
      if (b.state !== 'paper' && Math.hypot(wx - b.capX, wy - b.capY) <= 18) return { kind: 'bottle_cap', entity: b };
    }
    return null;
  }

  function hitTestLampCap(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.spiritLamps.length - 1; i >= 0; i--) {
      const lm = st.spiritLamps[i];
      if (Math.hypot(wx - lm.capX, wy - lm.capY) <= 19) return { kind: 'lamp_cap', entity: lm };
    }
    return null;
  }

  function hitTestGasJarLid(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.gasJars.length - 1; i >= 0; i--) {
      const gj = st.gasJars[i];
      const lidHitW = gj.shape === 'erlenmeyer' ? Math.max(28, (gj.neckW || 38) * 0.78) : gj.w * 0.56;
      if (Math.abs(wx - gj.lidX) <= lidHitW && Math.abs(wy - gj.lidY) <= 14) return { kind: 'gas_jar_lid', entity: gj };
    }
    return null;
  }

  function hitTestInteractiveControls(wx, wy) {
    const st = NS.Engine.state;
    // Burette controls (stopcock, refill, record trial stacked cleanly beneath the meniscus loupe)
    for (let i = (st.burettes || []).length - 1; i >= 0; i--) {
      const bur = st.burettes[i];
      const tubeX = bur.x + 18, valveY = bur.y - 134;
      const lx = bur.x + 76, ly = bur.y - 230;
      if (Math.hypot(wx - tubeX, wy - valveY) <= 16) return { kind: 'bur_valve', entity: bur };
      if (Math.abs(wx - lx) <= 27 && Math.abs(wy - (ly + 47)) <= 10) return { kind: 'bur_refill', entity: bur };
      if (Math.abs(wx - lx) <= 27 && Math.abs(wy - (ly + 69)) <= 10) return { kind: 'bur_record', entity: bur };
    }
    // Separatory funnel controls (stopper, stopcock, and shake/vent pills beside upper pear bulb — zero flask overlap!)
    for (let i = (st.sepFunnels || []).length - 1; i >= 0; i--) {
      const sf = st.sepFunnels[i];
      const cx = sf.x + 16;
      if (Math.hypot(wx - cx, wy - (sf.y - 246)) <= 18) return { kind: 'sepf_stopper', entity: sf };
      if (Math.hypot(wx - cx, wy - (sf.y - 134)) <= 16) return { kind: 'sepf_valve', entity: sf };
      if (Math.abs(wx - (sf.x + 82)) <= 25 && Math.abs(wy - (sf.y - 212)) <= 11) return { kind: 'sepf_shake', entity: sf };
      if (Math.abs(wx - (sf.x + 82)) <= 25 && Math.abs(wy - (sf.y - 188)) <= 11) return { kind: 'sepf_vent', entity: sf };
    }
    // Stopwatch controls
    for (let i = (st.stopwatches || []).length - 1; i >= 0; i--) {
      const sw = st.stopwatches[i];
      if (Math.abs(wx - (sw.x - 30)) <= 18 && Math.abs(wy - (sw.y - 16)) <= 11) return { kind: 'sw_toggle', entity: sw };
      if (Math.abs(wx - sw.x) <= 16 && Math.abs(wy - (sw.y - 16)) <= 11) return { kind: 'sw_lap', entity: sw };
      if (Math.abs(wx - (sw.x + 30)) <= 18 && Math.abs(wy - (sw.y - 16)) <= 11) return { kind: 'sw_reset', entity: sw };
    }
    // Butane lighter trigger button
    for (let i = (st.butaneLighters || []).length - 1; i >= 0; i--) {
      const bl = st.butaneLighters[i];
      if (Math.abs(wx - (bl.x + 6)) <= 16 && Math.abs(wy - (bl.y - 18)) <= 13) return { kind: 'bl_toggle', entity: bl };
    }
    // UV lamp power switch
    for (let i = (st.uvLamps || []).length - 1; i >= 0; i--) {
      const uv = st.uvLamps[i];
      if (Math.abs(wx - (uv.x + 34)) <= 18 && Math.abs(wy - (uv.y - 24)) <= 14) return { kind: 'uv_toggle', entity: uv };
    }
    // Scale TARE / M1 / M2 buttons
    for (let i = st.instruments.length - 1; i >= 0; i--) {
      const ins = st.instruments[i];
      if (ins.type !== 'scale') continue;
      if (Math.abs(wx - (ins.x - 42)) <= 16 && Math.abs(wy - (ins.y - 8)) <= 9) return { kind: 'scale_tare', entity: ins };
      if (Math.abs(wx - (ins.x + 42)) <= 13 && Math.abs(wy - (ins.y - 8)) <= 9) return { kind: 'scale_m1', entity: ins };
      if (Math.abs(wx - (ins.x + 60)) <= 13 && Math.abs(wy - (ins.y - 8)) <= 9) return { kind: 'scale_m2', entity: ins };
    }
    // Gas Jar Flip / Shake buttons (for inverted dry combustion Erlenmeyer #024)
    for (let i = st.gasJars.length - 1; i >= 0; i--) {
      const gj = st.gasJars[i];
      if (gj.emptyInitially || gj.inverted || gj.condensation > 0.05) {
        if (Math.abs(wx - (gj.x - 24)) <= 22 && Math.abs(wy - (gj.y + 16)) <= 10) return { kind: 'jar_flip', entity: gj };
        if (Math.abs(wx - (gj.x + 24)) <= 22 && Math.abs(wy - (gj.y + 16)) <= 10) return { kind: 'jar_shake', entity: gj };
      }
    }
    // Beaker Tyndall beam toggle (NaCl solubility / solutions #005)
    if (st.experimentId === 'k8_b4_solutions') {
      for (let i = st.vessels.length - 1; i >= 0; i--) {
        const bk = st.vessels[i];
        if (bk.kind === 'beaker' && Math.abs(wx - bk.x) <= 32 && Math.abs(wy - (bk.y + 16)) <= 10) return { kind: 'beaker_tyndall', entity: bk };
      }
    }
    for (let i = st.electrolysisUnits.length - 1; i >= 0; i--) {
      const el = st.electrolysisUnits[i];
      const boxX = el.x + 88, boxY = el.y - 52;
      if (Math.abs(wx - (boxX - 24)) <= 24 && Math.abs(wy - (boxY + 18)) <= 14) return { kind: 'elec_power', entity: el };
      if (Math.abs(wx - (boxX + 26)) <= 24 && Math.abs(wy - (boxY + 18)) <= 14) return { kind: 'elec_voltage', entity: el };
      if (el.mode === 'NaCl' && Math.abs(wx - boxX) <= 46 && Math.abs(wy - (boxY + 42)) <= 11) return { kind: 'elec_diaphragm', entity: el };
      if (el.mode === 'H2O') {
        if (Math.abs(wx - boxX) <= 46 && Math.abs(wy - (boxY + 42)) <= 11) return { kind: 'elec_elec_toggle', entity: el };
        if (Math.hypot(wx - (el.x - 74), wy - (el.y - 208)) <= 14) return { kind: 'elec_h2_valve', entity: el };
        if (Math.hypot(wx - (el.x - 8), wy - (el.y - 208)) <= 14) return { kind: 'elec_o2_valve', entity: el };
      }
    }
    for (let i = st.lemonCells.length - 1; i >= 0; i--) {
      const lc = st.lemonCells[i];
      const boxX = lc.x + 76, boxY = lc.y - 46;
      if (Math.abs(wx - (boxX - 24)) <= 22 && Math.abs(wy - (boxY + 14)) <= 12) return { kind: 'lemon_toggle', entity: lc };
      if (Math.abs(wx - (boxX + 24)) <= 22 && Math.abs(wy - (boxY + 14)) <= 12) return { kind: 'lemon_pair', entity: lc };
      if (Math.abs(wx - (boxX - 24)) <= 22 && Math.abs(wy - (boxY + 37)) <= 10) return { kind: 'lemon_mode', entity: lc };
      if (Math.abs(wx - (boxX + 24)) <= 22 && Math.abs(wy - (boxY + 37)) <= 10) return { kind: lc.mode === 'daniell' ? 'lemon_bridge' : 'lemon_series', entity: lc };
      if (Math.abs(wx - (boxX + 40)) <= 14 && Math.abs(wy - (boxY - 34)) <= 11) return { kind: 'lemon_reverse', entity: lc };
      // Also allow clicking directly on the U-shaped KCl salt bridge arch in Daniell mode!
      if (lc.mode === 'daniell') {
        const bridgeY = lc.y - 84 + (lc.saltBridgeIn ? 0 : -46);
        if (Math.abs(wx - (lc.x - 59)) <= 32 && Math.abs(wy - bridgeY) <= 22) return { kind: 'lemon_bridge', entity: lc };
      }
    }
    for (let i = st.ethyleneRigs.length - 1; i >= 0; i--) {
      const rig = st.ethyleneRigs[i];
      const flaskX = rig.x - 134, washX = rig.x - 12, br2X = rig.x + 114, kmX = rig.x + 162;
      if (wx >= flaskX - 50 && wx <= flaskX + 50 && wy >= rig.y - 26 && wy <= rig.y + 4) return { kind: 'eth_heater', entity: rig };
      if (Math.abs(wx - washX) <= 34 && wy >= rig.y - 122 && wy <= rig.y + 2) return { kind: 'eth_naoh', entity: rig };
      if (Math.abs(wx - br2X) <= 20 && wy >= rig.y - 138 && wy <= rig.y + 4) return { kind: 'eth_dest_br2', entity: rig };
      if (rig.showKMnO4 && Math.abs(wx - kmX) <= 20 && wy >= rig.y - 138 && wy <= rig.y + 4) return { kind: 'eth_dest_kmno4', entity: rig };
      if (!rig.nozzleAttached && Math.abs(wx - (rig.x + 54)) <= 36 && Math.abs(wy - (rig.y - 8)) <= 14) return { kind: 'eth_nozzle', entity: rig };
      if (rig.nozzleAttached && rig.destination === 'burn') {
        const tipX = rig.x + (rig.showKMnO4 ? 196 : 168), tipY = rig.y - 110;
        if (Math.hypot(wx - tipX, wy - tipY) <= 24) return { kind: 'eth_nozzle', entity: rig };
      }
    }
    for (let i = (st.acetyleneRigs || []).length - 1; i >= 0; i--) {
      const rig = st.acetyleneRigs[i];
      // 1. Red stopcock valve on dropping funnel
      if (Math.hypot(wx - rig.sepX, wy - rig.sepY) <= 17) return { kind: 'ac_valve', entity: rig };
      // 2. Top ground-glass stopper on dropping funnel (draggable like a reagent bottle cap!)
      const stX = rig.topStopperX !== undefined ? rig.topStopperX : rig.sepX;
      const stY = rig.topStopperY !== undefined ? rig.topStopperY : (rig.sepY - 77);
      if (Math.hypot(wx - stX, wy - stY) <= 18) return { kind: 'ac_stopper', entity: rig };
      // 3. Draggable right glass delivery leg & outlet tip (moves into/out of ANY test tube!)
      const outArchY = rig.washStopperY - 58;
      if (Math.hypot(wx - rig.outletX, wy - rig.outletY) <= 22) return { kind: 'ac_outlet', entity: rig };
      if (distToSegment(wx, wy, rig.outletX, Math.min(outArchY + 6, rig.outletY - 10), rig.outletX, rig.outletY) <= 14) return { kind: 'ac_outlet', entity: rig };
      // 4. Matte-black rubber sleeves #1 & #2 (disconnect/reconnect gas lines!)
      if (Math.hypot(wx - rig.sleeve1X, wy - rig.sleeve1Y) <= 18) return { kind: 'ac_sleeve1', entity: rig };
      if (Math.hypot(wx - rig.sleeve2X, wy - rig.sleeve2Y) <= 20) return { kind: 'ac_sleeve2', entity: rig };
      // 5. Removable 2-hole black rubber stopper on NaOH wash bottle (pull UP to pour NaOH directly in!)
      if (Math.abs(wx - rig.washStopperX) <= 26 && Math.abs(wy - (rig.washStopperY - 1)) <= 16) return { kind: 'ac_wash_stopper', entity: rig };
      // 6. Upper & Lower adjustable iron clamps (drag up/down & short/long!)
      const onUpperBoss = Math.abs(wx - rig.standX) <= 20 && Math.abs(wy - rig.upperClampY) <= 14;
      const onUpperArm = wx >= rig.standX - 18 && wx <= rig.standX + rig.upperArmLen - 16 && Math.abs(wy - rig.upperClampY) <= 11;
      if (onUpperBoss || onUpperArm) return { kind: 'ac_upper_clamp', entity: rig };
      const onLowerBoss = Math.abs(wx - rig.standX) <= 20 && Math.abs(wy - rig.lowerClampY) <= 14;
      const onLowerArm = wx >= rig.standX - 18 && wx <= rig.standX + rig.lowerArmLen - 14 && Math.abs(wy - rig.lowerClampY) <= 11;
      if (onLowerBoss || onLowerArm) return { kind: 'ac_lower_clamp', entity: rig };
      // 7. Scissor Lab Jack top lift platform & right knurled handwheel knob (drag up/down to raise/lower!)
      const jackTopY = rig.jackY - rig.jackH;
      const onJackTop = Math.abs(wx - rig.jackX) <= 45 && Math.abs(wy - jackTopY) <= 10;
      const onJackKnob = Math.hypot(wx - (rig.jackX + 44), wy - (rig.jackY - rig.jackH * 0.5)) <= 15;
      if (onJackTop || onJackKnob) return { kind: 'ac_jack_lift', entity: rig };
    }
    return null;
  }

  function hitTestBottle(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.bottles.length - 1; i >= 0; i--) {
      const b = st.bottles[i];
      if (b.state === 'paper') {
        if (wx >= b.x - b.w * 0.52 && wx <= b.x + b.w * 0.52 && wy >= b.y - b.h && wy <= b.y + 4) {
          if (wy < b.y - b.h * 0.42) return { kind: 'booklet_pull', entity: b };
          return { kind: 'bottle', entity: b };
        }
        continue;
      }
      let ux = wx, uy = wy;
      if (Math.abs(b.pourTilt || 0) > 0.01 && NS.Engine.getBottlePourGeom) {
        const g = NS.Engine.getBottlePourGeom(b);
        const loc = g.toLocal(wx, wy);
        ux = g.pivX + loc.lx;
        uy = g.pivY + loc.ly;
      }
      if (ux >= b.x - b.w * 0.56 && ux <= b.x + b.w * 0.56 && uy >= b.y - b.h - 2 && uy <= b.y + 8) {
        if (b.pourReady && b.isOpen && uy >= b.y - 38) return { kind: 'bottle_pour_bottom', entity: b };
        return { kind: 'bottle', entity: b };
      }
    }
    return null;
  }

  function hitTestSpiritLamp(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.spiritLamps.length - 1; i >= 0; i--) {
      const lm = st.spiritLamps[i];
      if (Math.abs(wx - lm.x) <= lm.w * 0.54 && wy >= lm.y - lm.h && wy <= lm.y + 4) return { kind: 'spirit_lamp', entity: lm };
    }
    return null;
  }

  function hitTestMatchbox(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.matchboxes.length - 1; i >= 0; i--) {
      const mb = st.matchboxes[i];
      if (Math.abs(wx - mb.x) <= mb.w * 0.55 && wy >= mb.y - mb.h - 2 && wy <= mb.y + 4) return { kind: 'matchbox', entity: mb };
    }
    return null;
  }

  function distToSegment(px, py, x1, y1, x2, y2) {
    const vx = x2 - x1, vy = y2 - y1;
    const lenSq = vx * vx + vy * vy;
    if (lenSq < 1e-4) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * vx + (py - y1) * vy) / lenSq));
    return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
  }

  function getDeliveryTubeGeom(dt) {
    const st = NS.Engine.state;
    const src = dt.sourceVesselUid ? st.vessels.find((v) => v.uid === dt.sourceVesselUid) : null;
    const dst = dt.targetVesselUid ? st.vessels.find((v) => v.uid === dt.targetVesselUid) : null;
    const ang = src ? NS.Engine.getTubeAngle(src) : 0;
    const sx = dt.x, sy = dt.y;
    const ox = dt.outletX, oy = dt.outletY;
    const dirX = Math.sin(ang), dirY = -Math.cos(ang);
    const exitX = sx + dirX * 14, exitY = sy + dirY * 14;
    const stemTopX = exitX + dirX * 22, stemTopY = exitY + dirY * 22;
    const dstMouthY = dst ? (dst.y - dst.bounds.h) : null;
    const archTopY = dstMouthY !== null
      ? Math.min(exitY - 30, dstMouthY - 28, oy - 26)
      : Math.min(exitY - 30, oy - 30);
    const midX = (stemTopX + ox) * 0.5;
    const c1x = stemTopX + dirX * 14;
    const bendY = Math.min(archTopY + 24, oy - 12);
    return { src, dst, ang, sx, sy, ox, oy, dirX, dirY, exitX, exitY, stemTopX, stemTopY, archTopY, midX, c1x, bendY };
  }

  function hitTestDeliveryTube(wx, wy) {
    const st = NS.Engine.state;
    for (let i = (st.deliveryTubes || []).length - 1; i >= 0; i--) {
      const dt = st.deliveryTubes[i];
      const g = getDeliveryTubeGeom(dt);
      // 1. Rubber stopper & left stem (detach / seal Tube 1)
      if (Math.hypot(wx - g.sx, wy - g.sy) <= 24) return { kind: 'delivery_stopper', entity: dt };
      if (distToSegment(wx, wy, g.sx, g.sy, g.stemTopX, g.stemTopY) <= 14) return { kind: 'delivery_stopper', entity: dt };
      // 2. Outlet tip & ENTIRE right vertical glass leg (slide smoothly out of / into Tube 2!)
      if (Math.hypot(wx - g.ox, wy - g.oy) <= 24) return { kind: 'delivery_outlet', entity: dt };
      if (distToSegment(wx, wy, g.ox, g.bendY, g.ox, g.oy) <= 16) return { kind: 'delivery_outlet', entity: dt };
      if (distToSegment(wx, wy, g.ox, g.archTopY, g.ox, g.bendY) <= 16) return { kind: 'delivery_outlet', entity: dt };
      // 3. Top curved glass arch bridge (move the entire delivery tube assembly together!)
      const evalQuad = (x0, y0, cx0, cy0, x1, y1, t) => {
        const mt = 1 - t;
        return { x: mt * mt * x0 + 2 * mt * t * cx0 + t * t * x1, y: mt * mt * y0 + 2 * mt * t * cy0 + t * t * y1 };
      };
      const samples = [];
      for (let k = 0; k <= 6; k++) samples.push(evalQuad(g.stemTopX, g.stemTopY, g.c1x, g.archTopY, g.midX, g.archTopY, k / 6));
      for (let k = 1; k <= 6; k++) samples.push(evalQuad(g.midX, g.archTopY, g.ox, g.archTopY, g.ox, g.bendY, k / 6));
      for (let k = 0; k < samples.length - 1; k++) {
        if (distToSegment(wx, wy, samples[k].x, samples[k].y, samples[k + 1].x, samples[k + 1].y) <= 16) {
          // If touching very close to right corner, let user adjust outlet directly; otherwise move whole assembly
          if (k >= samples.length - 3) return { kind: 'delivery_outlet', entity: dt };
          return { kind: 'delivery_body', entity: dt };
        }
      }
    }
    return null;
  }

  function hitTestIronStandTilt(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.ironStands.length - 1; i >= 0; i--) {
      const stand = st.ironStands[i];
      const knobX = stand.x + stand.armLength - 18;
      const knobY = stand.clampY - 12;
      if (Math.hypot(wx - knobX, wy - knobY) <= 14) return { kind: 'iron_stand_tilt', entity: stand };
    }
    return null;
  }

  function hitTestIronStandClamp(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.ironStands.length - 1; i >= 0; i--) {
      const stand = st.ironStands[i];
      if (wx >= stand.x - 24 && wx <= stand.x + stand.armLength + 18 && Math.abs(wy - stand.clampY) <= 18) return { kind: 'iron_stand_clamp', entity: stand };
    }
    return null;
  }

  function hitTestVessel(wx, wy) {
    const st = NS.Engine.state;
    // Test tubes FIRST so tubes sitting inside a 250 mL beaker can be picked up cleanly!
    for (let i = st.vessels.length - 1; i >= 0; i--) {
      const v = st.vessels[i];
      if (v.kind === 'tube') {
        if (v.clampedBy) continue;
        const ang = NS.Engine.getTubeAngle(v);
        if (Math.abs(ang) > 0.02) {
          const pv = NS.Engine.getVesselPivot(v);
          const dx = wx - pv.px, dy = wy - pv.py;
          const cos = Math.cos(-ang), sin = Math.sin(-ang);
          const lx = dx * cos - dy * sin, ly = dx * sin + dy * cos;
          if (Math.abs(lx) <= v.bounds.w * 0.72 && ly >= -pv.dTop - 6 && ly <= pv.dBot + 6) return { kind: 'vessel', entity: v };
        } else if (Math.abs(wx - v.x) <= v.bounds.w * 0.65 && wy >= v.y - v.bounds.h - 4 && wy <= v.y + 6) {
          return { kind: 'vessel', entity: v };
        }
      }
    }
    for (let i = st.vessels.length - 1; i >= 0; i--) {
      const v = st.vessels[i];
      if (v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder') {
        let ux = wx, uy = wy;
        if (Math.abs(v.pourTilt || 0) > 0.01 && NS.Engine.getBeakerPourGeom) {
          const g = NS.Engine.getBeakerPourGeom(v);
          const loc = g.toLocal(wx, wy);
          ux = g.pivX + loc.lx;
          uy = g.pivY + loc.ly;
        }
        if (Math.abs(ux - v.x) <= v.bounds.w * 0.56 && uy >= v.y - v.bounds.h - 4 && uy <= v.y + 8) {
          if (v.pourReady && uy >= v.y - 40) return { kind: 'vessel_pour_bottom', entity: v };
          return { kind: 'vessel', entity: v };
        }
      } else if (v.kind === 'watch_glass') {
        if (Math.abs(wx - v.x) <= v.bounds.w * 0.52 && wy >= v.y - 20 && wy <= v.y + 8) return { kind: 'vessel', entity: v };
      }
    }
    return null;
  }

  function hitTestNewApparatus(wx, wy) {
    const st = NS.Engine.state;
    for (let i = (st.butaneLighters || []).length - 1; i >= 0; i--) {
      const bl = st.butaneLighters[i];
      if (Math.abs(wx - bl.x) <= bl.w * 0.54 && wy >= bl.y - bl.h - 6 && wy <= bl.y + 8) return { kind: 'butane_lighter', entity: bl };
    }
    for (let i = (st.uvLamps || []).length - 1; i >= 0; i--) {
      const uv = st.uvLamps[i];
      if (Math.abs(wx - uv.x) <= uv.w * 0.54 && wy >= uv.y - uv.h - 4 && wy <= uv.y + 6) return { kind: 'uv_lamp', entity: uv };
    }
    for (let i = (st.stopwatches || []).length - 1; i >= 0; i--) {
      const sw = st.stopwatches[i];
      if (Math.abs(wx - sw.x) <= sw.w * 0.54 && wy >= sw.y - sw.h - 4 && wy <= sw.y + 6) return { kind: 'stopwatch', entity: sw };
    }
    for (let i = (st.calorimeters || []).length - 1; i >= 0; i--) {
      const cal = st.calorimeters[i];
      if (Math.abs(wx - cal.x) <= cal.w * 0.54 && wy >= cal.y - cal.h - 14 && wy <= cal.y + 6) return { kind: 'calorimeter', entity: cal };
    }
    for (let i = (st.burettes || []).length - 1; i >= 0; i--) {
      const bur = st.burettes[i];
      if (wx >= bur.x - 58 && wx <= bur.x + 56 && wy >= bur.y - bur.h && wy <= bur.y + 8) return { kind: 'burette', entity: bur };
    }
    for (let i = (st.sepFunnels || []).length - 1; i >= 0; i--) {
      const sf = st.sepFunnels[i];
      if (wx >= sf.x - 58 && wx <= sf.x + 56 && wy >= sf.y - sf.h && wy <= sf.y + 8) return { kind: 'sep_funnel', entity: sf };
    }
    for (let i = (st.tripods || []).length - 1; i >= 0; i--) {
      const tr = st.tripods[i];
      if (Math.abs(wx - tr.x) <= tr.w * 0.54 && wy >= tr.y - tr.h - 8 && wy <= tr.y + 6) return { kind: 'tripod', entity: tr };
    }
    return null;
  }

  function hitTestDish(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.dishes.length - 1; i >= 0; i--) {
      const d = st.dishes[i];
      if (Math.abs(wx - d.x) <= d.w * 0.52 && wy >= d.y - d.h - 4 && wy <= d.y + 6) return { kind: 'dish', entity: d };
    }
    return null;
  }

  function hitTestGasJar(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.gasJars.length - 1; i >= 0; i--) {
      const gj = st.gasJars[i];
      if (Math.abs(wx - gj.x) <= gj.w * 0.52 && wy >= gj.y - gj.h && wy <= gj.y + 6) return { kind: 'gas_jar', entity: gj };
    }
    return null;
  }

  function hitTestElectrolysisBody(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.electrolysisUnits.length - 1; i >= 0; i--) {
      const el = st.electrolysisUnits[i];
      if (wx >= el.x - 140 && wx <= el.x + 150 && wy >= el.y - el.h && wy <= el.y + 8) return { kind: 'electrolysis', entity: el };
    }
    for (let i = st.lemonCells.length - 1; i >= 0; i--) {
      const lc = st.lemonCells[i];
      if (wx >= lc.x - 100 && wx <= lc.x + 135 && wy >= lc.y - 110 && wy <= lc.y + 8) return { kind: 'lemon_cell', entity: lc };
    }
    for (let i = st.ethyleneRigs.length - 1; i >= 0; i--) {
      const rig = st.ethyleneRigs[i];
      if (wx >= rig.x - 216 && wx <= rig.x + 210 && wy >= rig.y - 240 && wy <= rig.y + 8) return { kind: 'ethylene_rig', entity: rig };
    }
    for (let i = (st.acetyleneRigs || []).length - 1; i >= 0; i--) {
      const rig = st.acetyleneRigs[i];
      // Detachable Pear Separatory Funnel body
      if (Math.abs(wx - rig.sepX) <= 27 && wy >= rig.sepY - 76 && wy <= rig.sepY + 12) return { kind: 'ac_sep_body', entity: rig };
      // Detachable Round-Bottom Wurtz Flask bulb & neck
      if (Math.hypot(wx - rig.flaskX, wy - (rig.flaskY - rig.flaskR)) <= rig.flaskR + 2) return { kind: 'ac_flask_body', entity: rig };
      if (Math.abs(wx - rig.flaskX) <= 16 && wy >= rig.flaskY - 156 && wy <= rig.flaskY - 86) return { kind: 'ac_flask_body', entity: rig };
      // Detachable Cylindrical NaOH Gas Washing Bottle body
      if (Math.abs(wx - rig.washX) <= rig.washW * 0.54 && wy >= rig.washY - rig.washH && wy <= rig.washY + 4) return { kind: 'ac_wash_body', entity: rig };
      // Detachable Scissor Lab Jack base & body
      if (Math.abs(wx - rig.jackX) <= 44 && wy >= rig.jackY - rig.jackH + 8 && wy <= rig.jackY + 6) return { kind: 'ac_jack_body', entity: rig };
      // Tall Retort Stand base & steel rod
      const onStandBase = wx >= rig.standX - 28 && wx <= rig.standX + 142 && wy >= rig.standY - 12 && wy <= rig.standY + 6;
      const onStandRod = Math.abs(wx - rig.standX) <= 12 && wy >= rig.standY - rig.rodH - 6 && wy <= rig.standY + 4;
      if (onStandBase || onStandRod) return { kind: 'ac_stand', entity: rig };
    }
    return null;
  }

  function hitTestScale(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.instruments.length - 1; i >= 0; i--) {
      const ins = st.instruments[i];
      if (ins.type === 'scale' && Math.abs(wx - ins.x) <= ins.w * 0.54 && wy >= ins.y - ins.h - 4 && wy <= ins.y + 6) return { kind: 'instrument', entity: ins };
    }
    return null;
  }

  function hitTestTubeRack(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.racks.length - 1; i >= 0; i--) {
      const rk = st.racks[i];
      if (Math.abs(wx - rk.x) <= rk.w * 0.55 && wy >= rk.y - rk.h && wy <= rk.y + 6) return { kind: 'rack', entity: rk };
    }
    return null;
  }

  function hitTestIronStandBody(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.ironStands.length - 1; i >= 0; i--) {
      const stand = st.ironStands[i];
      const onBase = wx >= stand.x - 36 && wx <= stand.x + stand.baseW - 18 && wy >= stand.y - 24 && wy <= stand.y + 8;
      const onRod = Math.abs(wx - stand.x) <= 14 && wy >= stand.y - stand.rodH - 6 && wy <= stand.y;
      if (onBase || onRod) return { kind: 'iron_stand', entity: stand };
    }
    return null;
  }

  function hitTestWaterBath(wx, wy) {
    const st = NS.Engine.state;
    for (let i = st.waterBaths.length - 1; i >= 0; i--) {
      const wb = st.waterBaths[i];
      if (Math.abs(wx - wb.x) <= wb.w * 0.54 && wy >= wb.y - wb.h - 4 && wy <= wb.y + 8) return { kind: 'water_bath', entity: wb };
    }
    return null;
  }

  function hitTest(wx, wy) {
    return (
      hitTestMatchstick(wx, wy) ||
      hitTestDropperBulb(wx, wy) ||
      hitTestPourHandles(wx, wy) ||
      hitTestInteractiveControls(wx, wy) ||
      hitTestToolItem(wx, wy) ||
      hitTestDeliveryTube(wx, wy) ||
      hitTestPaperStrip(wx, wy) ||
      hitTestBottleCap(wx, wy) ||
      hitTestLampCap(wx, wy) ||
      hitTestGasJarLid(wx, wy) ||
      hitTestIronStandTilt(wx, wy) ||
      hitTestBottle(wx, wy) ||
      hitTestSpiritLamp(wx, wy) ||
      hitTestMatchbox(wx, wy) ||
      hitTestIronStandClamp(wx, wy) ||
      hitTestVessel(wx, wy) ||
      hitTestDish(wx, wy) ||
      hitTestGasJar(wx, wy) ||
      hitTestNewApparatus(wx, wy) ||
      hitTestElectrolysisBody(wx, wy) ||
      hitTestScale(wx, wy) ||
      hitTestTubeRack(wx, wy) ||
      hitTestIronStandBody(wx, wy) ||
      hitTestWaterBath(wx, wy) ||
      null
    );
  }

  function isLightTheme() {
    return !!(NS.Engine && NS.Engine.state && NS.Engine.state.theme === 'light');
  }

  function glassStrokeCol(alpha) {
    return isLightTheme()
      ? `rgba(22, 54, 92, ${Math.min(0.98, alpha * 1.12)})`
      : `rgba(224, 242, 255, ${alpha})`;
  }

  function createGlassBodyGrad(c, x0, x1) {
    const g = c.createLinearGradient(x0, 0, x1, 0);
    if (isLightTheme()) {
      g.addColorStop(0, 'rgba(64, 112, 164, 0.28)');
      g.addColorStop(0.22, 'rgba(255, 255, 255, 0.42)');
      g.addColorStop(0.55, 'rgba(186, 214, 240, 0.14)');
      g.addColorStop(0.82, 'rgba(120, 164, 210, 0.16)');
      g.addColorStop(1, 'rgba(56, 102, 152, 0.28)');
    } else {
      g.addColorStop(0, 'rgba(215,238,255,0.34)');
      g.addColorStop(0.22, 'rgba(255,255,255,0.08)');
      g.addColorStop(0.78, 'rgba(255,255,255,0.04)');
      g.addColorStop(1, 'rgba(210,234,252,0.30)');
    }
    return g;
  }

  function createClearLiquidGrad(c, x0, x1) {
    const g = c.createLinearGradient(x0, 0, x1, 0);
    if (isLightTheme()) {
      g.addColorStop(0, 'rgba(38, 124, 198, 0.36)');
      g.addColorStop(0.24, 'rgba(98, 178, 232, 0.22)');
      g.addColorStop(0.55, 'rgba(166, 216, 248, 0.16)');
      g.addColorStop(0.80, 'rgba(84, 168, 226, 0.24)');
      g.addColorStop(1, 'rgba(34, 116, 188, 0.36)');
    } else {
      g.addColorStop(0, 'rgba(148, 212, 248, 0.30)');
      g.addColorStop(0.24, 'rgba(206, 236, 252, 0.12)');
      g.addColorStop(0.55, 'rgba(232, 248, 255, 0.06)');
      g.addColorStop(0.80, 'rgba(186, 228, 250, 0.15)');
      g.addColorStop(1, 'rgba(138, 204, 244, 0.28)');
    }
    return g;
  }

  // =========================================================================
  // MAIN RENDER LOOP (STRICT 2.5D DEPTH ORDER)
  // =========================================================================

  function render() {
    if (!canvas || !ctx || !NS.Engine) return;
    syncCanvasSize();
    const st = NS.Engine.state;
    const w = st.benchDims.width, h = st.benchDims.height;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const screenFloorY = worldToScreen(0, NS.Engine.getFloorY()).y;
    drawBenchEnvironment(ctx, w, h, screenFloorY);

    const cam = st.camera || { zoom: 1, panX: 0, panY: 0 };
    ctx.translate(cam.panX, cam.panY);
    ctx.scale(cam.zoom, cam.zoom);

    drawPuddlesAndShards(ctx, st);
    st.waterBaths.forEach((wb) => drawWaterBathBack(ctx, wb));
    st.instruments.forEach((ins) => { if (ins.type === 'scale') drawScale(ctx, ins); });
    (st.tripods || []).forEach((tr) => drawTripod(ctx, tr));
    (st.burettes || []).forEach((bur) => drawBurette(ctx, bur));
    (st.sepFunnels || []).forEach((sf) => drawSepFunnel(ctx, sf));
    (st.calorimeters || []).forEach((cal) => drawCalorimeter(ctx, cal));
    (st.stopwatches || []).forEach((sw) => drawStopwatch(ctx, sw));
    (st.uvLamps || []).forEach((uv) => drawUVLamp(ctx, uv));
    st.ironStands.forEach((stand) => drawIronStandBack(ctx, stand));
    st.racks.forEach((rk) => drawTubeRackBack(ctx, rk));
    const isActivePourBeaker = (v) => !!(
      v && (v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder')
      && (Math.abs(v.pourTilt || 0) > 0.01 || v.pourReady || v.pourTargetAcetyleneUid || v.pourTargetUid || (st.dragTarget && st.dragTarget.uid === v.uid))
    );
    st.vessels.forEach((v) => { if ((v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder') && !isActivePourBeaker(v)) drawBeakerBack(ctx, v); });
    st.vessels.forEach((v) => { if (v.kind === 'tube' && (v.inRack || v.inBeakerUid)) drawTestTube(ctx, v); });
    st.racks.forEach((rk) => drawTubeRackFront(ctx, rk));
    st.vessels.forEach((v) => { if ((v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder') && !isActivePourBeaker(v)) drawBeakerFront(ctx, v); });
    st.vessels.forEach((v) => {
      if (v.kind === 'tube' && !v.inRack && !v.inBeakerUid && !v.clampedBy) drawTestTube(ctx, v);
      if (v.kind === 'watch_glass') drawWatchGlass(ctx, v);
    });
    st.dishes.forEach((d) => drawDish(ctx, d));
    st.paperStrips.forEach((ps) => drawPaperStrip(ctx, ps));
    st.ironStands.forEach((stand) => drawIronStandFrontJaws(ctx, stand));
    (st.deliveryTubes || []).forEach((dt) => drawDeliveryTube(ctx, dt));
    st.electrolysisUnits.forEach((el) => drawElectrolysisUnit(ctx, el));
    st.lemonCells.forEach((lc) => drawLemonCell(ctx, lc));
    st.ethyleneRigs.forEach((rig) => drawEthyleneRig(ctx, rig));
    (st.acetyleneRigs || []).forEach((rig) => drawAcetyleneRig(ctx, rig));
    st.gasJars.forEach((gj) => drawGasJar(ctx, gj));
    (st.accessories || []).forEach((ac) => { if (ac.type === 'glass_funnel') drawAccessory(ctx, ac); });
    st.vessels.forEach((v) => { if (isActivePourBeaker(v)) { drawBeakerBack(ctx, v); drawBeakerFront(ctx, v); } });
    st.bottles.forEach((b) => drawBottle(ctx, b));
    drawDetachedAcetyleneStoppers(ctx, st);
    drawActivePourStreams(ctx, st);
    st.spiritLamps.forEach((lm) => drawSpiritLamp(ctx, lm));
    (st.butaneLighters || []).forEach((bl) => drawButaneLighter(ctx, bl));
    st.matchboxes.forEach((mb) => drawMatchbox(ctx, mb));
    st.vessels.forEach((v) => { if (v.kind === 'tube' && v.clampedBy) drawWoodenClampedTube(ctx, v); });
    st.waterBaths.forEach((wb) => drawWaterBathFront(ctx, wb, st.vessels));
    drawParticles(ctx, st);

    (st.accessories || []).forEach((ac) => { if (ac.type !== 'glass_funnel') drawAccessory(ctx, ac); });

    st.tools.forEach((tl) => {
      if (tl.type === 'dropper') drawDropper(ctx, tl);
      else if (tl.type === 'pipette') drawPipette(ctx, tl);
      else if (tl.type === 'spatula') drawSpatula(ctx, tl);
      else if (tl.type === 'forceps') drawForceps(ctx, tl);
      else if (tl.type === 'stir_rod') drawStirRod(ctx, tl);
      else if (tl.type === 'wooden_clamp' && !tl.clampedVesselUid) drawFreeWoodenClamp(ctx, tl);
    });
    st.instruments.forEach((ins) => {
      if (ins.type === 'ph_meter') drawPHMeter(ctx, ins);
      else if (ins.type === 'conductivity') drawConductivityTester(ctx, ins);
      else if (ins.type === 'magnet') drawMagnet(ctx, ins);
    });
    st.ironWires.forEach((iw) => drawIronWire(ctx, iw));
    st.ptWires.forEach((pw) => drawPtWire(ctx, pw));
    st.splints.forEach((sp) => drawSplint(ctx, sp));
    st.matchsticks.forEach((ms) => drawMatchstick(ctx, ms));

    ctx.restore();
  }

  // =========================================================================
  // DRAWING ROUTINES
  // =========================================================================

  function drawBenchEnvironment(c, w, h, floorY) {
    const light = isLightTheme();
    const showGrid = !NS.Engine || NS.Engine.state.showGrid !== false;
    const bgGrad = c.createRadialGradient(w * 0.5, h * 0.34, 40, w * 0.5, h * 0.45, Math.max(w, h) * 0.85);
    if (light) {
      bgGrad.addColorStop(0, '#eef3f8');
      bgGrad.addColorStop(0.58, '#e3ebf4');
      bgGrad.addColorStop(1, '#d2dde9');
    } else {
      bgGrad.addColorStop(0, '#1d2735');
      bgGrad.addColorStop(0.55, '#121a24');
      bgGrad.addColorStop(1, '#090e15');
    }
    c.fillStyle = bgGrad; c.fillRect(0, 0, w, h);

    if (showGrid) {
      c.save();
      c.strokeStyle = light ? 'rgba(30, 58, 95, 0.08)' : 'rgba(148, 175, 208, 0.035)'; c.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 48) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, floorY - 34); c.stroke(); }
      for (let gy = 0; gy < floorY - 34; gy += 48) { c.beginPath(); c.moveTo(0, gy); c.lineTo(w, gy); c.stroke(); }
      c.restore();
    }

    const horizonY = floorY - 36;
    const tableGrad = c.createLinearGradient(0, horizonY, 0, h);
    if (light) {
      tableGrad.addColorStop(0, '#cbd6e4'); tableGrad.addColorStop(0.18, '#becad9');
      tableGrad.addColorStop(0.82, '#aebccf'); tableGrad.addColorStop(1, '#9fb0c6');
    } else {
      tableGrad.addColorStop(0, '#1c2633'); tableGrad.addColorStop(0.18, '#141d28');
      tableGrad.addColorStop(0.82, '#0d141d'); tableGrad.addColorStop(1, '#080d14');
    }
    c.fillStyle = tableGrad; c.fillRect(0, horizonY, w, h - horizonY);

    const lipGrad = c.createLinearGradient(0, horizonY - 1, 0, horizonY + 3);
    lipGrad.addColorStop(0, light ? 'rgba(30, 58, 95, 0.34)' : 'rgba(180, 212, 245, 0.22)');
    lipGrad.addColorStop(1, 'rgba(180, 212, 245, 0)');
    c.fillStyle = lipGrad; c.fillRect(0, horizonY, w, 3);
  }

  function drawShadowEllipse(c, x, y, rx, ry, alpha) {
    c.save();
    const g = c.createRadialGradient(x, y, rx * 0.1, x, y, rx);
    g.addColorStop(0, `rgba(0,0,0,${alpha || 0.42})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawPuddlesAndShards(c, st) {
    st.puddles.forEach((pd) => {
      pd.r = Math.min(pd.maxR, pd.r + 0.35);
      c.save(); c.fillStyle = pd.color; c.beginPath(); c.ellipse(pd.x, pd.y + 2, pd.r, pd.r * 0.22, 0, 0, Math.PI * 2); c.fill(); c.restore();
    });
    st.shards.forEach((sh) => {
      c.save(); c.translate(sh.x, sh.y); c.rotate(sh.rot); c.fillStyle = 'rgba(225,242,255,0.72)';
      c.beginPath(); c.moveTo(-sh.size, 0); c.lineTo(0, -sh.size * 0.7); c.lineTo(sh.size, sh.size * 0.3); c.closePath(); c.fill(); c.restore();
    });
  }

  // -------------------- WATER BATHS (HOT 72C / COLD 25C / ICE 0C) --------------------

  function drawWaterBathBack(c, wb) {
    const left = wb.x - wb.w * 0.5, top = wb.y - wb.h, waterTopY = wb.y - wb.h * 0.72;
    drawShadowEllipse(c, wb.x, wb.y + 4, wb.w * 0.56, 13, 0.48);

    c.save();
    // Subtle translucent glass body fill bounded cleanly by top rim ellipse (NO flat horizontal cut line!)
    c.fillStyle = 'rgba(186, 218, 242, 0.07)';
    c.beginPath();
    c.ellipse(wb.x, top + 3, wb.w * 0.5 - 1.5, 7.2, 0, Math.PI, Math.PI * 2);
    c.lineTo(left + wb.w - 1.5, wb.y - 10);
    c.quadraticCurveTo(left + wb.w - 1.5, wb.y, left + wb.w - 11, wb.y);
    c.lineTo(left + 11, wb.y);
    c.quadraticCurveTo(left + 1.5, wb.y, left + 1.5, wb.y - 10);
    c.closePath();
    c.fill();
    // Delicate back glass rim arc
    c.strokeStyle = glassStrokeCol(0.45); c.lineWidth = 1.4;
    c.beginPath(); c.ellipse(wb.x, top + 3, wb.w * 0.5 - 1.0, 7.2, 0, Math.PI, Math.PI * 2); c.stroke();

    const wGrad = c.createLinearGradient(0, waterTopY, 0, wb.y - 4);
    if (wb.pinkIntensity > 0.02) {
      const p = wb.pinkIntensity;
      wGrad.addColorStop(0, `rgba(${Math.round(238 * p + 175 * (1 - p))}, ${Math.round(74 * p + 224 * (1 - p))}, ${Math.round(166 * p + 245 * (1 - p))}, ${0.34 + 0.28 * p})`);
      wGrad.addColorStop(1, `rgba(${Math.round(215 * p + 125 * (1 - p))}, ${Math.round(45 * p + 195 * (1 - p))}, ${Math.round(140 * p + 230 * (1 - p))}, ${0.42 + 0.30 * p})`);
    } else if (wb.mode === 'ice') {
      wGrad.addColorStop(0, 'rgba(186, 234, 255, 0.28)'); wGrad.addColorStop(1, 'rgba(125, 206, 246, 0.36)');
    } else {
      wGrad.addColorStop(0, 'rgba(176, 226, 248, 0.22)'); wGrad.addColorStop(1, 'rgba(116, 188, 224, 0.32)');
    }
    c.fillStyle = wGrad;
    c.beginPath(); c.roundRect(left + 4, waterTopY, wb.w - 8, wb.y - waterTopY - 4, [2, 2, 7, 7]); c.fill();
    c.fillStyle = wb.pinkIntensity > 0.05 ? `rgba(255,192,228,${0.28 * wb.pinkIntensity + 0.14})` : 'rgba(218,244,255,0.22)';
    c.beginPath(); c.ellipse(wb.x, waterTopY, wb.w * 0.48, 7, 0, 0, Math.PI * 2); c.fill();

    // Floating bobbing Archimedes ice cubes for 0°C Ice Bath!
    if (wb.mode === 'ice') {
      const tIce = (NS.Engine && NS.Engine.state.time) || 0;
      [-58, -18, 22, 54].forEach((dx, idx) => {
        c.save();
        const bob = Math.sin(tIce * 1.8 + idx * 1.6) * 2.2;
        const tilt = Math.sin(tIce * 1.2 + idx * 2.1) * 0.10 + (idx - 1.5) * 0.12;
        c.translate(wb.x + dx + Math.cos(tIce * 0.7 + idx) * 2.5, waterTopY + 3.5 + bob);
        c.rotate(tilt);
        const icG = c.createLinearGradient(-11, -8, 11, 8);
        icG.addColorStop(0, 'rgba(242, 252, 255, 0.78)');
        icG.addColorStop(0.55, 'rgba(204, 238, 255, 0.56)');
        icG.addColorStop(1, 'rgba(148, 212, 248, 0.66)');
        c.fillStyle = icG;
        c.strokeStyle = isLightTheme() ? 'rgba(30, 82, 134, 0.58)' : 'rgba(255, 255, 255, 0.88)';
        c.lineWidth = 1.1;
        c.beginPath(); c.roundRect(-11, -7, 22, 14, 3.5); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.62)'; c.lineWidth = 0.9;
        c.beginPath(); c.moveTo(-6, -3.5); c.lineTo(4, 2.5); c.stroke();
        c.restore();
      });
    }

    // Thermometer for Hot (72°C) and Ice (0°C) water baths
    if (wb.mode === 'hot' || wb.mode === 'ice') {
      const tx = wb.x + wb.w * 0.36;
      c.save();
      if (isLightTheme()) {
        c.strokeStyle = 'rgba(30, 58, 95, 0.65)'; c.lineWidth = 5.6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(tx, top - 24); c.lineTo(tx, wb.y - 16); c.stroke();
      }
      c.strokeStyle = isLightTheme() ? 'rgba(241,248,255,0.95)' : 'rgba(230,244,255,0.72)'; c.lineWidth = 4.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(tx, top - 24); c.lineTo(tx, wb.y - 16); c.stroke();
      c.strokeStyle = wb.mode === 'hot' ? '#ef4444' : '#38bdf8'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(tx, wb.y - 16); c.lineTo(tx, wb.mode === 'hot' ? top - 6 : top + 40); c.stroke();
      c.fillStyle = wb.mode === 'hot' ? '#ef4444' : '#38bdf8';
      c.beginPath(); c.arc(tx, wb.y - 14, 3.6, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(10,22,36,0.88)'; c.strokeStyle = 'rgba(148,210,238,0.5)'; c.lineWidth = 1;
      c.beginPath(); c.roundRect(tx - 18, top - 44, 36, 17, 6); c.fill(); c.stroke();
      c.fillStyle = wb.mode === 'hot' ? '#fca5a5' : '#7dd3fc';
      c.font = '700 10px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(`${Math.round(wb.temp)}°C`, tx, top - 35.5);
      c.restore();
    }
    c.restore();
  }

  function drawWaterBathFront(c, wb, vessels) {
    const left = wb.x - wb.w * 0.5, top = wb.y - wb.h, waterTopY = wb.y - wb.h * 0.72;
    c.save();
    vessels.forEach((v) => {
      if (v.kind !== 'tube' || v.inWaterBathUid !== wb.uid) return;
      c.fillStyle = 'rgba(6,18,30,0.44)'; c.beginPath(); c.ellipse(v.x, wb.y - 4.5, 13, 3.2, 0, 0, Math.PI * 2); c.fill();
      if (v.y > waterTopY + 4) {
        c.fillStyle = wb.pinkIntensity > 0.05 ? `rgba(236,72,153,${0.18 + 0.22 * wb.pinkIntensity})` : 'rgba(148,212,240,0.22)';
        c.fillRect(v.x - v.bounds.w * 0.52, waterTopY, v.bounds.w * 1.04, Math.max(0, v.y - waterTopY));
        c.strokeStyle = 'rgba(255,255,255,0.88)'; c.lineWidth = 1.6;
        c.beginPath(); c.ellipse(v.x, waterTopY + 1, v.bounds.w * 0.56, 3.2, 0, 0, Math.PI); c.stroke();
        c.strokeStyle = 'rgba(220,245,255,0.34)'; c.lineWidth = 1;
        c.beginPath(); c.ellipse(v.x, waterTopY + 1, v.bounds.w * 0.92, 4.6, 0, 0, Math.PI); c.stroke();
      }
    });

    wb.naPieces.forEach((na) => {
      const tNow = (NS.Engine && NS.Engine.state.time) || 0;
      const py = waterTopY + (na.yOff || 0);
      // 2D curved darting wake trail & localized pink phenolphthalein ribbon!
      if (na.wake && na.wake.length > 1) {
        for (let wi = 1; wi < na.wake.length; wi++) {
          const p0 = na.wake[wi - 1], p1 = na.wake[wi];
          const frac = wi / na.wake.length;
          if (wb.hasPhenolphthalein) {
            c.strokeStyle = `rgba(244, 63, 148, ${frac * 0.56})`;
            c.lineWidth = 3 + frac * 6; c.lineCap = 'round';
            c.beginPath(); c.moveTo(p0.x, waterTopY + (p0.yOff || 0) + 1); c.lineTo(p1.x, waterTopY + (p1.yOff || 0) + 1); c.stroke();
          }
          c.strokeStyle = `rgba(255, 255, 255, ${frac * 0.42})`;
          c.lineWidth = 1.2 + frac * 1.6;
          c.beginPath(); c.moveTo(p0.x, waterTopY + (p0.yOff || 0)); c.lineTo(p1.x, waterTopY + (p1.yOff || 0)); c.stroke();
        }
      }
      if (wb.hasPhenolphthalein) {
        const pg = c.createRadialGradient(na.x, py + 3, 2, na.x, py + 4, 30);
        pg.addColorStop(0, 'rgba(244,63,148,0.75)'); pg.addColorStop(0.5, 'rgba(236,72,153,0.34)'); pg.addColorStop(1, 'rgba(244,63,148,0)');
        c.fillStyle = pg; c.beginPath(); c.ellipse(na.x, py + 3, 30, 11, 0, 0, Math.PI * 2); c.fill();
      }
      // Sizzling translucent H2 vapor mist around reacting metal
      const mistG = c.createRadialGradient(na.x, py - 4, 1, na.x, py - 6, 15);
      mistG.addColorStop(0, 'rgba(240,248,255,0.42)'); mistG.addColorStop(1, 'rgba(240,248,255,0)');
      c.fillStyle = mistG; c.beginPath(); c.arc(na.x, py - 5, 15, 0, Math.PI * 2); c.fill();

      if (na.metal === 'K') {
        const flick = Math.sin(tNow * 24 + na.x) * 2.5;
        const kg = c.createRadialGradient(na.x, py - 8, 1, na.x, py - 8, 22);
        kg.addColorStop(0, 'rgba(255,244,255,0.96)'); kg.addColorStop(0.42, 'rgba(217,70,239,0.74)'); kg.addColorStop(1, 'rgba(192,38,211,0)');
        c.fillStyle = kg; c.beginPath(); c.arc(na.x, py - 8, 22, 0, Math.PI * 2); c.fill();
        c.fillStyle = 'rgba(232,121,249,0.85)';
        c.beginPath(); c.moveTo(na.x - 5, py - 2); c.quadraticCurveTo(na.x - 6, py - 14, na.x + flick, py - 24);
        c.quadraticCurveTo(na.x + 6, py - 14, na.x + 5, py - 2); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,250,255,0.92)';
        c.beginPath(); c.moveTo(na.x - 2.4, py - 2); c.quadraticCurveTo(na.x - 2, py - 10, na.x + flick * 0.5, py - 15);
        c.quadraticCurveTo(na.x + 2, py - 10, na.x + 2.4, py - 2); c.closePath(); c.fill();
      }
      const ng = c.createRadialGradient(na.x - 1.8, py - 2.4, 0.8, na.x, py, na.r + 0.6);
      ng.addColorStop(0, '#ffffff'); ng.addColorStop(0.45, '#e2e8f0'); ng.addColorStop(0.85, '#94a3b8'); ng.addColorStop(1, '#475569');
      c.fillStyle = ng;
      if (na.metal === 'Li') {
        drawIrregularPoly(c, na.x, py - 1, na.r * 1.15, 73, 5, 1.25, 0.72); c.fill();
      } else {
        c.beginPath(); c.arc(na.x, py - 1, na.r, 0, Math.PI * 2); c.fill();
      }
      c.strokeStyle = 'rgba(255,255,255,0.72)'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(na.x, py + 1, na.r + 6, 3.2, 0, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 0.8;
      c.beginPath(); c.ellipse(na.x, py + 1.5, na.r + 12, 5.2, 0, 0, Math.PI * 2); c.stroke();
    });

    wb.bubbles.forEach((bb) => { c.strokeStyle = isLightTheme() ? 'rgba(24, 72, 120, 0.65)' : 'rgba(255,255,255,0.8)'; c.lineWidth = 0.9; c.beginPath(); c.arc(bb.x, bb.y, bb.r, 0, Math.PI * 2); c.stroke(); });

    // Open-top glass walls & rounded base (NO horizontal line cutting through the mouth!)
    c.strokeStyle = glassStrokeCol(0.76); c.lineWidth = 2.1; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(left + 1.4, top + 3.5);
    c.lineTo(left + 1.4, wb.y - 10);
    c.quadraticCurveTo(left + 1.4, wb.y - 0.8, left + 11, wb.y - 0.8);
    c.lineTo(left + wb.w - 11, wb.y - 0.8);
    c.quadraticCurveTo(left + wb.w - 1.4, wb.y - 0.8, left + wb.w - 1.4, wb.y - 10);
    c.lineTo(left + wb.w - 1.4, top + 3.5);
    c.stroke();
    // Subtle inner glass base thickness sheen
    c.strokeStyle = glassStrokeCol(0.42); c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(left + 12, wb.y - 3.2); c.lineTo(left + wb.w - 12, wb.y - 3.2); c.stroke();

    c.fillStyle = glassStrokeCol(0.68); c.strokeStyle = glassStrokeCol(0.62); c.lineWidth = 1; c.font = '600 8.5px system-ui, sans-serif'; c.textAlign = 'left';
    [{ l: '600', y: top + 22 }, { l: '400', y: top + 46 }, { l: '200', y: top + 70 }].forEach((m) => {
      c.beginPath(); c.moveTo(left + 12, m.y); c.lineTo(left + 23, m.y); c.stroke(); c.fillText(m.l, left + 26, m.y + 3);
    });

    const gl = c.createLinearGradient(left + 10, top, left + 36, top);
    gl.addColorStop(0, 'rgba(255,255,255,0)'); gl.addColorStop(0.45, 'rgba(255,255,255,0.16)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = gl; c.fillRect(left + 10, top + 9, 26, wb.h - 17);
    // Refined flared rolled glass front rim (smooth soft glass thickness + crisp specular lip)
    c.strokeStyle = 'rgba(196, 230, 252, 0.36)'; c.lineWidth = 3.2;
    c.beginPath(); c.ellipse(wb.x, top + 3.2, wb.w * 0.5, 7.2, 0, 0.02 * Math.PI, 0.98 * Math.PI); c.stroke();
    c.strokeStyle = 'rgba(244, 252, 255, 0.86)'; c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(wb.x, top + 3, wb.w * 0.5, 7.2, 0, 0, Math.PI); c.stroke();
    c.strokeStyle = 'rgba(255, 255, 255, 0.95)'; c.lineWidth = 1.15;
    c.beginPath(); c.ellipse(wb.x, top + 2.8, wb.w * 0.48, 6.6, 0, Math.PI * 0.62, Math.PI * 0.88); c.stroke();

    wb.steam.forEach((s) => {
      const a = Math.max(0, s.life / s.maxLife) * 0.17;
      const sg = c.createRadialGradient(s.x, s.y, 1, s.x, s.y, s.r);
      sg.addColorStop(0, `rgba(240,248,255,${a})`); sg.addColorStop(1, 'rgba(240,248,255,0)');
      c.fillStyle = sg; c.beginPath(); c.arc(s.x, s.y, s.r, 0, Math.PI * 2); c.fill();
    });
    c.restore();
  }

  // -------------------- IRON STAND & 2-SLOT RACK --------------------

  function drawIronStandBack(c, stand) {
    c.save(); drawShadowEllipse(c, stand.x + 36, stand.y + 3, 76, 11, 0.5);
    // Heavy cast-iron laboratory base plate with bevel highlight
    const baseGrad = c.createLinearGradient(stand.x - 34, stand.y - 18, stand.x + stand.baseW - 18, stand.y);
    baseGrad.addColorStop(0, '#414c5b'); baseGrad.addColorStop(0.45, '#27303c'); baseGrad.addColorStop(1, '#151b23');
    c.fillStyle = baseGrad; c.beginPath(); c.roundRect(stand.x - 34, stand.y - 16, stand.baseW + 4, 16, 4); c.fill();
    c.strokeStyle = 'rgba(206,224,244,0.26)'; c.lineWidth = 1; c.stroke();
    // Threaded vertical rod socket collar
    c.fillStyle = '#334155'; c.beginPath(); c.roundRect(stand.x - 9, stand.y - 22, 18, 8, 2); c.fill();

    // Polished stainless-steel vertical support rod
    const rodGrad = c.createLinearGradient(stand.x - 4.5, 0, stand.x + 4.5, 0);
    rodGrad.addColorStop(0, '#5a6a80'); rodGrad.addColorStop(0.32, '#f8fafc'); rodGrad.addColorStop(0.66, '#94a3b8'); rodGrad.addColorStop(1, '#3f4d60');
    c.fillStyle = rodGrad; c.fillRect(stand.x - 4, stand.y - stand.rodH, 8, stand.rodH - 18);
    c.fillStyle = '#cbd5e1'; c.beginPath(); c.ellipse(stand.x, stand.y - stand.rodH, 4, 1.8, 0, 0, Math.PI * 2); c.fill();

    // Telescoping chrome clamp rod passing THROUGH bosshead (left tail extends when arm is shortened!)
    const totalRodLen = 232;
    const armRightEnd = stand.x + stand.armLength - 18;
    const armLeftTail = Math.min(stand.x - 14, armRightEnd - totalRodLen);
    const armGrad = c.createLinearGradient(0, stand.clampY - 3.4, 0, stand.clampY + 3.4);
    armGrad.addColorStop(0, '#f1f5f9'); armGrad.addColorStop(0.35, '#cbd5e1'); armGrad.addColorStop(0.75, '#64748b'); armGrad.addColorStop(1, '#334155');
    c.fillStyle = armGrad;
    c.beginPath(); c.roundRect(armLeftTail, stand.clampY - 3.2, Math.max(24, armRightEnd - armLeftTail), 6.4, 2.5); c.fill();
    // End cap on left tail of telescoping rod
    c.fillStyle = '#475569'; c.beginPath(); c.arc(armLeftTail + 2, stand.clampY, 3.6, 0, Math.PI * 2); c.fill();

    // Cast-iron Bosshead ("con bọ kẹp") with knurled brass T-screw
    const bossG = c.createLinearGradient(stand.x - 13, stand.clampY - 13, stand.x + 15, stand.clampY + 13);
    bossG.addColorStop(0, '#3b4758'); bossG.addColorStop(0.55, '#1e2733'); bossG.addColorStop(1, '#111827');
    c.fillStyle = bossG; c.strokeStyle = 'rgba(186,208,232,0.45)'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(stand.x - 12, stand.clampY - 13, 26, 26, 4); c.fill(); c.stroke();
    // Brass tightening thumbscrew on left side of bosshead
    c.fillStyle = '#d4a259'; c.fillRect(stand.x - 21, stand.clampY - 2, 9, 4);
    c.fillStyle = '#eab668'; c.strokeStyle = '#78501a'; c.lineWidth = 0.8;
    c.beginPath(); c.roundRect(stand.x - 25, stand.clampY - 8, 5, 16, 2); c.fill(); c.stroke();
    // Subtle height/length drag pips on bosshead
    c.fillStyle = 'rgba(203,213,225,0.55)';
    c.beginPath(); c.moveTo(stand.x + 1, stand.clampY - 10); c.lineTo(stand.x - 2.5, stand.clampY - 5.5); c.lineTo(stand.x + 4.5, stand.clampY - 5.5); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(stand.x + 1, stand.clampY + 10); c.lineTo(stand.x - 2.5, stand.clampY + 5.5); c.lineTo(stand.x + 4.5, stand.clampY + 5.5); c.closePath(); c.fill();

    // Forged steel clamp yoke & BACK rubber-sleeved jaw rotated by stand.clampAngle!
    const jawX = stand.x + stand.armLength;
    const jawY = stand.clampY;
    const ang = stand.clampAngle || 0;

    // Swivel collar & brass tilt-lock wingnut right behind the jaw (interactive tilt handle!)
    const swivelX = jawX - 18, swivelY = jawY;
    c.fillStyle = '#475569'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(swivelX - 7, swivelY - 6, 14, 12, 3); c.fill(); c.stroke();
    // Brass tilt-adjust knob sticking neatly above the swivel joint
    c.fillStyle = '#b48238'; c.fillRect(swivelX - 2, swivelY - 13, 4, 8);
    const knG = c.createRadialGradient(swivelX - 1.5, swivelY - 14, 1, swivelX, swivelY - 12, 6.5);
    knG.addColorStop(0, '#fde68a'); knG.addColorStop(0.55, '#d4a259'); knG.addColorStop(1, '#784e18');
    c.fillStyle = knG; c.strokeStyle = '#fef3c7'; c.lineWidth = 0.8;
    c.beginPath(); c.arc(swivelX, swivelY - 12, 5.2, 0, Math.PI * 2); c.fill(); c.stroke();

    c.save();
    c.translate(jawX, jawY);
    c.rotate(ang);
    // Forged steel rear fork arm connecting swivel to back jaw
    const ykG = c.createLinearGradient(-20, -10, 6, 10);
    ykG.addColorStop(0, '#cbd5e1'); ykG.addColorStop(0.5, '#64748b'); ykG.addColorStop(1, '#334155');
    c.strokeStyle = ykG; c.lineWidth = 4.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-18, -2); c.quadraticCurveTo(-13, -12, -2, -13.5); c.quadraticCurveTo(10, -14, 14, -7); c.stroke();
    // Rear textured dark rubber grip pad hugging tube back wall
    c.strokeStyle = '#181e27'; c.lineWidth = 5.4;
    c.beginPath(); c.arc(0, 0, 13.2, Math.PI * 0.72, Math.PI * 1.48); c.stroke();
    c.strokeStyle = 'rgba(148,163,184,0.38)'; c.lineWidth = 1.1;
    c.beginPath(); c.arc(0, 0, 15.2, Math.PI * 0.78, Math.PI * 1.42); c.stroke();
    c.restore();
    c.restore();
  }

  function drawIronStandFrontJaws(c, stand) {
    const jawX = stand.x + stand.armLength;
    const jawY = stand.clampY;
    const ang = stand.clampAngle || 0;
    c.save();
    c.translate(jawX, jawY);
    c.rotate(ang);
    // Front curved steel jaw finger + rubber grip sleeve hugging the front of the test tube
    c.strokeStyle = '#1f2937'; c.lineWidth = 5.6; c.lineCap = 'round';
    c.beginPath(); c.arc(0, 0, 13.2, -Math.PI * 0.34, Math.PI * 0.44); c.stroke();
    // Ribbed rubber grip grooves
    c.strokeStyle = '#0f172a'; c.lineWidth = 1.1;
    for (let a = -0.25; a <= 0.35; a += 0.15) {
      const ca = Math.cos(a * Math.PI), sa = Math.sin(a * Math.PI);
      c.beginPath(); c.moveTo(ca * 10.6, sa * 10.6); c.lineTo(ca * 15.6, sa * 15.6); c.stroke();
    }
    // Forged steel outer spine + metallic specular glint
    c.strokeStyle = '#94a3b8'; c.lineWidth = 2.1;
    c.beginPath(); c.arc(0, 0, 15.4, -Math.PI * 0.30, Math.PI * 0.40); c.stroke();
    c.strokeStyle = 'rgba(248,250,252,0.85)'; c.lineWidth = 1.0;
    c.beginPath(); c.arc(0, 0, 16.0, -Math.PI * 0.18, Math.PI * 0.18); c.stroke();
    // Front hinged jaw screw pin
    c.fillStyle = '#e2e8f0'; c.strokeStyle = '#475569'; c.lineWidth = 0.8;
    c.beginPath(); c.arc(-14, 4, 2.8, 0, Math.PI * 2); c.fill(); c.stroke();
    c.restore();
  }

  // -------------------- PHOTOREALISTIC TRANSPARENT LIQUIDS, BUBBLES & PRECIPITATES --------------------

  function drawRealisticLiquidColumn(c, cx, hw, surfY, botY, v, rgba, isBeaker) {
    const w = hw * 2;
    const liqH = Math.max(1, botY - surfY);
    let [r, g, b, a] = rgba;
    if (v.pinkIntensity > 0.01) {
      const p = v.pinkIntensity;
      r = r * (1 - p) + 236 * p; g = g * (1 - p) + 52 * p; b = b * (1 - p) + 154 * p; a = Math.max(a, 0.30 + p * 0.56);
    }
    if (v.milkiness > 0.02) {
      const m = v.milkiness;
      r = r * (1 - m) + 244 * m; g = g * (1 - m) + 248 * m; b = b * (1 - m) + 252 * m; a = Math.min(0.92, a + m * 0.56);
    }
    if ((v.thiosulfateCloud || 0) > 0.02) {
      const tc = v.thiosulfateCloud;
      r = r * (1 - tc) + 246 * tc; g = g * (1 - tc) + 238 * tc; b = b * (1 - tc) + 186 * tc; a = Math.min(0.96, a + tc * 0.72);
    }

    const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
    const isClearWatery = (maxC - minC) < 38 && a < 0.46 && (v.milkiness || 0) < 0.04 && (v.pinkIntensity || 0) < 0.04;

    const hasUpper = v.upperLayer && v.upperLayer.ratio > 0.03;
    const upperH = hasUpper ? Math.max(8, liqH * v.upperLayer.ratio) : 0;
    const splitY = surfY + upperH;
    const bodyTop = hasUpper ? splitY : surfY;
    const bodyH = Math.max(1, botY - bodyTop);

    if (isClearWatery) {
      // Crystal-clear refractive optical water/acid/base — transparent core + cool-cyan glass-edge refraction!
      if (isLightTheme()) {
        c.fillStyle = createClearLiquidGrad(c, cx - hw, cx + hw);
      } else {
        const cGrad = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
        cGrad.addColorStop(0, 'rgba(148, 212, 248, 0.32)');
        cGrad.addColorStop(0.14, 'rgba(186, 228, 252, 0.14)');
        cGrad.addColorStop(0.34, 'rgba(222, 244, 255, 0.06)');
        cGrad.addColorStop(0.68, 'rgba(228, 246, 255, 0.05)');
        cGrad.addColorStop(0.86, 'rgba(176, 224, 250, 0.15)');
        cGrad.addColorStop(1, 'rgba(138, 204, 244, 0.30)');
        c.fillStyle = cGrad;
      }
      c.fillRect(cx - hw, bodyTop, w, bodyH + 2);

      // Subtle optical vertical depth & luminous bottom caustic focus
      const vGrad = c.createLinearGradient(0, bodyTop, 0, botY);
      vGrad.addColorStop(0, 'rgba(210, 240, 255, 0.14)');
      vGrad.addColorStop(0.45, 'rgba(180, 226, 252, 0.04)');
      vGrad.addColorStop(0.86, 'rgba(165, 222, 252, 0.13)');
      vGrad.addColorStop(1, 'rgba(218, 246, 255, 0.28)');
      c.fillStyle = vGrad;
      c.fillRect(cx - hw, bodyTop, w, bodyH + 2);

      // Subtle vertical internal light refraction ribbon
      c.fillStyle = 'rgba(255, 255, 255, 0.10)';
      c.fillRect(cx - hw * 0.62, bodyTop + 3, Math.max(2, hw * 0.18), Math.max(2, bodyH - 8));
    } else {
      // Rich cylindrical 3D colored/translucent solution
      const lGrad = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
      lGrad.addColorStop(0, rgbaStr(r * 0.72, g * 0.72, b * 0.72, Math.min(0.95, a * 1.12)));
      lGrad.addColorStop(0.24, rgbaStr(r * 1.05, g * 1.05, b * 1.05, a * 0.92));
      lGrad.addColorStop(0.54, rgbaStr(r * 1.12, g * 1.12, b * 1.12, a * 0.84));
      lGrad.addColorStop(0.82, rgbaStr(r * 0.92, g * 0.92, b * 0.92, a * 0.96));
      lGrad.addColorStop(1, rgbaStr(r * 0.68, g * 0.68, b * 0.68, Math.min(0.95, a * 1.12)));
      c.fillStyle = lGrad;
      c.fillRect(cx - hw, bodyTop, w, bodyH + 2);

      const dGrad = c.createLinearGradient(0, bodyTop, 0, botY);
      dGrad.addColorStop(0, 'rgba(255,255,255,0.12)');
      dGrad.addColorStop(0.75, 'rgba(0,0,0,0.03)');
      dGrad.addColorStop(1, 'rgba(10,20,35,0.18)');
      c.fillStyle = dGrad;
      c.fillRect(cx - hw, bodyTop, w, bodyH + 2);
    }

    // Upper organic layer (Pure crystal-clear colorless ester OR colored β-carotene/soap OR protective oil seal)
    if (hasUpper) {
      if (v.upperLayer.isColorlessEster) {
        const eGrad = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
        eGrad.addColorStop(0, 'rgba(210, 236, 255, 0.34)');
        eGrad.addColorStop(0.45, 'rgba(248, 252, 255, 0.16)');
        eGrad.addColorStop(1, 'rgba(200, 230, 252, 0.32)');
        c.fillStyle = eGrad;
      } else {
        c.fillStyle = v.upperLayer.color;
      }
      c.fillRect(cx - hw, surfY, w, upperH);
      c.strokeStyle = 'rgba(14, 34, 56, 0.58)'; c.lineWidth = 1.9;
      c.beginPath(); c.ellipse(cx, splitY + 1.2, hw - 1.5, isBeaker ? 4.2 : 2.6, 0, 0, Math.PI); c.stroke();
      c.strokeStyle = 'rgba(255, 255, 255, 0.95)'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(cx, splitY, hw - 1.5, isBeaker ? 4.0 : 2.5, 0, 0, Math.PI * 2); c.stroke();
    } else if (v.isOilCovered) {
      const oilH = Math.min(10, liqH * 0.22);
      c.fillStyle = 'rgba(250, 204, 21, 0.45)';
      c.fillRect(cx - hw, surfY, w, oilH);
      c.strokeStyle = 'rgba(180, 130, 20, 0.65)'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(cx, surfY + oilH, hw - 1.5, isBeaker ? 3.8 : 2.3, 0, 0, Math.PI * 2); c.stroke();
    }

    // Dense bottom organic layer (e.g., Bromoethane d=1.46 or pale-yellow Nitrobenzene d=1.20 sinking beneath water!)
    if (v.bottomLayer && v.bottomLayer.ratio > 0.03) {
      const botH = Math.max(8, liqH * v.bottomLayer.ratio);
      const bTop = botY - botH;
      c.fillStyle = v.bottomLayer.color || 'rgba(250, 232, 138, 0.72)';
      c.fillRect(cx - hw, bTop, w, botH + 2);
      c.strokeStyle = 'rgba(14, 34, 56, 0.56)'; c.lineWidth = 1.6;
      c.beginPath(); c.ellipse(cx, bTop + 1.0, hw - 1.5, isBeaker ? 3.8 : 2.4, 0, 0, Math.PI); c.stroke();
      c.strokeStyle = 'rgba(255, 255, 255, 0.90)'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(cx, bTop, hw - 1.5, isBeaker ? 3.6 : 2.3, 0, 0, Math.PI * 2); c.stroke();
    }

    // Local swirling pink flash during titration before equivalence point!
    if ((v.pinkFlash || 0) > 0.03) {
      const pf = v.pinkFlash;
      const pGrad = c.createRadialGradient(cx, surfY + 8, 2, cx, surfY + 12, hw * 0.85);
      pGrad.addColorStop(0, `rgba(244, 63, 148, ${pf * 0.78})`);
      pGrad.addColorStop(0.55, `rgba(236, 72, 153, ${pf * 0.34})`);
      pGrad.addColorStop(1, 'rgba(236, 72, 153, 0)');
      c.fillStyle = pGrad;
      c.beginPath(); c.arc(cx, surfY + 10, hw * 0.85, 0, Math.PI * 2); c.fill();
    }

    // Stirring vortex & swirling streamlines inside liquid when stirred by Glass Rod!
    if ((v.stirEnergy || 0) > 0.02) {
      const se = v.stirEnergy;
      const sp = v.stirPhase || 0;
      c.save();
      // Helical translucent swirl streamlines
      for (let k = 0; k < 4; k++) {
        const ly = surfY + 8 + ((k + 0.5) / 4) * Math.max(10, liqH - 14);
        const rx = (hw - 5) * (0.45 + 0.42 * Math.abs(Math.sin(sp * 0.7 + k * 1.4)));
        c.strokeStyle = `rgba(255, 255, 255, ${se * (0.30 - k * 0.04)})`;
        c.lineWidth = 1.2;
        c.beginPath();
        c.ellipse(cx + Math.sin(sp + k) * 2.5, ly, rx, isBeaker ? 3.8 : 2.0, 0, sp + k, sp + k + Math.PI * 1.25);
        c.stroke();
      }
      // Concave spinning vortex dip right at meniscus center
      const dip = se * (isBeaker ? 6.5 : 3.2);
      c.strokeStyle = `rgba(220, 245, 255, ${se * 0.72})`; c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(cx - hw * 0.65, surfY);
      c.quadraticCurveTo(cx, surfY + dip * 1.8, cx + hw * 0.65, surfY);
      c.stroke();
      c.restore();
    }

    // Crisp 3D Concave Meniscus (realistic refractive rim + subtle dark optical underside + specular glint!)
    const menRy = isBeaker ? 5.2 : 2.9;
    const light = isLightTheme();
    c.fillStyle = isClearWatery
      ? (light ? 'rgba(92, 174, 232, 0.28)' : 'rgba(204, 238, 255, 0.16)')
      : rgbaStr(r * 1.18, g * 1.18, b * 1.18, Math.min(0.62, a * 0.58 + 0.12));
    c.beginPath(); c.ellipse(cx, surfY, hw - 1.4, menRy, 0, 0, Math.PI * 2); c.fill();

    // Optical refractive dark underside of concave meniscus
    c.strokeStyle = isClearWatery
      ? (light ? 'rgba(18, 62, 108, 0.54)' : 'rgba(10, 34, 58, 0.34)')
      : 'rgba(8, 22, 40, 0.28)';
    c.lineWidth = isBeaker ? 1.8 : 1.4;
    c.beginPath(); c.ellipse(cx, surfY + 1.0, hw - 1.5, menRy, 0, 0.08 * Math.PI, 0.92 * Math.PI); c.stroke();

    // Bright glass-contact meniscus rim highlight
    c.strokeStyle = isClearWatery
      ? (light ? 'rgba(30, 88, 146, 0.58)' : 'rgba(240, 252, 255, 0.90)')
      : 'rgba(255, 255, 255, 0.80)';
    c.lineWidth = isBeaker ? 1.6 : 1.35;
    c.beginPath(); c.ellipse(cx, surfY, hw - 1.4, menRy, 0, 0, Math.PI * 2); c.stroke();

    // Gleaming specular highlight arc on front-left of meniscus
    c.strokeStyle = 'rgba(255, 255, 255, 0.94)'; c.lineWidth = 1.6; c.lineCap = 'round';
    c.beginPath(); c.ellipse(cx, surfY, hw - 3.0, Math.max(1.6, menRy - 1.0), 0, Math.PI * 0.58, Math.PI * 0.88); c.stroke();

    // Effervescent meniscus foam bubbles
    v.surfaceFoam.forEach((fm) => {
      const fa = Math.max(0, fm.life / fm.maxLife);
      c.fillStyle = light ? `rgba(195, 228, 250, ${fa * 0.36})` : `rgba(235, 248, 255, ${fa * 0.22})`;
      c.beginPath(); c.arc(cx + fm.rx, surfY + (fm.rx * 0.02), fm.r, 0, Math.PI * 2); c.fill();
      c.strokeStyle = light ? `rgba(24, 68, 114, ${fa * 0.65})` : `rgba(255, 255, 255, ${fa * 0.78})`; c.lineWidth = 0.75;
      c.beginPath(); c.arc(cx + fm.rx, surfY + (fm.rx * 0.02), fm.r, 0, Math.PI * 2); c.stroke();
    });
  }

  function drawRealisticBubble(c, bx, by, r) {
    // Photorealistic refractive gas bubble: oblate squash + lower caustic crescent + crisp rim + pinpoint highlight
    const rx = r * (r > 1.5 ? 1.09 : 1.02);
    const ry = r * (r > 1.5 ? 0.91 : 0.98);
    const light = isLightTheme();
    c.fillStyle = light ? 'rgba(255, 255, 255, 0.52)' : 'rgba(220, 244, 255, 0.14)';
    c.beginPath(); c.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2); c.fill();

    // Internal lower-right refraction glow
    c.strokeStyle = light ? 'rgba(30, 88, 146, 0.36)' : 'rgba(255, 255, 255, 0.45)';
    c.lineWidth = Math.max(0.55, r * 0.28);
    c.beginPath(); c.arc(bx, by, r * 0.68, Math.PI * 0.08, Math.PI * 0.52); c.stroke();

    // Crisp outer glass-clear bubble outline
    c.strokeStyle = light ? 'rgba(24, 66, 112, 0.78)' : 'rgba(242, 251, 255, 0.86)';
    c.lineWidth = r > 1.8 ? 0.95 : 0.75;
    c.beginPath(); c.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2); c.stroke();

    // Upper-left pinpoint specular gleam
    c.fillStyle = 'rgba(255, 255, 255, 0.98)';
    c.beginPath(); c.arc(bx - rx * 0.36, by - ry * 0.36, Math.max(0.42, r * 0.30), 0, Math.PI * 2); c.fill();
  }

  function drawRealisticPrecipitate(c, cx, hw, botY, liqH, v) {
    const p = v.precipitate;
    if (!p || p.amount <= 0.02) return;
    const w = hw * 2;
    const pAmt = p.amount;
    const pRgb = parseColorToRGB(p.color);
    const tNow = (NS.Engine && NS.Engine.state.time) || 0;
    const swirl = p.swirl !== undefined ? p.swirl : (p.cloud || 0.4);
    const isGel = !!p.gelatinous || p.type === 'CuOH2' || p.type === 'FeOH3';
    const maxSedH = Math.min(liqH * 0.62, (hw > 20 ? 18 : 11) + pAmt * (hw > 20 ? 22 : 24));
    // Sediment settles smoothly as swirl fades
    const settleFrac = clamp(1 - swirl * 0.45, 0.45, 1);
    const pH = maxSedH * settleFrac;

    // 1. Fresh blooming swirling colloidal plumes drifting downward through liquid column
    const plumeH = Math.min(liqH - 3, pH + swirl * (liqH * 0.65) + 12);
    const cloudCount = isGel ? Math.round(16 + pAmt * 18) : Math.round(20 + pAmt * 22);
    for (let f = 0; f < cloudCount; f++) {
      const r1 = seededRand(f * 37.1 + 11), r2 = seededRand(f * 83.7 + 5), r3 = seededRand(f * 19.3 + 29);
      const driftX = Math.sin(tNow * (0.8 + r3 * 0.7) + f * 1.3) * (1.8 + swirl * 3.2);
      const driftY = Math.cos(tNow * 0.55 + f * 2.1) * 1.4;
      const fx = cx + (r1 - 0.5) * (w - 5) + driftX;
      const fy = botY - 4 - Math.pow(r2, 1.35) * plumeH + driftY;
      const fr = isGel ? (2.6 + r3 * 4.4) : (1.4 + r3 * 2.8);
      const alpha = (isGel ? 0.34 : 0.28) + (1 - r2) * 0.36;
      const cg = c.createRadialGradient(fx - fr * 0.2, fy - fr * 0.2, 0.4, fx, fy, fr * 1.4);
      cg.addColorStop(0, rgbaStr(pRgb[0] * 1.12, pRgb[1] * 1.12, pRgb[2] * 1.12, alpha));
      cg.addColorStop(0.55, rgbaStr(pRgb[0], pRgb[1], pRgb[2], alpha * 0.68));
      cg.addColorStop(1, rgbaStr(pRgb[0] * 0.85, pRgb[1] * 0.85, pRgb[2] * 0.85, 0));
      c.fillStyle = cg;
      c.beginPath(); c.ellipse(fx, fy, fr * 1.45, fr * (isGel ? 1.05 : 0.82), r1 * Math.PI, 0, Math.PI * 2); c.fill();
    }

    // 2. Organic undulating settled precipitate bed at bottom (soft velvety top → dense core)
    const pGrad = c.createLinearGradient(0, botY - pH - 6, 0, botY);
    pGrad.addColorStop(0, rgbaStr(pRgb[0] * 1.1, pRgb[1] * 1.1, pRgb[2] * 1.1, 0.08));
    pGrad.addColorStop(0.22, rgbaStr(pRgb[0] * 1.04, pRgb[1] * 1.04, pRgb[2] * 1.04, isGel ? 0.72 : 0.82));
    pGrad.addColorStop(0.65, rgbaStr(pRgb[0] * 0.92, pRgb[1] * 0.92, pRgb[2] * 0.92, 0.94));
    pGrad.addColorStop(1, rgbaStr(pRgb[0] * 0.74, pRgb[1] * 0.74, pRgb[2] * 0.74, 0.98));
    c.fillStyle = pGrad;
    c.beginPath();
    c.moveTo(cx - hw, botY);
    c.lineTo(cx - hw, botY - pH * 0.72);
    c.bezierCurveTo(cx - hw * 0.55, botY - pH * 1.18, cx - hw * 0.1, botY - pH * 0.78, cx + hw * 0.18, botY - pH * 1.08);
    c.quadraticCurveTo(cx + hw * 0.62, botY - pH * 1.12, cx + hw, botY - pH * 0.78);
    c.lineTo(cx + hw, botY);
    c.closePath(); c.fill();

    // 3. Fine micro-precipitate floccules / crystalline specks for organic depth
    const speckCount = Math.round(18 + pAmt * 24);
    for (let k = 0; k < speckCount; k++) {
      const r1 = seededRand(k * 51.3 + 3), r2 = seededRand(k * 97.1 + 7), r3 = seededRand(k * 23.7 + 17);
      const sx = cx + (r1 - 0.5) * (w - 4);
      const sy = botY - 2 - r2 * (pH * 1.15);
      const sr = isGel ? (1.0 + r3 * 1.8) : (0.65 + r3 * 1.2);
      const tone = 0.85 + r3 * 0.3;
      c.fillStyle = rgbaStr(pRgb[0] * tone, pRgb[1] * tone, pRgb[2] * tone, 0.52 + (1 - r2) * 0.36);
      c.beginPath(); c.arc(sx, sy, sr, 0, Math.PI * 2); c.fill();
    }
  }

  function drawIronNail(c, x, y, len, angle, coatingColor, coatingProgress, chemId, surfYWorld) {
    c.save();
    c.translate(x, y);
    c.rotate(angle || 0);
    const half = len * 0.5;
    if (chemId === 'Cu_wire') {
      // Coiled gleaming reddish-copper wire dipping into AgNO3 -> sprouting sparkling silver dendrites!
      const cg = c.createLinearGradient(-3, 0, 3, 0);
      cg.addColorStop(0, '#7c2d12'); cg.addColorStop(0.4, '#f59e6b'); cg.addColorStop(1, '#5c1f0a');
      c.strokeStyle = cg; c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(0, -half); c.lineTo(0, -half + 12);
      for (let t = 0; t <= 18; t++) {
        const yy = -half + 12 + (t / 18) * (len - 14);
        const xx = Math.sin(t * 1.45) * 4.2;
        c.lineTo(xx, yy);
      }
      c.stroke();
      if (coatingColor && coatingProgress > 0.04) {
        c.strokeStyle = '#f8fafc'; c.fillStyle = '#e2e8f0'; c.lineWidth = 1.1;
        const cnt = Math.round(8 + coatingProgress * 18);
        for (let m = 0; m < cnt; m++) {
          const fy = -half + 14 + seededRand(m * 17.3) * (len - 16);
          const fx = Math.sin(m * 1.45) * 4.0;
          const dir = (m % 2 === 0 ? 1 : -1);
          const dLen = (2.2 + seededRand(m * 31.1) * 4.5) * coatingProgress;
          c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + dir * dLen, fy - dLen * 0.45); c.stroke();
          c.beginPath(); c.arc(fx + dir * dLen * 0.7, fy - dLen * 0.3, 0.85, 0, Math.PI * 2); c.fill();
        }
      }
      c.restore(); return;
    }

    // Steel nail shank tapering to sharp point at +half
    const sg = c.createLinearGradient(-3, 0, 3, 0);
    sg.addColorStop(0, '#475569'); sg.addColorStop(0.35, '#e2e8f0'); sg.addColorStop(0.7, '#94a3b8'); sg.addColorStop(1, '#334155');
    c.fillStyle = sg;
    c.beginPath();
    c.moveTo(-2.1, -half + 3);
    c.lineTo(2.1, -half + 3);
    c.lineTo(1.7, half - 7);
    c.lineTo(0, half);
    c.lineTo(-1.7, half - 7);
    c.closePath();
    c.fill();
    // Flat circular iron nail head at -half
    const hg = c.createLinearGradient(-5.5, -half, 5.5, -half + 3.5);
    hg.addColorStop(0, '#cbd5e1'); hg.addColorStop(0.5, '#64748b'); hg.addColorStop(1, '#334155');
    c.fillStyle = hg; c.strokeStyle = 'rgba(255,255,255,0.42)'; c.lineWidth = 0.6;
    c.beginPath(); c.roundRect(-5.2, -half, 10.4, 3.2, 1.2); c.fill(); c.stroke();

    // Wrapped Cu wire (Fe_Cu_nail) or sacrificial Zn wire (Fe_Zn_nail) for electrochemical corrosion!
    if (chemId === 'Fe_Cu_nail' || chemId === 'Fe_Zn_nail') {
      const isCu = chemId === 'Fe_Cu_nail';
      c.strokeStyle = isCu ? '#ea7b46' : '#e2e8f0'; c.lineWidth = 2.0; c.lineCap = 'round';
      for (let coil = 0; coil < 4; coil++) {
        const cy = -4 + coil * 4.4;
        c.beginPath(); c.moveTo(-4.0, cy - 1); c.lineTo(4.0, cy + 1.2); c.stroke();
      }
    }

    // Coating (Copper red-orange OR Rust brown-orange) strictly clipped below liquid surface when provided!
    if (coatingColor && coatingProgress > 0.03) {
      let coatTop = -half + len * (1 - clamp(coatingProgress * 0.82, 0.15, 0.82));
      if (typeof surfYWorld === 'number') {
        const localSurfY = (surfYWorld - y) / Math.max(0.5, Math.cos(angle || 0));
        coatTop = Math.max(coatTop, localSurfY + 1);
      }
      if (coatTop < half - 2) {
        const isRust = coatingColor === '#9a3412' || coatingColor === '#b45309';
        const cg = c.createLinearGradient(-3, 0, 3, 0);
        if (isRust) {
          cg.addColorStop(0, '#6c240c'); cg.addColorStop(0.4, '#c25122'); cg.addColorStop(1, '#581c0c');
        } else {
          cg.addColorStop(0, '#7c2d12'); cg.addColorStop(0.35, '#ea7b46'); cg.addColorStop(0.65, '#c25122'); cg.addColorStop(1, '#5c1f0a');
        }
        c.fillStyle = cg;
        c.globalAlpha = clamp(coatingProgress * 1.15, 0, 0.96);
        c.beginPath();
        c.moveTo(-2.4, coatTop);
        c.lineTo(2.4, coatTop);
        c.lineTo(2.1, half - 6);
        c.lineTo(0, half + 0.8);
        c.lineTo(-2.1, half - 6);
        c.closePath();
        c.fill();
        c.fillStyle = isRust ? '#b45309' : '#d96432';
        for (let m = 0; m < Math.round(6 + coatingProgress * 10); m++) {
          const py = coatTop + seededRand(m * 19.3 + 5) * Math.max(1, half - coatTop - 2);
          const px = (seededRand(m * 41.7 + 3) - 0.5) * 4.8;
          c.beginPath(); c.arc(px, py, 0.85 + coatingProgress * 0.85, 0, Math.PI * 2); c.fill();
        }
        c.globalAlpha = 1;
      }
    }
    c.restore();
  }

  // -------------------- 250 mL BEAKER, ERLENMEYER FLASK & 100 mL GRADUATED CYLINDER --------------------

  function traceVesselErlenmeyer(c, bk, inset, closeTop) {
    const ins = inset || 0;
    const w = bk.bounds.w, h = bk.bounds.h;
    const top = bk.y - h + 2.5, neckHW = 13.5 - ins * 0.4, shoulderY = top + 30;
    const baseHW = w * 0.5 - ins, botY = bk.y - ins, r = Math.max(6, 10 - ins);
    c.beginPath();
    c.moveTo(bk.x - neckHW, top);
    c.lineTo(bk.x - neckHW, shoulderY - 3);
    c.quadraticCurveTo(bk.x - neckHW, shoulderY + 4, bk.x - neckHW - 3, shoulderY + 9);
    c.lineTo(bk.x - baseHW + 2, botY - r);
    c.quadraticCurveTo(bk.x - baseHW, botY, bk.x - baseHW + r, botY);
    c.lineTo(bk.x + baseHW - r, botY);
    c.quadraticCurveTo(bk.x + baseHW, botY, bk.x + baseHW - 2, botY - r);
    c.lineTo(bk.x + neckHW + 3, shoulderY + 9);
    c.quadraticCurveTo(bk.x + neckHW, shoulderY + 4, bk.x + neckHW, shoulderY - 3);
    c.lineTo(bk.x + neckHW, top);
    if (closeTop) c.closePath();
  }

  function drawBeakerBack(c, bk) {
    const w = bk.bounds.w, h = bk.bounds.h, hw = w * 0.5;
    const left = bk.x - hw, top = bk.y - h;
    const isErlen = bk.kind === 'erlenmeyer';
    const isCyl = bk.kind === 'grad_cylinder';
    const tilt = bk.pourTilt || 0;
    const isTilted = Math.abs(tilt) > 0.005;
    const floorY = NS.Engine ? NS.Engine.getFloorY() : 465;
    c.save();

    if (isTilted && NS.Engine && NS.Engine.getBeakerPourGeom) {
      const g = NS.Engine.getBeakerPourGeom(bk);
      c.translate(g.pivX, g.pivY);
      c.rotate(tilt);
      c.translate(-g.pivX, -g.pivY);
    }

    // Optional acid-resistant tray (Sucrose + H2SO4 conc #058)
    if (bk.hasTray && !isTilted) {
      c.fillStyle = '#334155'; c.strokeStyle = '#64748b'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(bk.x - hw - 18, bk.y - 4, w + 36, 10, 3); c.fill(); c.stroke();
    }
    // White paper mat & crisp black X mark beneath Erlenmeyer (Titration & Thiosulfate clock #040!)
    if ((bk.hasWhitePaper || bk.hasXMark) && !isTilted) {
      c.fillStyle = '#f8fafc'; c.strokeStyle = 'rgba(100,116,139,0.5)'; c.lineWidth = 1;
      c.beginPath(); c.ellipse(bk.x, bk.y + 1, hw + 14, 10.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      if (bk.hasXMark) {
        const xVis = clamp(1 - (bk.thiosulfateCloud || 0) * 1.15, 0.04, 1);
        c.strokeStyle = `rgba(15, 23, 42, ${xVis})`; c.lineWidth = 3.2; c.lineCap = 'round';
        c.beginPath();
        c.moveTo(bk.x - 13, bk.y - 4.5); c.lineTo(bk.x + 13, bk.y + 5.5);
        c.moveTo(bk.x + 13, bk.y - 4.5); c.lineTo(bk.x - 13, bk.y + 5.5);
        c.stroke();
      }
    }

    if (!isTilted && bk.y >= floorY - 14) drawShadowEllipse(c, bk.x, bk.y + 4, hw + 6, 8, 0.44);

    if (isCyl) {
      // Hexagonal borosilicate foot base for 100 mL graduated cylinder
      c.fillStyle = 'rgba(186, 220, 246, 0.35)'; c.strokeStyle = glassStrokeCol(0.65); c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(bk.x, bk.y - 1, hw + 10, 5.2, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    }

    // Subtle back glass body tint
    c.fillStyle = 'rgba(190, 224, 248, 0.06)';
    if (isErlen) {
      traceVesselErlenmeyer(c, bk, 0, true); c.fill();
      c.strokeStyle = glassStrokeCol(0.38); c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(bk.x, top + 2.5, 14, 2.8, 0, Math.PI, Math.PI * 2); c.stroke();
    } else {
      c.beginPath();
      c.ellipse(bk.x, top + 3, hw, isCyl ? 3.2 : 4.2, 0, Math.PI, Math.PI * 2);
      c.lineTo(left + w, bk.y - 9);
      c.quadraticCurveTo(left + w, bk.y, left + w - 9, bk.y);
      c.lineTo(left + 9, bk.y);
      c.quadraticCurveTo(left, bk.y, left, bk.y - 9);
      c.closePath();
      c.fill();
      c.strokeStyle = glassStrokeCol(0.38); c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(bk.x, top + 3, hw, isCyl ? 3.2 : 4.2, 0, Math.PI, Math.PI * 2); c.stroke();
    }

    // Clip interior contents
    c.save();
    if (isErlen) {
      traceVesselErlenmeyer(c, bk, 2.4, true); c.clip();
    } else {
      c.beginPath(); c.roundRect(left + 2.5, top + 4, w - 5, h - 6.5, [1, 1, 8, 8]); c.clip();
    }

    // Draw translucent X-mark visibility overlay inside Erlenmeyer bottom too so cloudiness visually hides it!
    if (bk.hasXMark) {
      const xVis = clamp(1 - (bk.thiosulfateCloud || 0) * 1.2, 0, 0.85);
      if (xVis > 0.03) {
        c.strokeStyle = `rgba(15, 23, 42, ${xVis})`; c.lineWidth = 2.8;
        c.beginPath();
        c.moveTo(bk.x - 11, bk.y - 10); c.lineTo(bk.x + 11, bk.y - 2);
        c.moveTo(bk.x + 11, bk.y - 10); c.lineTo(bk.x - 11, bk.y - 2);
        c.stroke();
      }
    }

    if (bk.liquidVol > 0.3) {
      const liqH = NS.Engine.getTubeLiquidHeight(bk);
      const surfY = bk.y - liqH;
      if (isTilted) {
        // Keep liquid surface physically horizontal under gravity as beaker tilts toward pouring spout!
        c.save();
        const pivotLy = lerp(surfY, bk.y - h * 0.55, clamp(Math.abs(tilt) / 1.5, 0, 0.65));
        c.translate(bk.x, pivotLy);
        c.rotate(-tilt);
        const [r, g2, b2, a] = bk.liquidRGBA;
        const isClearW = (Math.max(r, g2, b2) - Math.min(r, g2, b2)) < 38 && a < 0.46 && (bk.milkiness || 0) < 0.04 && (bk.pinkIntensity || 0) < 0.04;
        c.fillStyle = isClearW
          ? (isLightTheme() ? 'rgba(64, 152, 222, 0.36)' : 'rgba(148, 212, 248, 0.28)')
          : rgbaStr(r, g2, b2, Math.max(0.50, a));
        c.fillRect(-w * 2.2, 0, w * 4.4, h * 2.4);
        c.strokeStyle = isLightTheme() ? 'rgba(26, 92, 162, 0.62)' : 'rgba(244, 252, 255, 0.85)';
        c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(-w * 2.0, 0.6); c.lineTo(w * 2.0, 0.6); c.stroke();
        c.restore();
      } else {
        drawRealisticLiquidColumn(c, bk.x, hw - 2.5, surfY, bk.y - 2.5, bk, bk.liquidRGBA, !isCyl);
        if (bk.precipitate && bk.precipitate.amount > 0.02) {
          drawRealisticPrecipitate(c, bk.x, hw - 2.5, bk.y - 2.5, liqH, bk);
        }
      }
    }

    // Render solids inside beaker/erlenmeyer (swirling dynamically when stirred with glass rod!)
    const se = bk.stirEnergy || 0;
    const sp = bk.stirPhase || 0;
    const powderGroups = {};
    const discreteSolids = [];
    bk.solids.forEach((s) => {
      if (s.form === 'powder') {
        if (!powderGroups[s.chemId]) powderGroups[s.chemId] = { chemId: s.chemId, color: s.color, mass: 0, maxMass: 0, count: 0, seed: s.seed || 17 };
        powderGroups[s.chemId].mass += Math.max(0, s.mass || 0);
        powderGroups[s.chemId].maxMass += Math.max(0.15, s.maxMass || 0.55);
        powderGroups[s.chemId].count += 1;
      } else discreteSolids.push(s);
    });
    Object.keys(powderGroups).forEach((key, idx) => {
      const pg = powderGroups[key];
      const frac = clamp(pg.mass / Math.max(0.01, pg.maxMass), 0, 1);
      if (frac <= 0.01) return;
      const rgb = parseColorToRGB(pg.color);
      const baseH = clamp(5 + Math.sqrt(pg.maxMass) * 3.8, 4, 18);
      const bedH = Math.max(1.2, baseH * Math.pow(frac, 0.65));
      const moundW = (w - 14) * (1 - se * 0.15) * (0.24 + 0.76 * Math.pow(frac, 0.45));
      drawPowderMound(c, bk.x + (se > 0.05 ? Math.sin(sp) * 5 * se : 0), bk.y - 3, moundW, bedH, rgb, pg.seed + idx * 19, Math.max(4, Math.round(36 * frac)));
    });
    const bkSurfY = bk.liquidVol > 0.5 ? (bk.y - NS.Engine.getTubeLiquidHeight(bk)) : bk.y;
    discreteSolids.forEach((s, idx) => {
      const seed = s.seed || (idx * 37 + 13);
      const liqH = bk.liquidVol > 0.5 ? NS.Engine.getTubeLiquidHeight(bk) : 14;
      const orbitAng = sp * (1.1 + seededRand(seed) * 0.6) + idx * 1.7;
      const orbitR = (hw - 12) * (0.25 + seededRand(seed + 7) * 0.55);
      const liftY = se * Math.min(liqH * 0.58, 12 + seededRand(seed + 19) * 26);
      const sx = bk.x + (se > 0.04 ? lerp(s.rx, Math.cos(orbitAng) * orbitR, se) : clamp(s.rx, -(hw - 10), hw - 10));
      const sy = bk.y - 5 - (se > 0.04 ? liftY + Math.sin(orbitAng) * 3 * se : Math.max(0, bk.y - s.y - 4));
      const rgb = parseColorToRGB(s.color);
      if (s.form === 'crystals') drawCrystalFacet(c, sx, sy, s.radius * 1.15, seed, rgb);
      else if (s.form === 'nail') drawIronNail(c, sx, sy - 14, 38, 0.35, s.coatingColor, s.coatingProgress, s.chemId, bkSurfY);
      else if (s.form === 'tablet') drawTabletPiece(c, sx, sy, s.radius * 1.25, rgb);
      else {
        const fg = c.createLinearGradient(sx - s.radius, sy - s.radius, sx + s.radius, sy + s.radius);
        fg.addColorStop(0, rgbaStr(rgb[0] * 1.28 + 18, rgb[1] * 1.28 + 18, rgb[2] * 1.28 + 18, 0.98));
        fg.addColorStop(0.55, rgbaStr(rgb[0], rgb[1], rgb[2], 0.98));
        fg.addColorStop(1, rgbaStr(rgb[0] * 0.58, rgb[1] * 0.58, rgb[2] * 0.58, 0.98));
        c.fillStyle = fg;
        drawIrregularPoly(c, sx, sy, s.radius * 1.18, seed, 6, 1.15, 0.88);
        c.fill(); c.strokeStyle = 'rgba(255,255,255,0.42)'; c.lineWidth = 0.65; c.stroke();
      }
    });

    // Bubbles in beaker
    bk.bubbles.forEach((bb) => drawRealisticBubble(c, bk.x + bb.rx, bb.y, bb.r));

    // Tyndall laser beam across true solution vs undissolved suspension (#005)!
    if (bk.hasTyndallBeam && bk.liquidVol > 5) {
      const beamY = bk.y - NS.Engine.getTubeLiquidHeight(bk) * 0.52;
      const hasUndissolved = bk.solids.length > 0 && (bk.stirEnergy || 0) > 0.05;
      c.strokeStyle = hasUndissolved ? 'rgba(239, 68, 68, 0.65)' : 'rgba(239, 68, 68, 0.14)';
      c.lineWidth = hasUndissolved ? 5.5 : 1.5;
      c.beginPath(); c.moveTo(left, beamY); c.lineTo(left + w, beamY); c.stroke();
      c.fillStyle = '#ef4444';
      c.beginPath(); c.arc(left + 2, beamY, 2.4, 0, Math.PI * 2); c.arc(left + w - 2, beamY, 2.4, 0, Math.PI * 2); c.fill();
    }

    c.restore();
    c.restore();
  }

  function drawBeakerFront(c, bk) {
    const w = bk.bounds.w, h = bk.bounds.h, hw = w * 0.5;
    const left = bk.x - hw, top = bk.y - h;
    const isErlen = bk.kind === 'erlenmeyer';
    const isCyl = bk.kind === 'grad_cylinder';
    const tilt = bk.pourTilt || 0;
    const isTilted = Math.abs(tilt) > 0.005;
    c.save();

    if (isTilted && NS.Engine && NS.Engine.getBeakerPourGeom) {
      const g = NS.Engine.getBeakerPourGeom(bk);
      c.translate(g.pivX, g.pivY);
      c.rotate(tilt);
      c.translate(-g.pivX, -g.pivY);
    }

    c.fillStyle = createGlassBodyGrad(c, left, left + w);

    if (isErlen) {
      traceVesselErlenmeyer(c, bk, 0, true); c.fill();
      c.strokeStyle = glassStrokeCol(0.72); c.lineWidth = 1.6; c.lineCap = 'round';
      traceVesselErlenmeyer(c, bk, 0, false); c.stroke();
      // Rolled Erlenmeyer mouth rim
      c.strokeStyle = glassStrokeCol(0.90); c.lineWidth = 1.45;
      c.beginPath(); c.ellipse(bk.x, top + 2.5, 14.8, 2.8, 0, 0, Math.PI); c.stroke();
      // Volume mark
      c.fillStyle = glassStrokeCol(0.72); c.font = '700 7.5px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText(`${bk.maxMl || 100} mL`, bk.x, bk.y - 34);
    } else {
      c.beginPath();
      c.moveTo(left - 2.5, top + 3);
      c.lineTo(left, top + 8.5);
      c.lineTo(left, bk.y - 9);
      c.quadraticCurveTo(left, bk.y, left + 9, bk.y);
      c.lineTo(left + w - 9, bk.y);
      c.quadraticCurveTo(left + w, bk.y, left + w, bk.y - 9);
      c.lineTo(left + w, top + 3);
      c.ellipse(bk.x, top + 3, hw, isCyl ? 3.2 : 4.2, 0, 0, Math.PI);
      c.fill();

      c.strokeStyle = glassStrokeCol(0.72); c.lineWidth = 1.6; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(left - 2.5, top + 3);
      c.lineTo(left, top + 8.5);
      c.lineTo(left, bk.y - 9);
      c.quadraticCurveTo(left, bk.y, left + 9, bk.y);
      c.lineTo(left + w - 9, bk.y);
      c.quadraticCurveTo(left + w, bk.y, left + w, bk.y - 9);
      c.lineTo(left + w, top + 3);
      c.stroke();

      c.strokeStyle = glassStrokeCol(0.45); c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(left + 9, bk.y - 2.2); c.lineTo(left + w - 9, bk.y - 2.2); c.stroke();

      // Crisp laboratory graduations (IUPAC mL!)
      c.strokeStyle = glassStrokeCol(0.65); c.fillStyle = glassStrokeCol(0.78);
      c.lineWidth = 1.0; c.font = '600 7.5px system-ui, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
      const maxMl = bk.maxMl || 250;
      const maxLiqH = h * (isCyl ? 0.86 : 0.80);
      const ticks = isCyl ? [20, 40, 60, 80, 100] : (maxMl <= 100 ? [25, 50, 75, 100] : [50, 100, 150, 200, 250]);
      ticks.forEach((ml) => {
        const ty = bk.y - (ml / maxMl) * maxLiqH;
        const major = isCyl ? (ml % 20 === 0) : (ml % 100 === 0 || ml === maxMl);
        c.beginPath(); c.moveTo(left + 5, ty); c.lineTo(left + (major ? (isCyl ? 15 : 17) : 11), ty); c.stroke();
        if (major) c.fillText(String(ml), left + (isCyl ? 17 : 19), ty);
      });
      c.fillStyle = glassStrokeCol(0.72); c.font = '700 7.5px system-ui, sans-serif'; c.textAlign = 'right';
      c.fillText(`${maxMl} mL`, left + w - 6, top + 16);

      const hiG = c.createLinearGradient(left + 5, 0, left + 16, 0);
      hiG.addColorStop(0, 'rgba(255,255,255,0)'); hiG.addColorStop(0.5, 'rgba(255,255,255,0.28)'); hiG.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = hiG; c.fillRect(left + 5, top + 9, Math.min(11, w * 0.2), h - 18);

      c.strokeStyle = glassStrokeCol(0.90); c.lineWidth = 1.45;
      c.beginPath(); c.ellipse(bk.x, top + 3, hw + 0.4, isCyl ? 3.2 : 4.2, 0, 0, Math.PI); c.stroke();
    }

    // Watch glass lid with water condensation droplets (Boiling water #002)
    if (bk.watchGlassLid) {
      c.fillStyle = 'rgba(220, 242, 255, 0.36)'; c.strokeStyle = glassStrokeCol(0.85); c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(bk.x, top + 1, hw + 6, 5.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      if ((bk.condensation || 0) > 0.08) {
        const cnt = Math.round(4 + bk.condensation * 10);
        c.fillStyle = 'rgba(224, 246, 255, 0.85)';
        for (let di = 0; di < cnt; di++) {
          const dx = bk.x + (seededRand(di * 17.3) - 0.5) * (w - 8);
          const dy = top + 4 + seededRand(di * 29.1) * 3.5;
          c.beginPath(); c.arc(dx, dy, 1.4 + seededRand(di * 7) * 1.1, 0, Math.PI * 2); c.fill();
        }
      }
    }

    // Rising carbon foam above rim (Sucrose + H2SO4 conc #058)
    if ((bk.carbonFoam || 0) > 0.02) {
      const ch = bk.carbonFoam * (h * 1.18);
      const cfG = c.createLinearGradient(bk.x - hw * 0.65, 0, bk.x + hw * 0.65, 0);
      cfG.addColorStop(0, '#090b0e'); cfG.addColorStop(0.42, '#222831'); cfG.addColorStop(1, '#0c0f14');
      c.fillStyle = cfG;
      c.beginPath();
      c.moveTo(bk.x - hw * 0.68, bk.y - 4);
      c.quadraticCurveTo(bk.x - hw * 0.72, bk.y - ch * 0.7, bk.x - hw * 0.35, bk.y - ch * 0.96);
      c.quadraticCurveTo(bk.x, bk.y - ch * 1.10, bk.x + hw * 0.32, bk.y - ch * 0.94);
      c.quadraticCurveTo(bk.x + hw * 0.70, bk.y - ch * 0.65, bk.x + hw * 0.68, bk.y - 4);
      c.closePath(); c.fill();
      for (let k = 0; k < 22; k++) {
        const px = bk.x + (seededRand(k * 17.3) - 0.5) * (w * 0.88);
        const py = bk.y - 8 - seededRand(k * 43.1) * ch;
        c.fillStyle = k % 2 === 0 ? 'rgba(90,98,110,0.44)' : 'rgba(5,7,10,0.72)';
        c.beginPath(); c.arc(px, py, 1.3 + seededRand(k * 9.7) * 1.8, 0, Math.PI * 2); c.fill();
      }
    }

    // Optional sample label printed neatly near lower wall (strictly contained inside vessel width)
    if (bk.label) {
      const maxLw = Math.max(18, w - 6);
      c.font = '700 8.5px system-ui, sans-serif';
      const meas = c.measureText(bk.label).width;
      const lw = Math.min(maxLw, Math.max(Math.min(34, maxLw), meas + 10));
      c.fillStyle = 'rgba(246, 250, 254, 0.92)'; c.strokeStyle = 'rgba(15, 23, 42, 0.25)'; c.lineWidth = 0.8;
      c.beginPath(); c.roundRect(bk.x - lw * 0.5, bk.y - 24, lw, 16, 3); c.fill(); c.stroke();
      c.fillStyle = '#0f172a'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(bk.label, bk.x, bk.y - 16, lw - 4);
    }

    // Tyndall button on NaCl solubility lab (#005)
    if (NS.Engine && NS.Engine.state.experimentId === 'k8_b4_solutions' && bk.kind === 'beaker' && !isTilted) {
      c.fillStyle = bk.hasTyndallBeam ? '#ef4444' : '#334155';
      c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 1;
      c.beginPath(); c.roundRect(bk.x - 32, bk.y + 8, 64, 16, 8); c.fill(); c.stroke();
      c.fillStyle = '#fff'; c.font = '700 8.5px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(bk.hasTyndallBeam ? 'Tia sáng: ON' : 'Chiếu tia', bk.x, bk.y + 16);
    }
    c.restore();

    // Tactile bottom-lift pour handle when poised ready beside a funnel or vessel
    if (bk.pourReady && NS.Engine && NS.Engine.getBeakerPourGeom) {
      const g = NS.Engine.getBeakerPourGeom(bk);
      const st = NS.Engine.state;
      const isHi = (st.hoverTarget && st.hoverTarget.kind === 'vessel_pour_bottom' && st.hoverTarget.uid === bk.uid)
        || (st.dragTarget && st.dragTarget.kind === 'vessel_pour_bottom' && st.dragTarget.uid === bk.uid);
      drawPourBottomHint(c, g, false, isHi, !!bk.isLiftingBottom, !!bk.pouringStream);
    }
  }

  // -------------------- RUBBER STOPPER + CURVED GLASS DELIVERY TUBE --------------------

  function drawDeliveryTube(c, dt) {
    const st = NS.Engine.state;
    const g = getDeliveryTubeGeom(dt);
    const activeTarget = st.dragTarget || st.hoverTarget;
    const isActThis = !!(activeTarget && activeTarget.uid === dt.uid);
    const actKind = isActThis ? activeTarget.kind : null;

    c.save();
    // Subtle interactive highlight aura when hovering or dragging any part of the delivery tube
    if (isActThis) {
      c.save();
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.strokeStyle = 'rgba(56, 189, 248, 0.34)';
      c.lineWidth = 11.5;
      c.beginPath();
      if (actKind === 'delivery_outlet') {
        c.moveTo(g.ox, g.bendY); c.lineTo(g.ox, g.oy);
      } else {
        pPathDelivery(c, g);
      }
      c.stroke();
      c.restore();
    }

    // 1. Curved borosilicate glass delivery tube path
    drawGlassTubePath(c, (p) => pPathDelivery(p, g));

    // Subtle animated gas flow shimmer pulses along tube when gas is actively flowing!
    if ((dt.flowRate || 0) > 0.08) {
      const t = (st.time || 0) * 2.2;
      c.strokeStyle = isLightTheme()
        ? `rgba(14, 116, 144, ${dt.flowRate * 0.72})`
        : `rgba(224, 246, 255, ${dt.flowRate * 0.55})`;
      c.lineWidth = 2.0;
      c.setLineDash([6, 12]);
      c.lineDashOffset = -t * 36;
      c.beginPath();
      pPathDelivery(c, g);
      c.stroke();
      c.setLineDash([]);
    }

    // Crisp glass nozzle bevel ring at outlet tip so depth inside/outside test tube is unmistakably clear
    const light = isLightTheme();
    c.save();
    c.fillStyle = actKind === 'delivery_outlet'
      ? 'rgba(14, 165, 233, 0.45)'
      : (light ? 'rgba(148, 194, 232, 0.55)' : 'rgba(224, 244, 255, 0.34)');
    c.strokeStyle = actKind === 'delivery_outlet'
      ? (light ? 'rgba(2, 132, 199, 0.95)' : 'rgba(125, 211, 252, 0.95)')
      : glassStrokeCol(0.84);
    c.lineWidth = 1.15;
    c.beginPath(); c.ellipse(g.ox, g.oy, 3.3, 1.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();

    // Subtle translucent silicone grip collar on right vertical leg (visual affordance that tube can be touched & slid in/out!)
    const gripY = g.dst
      ? clamp(g.dst.y - g.dst.bounds.h - 14, g.bendY + 4, g.oy - 14)
      : clamp(g.bendY + Math.min(18, (g.oy - g.bendY) * 0.45), g.bendY + 2, g.oy - 8);
    if (g.oy - g.bendY > 14) {
      c.fillStyle = actKind === 'delivery_outlet'
        ? (light ? 'rgba(14, 165, 233, 0.62)' : 'rgba(56, 189, 248, 0.58)')
        : (light ? 'rgba(100, 148, 196, 0.54)' : 'rgba(148, 184, 214, 0.42)');
      c.strokeStyle = actKind === 'delivery_outlet'
        ? (light ? 'rgba(3, 105, 161, 0.95)' : 'rgba(186, 230, 253, 0.95)')
        : glassStrokeCol(0.82);
      c.lineWidth = 1.1;
      c.beginPath(); c.roundRect(g.ox - 5.2, gripY - 6, 10.4, 12, 3); c.fill(); c.stroke();
      c.strokeStyle = light ? 'rgba(255, 255, 255, 0.82)' : 'rgba(255, 255, 255, 0.55)'; c.lineWidth = 0.85;
      c.beginPath();
      c.moveTo(g.ox - 3.2, gripY - 2); c.lineTo(g.ox + 3.2, gripY - 2);
      c.moveTo(g.ox - 3.2, gripY + 2); c.lineTo(g.ox + 3.2, gripY + 2);
      c.stroke();
    }
    c.restore();

    // 2. Tapered dark-grey 1-hole rubber stopper (fits snugly into test tube mouth!)
    c.save();
    c.translate(g.sx, g.sy);
    c.rotate(g.ang);
    const stG = c.createLinearGradient(-13, 0, 13, 0);
    stG.addColorStop(0, '#1e242c'); stG.addColorStop(0.38, '#475569'); stG.addColorStop(0.75, '#2b3440'); stG.addColorStop(1, '#11161d');
    c.fillStyle = stG;
    c.strokeStyle = actKind === 'delivery_stopper' ? 'rgba(125, 211, 252, 0.95)' : 'rgba(148,163,184,0.45)';
    c.lineWidth = actKind === 'delivery_stopper' ? 1.6 : 1.0;
    c.beginPath();
    c.moveTo(-13.5, -10);
    c.lineTo(13.5, -10);
    c.lineTo(10.5, 9);
    c.lineTo(-10.5, 9);
    c.closePath();
    c.fill(); c.stroke();
    // Top rubber ellipse + center bored hole around glass tube
    c.fillStyle = '#334155';
    c.beginPath(); c.ellipse(0, -10, 13.5, 3.0, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#0b1118';
    c.beginPath(); c.ellipse(0, -10, 4.2, 1.5, 0, 0, Math.PI * 2); c.fill();

    // 2b. When plugged into a test tube, draw the tube's FRONT glass wall & rolled outer mouth rim OVER the inserted lower half of the stopper!
    if (g.src) {
      const hw = (g.src.bounds && g.src.bounds.w ? g.src.bounds.w : 24) * 0.5;
      // Translucent borosilicate front glass layer covering the submerged lower rubber plug
      c.save();
      c.beginPath();
      c.ellipse(0, 2.4, hw, 2.6, 0, 0, Math.PI);
      c.lineTo(-hw, 11.5);
      c.lineTo(hw, 11.5);
      c.closePath();
      c.fillStyle = createGlassBodyGrad(c, -hw, hw);
      c.fill();
      c.restore();

      // Crisp left & right outer glass walls of the test tube framing the inserted stopper
      c.strokeStyle = glassStrokeCol(0.84);
      c.lineWidth = light ? 1.65 : 1.5;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-hw, 2.5); c.lineTo(-hw, 13.5);
      c.moveTo(hw, 2.5); c.lineTo(hw, 13.5);
      c.stroke();

      // Subtle vertical glass specular highlight streak over inserted rubber plug
      c.strokeStyle = light ? 'rgba(255,255,255,0.68)' : 'rgba(255,255,255,0.44)';
      c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(-hw + 3.4, 5.0); c.lineTo(-hw + 3.4, 12.0); c.stroke();

      // Front half of the rolled glass mouth rim wrapping clearly IN FRONT OF the rubber stopper
      c.strokeStyle = glassStrokeCol(0.95);
      c.lineWidth = light ? 1.65 : 1.5;
      c.beginPath(); c.ellipse(0, 2.4, hw + 1.2, 2.7, 0, 0, Math.PI); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.88)';
      c.lineWidth = 0.85;
      c.beginPath(); c.ellipse(0, 2.2, hw + 0.4, 2.2, 0, Math.PI * 0.58, Math.PI * 0.88); c.stroke();
    }
    c.restore();

    c.restore();
  }

  function pPathDelivery(p, g) {
    p.moveTo(g.sx, g.sy);
    p.lineTo(g.stemTopX, g.stemTopY);
    p.quadraticCurveTo(g.c1x, g.archTopY, g.midX, g.archTopY);
    p.quadraticCurveTo(g.ox, g.archTopY, g.ox, g.bendY);
    p.lineTo(g.ox, g.oy);
  }

  function drawPourBottomHint(c, g, isBottle, isHi, isLifting, isFlowing) {
    const light = isLightTheme();
    const t = (NS.Engine && NS.Engine.state.time) || 0;
    const bob = isLifting ? 0 : Math.sin(t * 4.5) * 2.2;
    const cx = g.botX, cy = g.botY;
    const isVi = !NS.I18n || NS.I18n.getLang() === 'vi';
    c.save();

    // Soft tactile pulse ring right at the bottom of the tilted bottle/beaker
    const ringR = isHi || isLifting ? 15.5 : 13.5;
    c.fillStyle = isFlowing
      ? (light ? 'rgba(16, 185, 129, 0.24)' : 'rgba(52, 211, 153, 0.28)')
      : (isHi ? (light ? 'rgba(2, 132, 199, 0.26)' : 'rgba(56, 189, 248, 0.30)') : (light ? 'rgba(2, 132, 199, 0.16)' : 'rgba(56, 189, 248, 0.20)'));
    c.strokeStyle = isFlowing ? '#10b981' : (isHi ? (light ? '#0369a1' : '#7dd3fc') : (light ? '#0284c7' : '#38bdf8'));
    c.lineWidth = isHi || isLifting ? 2.0 : 1.5;
    c.beginPath(); c.arc(cx, cy, ringR, 0, Math.PI * 2); c.fill(); c.stroke();

    // Upward lift arrow inside the tactile bottom ring
    c.strokeStyle = isFlowing ? (light ? '#047857' : '#a7f3d0') : (light ? '#0369a1' : '#e0f2fe');
    c.lineWidth = 2.1; c.lineCap = 'round'; c.lineJoin = 'round';
    const ay = cy + bob * 0.5;
    c.beginPath();
    c.moveTo(cx, ay + 5.5); c.lineTo(cx, ay - 5.5);
    c.moveTo(cx - 4.2, ay - 1.5); c.lineTo(cx, ay - 5.8); c.lineTo(cx + 4.2, ay - 1.5);
    c.stroke();

    // Compact action cue pill beside bottom (never overlaps pouring stream!)
    const sideDir = g.side >= 0 ? -1 : 1; // outer side away from target mouth
    const label = isFlowing
      ? (isVi ? '💧 Đang rót' : '💧 Pouring')
      : (isVi ? '↑ Kéo đáy lên rót' : '↑ Lift bottom');
    c.font = '700 9.5px system-ui, -apple-system, sans-serif';
    const tw = c.measureText(label).width + 14;
    const px = cx + sideDir * (ringR + 6 + tw * 0.5);
    const py = cy + bob * 0.35;
    c.fillStyle = light ? 'rgba(255, 255, 255, 0.94)' : 'rgba(15, 23, 42, 0.90)';
    c.strokeStyle = isFlowing ? '#10b981' : (light ? '#0284c7' : '#38bdf8');
    c.lineWidth = 1.15;
    c.beginPath(); c.roundRect(px - tw * 0.5, py - 10, tw, 20, 10); c.fill(); c.stroke();
    c.fillStyle = isFlowing ? (light ? '#047857' : '#6ee7b7') : (light ? '#0c4a6e' : '#bae6fd');
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(label, px, py + 0.5);
    c.restore();
  }

  function drawActivePourStreams(c, st) {
    // 1. Water / liquid bottle pouring stream into 250 mL beaker (slider auto-pour)
    if (st.activeBottlePour) {
      const ap = st.activeBottlePour;
      const bot = st.bottles.find((b) => b.uid === ap.bottleUid);
      const bk = st.vessels.find((v) => v.uid === ap.beakerUid);
      if (bot && bk) {
        const g = NS.Engine.getBottlePourGeom(bot);
        const surfY = bk.liquidVol > 0.5 ? NS.Engine.getTubeSurfaceY(bk) : (bk.y - 6);
        const ex = bk.x + ap.side * 6;
        drawPourLiquidArc(c, g.lipX, g.lipY, ex, surfY, 'rgba(196, 234, 255, 0.58)', 4.2);
      }
    }
    // 1b. Tactile Bottle -> Gas Washing Bottle / Beaker pouring stream
    (st.bottles || []).forEach((bot) => {
      if (bot.pouringStream) {
        const ps = bot.pouringStream;
        drawPourLiquidArc(c, ps.x1, ps.y1, ps.x2, ps.y2, ps.color, ps.width || 3.8);
      }
    });
    // 2. Vessel (beaker / erlenmeyer / tube) pouring stream into another vessel OR Acetylene glass funnel!
    st.vessels.forEach((v) => {
      if (v.pouringStream) {
        const ps = v.pouringStream;
        drawPourLiquidArc(c, ps.x1, ps.y1, ps.x2, ps.y2, ps.color, ps.width || (v.kind === 'tube' ? 3.0 : 3.8));
      }
    });
  }

  function drawPourLiquidArc(c, x1, y1, x2, y2, col, width) {
    c.save();
    c.lineCap = 'round';
    // Translucent refractive liquid stream arc
    c.strokeStyle = col; c.lineWidth = width;
    c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) * 0.5 + (x2 - x1) * 0.12, y1 + 10, x2, y2); c.stroke();
    // Crisp specular center highlight on stream
    c.strokeStyle = 'rgba(255, 255, 255, 0.78)'; c.lineWidth = Math.max(1.0, width * 0.34);
    c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) * 0.5 + (x2 - x1) * 0.12, y1 + 10, x2, y2); c.stroke();
    // Splash ripple ring at impact surface
    c.strokeStyle = 'rgba(255, 255, 255, 0.65)'; c.lineWidth = 1.0;
    c.beginPath(); c.ellipse(x2, y2, 6 + Math.sin((NS.Engine.state.time || 0) * 24) * 2.5, 2.2, 0, 0, Math.PI * 2); c.stroke();
    c.restore();
  }

  function drawTubeRackBack(c, rk) {
    const left = rk.x - rk.w * 0.5, first = rk.slots[0] || { bottomY: rk.y - 10 }, shelfTopY = first.bottomY - 3, railY = rk.y - rk.h + 16;
    c.save(); drawShadowEllipse(c, rk.x, rk.y + 3, rk.w * 0.56, 10, 0.46);
    const postGrad = c.createLinearGradient(left, 0, left + 12, 0);
    postGrad.addColorStop(0, '#7c4d2b'); postGrad.addColorStop(0.5, '#a66b3c'); postGrad.addColorStop(1, '#5e381d');
    c.fillStyle = postGrad; c.beginPath(); c.roundRect(left + 2, railY - 4, 10, rk.y - railY + 2, 2); c.roundRect(left + rk.w - 12, railY - 4, 10, rk.y - railY + 2, 2); c.fill();
    const shelfGrad = c.createLinearGradient(0, shelfTopY, 0, shelfTopY + 13);
    shelfGrad.addColorStop(0, '#b57846'); shelfGrad.addColorStop(0.5, '#8c5830'); shelfGrad.addColorStop(1, '#5c361b');
    c.fillStyle = shelfGrad; c.beginPath(); c.roundRect(left, shelfTopY, rk.w, 13, 3); c.fill();
    rk.slots.forEach((sl) => { c.fillStyle = 'rgba(24,14,7,0.62)'; c.beginPath(); c.ellipse(sl.x, first.bottomY, 13, 3.6, 0, 0, Math.PI * 2); c.fill(); });
    c.fillStyle = '#734525'; c.beginPath(); c.roundRect(left + 4, railY - 6, rk.w - 8, 9, 2); c.fill();
    c.restore();
  }

  function drawTubeRackFront(c, rk) {
    const left = rk.x - rk.w * 0.5, railY = rk.y - rk.h + 16;
    c.save();
    const railGrad = c.createLinearGradient(0, railY - 2, 0, railY + 10);
    railGrad.addColorStop(0, '#c88b58'); railGrad.addColorStop(0.55, '#965f34'); railGrad.addColorStop(1, '#683f20');
    c.fillStyle = railGrad; c.beginPath(); c.roundRect(left, railY, rk.w, 11, 3); c.fill();
    // Subtle wood grain strokes
    c.strokeStyle = 'rgba(62, 32, 12, 0.22)'; c.lineWidth = 0.8;
    for (let g = 0; g < 3; g++) {
      c.beginPath(); c.moveTo(left + 6, railY + 3 + g * 3); c.lineTo(left + rk.w - 6, railY + 3.5 + g * 2.8); c.stroke();
    }
    c.strokeStyle = 'rgba(255,224,190,0.28)'; c.lineWidth = 1; c.strokeRect(left + 0.5, railY + 0.5, rk.w - 1, 10);
    rk.slots.forEach((sl) => { c.strokeStyle = 'rgba(42,22,10,0.55)'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(sl.x, railY + 1, 13.5, 2.8, 0, 0, Math.PI); c.stroke(); });
    c.restore();
  }

  // -------------------- TEST TUBE (WITH 2-LAYER ESTER, SILVER MIRROR, CARBON FOAM, NO2) --------------------

  function drawTestTube(c, v) {
    c.save();
    const ang = NS.Engine.getTubeAngle(v);
    if (Math.abs(ang) > 0.005) {
      const pv = NS.Engine.getVesselPivot(v);
      c.translate(pv.px, pv.py);
      c.rotate(ang);
      drawTestTubeGeometry(c, v, 0, pv.dBot);
    } else {
      drawTestTubeGeometry(c, v, v.x, v.y);
    }
    c.restore();
  }

  function drawWoodenClampedTube(c, v) {
    c.save(); c.translate(v.heldX, v.heldY); c.rotate(v.tilt);
    drawWoodenClampBackJaw(c, 0, 0);
    drawTestTubeGeometry(c, v, 0, v.bounds.h * (2 / 3));
    drawWoodenClampGeometry(c, 0, 0, true);
    c.restore();
  }

  function drawTestTubeGeometry(c, v, cx, botY) {
    const w = v.bounds.w, h = v.bounds.h, hw = w * 0.5, topY = botY - h;
    if (!v.inRack && !v.inBeakerUid && !v.clampedBy && !v.ironStandUid && !v.inWaterBathUid && Math.abs(v.pourTilt || 0) < 0.05) {
      drawShadowEllipse(c, cx, botY + 3, hw + 5, 4, 0.36);
    }

    // Optional dark contrast card behind tube for crisp white AgCl precipitate visibility (#048)
    if (v.darkBackdrop) {
      c.save();
      c.fillStyle = 'rgba(15, 23, 42, 0.88)'; c.strokeStyle = 'rgba(148, 163, 184, 0.45)'; c.lineWidth = 1;
      c.beginPath(); c.roundRect(cx - hw - 12, topY + 28, w + 24, h - 34, 4); c.fill(); c.stroke();
      c.restore();
    }

    const tubeSurfY = v.liquidVol > 0.5 ? (botY - NS.Engine.getTubeLiquidHeight(v)) : botY;

    c.save();
    c.beginPath(); c.moveTo(cx - hw + 1.5, topY + 3); c.lineTo(cx - hw + 1.5, botY - hw);
    c.arc(cx, botY - hw, hw - 1.5, Math.PI, 0, true); c.lineTo(cx + hw - 1.5, topY + 3); c.closePath();
    c.clip();

    // Sealed NO2 Equilibrium Gas Fill
    if (v.gasNO2) {
      const d = v.no2Depth;
      c.fillStyle = `rgba(${Math.round(168 - 52 * d)}, ${Math.round(92 - 64 * d)}, ${Math.round(40 - 30 * d)}, ${0.22 + d * 0.68})`;
      c.fillRect(cx - hw, topY + 10, w, h);
    }

    // Liquid column (photorealistic transparent optical liquids + colored solutions + 2-layer separation!)
    if (v.liquidVol > 0.5) {
      const liqH = NS.Engine.getTubeLiquidHeight(v);
      const surfY = botY - liqH;
      drawRealisticLiquidColumn(c, cx, hw, surfY, botY, v, v.liquidRGBA, false);
    }

    // Precipitate layer (blooming swirling clouds + gelatinous/silky sediment bed!)
    if (v.precipitate && v.precipitate.amount > 0.02) {
      const liqH = v.liquidVol > 0.5 ? NS.Engine.getTubeLiquidHeight(v) : 34;
      drawRealisticPrecipitate(c, cx, hw, botY, liqH, v);
    }

    // Rising Porous Black Carbon Foam Column (Sucrose + H2SO4 conc)
    if (v.carbonFoam > 0.02) {
      const ch = v.carbonFoam * (h * 0.88);
      const cGrad = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
      cGrad.addColorStop(0, '#090b0e'); cGrad.addColorStop(0.4, '#1f242c'); cGrad.addColorStop(1, '#0d1015');
      c.fillStyle = cGrad;
      c.beginPath(); c.roundRect(cx - hw + 2.2, botY - ch - 4, w - 4.4, ch + 6, [6, 6, 4, 4]); c.fill();
      for (let k = 0; k < 18; k++) {
        const px = cx + (seededRand(k * 17.3) - 0.5) * (w - 8);
        const py = botY - 6 - seededRand(k * 43.1) * ch;
        c.fillStyle = k % 2 === 0 ? 'rgba(90,98,110,0.42)' : 'rgba(5,7,10,0.68)';
        c.beginPath(); c.arc(px, py, 1.1 + seededRand(k * 9.7) * 1.5, 0, Math.PI * 2); c.fill();
      }
    }

    // Solid particles: group powders into realistic granular powder beds that shrink smoothly as they dissolve!
    const powderGroups = {};
    const discreteSolids = [];
    v.solids.forEach((s) => {
      if (s.form === 'powder') {
        if (!powderGroups[s.chemId]) powderGroups[s.chemId] = { chemId: s.chemId, color: s.color, mass: 0, maxMass: 0, count: 0, seed: s.seed || 17 };
        powderGroups[s.chemId].mass += Math.max(0, s.mass || 0);
        powderGroups[s.chemId].maxMass += Math.max(0.15, s.maxMass || 0.55);
        powderGroups[s.chemId].count += 1;
      } else {
        discreteSolids.push(s);
      }
    });

    const powderKeys = Object.keys(powderGroups);
    const hasFeSMix = !!(powderGroups.Fe && powderGroups.S);
    const feSProg = v.feSProgress || 0;
    const totalPowderH = Math.min(28, Object.values(powderGroups).reduce((acc, pg) => {
      const frac = clamp(pg.mass / Math.max(0.01, pg.maxMass), 0, 1);
      return acc + clamp(6 + Math.sqrt(pg.maxMass) * 3.8, 5, 16) * Math.pow(frac, 0.65);
    }, 0));

    powderKeys.forEach((key, idx) => {
      const pg = powderGroups[key];
      const frac = clamp(pg.mass / Math.max(0.01, pg.maxMass), 0, 1);
      if (frac <= 0.01) return;
      const rgb = parseColorToRGB(pg.color);
      const isMagneticFe = pg.chemId === 'Fe' && !v.feSReacted;
      const magX = isMagneticFe ? (v.feMagOffsetX || 0) : 0;
      const magY = isMagneticFe ? (v.feMagOffsetY || 0) : 0;
      const baseBedH = clamp(6.5 + Math.sqrt(pg.maxMass) * 4.4 + pg.count * 0.45, 6, 26);
      const bedH = Math.max(1.2, baseBedH * Math.pow(frac, 0.65));
      const moundW = (w - 3) * (0.18 + 0.82 * Math.pow(frac, 0.45));
      const grainN = Math.max(3, Math.round(Math.min(64, 24 + pg.count * 4) * frac));

      if (isMagneticFe && (Math.abs(magX) > 1.0 || magY > 2.0)) {
        // Dynamic ferromagnetic iron powder climbing & tracking the bar magnet along the inner glass wall!
        const wallX = cx + clamp(magX * 1.25, -(hw - 3.5), hw - 3.5);
        const clusterY = botY - 5 - clamp(magY, 0, h - 28);
        const pullDir = magX < 0 ? -1 : 1;
        // Core iron filings clump clinging to glass wall
        const clumpG = c.createRadialGradient(wallX, clusterY, 1, wallX, clusterY, 10.5);
        clumpG.addColorStop(0, '#1f2937'); clumpG.addColorStop(0.65, '#4b5563'); clumpG.addColorStop(1, 'rgba(75,85,99,0)');
        c.fillStyle = clumpG;
        c.beginPath(); c.ellipse(wallX, clusterY, 7.5, 10.5, 0, 0, Math.PI * 2); c.fill();
        // Spiky ferromagnetic field-line bristles pointing toward the magnet!
        c.strokeStyle = '#374151'; c.lineWidth = 1.15;
        for (let k = 0; k < 24; k++) {
          const r1 = seededRand(pg.seed + k * 13.7) - 0.5;
          const r2 = seededRand(pg.seed + k * 29.1) - 0.5;
          const gx = wallX - pullDir * (1.2 + Math.abs(r1) * 7.5);
          const gy = clusterY + r2 * 16;
          c.fillStyle = k % 3 === 0 ? '#9ca3af' : '#374151';
          c.fillRect(gx - 0.7, gy - 0.7, 1.5, 1.3);
          if (k % 2 === 0) {
            c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx - pullDir * 3.8, gy + r2 * 4); c.stroke();
          }
        }
      } else {
        const shiftX = (powderKeys.length > 1 ? (idx === 0 ? -2.0 : 2.0) : 0);
        drawPowderMound(c, cx + shiftX, botY - 1.5 - idx * 2.2, moundW, bedH, rgb, pg.seed + idx * 31, grainN);
        // Subtle powder dust flecks clinging slightly above the powder bed on inner glass (fading as powder dissolves)
        const dustN = Math.round(10 * frac);
        for (let d = 0; d < dustN; d++) {
          const dx = cx + (seededRand(pg.seed + d * 13.7) - 0.5) * Math.max(4, moundW - 3);
          const dy = botY - bedH - 2 - seededRand(pg.seed + d * 29.3) * (14 * frac);
          c.fillStyle = rgbaStr(rgb[0], rgb[1], rgb[2], 0.36 * frac);
          c.fillRect(dx, dy, 1.1, 1.1);
        }
      }
    });

    // Progressive smooth RED-HOT spreading reaction front for Fe + S -> FeS (NO explosion!)
    if (hasFeSMix && (v.feSIgnited || (v.feSCooling || 0) > 0.02)) {
      const mH = Math.max(16, totalPowderH + 3);
      const frontH = v.feSReacted ? mH : (feSProg * (mH + 4));
      // 1. Dark charcoal-black FeS already formed behind the glowing red front
      if (!v.feSReacted && frontH > 2) {
        const darkGrad = c.createLinearGradient(0, botY - frontH, 0, botY);
        darkGrad.addColorStop(0, 'rgba(30, 32, 38, 0.25)');
        darkGrad.addColorStop(0.35, 'rgba(24, 26, 32, 0.94)');
        darkGrad.addColorStop(1, 'rgba(18, 20, 26, 0.98)');
        c.fillStyle = darkGrad;
        c.fillRect(cx - hw, botY - frontH, w, frontH);
      }
      // 2. Smooth incandescent red-orange glowing front travelling upward through the powder!
      const glowInt = clamp(v.feSGlow || 0, 0, 1);
      if (glowInt > 0.02) {
        const frontY = v.feSReacted ? (botY - mH * 0.48) : (botY - Math.min(mH, frontH));
        const glowR = v.feSReacted ? (mH * 0.85) : 14;
        const rg = c.createRadialGradient(cx, frontY, 1.5, cx, frontY, glowR);
        rg.addColorStop(0, `rgba(255, 224, 150, ${glowInt * 0.92})`);
        rg.addColorStop(0.35, `rgba(255, 92, 24, ${glowInt * 0.86})`);
        rg.addColorStop(0.72, `rgba(220, 38, 24, ${glowInt * 0.56})`);
        rg.addColorStop(1, 'rgba(185, 28, 28, 0)');
        c.fillStyle = rg;
        c.beginPath(); c.ellipse(cx, frontY, hw + 2, glowR, 0, 0, Math.PI * 2); c.fill();

        // Warm glowing ember flecks inside the heated solid mass
        for (let em = 0; em < 12; em++) {
          const ex = cx + (seededRand(em * 19.7 + 3) - 0.5) * (w - 6);
          const ey = botY - 2 - seededRand(em * 37.3 + 9) * Math.min(mH, frontH + 2);
          c.fillStyle = `rgba(255, ${Math.round(90 + seededRand(em * 7) * 90)}, 36, ${glowInt * 0.72})`;
          c.fillRect(ex, ey, 1.6, 1.4);
        }
      }
    }

    discreteSolids.forEach((s, idx) => {
      const sy = botY - Math.max(4.5, v.y - s.y);
      const magShift = (v.magnetPull && (s.chemId === 'Fe' || s.chemId === 'Fe_nail') && !v.feSReacted) ? v.magnetPull * 5.5 : 0;
      const sx = cx + clamp(s.rx + magShift, -(hw - 4), hw - 4);
      const rgb = parseColorToRGB(s.color);
      const seed = s.seed || (s.rx * 37 + s.radius * 91);

      if (s.form === 'nail') {
        const nailAng = (idx % 2 === 0 ? 0.14 : -0.14);
        drawIronNail(c, cx + (idx % 2 === 0 ? -1.5 : 1.5), botY - 27 - idx * 3, 46, nailAng, s.coatingColor, s.coatingProgress, s.chemId, tubeSurfY);
      } else if (s.form === 'ribbon') {
        drawRibbonPiece(c, sx, sy, s.radius * 1.45, seed, rgb);
      } else if (s.form === 'crystals') {
        drawCrystalFacet(c, sx, sy, s.radius * 1.15, seed, rgb);
      } else if (s.form === 'cotton') {
        drawCottonTuft(c, sx, sy, s.radius * 1.3, seed);
      } else if (s.form === 'tablet') {
        drawTabletPiece(c, sx, sy, s.radius * 1.25, rgb);
      } else if (s.form === 'ice_cube') {
        drawIceCubePiece(c, sx, sy, s.radius * 1.2, seed);
      } else {
        // Chips, granules, alkali chunks: faceted/jagged angular 3D fragments
        const fg = c.createLinearGradient(sx - s.radius, sy - s.radius, sx + s.radius, sy + s.radius);
        fg.addColorStop(0, rgbaStr(rgb[0] * 1.22, rgb[1] * 1.22, rgb[2] * 1.22, 0.98));
        fg.addColorStop(0.55, rgbaStr(rgb[0], rgb[1], rgb[2], 0.98));
        fg.addColorStop(1, rgbaStr(rgb[0] * 0.62, rgb[1] * 0.62, rgb[2] * 0.62, 0.98));
        c.fillStyle = fg;
        drawIrregularPoly(c, sx, sy, s.radius * 1.12, seed, 6, 1.15, 0.88);
        c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 0.7; c.stroke();
        if (s.coatingColor && s.coatingProgress > 0.05) {
          c.strokeStyle = s.coatingColor;
          c.lineWidth = 1.5 + s.coatingProgress * 1.8;
          drawIrregularPoly(c, sx, sy, s.radius * 1.16, seed, 6, 1.15, 0.88);
          c.stroke();
          c.fillStyle = s.coatingColor;
          for (let m = 0; m < 4; m++) {
            const ang = seededRand(seed + m * 17) * Math.PI * 2;
            c.beginPath(); c.arc(sx + Math.cos(ang) * s.radius * 0.85, sy + Math.sin(ang) * s.radius * 0.7, 0.9 + s.coatingProgress * 0.7, 0, Math.PI * 2); c.fill();
          }
        }
      }
    });

    // Exothermic incandescent flash (Al+S)
    if (v.glowFlash > 0.02) {
      const fg = c.createRadialGradient(cx, botY - 14, 1, cx, botY - 14, 26);
      fg.addColorStop(0, `rgba(255, 252, 224, ${Math.min(1, v.glowFlash * 1.1)})`);
      fg.addColorStop(0.38, `rgba(251, 146, 60, ${v.glowFlash * 0.82})`);
      fg.addColorStop(0.75, `rgba(234, 88, 12, ${v.glowFlash * 0.35})`);
      fg.addColorStop(1, 'rgba(234, 88, 12, 0)');
      c.fillStyle = fg; c.beginPath(); c.arc(cx, botY - 14, 26, 0, Math.PI * 2); c.fill();
    }

    // Photorealistic pure colorless gas bubbles
    v.bubbles.forEach((bb) => {
      const by = botY - (v.y - bb.y), bx = cx + bb.rx;
      drawRealisticBubble(c, bx, by, bb.r);
    });

    // Subtle translucent warm O2 mist (NEVER thick opaque white smoke fog on H2O2 + MnO2!)
    if ((v.h2o2Vapor || 0) > 0.05 && v.liquidVol > 0.5) {
      const vap = Math.min(0.28, v.h2o2Vapor * 0.28);
      const liqH = NS.Engine.getTubeLiquidHeight(v);
      const surfY = botY - liqH;
      const headH = Math.max(12, surfY - topY);
      const colG = c.createLinearGradient(0, topY, 0, surfY);
      colG.addColorStop(0, `rgba(244, 250, 255, ${vap * 0.25})`);
      colG.addColorStop(1, `rgba(255, 255, 255, ${vap * 0.35})`);
      c.fillStyle = colG;
      c.fillRect(cx - hw + 1.5, topY + 2, w - 3, headH);
    }

    // Gleaming Metallic Silver Mirror Coating STRICTLY bounded to the liquid meniscus height!
    if (v.silverMirror > 0.03 && v.liquidVol > 0.5) {
      const mirrorTop = Math.max(topY + 12, tubeSurfY - 2);
      const smGrad = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
      smGrad.addColorStop(0, `rgba(148, 163, 184, ${v.silverMirror * 0.94})`);
      smGrad.addColorStop(0.22, `rgba(255, 255, 255, ${v.silverMirror * 0.98})`);
      smGrad.addColorStop(0.42, `rgba(203, 213, 225, ${v.silverMirror * 0.92})`);
      smGrad.addColorStop(0.68, `rgba(100, 116, 139, ${v.silverMirror * 0.88})`);
      smGrad.addColorStop(0.86, `rgba(241, 245, 249, ${v.silverMirror * 0.96})`);
      smGrad.addColorStop(1, `rgba(148, 163, 184, ${v.silverMirror * 0.92})`);
      c.fillStyle = smGrad;
      c.fillRect(cx - hw, mirrorTop, w, botY - mirrorTop + 2);
      c.fillStyle = `rgba(255, 255, 255, ${v.silverMirror * 0.52})`;
      c.fillRect(cx - hw * 0.52, mirrorTop + 3, 3.2, Math.max(2, botY - mirrorTop - 8));
    }

    // Tiny porous ceramic boiling chips at bottom
    if (v.boilingChips) {
      c.fillStyle = '#d6c3a5';
      [-4.2, 0.8, 4.5].forEach((bx, bi) => {
        c.beginPath(); c.arc(cx + bx, botY - 4 - (bi % 2) * 1.5, 1.8, 0, Math.PI * 2); c.fill();
      });
    }

    c.restore();

    // Multi-peak porous black carbon foam tower overflowing ABOVE tube rim (Sucrose + H2SO4 conc)
    if (v.carbonFoam > 0.72) {
      const overH = (v.carbonFoam - 0.70) * 58;
      const cfG = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
      cfG.addColorStop(0, '#090b0e'); cfG.addColorStop(0.42, '#222831'); cfG.addColorStop(1, '#0d1015');
      c.fillStyle = cfG;
      c.beginPath();
      c.moveTo(cx - hw + 2, topY + 5);
      c.quadraticCurveTo(cx - hw - 1, topY - overH * 0.65, cx - 3, topY - overH);
      c.quadraticCurveTo(cx + 4, topY - overH * 1.12, cx + hw - 1, topY - overH * 0.45);
      c.lineTo(cx + hw - 2, topY + 5);
      c.closePath(); c.fill();
    }

    // Back half of glass mouth rim (drawn behind any inserted rubber stopper)
    c.strokeStyle = glassStrokeCol(0.48); c.lineWidth = 1.15;
    c.beginPath(); c.ellipse(cx, topY + 2.4, hw + 1.2, 2.7, 0, Math.PI, Math.PI * 2); c.stroke();

    // Rubber stopper on sealed NO2 tube or stoppered tube (drawn BEFORE front glass wall & front rim so outer glass rim stays clearly visible!)
    if (v.gasNO2 || v.stoppered) {
      const stG = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
      stG.addColorStop(0, '#1e293b'); stG.addColorStop(0.4, '#475569'); stG.addColorStop(1, '#0f172a');
      c.fillStyle = stG; c.strokeStyle = '#64748b'; c.lineWidth = 1;
      c.beginPath();
      c.moveTo(cx - hw - 0.5, topY - 9);
      c.lineTo(cx + hw + 0.5, topY - 9);
      c.lineTo(cx + hw - 2.2, topY + 9);
      c.lineTo(cx - hw + 2.2, topY + 9);
      c.closePath();
      c.fill(); c.stroke();
      c.fillStyle = '#334155';
      c.beginPath(); c.ellipse(cx, topY - 9, hw + 0.5, 2.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    }

    // Outer borosilicate tube with dual specular reflection bands (NO horizontal cut line across mouth!)
    c.fillStyle = createGlassBodyGrad(c, cx - hw, cx + hw);
    c.beginPath();
    c.moveTo(cx - hw, topY + 2.5);
    c.lineTo(cx - hw, botY - hw);
    c.arc(cx, botY - hw, hw, Math.PI, 0, true);
    c.lineTo(cx + hw, topY + 2.5);
    c.ellipse(cx, topY + 2.5, hw, 2.7, 0, 0, Math.PI, true);
    c.fill();

    c.strokeStyle = glassStrokeCol(0.76); c.lineWidth = isLightTheme() ? 1.6 : 1.45; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - hw, topY + 2.5);
    c.lineTo(cx - hw, botY - hw);
    c.arc(cx, botY - hw, hw, Math.PI, 0, true);
    c.lineTo(cx + hw, topY + 2.5);
    c.stroke();

    c.strokeStyle = isLightTheme() ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.48)'; c.lineWidth = 1.85;
    c.beginPath(); c.moveTo(cx - hw + 3.4, topY + 8); c.lineTo(cx - hw + 3.4, botY - hw - 4); c.stroke();
    c.strokeStyle = isLightTheme() ? 'rgba(255,255,255,0.42)' : 'rgba(220,242,255,0.22)'; c.lineWidth = 1.0;
    c.beginPath(); c.moveTo(cx + hw - 3.6, topY + 10); c.lineTo(cx + hw - 3.6, botY - hw - 6); c.stroke();

    c.strokeStyle = glassStrokeCol(0.92); c.lineWidth = isLightTheme() ? 1.55 : 1.4;
    c.beginPath(); c.ellipse(cx, topY + 2.4, hw + 1.2, 2.7, 0, 0, Math.PI); c.stroke();

    // Neat sample label strictly contained inside the test tube glass walls (never protrudes outside!)
    if (v.sampleLabel || v.tubeLabel) {
      const txt = String(v.sampleLabel || v.tubeLabel).trim();
      const maxBoxW = Math.max(12, w - 3.6); // Strictly inside outer glass walls (20.4px inside 24px tube)
      const padX = 1.6;
      const maxTextW = maxBoxW - padX * 2;

      // Determine whether to render 1 crisp line or wrap into 2 balanced lines
      let lines = [txt];
      c.font = '700 6.4px system-ui, sans-serif';
      if (c.measureText(txt).width > maxTextW) {
        const spIdx = txt.indexOf(' ');
        if (spIdx > 0 && spIdx < txt.length - 1) {
          lines = [txt.slice(0, spIdx).trim(), txt.slice(spIdx + 1).trim()];
        } else {
          const plusIdx = txt.indexOf('+', 1);
          const dashIdx = txt.indexOf('–', 1);
          if (plusIdx > 0 && plusIdx < txt.length - 1) {
            lines = [txt.slice(0, plusIdx), txt.slice(plusIdx)];
          } else if (dashIdx > 0 && dashIdx < txt.length - 1) {
            lines = [txt.slice(0, dashIdx + 1), txt.slice(dashIdx + 1)];
          }
        }
      }

      // Pick the largest readable font size (7.2px -> 5.2px) that fits strictly inside maxTextW
      let fontSize = lines.length === 1 ? 7.2 : 6.2;
      let maxLineW = 0;
      for (; fontSize >= 5.2; fontSize -= 0.4) {
        c.font = `700 ${fontSize.toFixed(1)}px system-ui, sans-serif`;
        maxLineW = lines.reduce((m, ln) => Math.max(m, c.measureText(ln).width), 0);
        if (maxLineW <= maxTextW) break;
      }
      fontSize = Math.max(5.2, fontSize);
      c.font = `700 ${fontSize.toFixed(1)}px system-ui, sans-serif`;
      maxLineW = lines.reduce((m, ln) => Math.max(m, c.measureText(ln).width), 0);

      const bw = Math.min(maxBoxW, Math.max(13, Math.min(maxTextW, maxLineW) + padX * 2));
      const bh = lines.length === 2 ? 16.5 : 11.5;
      const boxTop = topY + 18;

      c.save();
      c.fillStyle = 'rgba(248, 250, 252, 0.92)'; c.strokeStyle = 'rgba(15, 23, 42, 0.28)'; c.lineWidth = 0.7;
      c.beginPath(); c.roundRect(cx - bw * 0.5, boxTop, bw, bh, 2.5); c.fill(); c.stroke();
      c.clip();
      c.fillStyle = '#0f172a'; c.textAlign = 'center'; c.textBaseline = 'middle';
      if (lines.length === 1) {
        c.fillText(lines[0], cx, boxTop + bh * 0.5 + 0.2, maxTextW);
      } else {
        c.fillText(lines[0], cx, boxTop + bh * 0.29, maxTextW);
        c.fillText(lines[1], cx, boxTop + bh * 0.73, maxTextW);
      }
      c.restore();
    }

    if (v.cracked && v.crackLines.length) {
      c.strokeStyle = 'rgba(244,252,255,0.92)'; c.lineWidth = 1.4;
      v.crackLines.forEach((ln) => { c.beginPath(); c.moveTo(cx + ln.x1, botY + ln.y1); c.lineTo(cx + ln.x2, botY + ln.y2); c.stroke(); });
    }
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerp(a, b, t) { return a + (b - a) * clamp(t, 0, 1); }

  // =========================================================================
  // PHOTOREALISTIC SOLID MORPHOLOGY & COLOR HELPERS
  // =========================================================================

  function seededRand(seed) {
    const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  }

  function parseColorToRGB(col) {
    if (!col || typeof col !== 'string') return [203, 213, 225, 1];
    const s = col.trim();
    if (s.startsWith('#')) {
      let hex = s.slice(1);
      if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      const n = parseInt(hex.slice(0, 6), 16);
      if (!Number.isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
    }
    const m = s.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (m) return [+m[1], +m[2], +m[3], m[4] !== undefined ? +m[4] : 1];
    return [203, 213, 225, 1];
  }

  function rgbaStr(r, g, b, a) {
    return `rgba(${clamp(Math.round(r), 0, 255)}, ${clamp(Math.round(g), 0, 255)}, ${clamp(Math.round(b), 0, 255)}, ${clamp(a !== undefined ? a : 1, 0, 1)})`;
  }

  function drawIrregularPoly(c, x, y, r, seed, sides, stretchX, stretchY) {
    const n = sides || 6, sx = stretchX || 1, sy = stretchY || 1;
    c.beginPath();
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + seededRand(seed + i * 7.1) * 0.48;
      const rad = r * (0.68 + seededRand(seed + i * 19.3) * 0.48);
      const px = x + Math.cos(ang) * rad * sx;
      const py = y + Math.sin(ang) * rad * sy;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
  }

  function drawPowderMound(c, cx, baseY, width, height, rgb, seed, grainCount) {
    const hw = width * 0.5;
    const peakOff = (seededRand(seed + 1.3) - 0.5) * width * 0.22;
    const grad = c.createLinearGradient(cx, baseY - height, cx, baseY);
    grad.addColorStop(0, rgbaStr(rgb[0] * 1.16, rgb[1] * 1.16, rgb[2] * 1.16, 0.96));
    grad.addColorStop(0.55, rgbaStr(rgb[0], rgb[1], rgb[2], 0.98));
    grad.addColorStop(1, rgbaStr(rgb[0] * 0.72, rgb[1] * 0.72, rgb[2] * 0.72, 1));
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(cx - hw, baseY);
    c.quadraticCurveTo(cx - hw * 0.58, baseY - height * 0.62, cx + peakOff, baseY - height);
    c.quadraticCurveTo(cx + hw * 0.58, baseY - height * 0.58, cx + hw, baseY);
    c.closePath();
    c.fill();

    // Fine granular multi-tone powder grains across the mound contour
    const count = grainCount || 42;
    for (let i = 0; i < count; i++) {
      const u = seededRand(seed + i * 17.7) * 2 - 1; // -1..1 across width
      const maxLocalH = Math.max(1.2, height * (1 - Math.abs(u) * 0.88));
      const v = Math.pow(seededRand(seed + i * 31.1), 0.72);
      const gx = cx + u * hw * 0.94;
      const gy = baseY - 0.8 - v * maxLocalH;
      const tone = 0.64 + seededRand(seed + i * 53.3) * 0.62;
      const gr = 0.65 + seededRand(seed + i * 71.9) * 0.85;
      c.fillStyle = rgbaStr(rgb[0] * tone + (tone > 1.05 ? 24 : 0), rgb[1] * tone + (tone > 1.05 ? 24 : 0), rgb[2] * tone + (tone > 1.05 ? 24 : 0), 0.86);
      c.fillRect(gx - gr * 0.5, gy - gr * 0.5, gr * 1.25, gr * 1.05);
    }
  }

  function drawCrystalFacet(c, x, y, r, seed, rgb) {
    const ang = seededRand(seed + 4.1) * Math.PI;
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    const cg = c.createLinearGradient(-r, -r, r, r);
    cg.addColorStop(0, rgbaStr(rgb[0] * 1.32 + 35, rgb[1] * 1.32 + 35, rgb[2] * 1.32 + 35, 0.96));
    cg.addColorStop(0.5, rgbaStr(rgb[0], rgb[1], rgb[2], 0.95));
    cg.addColorStop(1, rgbaStr(rgb[0] * 0.55, rgb[1] * 0.55, rgb[2] * 0.55, 0.98));
    c.fillStyle = cg;
    c.beginPath();
    c.moveTo(0, -r * 1.15);
    c.lineTo(r * 0.88, -r * 0.25);
    c.lineTo(r * 0.55, r * 1.0);
    c.lineTo(-r * 0.68, r * 0.82);
    c.lineTo(-r * 0.92, -r * 0.18);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.52)';
    c.lineWidth = 0.7;
    c.stroke();
    // Sharp inner specular facet glint
    c.fillStyle = 'rgba(255,255,255,0.62)';
    c.beginPath(); c.moveTo(0, -r * 1.0); c.lineTo(r * 0.5, -r * 0.2); c.lineTo(-r * 0.15, -r * 0.1); c.closePath(); c.fill();
    c.restore();
  }

  function drawRibbonPiece(c, cx, cy, size, seed, rgb) {
    c.save();
    c.translate(cx, cy);
    c.rotate((seededRand(seed + 3.1) - 0.5) * 0.7);
    const g = c.createLinearGradient(-size, -size * 0.5, size, size * 0.5);
    g.addColorStop(0, rgbaStr(rgb[0] * 0.75, rgb[1] * 0.75, rgb[2] * 0.75, 1));
    g.addColorStop(0.45, '#ffffff');
    g.addColorStop(1, rgbaStr(rgb[0] * 0.82, rgb[1] * 0.82, rgb[2] * 0.82, 1));
    c.strokeStyle = g;
    c.lineWidth = Math.max(2.1, size * 0.42);
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-size * 1.25, size * 0.2);
    c.bezierCurveTo(-size * 0.45, -size * 0.75, size * 0.45, size * 0.75, size * 1.25, -size * 0.2);
    c.stroke();
    c.restore();
  }

  function drawCottonTuft(c, cx, cy, size, seed) {
    c.save();
    for (let i = 0; i < 6; i++) {
      const ox = (seededRand(seed + i * 11) - 0.5) * size * 1.2;
      const oy = (seededRand(seed + i * 23) - 0.5) * size * 0.8;
      const rr = size * (0.45 + seededRand(seed + i * 37) * 0.35);
      c.fillStyle = `rgba(248, 250, 252, ${0.62 + seededRand(seed + i * 5) * 0.3})`;
      c.beginPath(); c.arc(cx + ox, cy + oy, rr, 0, Math.PI * 2); c.fill();
    }
    c.strokeStyle = 'rgba(226, 232, 240, 0.7)'; c.lineWidth = 0.7;
    c.beginPath(); c.moveTo(cx - size * 0.8, cy); c.quadraticCurveTo(cx, cy - size * 0.5, cx + size * 0.8, cy + size * 0.2); c.stroke();
    c.restore();
  }

  function drawTabletPiece(c, cx, cy, size, rgb) {
    c.save();
    c.fillStyle = rgbaStr(rgb[0] * 0.82, rgb[1] * 0.82, rgb[2] * 0.82, 1);
    c.beginPath(); c.ellipse(cx, cy + 1.4, size * 1.05, size * 0.52, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = rgbaStr(rgb[0] * 1.08, rgb[1] * 1.08, rgb[2] * 1.08, 1);
    c.beginPath(); c.ellipse(cx, cy, size * 1.05, size * 0.52, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 0.7; c.stroke();
    c.restore();
  }

  function drawIceCubePiece(c, cx, cy, size, seed) {
    c.save();
    c.translate(cx, cy);
    c.rotate((seededRand(seed + 9) - 0.5) * 0.5);
    c.fillStyle = 'rgba(218, 244, 255, 0.62)';
    c.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    c.lineWidth = 0.95;
    c.beginPath(); c.roundRect(-size, -size * 0.78, size * 2, size * 1.56, 2.2); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(-size * 0.55, -size * 0.35); c.lineTo(size * 0.25, size * 0.35); c.stroke();
    c.restore();
  }

  function drawSolidInBottle(c, b, chem, left, top, fillH) {
    const form = chem.solidForm || 'powder';
    const rgb = parseColorToRGB(chem.color);
    const seed = (chem.id ? chem.id.charCodeAt(0) * 19 + chem.id.length * 41 : 33);
    const innerL = left + 3.5, innerW = b.w - 7, botY = b.y - 3.5;

    c.save();
    c.beginPath();
    c.roundRect(innerL, top + 25, innerW, botY - (top + 25), [3, 3, 6, 6]);
    c.clip();

    if (form === 'alkali_chunk') {
      // Clear pale mineral oil protecting alkali metal chunks (Li, Na, K)
      const oilH = fillH * 1.18;
      const oilTopY = botY - oilH;
      const oilG = c.createLinearGradient(0, oilTopY, 0, botY);
      oilG.addColorStop(0, 'rgba(232, 238, 212, 0.28)'); oilG.addColorStop(1, 'rgba(198, 206, 178, 0.38)');
      c.fillStyle = oilG;
      c.fillRect(innerL, oilTopY, innerW, oilH);
      c.strokeStyle = 'rgba(255,255,240,0.58)'; c.lineWidth = 1.1;
      c.beginPath(); c.ellipse(b.x, oilTopY + 1, innerW * 0.48, 2.5, 0, 0, Math.PI * 2); c.stroke();
      // Angular cut silvery metal chunks resting beneath the oil
      for (let k = 0; k < 4; k++) {
        const cx = innerL + 9 + (k * (innerW - 18)) / 3 + (seededRand(seed + k * 9) - 0.5) * 4;
        const cy = botY - 5 - (k % 2) * 5.5;
        const cg = c.createLinearGradient(cx - 6, cy - 5, cx + 6, cy + 5);
        cg.addColorStop(0, '#ffffff'); cg.addColorStop(0.5, rgbaStr(rgb[0], rgb[1], rgb[2], 1)); cg.addColorStop(1, '#64748b');
        c.fillStyle = cg;
        drawIrregularPoly(c, cx, cy, 6.2, seed + k * 23, 5, 1.15, 0.85);
        c.fill(); c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 0.7; c.stroke();
      }
    } else if (form === 'powder') {
      // Sloped fine granular powder pile + subtle powder dust clinging on bottle glass
      drawPowderMound(c, b.x, botY, innerW + 2, fillH * 0.96, rgb, seed, 72);
      // Secondary softer back mound for 2.5D volume
      drawPowderMound(c, b.x + (seededRand(seed) - 0.5) * 8, botY, innerW * 0.88, fillH * 0.84, rgb, seed + 99, 36);
      // Fine clinging dust specks on inner wall above mound
      for (let d = 0; d < 22; d++) {
        const dx = innerL + seededRand(seed + d * 13) * innerW;
        const dy = botY - fillH * 0.6 - seededRand(seed + d * 29) * (fillH * 0.72);
        c.fillStyle = rgbaStr(rgb[0], rgb[1], rgb[2], 0.22 + seededRand(seed + d * 5) * 0.22);
        c.fillRect(dx, dy, 1.1, 1.1);
      }
    } else if (form === 'crystals') {
      // Crystalline bed of sparkling faceted crystals
      const bg = c.createLinearGradient(0, botY - fillH, 0, botY);
      bg.addColorStop(0, rgbaStr(rgb[0] * 0.85, rgb[1] * 0.85, rgb[2] * 0.85, 0.72));
      bg.addColorStop(1, rgbaStr(rgb[0] * 0.65, rgb[1] * 0.65, rgb[2] * 0.65, 0.95));
      c.fillStyle = bg;
      c.beginPath(); c.moveTo(innerL, botY); c.quadraticCurveTo(b.x, botY - fillH * 1.05, innerL + innerW, botY - fillH * 0.72);
      c.lineTo(innerL + innerW, botY); c.closePath(); c.fill();
      for (let i = 0; i < 34; i++) {
        const u = seededRand(seed + i * 17);
        const v = seededRand(seed + i * 31);
        const cx = innerL + 4 + u * (innerW - 8);
        const cy = botY - 3 - v * (fillH * 0.82);
        drawCrystalFacet(c, cx, cy, 2.2 + seededRand(seed + i * 43) * 2.4, seed + i * 11, rgb);
      }
    } else if (form === 'ribbon') {
      // Coiled Mg metallic ribbon loops
      for (let i = 0; i < 6; i++) {
        const cx = innerL + 10 + seededRand(seed + i * 19) * (innerW - 20);
        const cy = botY - 6 - (i / 6) * (fillH * 0.78);
        drawRibbonPiece(c, cx, cy, 7.5, seed + i * 29, rgb);
      }
    } else if (form === 'cotton') {
      for (let i = 0; i < 7; i++) {
        const cx = innerL + 8 + seededRand(seed + i * 17) * (innerW - 16);
        const cy = botY - 7 - seededRand(seed + i * 29) * (fillH * 0.72);
        drawCottonTuft(c, cx, cy, 7.5, seed + i * 31);
      }
    } else if (form === 'tablet') {
      for (let i = 0; i < 8; i++) {
        const cx = innerL + 10 + (i % 3) * ((innerW - 20) / 2.2) + (seededRand(seed + i * 7) - 0.5) * 4;
        const cy = botY - 5 - Math.floor(i / 3) * 6.5;
        drawTabletPiece(c, cx, cy, 5.2, rgb);
      }
    } else if (form === 'nail') {
      const nails = [
        [-10, -14, -0.35], [-2, -16, 0.22], [8, -14, -0.18],
        [-6, -24, 0.48], [5, -23, -0.44], [0, -12, 0.08]
      ];
      nails.forEach(([ox, oy, ang]) => {
        drawIronNail(c, b.x + ox, botY + oy, 26, ang, null, 0);
      });
    } else if (form === 'ice_cube') {
      for (let i = 0; i < 6; i++) {
        const cx = innerL + 11 + (i % 2) * (innerW - 22) + (seededRand(seed + i * 11) - 0.5) * 5;
        const cy = botY - 7 - Math.floor(i / 2) * 10;
        drawIceCubePiece(c, cx, cy, 5.5, seed + i * 13);
      }
    } else {
      // Chips / Granules: piled angular metallic/stony fragments
      for (let i = 0; i < 24; i++) {
        const u = seededRand(seed + i * 13);
        const v = seededRand(seed + i * 27);
        const cx = innerL + 5 + u * (innerW - 10);
        const cy = botY - 4 - v * (fillH * 0.78);
        const rad = 3.2 + seededRand(seed + i * 41) * 2.8;
        const fg = c.createLinearGradient(cx - rad, cy - rad, cx + rad, cy + rad);
        fg.addColorStop(0, rgbaStr(rgb[0] * 1.24, rgb[1] * 1.24, rgb[2] * 1.24, 0.98));
        fg.addColorStop(0.55, rgbaStr(rgb[0], rgb[1], rgb[2], 0.98));
        fg.addColorStop(1, rgbaStr(rgb[0] * 0.58, rgb[1] * 0.58, rgb[2] * 0.58, 0.98));
        c.fillStyle = fg;
        drawIrregularPoly(c, cx, cy, rad, seed + i * 19, 6, 1.15, 0.82);
        c.fill(); c.strokeStyle = 'rgba(255,255,255,0.22)'; c.lineWidth = 0.6; c.stroke();
      }
    }
    c.restore();
  }

  function drawSolidScoop(c, cx, cy, chem, scale) {
    const form = (chem && chem.solidForm) || 'powder';
    const rgb = parseColorToRGB((chem && chem.color) || '#cbd5e1');
    const sc = scale || 1;
    const seed = (chem && chem.id ? chem.id.charCodeAt(0) * 13 + chem.id.length * 29 : 41);

    if (form === 'powder') {
      drawPowderMound(c, cx, cy + 2.5 * sc, 9.2 * sc, 5.6 * sc, rgb, seed, 20);
    } else if (form === 'crystals') {
      for (let i = 0; i < 6; i++) {
        const ox = (seededRand(seed + i * 7) - 0.5) * 5.8 * sc;
        const oy = (seededRand(seed + i * 19) - 0.5) * 4.2 * sc;
        drawCrystalFacet(c, cx + ox, cy + oy, 2.0 * sc, seed + i * 11, rgb);
      }
    } else if (form === 'ribbon') {
      drawRibbonPiece(c, cx, cy, 4.6 * sc, seed, rgb);
    } else if (form === 'cotton') {
      drawCottonTuft(c, cx, cy, 4.6 * sc, seed);
    } else if (form === 'tablet') {
      drawTabletPiece(c, cx, cy, 4.4 * sc, rgb);
    } else if (form === 'nail') {
      drawIronNail(c, cx, cy + 4, 28 * sc, 0.25, null, 0);
    } else if (form === 'ice_cube') {
      drawIceCubePiece(c, cx, cy, 4.4 * sc, seed);
    } else {
      // Chips / granules / alkali chunks: angular faceted piece
      const fg = c.createLinearGradient(cx - 4 * sc, cy - 4 * sc, cx + 4 * sc, cy + 4 * sc);
      fg.addColorStop(0, rgbaStr(rgb[0] * 1.25 + 20, rgb[1] * 1.25 + 20, rgb[2] * 1.25 + 20, 1));
      fg.addColorStop(0.55, rgbaStr(rgb[0], rgb[1], rgb[2], 1));
      fg.addColorStop(1, rgbaStr(rgb[0] * 0.58, rgb[1] * 0.58, rgb[2] * 0.58, 1));
      c.fillStyle = fg;
      drawIrregularPoly(c, cx, cy, 4.6 * sc, seed, 5, 1.12, 0.88);
      c.fill(); c.strokeStyle = 'rgba(255,255,255,0.38)'; c.lineWidth = 0.7; c.stroke();
    }
  }

  // -------------------- WATCH GLASS, DISH & PAPER STRIP --------------------

  function drawWatchGlass(c, v) {
    c.save(); drawShadowEllipse(c, v.x, v.y + 3, 44, 6, 0.4);
    const light = isLightTheme();
    const g = c.createLinearGradient(v.x - 45, v.y - 12, v.x + 45, v.y + 4);
    if (light) {
      g.addColorStop(0, 'rgba(92, 146, 198, 0.34)'); g.addColorStop(0.5, 'rgba(248, 252, 255, 0.62)'); g.addColorStop(1, 'rgba(80, 134, 188, 0.34)');
    } else {
      g.addColorStop(0, 'rgba(218,240,255,0.34)'); g.addColorStop(0.5, 'rgba(255,255,255,0.14)'); g.addColorStop(1, 'rgba(204,232,252,0.34)');
    }
    c.fillStyle = g; c.beginPath(); c.ellipse(v.x, v.y - 6, 46, 11, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = glassStrokeCol(0.84); c.lineWidth = light ? 1.75 : 1.6; c.stroke();
    if (v.liquidVol > 0.2) {
      const [r, g2, b, a] = v.liquidRGBA;
      c.fillStyle = `rgba(${Math.round(r)},${Math.round(g2)},${Math.round(b)},${Math.min(0.65, a + 0.18)})`;
      c.beginPath(); c.ellipse(v.x, v.y - 5, 28, 5.5, 0, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  function drawDish(c, d) {
    c.save();
    // Optional heat-resistant ceramic pad beneath porcelain dish (when resting on bench)
    const onTripod = NS.Engine && (NS.Engine.state.tripods || []).some((tr) => Math.abs(d.x - tr.x) < 42 && Math.abs(d.y - (tr.y - tr.h)) < 16);
    if (d.hasHeatPad && !onTripod) {
      c.fillStyle = '#475569'; c.strokeStyle = '#64748b'; c.lineWidth = 1;
      c.beginPath(); c.ellipse(d.x, d.y + 2, 48, 8.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    }
    drawShadowEllipse(c, d.x, d.y + 3, 40, 6, 0.44);
    const g = c.createLinearGradient(d.x - 42, d.y - 24, d.x + 42, d.y);
    g.addColorStop(0, '#f8fafc'); g.addColorStop(0.55, '#e2e8f0'); g.addColorStop(1, '#94a3b8');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(d.x - 42, d.y - 20); c.quadraticCurveTo(d.x - 36, d.y, d.x - 18, d.y);
    c.lineTo(d.x + 18, d.y); c.quadraticCurveTo(d.x + 36, d.y, d.x + 42, d.y - 20); c.closePath(); c.fill();
    if (isLightTheme()) { c.strokeStyle = 'rgba(51, 65, 85, 0.65)'; c.lineWidth = 1.25; c.stroke(); }
    c.fillStyle = '#cbd5e1'; c.beginPath(); c.ellipse(d.x, d.y - 20, 42, 7.5, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = isLightTheme() ? '#475569' : '#ffffff'; c.lineWidth = 1.4; c.stroke();

    if (d.liquidVol > 0.4) {
      if (d.soapSeparated) {
        c.fillStyle = 'rgba(220, 238, 252, 0.52)';
        c.beginPath(); c.ellipse(d.x, d.y - 18, 33, 5.5, 0, 0, Math.PI * 2); c.fill();
        // Solid floating creamy ivory soap curds (xà phòng trắng nổi lên trên!)
        c.fillStyle = '#fefce8'; c.strokeStyle = '#fde68a'; c.lineWidth = 0.8;
        [-16, -6, 4, 14, 0].forEach((ox, idx) => {
          c.beginPath(); c.ellipse(d.x + ox, d.y - 19 - (idx % 2) * 1.4, 9.5, 3.6, (idx - 2) * 0.15, 0, Math.PI * 2); c.fill(); c.stroke();
        });
      } else if ((d.sapoEmulsion || 0) > 0.08) {
        c.fillStyle = `rgba(254, 243, 199, ${0.52 + d.sapoEmulsion * 0.42})`;
        c.beginPath(); c.ellipse(d.x, d.y - 18, 33, 5.6, 0, 0, Math.PI * 2); c.fill();
      } else if (d.reagents && d.reagents.Oil) {
        c.fillStyle = 'rgba(250, 204, 21, 0.65)';
        c.beginPath(); c.ellipse(d.x, d.y - 18, 32, 5.5, 0, 0, Math.PI * 2); c.fill();
      } else {
        c.fillStyle = 'rgba(206, 234, 255, 0.56)';
        c.beginPath(); c.ellipse(d.x, d.y - 18, 32, 5.5, 0, 0, Math.PI * 2); c.fill();
      }
    }
    if (d.nitroCotton || d.plainCotton) {
      drawCottonTuft(c, d.x, d.y - 21, 9.5, d.nitroCotton ? 55 : 23);
    }
    if ((d.flashBurnTimer || 0) > 0.02) {
      const ft = Math.min(1, d.flashBurnTimer);
      const fg = c.createRadialGradient(d.x, d.y - 36, 4, d.x, d.y - 36, 62 * ft + 18);
      fg.addColorStop(0, `rgba(255, 255, 235, ${ft})`);
      fg.addColorStop(0.45, `rgba(251, 191, 36, ${ft * 0.85})`);
      fg.addColorStop(1, 'rgba(249, 115, 22, 0)');
      c.fillStyle = fg; c.beginPath(); c.arc(d.x, d.y - 36, 62 * ft + 18, 0, Math.PI * 2); c.fill();
    }
    if (d.isBurning) {
      const isHex = d.fuelType === 'Hexane';
      const tNow = NS.Engine.state.time;
      const sway = Math.sin(tNow * 11.5) * 3.2 + Math.cos(tNow * 19) * 1.2;
      const fg = c.createRadialGradient(d.x + sway, d.y - 38, 4, d.x + sway, d.y - 38, 44);
      fg.addColorStop(0, isHex ? 'rgba(254,249,195,0.96)' : 'rgba(224,242,254,0.90)');
      fg.addColorStop(0.45, isHex ? 'rgba(251,146,60,0.72)' : 'rgba(56,189,248,0.58)');
      fg.addColorStop(1, 'rgba(56,189,248,0)');
      c.fillStyle = fg; c.beginPath(); c.arc(d.x + sway, d.y - 38, 44, 0, Math.PI * 2); c.fill();

      c.fillStyle = isHex ? 'rgba(249,115,22,0.72)' : 'rgba(59,130,246,0.62)';
      c.beginPath(); c.moveTo(d.x - 18, d.y - 18); c.quadraticCurveTo(d.x - 21, d.y - 44, d.x + sway, d.y - 68);
      c.quadraticCurveTo(d.x + 21, d.y - 44, d.x + 18, d.y - 18); c.closePath(); c.fill();
      c.fillStyle = isHex ? 'rgba(254,240,138,0.92)' : 'rgba(147,197,253,0.82)';
      c.beginPath(); c.moveTo(d.x - 11, d.y - 18); c.quadraticCurveTo(d.x - 12, d.y - 38, d.x + sway * 0.7, d.y - 52);
      c.quadraticCurveTo(d.x + 12, d.y - 38, d.x + 11, d.y - 18); c.closePath(); c.fill();
      c.fillStyle = 'rgba(240,249,255,0.92)';
      c.beginPath(); c.moveTo(d.x - 5.5, d.y - 18); c.quadraticCurveTo(d.x - 5, d.y - 29, d.x + sway * 0.3, d.y - 36);
      c.quadraticCurveTo(d.x + 5, d.y - 29, d.x + 5.5, d.y - 18); c.closePath(); c.fill();
    }
    c.restore();
  }

  function drawPaperStrip(c, ps) {
    c.save(); c.translate(ps.x, ps.y); c.rotate(ps.angle || 0);
    c.fillStyle = ps.baseColor;
    c.beginPath(); c.roundRect(-ps.w * 0.5, -ps.h * 0.5, ps.w, ps.h, 2); c.fill();
    c.save(); c.clip();
    ps.spots.forEach((sp) => {
      const rg = c.createRadialGradient(sp.rx, sp.ry, 1, sp.rx, sp.ry, sp.r);
      rg.addColorStop(0, sp.color); rg.addColorStop(0.75, sp.color); rg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = rg; c.beginPath(); c.arc(sp.rx, sp.ry, sp.r, 0, Math.PI * 2); c.fill();
    });
    if ((ps.acidTint || 0) > 0.02) {
      c.fillStyle = `rgba(239, 68, 68, ${ps.acidTint * 0.65})`;
      c.fillRect(-ps.w * 0.5, -ps.h * 0.5, ps.w, ps.h);
    }
    if (ps.bleached > 0.02) {
      c.fillStyle = `rgba(248, 250, 252, ${ps.bleached})`;
      c.fillRect(-ps.w * 0.5, -ps.h * 0.5, ps.w, ps.h);
    }
    if (ps.isWet) {
      // Glossy damp sheen + tiny water highlight signifying moist paper strip!
      c.fillStyle = 'rgba(186, 230, 253, 0.24)';
      c.fillRect(-ps.w * 0.5, -ps.h * 0.5, ps.w, ps.h * 0.52);
      c.fillStyle = 'rgba(255, 255, 255, 0.72)';
      c.beginPath(); c.arc(-10, -1, 1.3, 0, Math.PI * 2); c.arc(8, 1, 1.2, 0, Math.PI * 2); c.fill();
    }
    c.restore();
    c.strokeStyle = ps.isWet ? 'rgba(125,211,252,0.75)' : 'rgba(255,255,255,0.28)'; c.lineWidth = 0.85;
    c.strokeRect(-ps.w * 0.5, -ps.h * 0.5, ps.w, ps.h);
    c.restore();
  }

  // -------------------- ELECTROLYSIS (HOFMANN H2O & GRAPHITE BEAKER CELL) + DANIELL / LEMON CELL --------------------

  function drawElectrolysisUnit(c, el) {
    c.save();
    const isBeakerCell = el.style === 'beaker_cell' || el.mode === 'CuSO4' || el.mode === 'NaCl';
    drawShadowEllipse(c, el.x - 42, el.y + 4, 86, 12, 0.48);
    drawShadowEllipse(c, el.x + 88, el.y + 4, 62, 10, 0.48);
    const cathX = el.x - 74, anodX = el.x - 8;

    if (isBeakerCell) {
      // Realistic 250 mL Borosilicate Glass Beaker + 2 Black Graphite Rods + Alligator Clips + Diaphragm!
      const cx = el.x - 41, bw = 114, bh = 128, left = cx - bw * 0.5, top = el.y - bh;
      const surfY = el.y - 96;
      const liqCol = el.mode === 'CuSO4'
        ? `rgba(34, 152, 232, ${Math.max(0.18, 0.72 - el.cuso4Fade * 0.55)})`
        : 'rgba(164, 218, 248, 0.28)';

      c.save();
      c.beginPath(); c.roundRect(left + 3, top + 4, bw - 6, bh - 6, [2, 2, 10, 10]); c.clip();
      c.fillStyle = liqCol; c.fillRect(left + 3, surfY, bw - 6, el.y - surfY - 2);
      // Pink phenolphthalein halo at cathode when NaCl + diaphragm is ON!
      if (el.mode === 'NaCl' && el.cathodePink > 0.03) {
        const pg = c.createRadialGradient(cathX, el.y - 48, 4, cathX, el.y - 48, 42);
        pg.addColorStop(0, `rgba(244, 63, 148, ${el.cathodePink * 0.78})`);
        pg.addColorStop(1, 'rgba(244, 63, 148, 0)');
        c.fillStyle = pg; c.fillRect(left + 3, surfY, (el.diaphragm ? bw * 0.5 - 3 : bw - 6), el.y - surfY - 2);
      }
      // Subtle yellow-green Cl2 tint at anode when NaCl + diaphragm ON
      if (el.mode === 'NaCl' && el.diaphragm && el.cl2Vol > 0.4) {
        const cg = c.createRadialGradient(anodX, el.y - 48, 4, anodX, el.y - 48, 38);
        cg.addColorStop(0, `rgba(190, 232, 72, ${Math.min(0.45, el.cl2Vol * 0.025)})`);
        cg.addColorStop(1, 'rgba(190, 232, 72, 0)');
        c.fillStyle = cg; c.fillRect(cx, surfY, bw * 0.5 - 3, el.y - surfY - 2);
      }
      // Floating pink rose petal bleaching white in Javel (no diaphragm)!
      if (el.mode === 'NaCl' && el.hasPetal) {
        const b = clamp(el.petalBleach || 0, 0, 1);
        const r = Math.round(lerp(244, 248, b)), g2 = Math.round(lerp(63, 250, b)), b2 = Math.round(lerp(116, 252, b));
        c.fillStyle = `rgb(${r},${g2},${b2})`; c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 0.8;
        c.beginPath(); c.ellipse(cx + (el.diaphragm ? 18 : 0), surfY + 12, 11, 5.5, 0.25, 0, Math.PI * 2); c.fill(); c.stroke();
      }
      // Optional Porous Diaphragm wall down center of beaker!
      if (el.mode === 'NaCl' && el.diaphragm) {
        c.fillStyle = 'rgba(226, 232, 240, 0.72)'; c.fillRect(cx - 2.5, top + 6, 5, bh - 10);
        c.strokeStyle = '#64748b'; c.lineWidth = 1; c.setLineDash([3, 3]);
        c.beginPath(); c.moveTo(cx, top + 8); c.lineTo(cx, el.y - 4); c.stroke(); c.setLineDash([]);
      }
      // Two Black Graphite Rods (+ red Cu plating on cathode for CuSO4!)
      [
        { x: cathX, plate: el.copperPlate || 0, bubbles: el.cathodeBubbles, col: '#1e293b' },
        { x: anodX, plate: 0, bubbles: el.anodeBubbles, col: '#1e293b' }
      ].forEach((rod) => {
        c.fillStyle = rod.col; c.beginPath(); c.roundRect(rod.x - 4.5, top - 28, 9, bh + 8, 2); c.fill();
        if (rod.plate > 0.04) {
          c.fillStyle = `rgba(217, 100, 50, ${clamp(rod.plate * 1.15, 0, 0.96)})`;
          const ew = 9 + rod.plate * 5;
          c.beginPath(); c.roundRect(rod.x - ew * 0.5, surfY + 4, ew, el.y - surfY - 22, 2); c.fill();
        }
        rod.bubbles.forEach((bb) => {
          const by = el.y - 24 - bb.y; if (by <= surfY + 2) return;
          c.strokeStyle = 'rgba(255,255,255,0.88)'; c.lineWidth = 0.85; c.beginPath(); c.arc(rod.x + bb.rx, by, bb.r, 0, Math.PI * 2); c.stroke();
        });
      });
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(cx, surfY, bw * 0.47, 3.6, 0, 0, Math.PI * 2); c.stroke();
      c.restore();

      // Insulated crossbar & red/black alligator clips
      c.fillStyle = '#334155'; c.beginPath(); c.roundRect(left - 6, top - 16, bw + 12, 10, 3); c.fill();
      c.fillStyle = '#0f172a'; c.fillRect(cathX - 7, top - 34, 14, 10);
      c.fillStyle = '#dc2626'; c.fillRect(anodX - 7, top - 34, 14, 10);

      // Glass beaker outline
      c.strokeStyle = glassStrokeCol(0.75); c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(left, top + 4); c.lineTo(left, el.y - 10); c.quadraticCurveTo(left, el.y, left + 10, el.y);
      c.lineTo(left + bw - 10, el.y); c.quadraticCurveTo(left + bw, el.y, left + bw, el.y - 10); c.lineTo(left + bw, top + 4); c.stroke();
      c.beginPath(); c.ellipse(cx, top + 4, bw * 0.5, 4.2, 0, 0, Math.PI); c.stroke();

      // Crisp readouts directly above electrodes
      c.font = '700 9.5px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillStyle = '#38bdf8'; c.fillText(el.mode === 'CuSO4' ? '− (Cu↓)' : `− H₂ ${el.h2Vol.toFixed(1)} mL`, cathX, top - 40);
      c.fillStyle = '#f87171'; c.fillText(el.mode === 'CuSO4' ? `+ O₂ ${el.o2Vol.toFixed(1)} mL` : (el.diaphragm ? `+ Cl₂ ${el.cl2Vol.toFixed(1)} mL` : '+ (Javel)'), anodX, top - 40);
      if (el.mode === 'CuSO4') {
        c.fillStyle = 'rgba(15,23,42,0.85)'; c.beginPath(); c.roundRect(cx - 28, el.y - 24, 56, 16, 4); c.fill();
        c.fillStyle = '#fbbf24'; c.font = '700 9px monospace'; c.fillText(`pH ${el.solutionPH.toFixed(1)}`, cx, el.y - 16);
      }
    } else {
      // 3-Limb Hofmann Voltameter (H2O Electrolysis 2:1 + Center Leveling Bulb + Top Stopcocks!)
      const baseL = el.x - 115, baseW = 148, waterBotY = el.y - 26, tubeTopY = el.y - 196;
      const midX = (cathX + anodX) * 0.5;
      c.fillStyle = '#252f3d'; c.strokeStyle = 'rgba(190,214,240,0.25)'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(baseL, el.y - 22, baseW, 22, 4); c.fill(); c.stroke();

      const liqCol = 'rgba(156, 214, 246, 0.30)';
      c.fillStyle = liqCol; c.strokeStyle = glassStrokeCol(0.58); c.lineWidth = 1.5;
      c.fillRect(cathX - 10, waterBotY - 14, (anodX - cathX) + 20, 14);
      c.strokeRect(cathX - 10, waterBotY - 14, (anodX - cathX) + 20, 14);

      // Center leveling reservoir tube & bulb
      c.fillStyle = liqCol; c.fillRect(midX - 5, tubeTopY + 18, 10, waterBotY - tubeTopY - 30);
      c.strokeStyle = glassStrokeCol(0.65); c.lineWidth = 1.4;
      c.strokeRect(midX - 5, tubeTopY + 12, 10, waterBotY - tubeTopY - 24);
      c.fillStyle = 'rgba(186, 228, 252, 0.34)'; c.beginPath(); c.arc(midX, tubeTopY + 4, 13, 0, Math.PI * 2); c.fill(); c.stroke();

      [
        { x: cathX, gasVol: el.h2Vol, polarity: '−', gasLabel: 'H₂', bubbles: el.cathodeBubbles, open: el.h2ValveOpen },
        { x: anodX, gasVol: el.o2Vol, polarity: '+', gasLabel: 'O₂', bubbles: el.anodeBubbles, open: el.o2ValveOpen }
      ].forEach((col) => {
        const tw = 24, th = waterBotY - tubeTopY;
        const gasH = Math.min(th - 34, col.gasVol * 1.95);
        const waterTopY = tubeTopY + 12 + gasH;
        c.fillStyle = liqCol; c.fillRect(col.x - tw * 0.5 + 2, waterTopY, tw - 4, waterBotY - waterTopY);
        c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 1.4;
        c.beginPath(); c.ellipse(col.x, waterTopY, tw * 0.5 - 2, 2.6, 0, 0, Math.PI * 2); c.stroke();
        c.fillStyle = '#94a3b8'; c.fillRect(col.x - 2, waterBotY - 28, 4, 26);

        col.bubbles.forEach((bb) => {
          const by = waterBotY - 24 - bb.y; if (by <= waterTopY + 2) return;
          c.strokeStyle = 'rgba(255,255,255,0.86)'; c.lineWidth = 0.85; c.beginPath(); c.arc(col.x + bb.rx, by, bb.r, 0, Math.PI * 2); c.stroke();
        });
        c.strokeStyle = glassStrokeCol(0.72); c.lineWidth = 1.6;
        c.beginPath(); c.roundRect(col.x - tw * 0.5, tubeTopY, tw, th, [8, 8, 2, 2]); c.stroke();
        // Top glass stopcock valve (clickable to release H2/O2 for splint test!)
        c.fillStyle = col.open ? '#10b981' : '#f59e0b'; c.strokeStyle = '#0f172a'; c.lineWidth = 1;
        c.beginPath(); c.roundRect(col.x - 8, tubeTopY - 14, 16, 8, 2); c.fill(); c.stroke();
        c.fillStyle = col.polarity === '−' ? '#38bdf8' : '#f87171'; c.font = '700 10.5px system-ui, sans-serif'; c.textAlign = 'center';
        c.fillText(`${col.polarity} (${col.gasLabel})`, col.x, el.y - 7);
        if (col.gasVol >= 0.5) { c.fillStyle = glassStrokeCol(0.92); c.font = '600 9.5px system-ui, sans-serif'; c.fillText(`${col.gasVol.toFixed(1)} mL`, col.x, tubeTopY - 22); }
      });
    }

    const boxX = el.x + 88, boxY = el.y - 52;
    c.lineWidth = 2.4;
    c.strokeStyle = '#38bdf8'; c.beginPath(); c.moveTo(cathX, isBeakerCell ? el.y - 160 : el.y - 18); c.bezierCurveTo(cathX, el.y - 180, boxX - 42, el.y - 130, boxX - 42, boxY - 24); c.stroke();
    c.strokeStyle = '#ef4444'; c.beginPath(); c.moveTo(anodX, isBeakerCell ? el.y - 160 : el.y - 18); c.bezierCurveTo(anodX + 18, el.y - 172, boxX - 24, el.y - 120, boxX - 24, boxY - 24); c.stroke();

    const boxGrad = c.createLinearGradient(boxX - 56, boxY - 46, boxX + 56, boxY + 56);
    boxGrad.addColorStop(0, '#dde6f0'); boxGrad.addColorStop(1, '#b9c6d6');
    c.fillStyle = boxGrad; c.strokeStyle = '#64748b'; c.lineWidth = 1.6;
    c.beginPath(); c.roundRect(boxX - 56, boxY - 44, 112, 102, 8); c.fill(); c.stroke();

    c.fillStyle = '#0f172a'; c.beginPath(); c.roundRect(boxX - 46, boxY - 34, 92, 26, 4); c.fill();
    c.fillStyle = el.isOn ? '#34d399' : '#64748b'; c.font = '700 11px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(el.isOn ? `DC ${el.voltage}.0 V ON` : `DC ${el.voltage}.0 V OFF`, boxX, boxY - 21);

    c.fillStyle = el.isOn ? '#10b981' : '#ef4444'; c.beginPath(); c.roundRect(boxX - 46, boxY + 4, 44, 24, 5); c.fill();
    c.fillStyle = '#ffffff'; c.font = '700 9.5px system-ui, sans-serif'; c.fillText(el.isOn ? 'ON' : 'OFF', boxX - 24, boxY + 16);

    c.fillStyle = '#1e293b'; c.beginPath(); c.roundRect(boxX + 4, boxY + 4, 44, 24, 5); c.fill();
    c.fillStyle = '#38bdf8'; c.fillText(`${el.voltage}V ↻`, boxX + 26, boxY + 16);

    if (el.mode === 'NaCl') {
      c.fillStyle = el.diaphragm ? '#0284c7' : '#475569';
      c.beginPath(); c.roundRect(boxX - 46, boxY + 32, 94, 20, 5); c.fill();
      c.fillStyle = '#fff'; c.font = '700 8.5px system-ui, sans-serif';
      c.fillText(el.diaphragm ? 'Màng ngăn: BẬT' : 'Màng ngăn: TẮT', boxX + 1, boxY + 42);
    } else if (el.mode === 'H2O') {
      c.fillStyle = el.hasElectrolyte ? '#0284c7' : '#b45309';
      c.beginPath(); c.roundRect(boxX - 46, boxY + 32, 94, 20, 5); c.fill();
      c.fillStyle = '#fff'; c.font = '700 8.2px system-ui, sans-serif';
      c.fillText(el.hasElectrolyte ? 'H₂SO₄/Na₂SO₄: CÓ' : 'Nước cất thuần', boxX + 1, boxY + 42);
    }
    c.restore();
  }

  function drawLemonCell(c, lc) {
    c.save();
    const lx = lc.x - 54, ly = lc.y - 34;
    const bx = lc.x + 76, by = lc.y - 46;
    drawShadowEllipse(c, lx, lc.y + 3, 68, 9, 0.46);
    drawShadowEllipse(c, bx, lc.y + 3, 56, 9, 0.46);

    let anodeTopX = lx - 22, anodeTopY = ly - 48, cathodeTopX = lx + 20, cathodeTopY = ly - 48;

    if (lc.mode === 'daniell') {
      // Authentic 2-Beaker Daniell Galvanic Cell: Zn|ZnSO4 || CuSO4|Cu + Removable KCl Salt Bridge!
      const b1X = lx - 36, b2X = lx + 30;
      const drawHalfCell = (cx, col, metalCol, lbl, solLbl) => {
        c.fillStyle = col; c.fillRect(cx - 24, lc.y - 54, 48, 50);
        c.fillStyle = metalCol; c.strokeStyle = 'rgba(15,23,42,0.4)'; c.lineWidth = 0.8;
        c.fillRect(cx - 5, lc.y - 84, 10, 74); c.strokeRect(cx - 5, lc.y - 84, 10, 74);
        c.strokeStyle = glassStrokeCol(0.76); c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(cx - 26, lc.y - 70); c.lineTo(cx - 26, lc.y - 6); c.quadraticCurveTo(cx - 26, lc.y, cx - 20, lc.y);
        c.lineTo(cx + 20, lc.y); c.quadraticCurveTo(cx + 26, lc.y, cx + 26, lc.y - 6); c.lineTo(cx + 26, lc.y - 70); c.stroke();
        c.fillStyle = glassStrokeCol(0.92); c.font = '700 9px system-ui, sans-serif'; c.textAlign = 'center';
        c.fillText(lbl, cx, lc.y - 90);
        c.fillStyle = '#0f172a'; c.fillStyle = 'rgba(248,250,252,0.88)';
        c.beginPath(); c.roundRect(cx - 21, lc.y - 19, 42, 14, 3); c.fill();
        c.fillStyle = '#0f172a'; c.font = '700 8px system-ui, sans-serif'; c.fillText(solLbl, cx, lc.y - 12);
      };
      drawHalfCell(b1X, 'rgba(210, 236, 252, 0.34)', '#cbd5e1', 'Zn (−)', 'ZnSO₄');
      drawHalfCell(b2X, 'rgba(34, 152, 232, 0.56)', '#d97742', 'Cu (+)', 'CuSO₄');

      // U-shaped Glass Salt Bridge (KCl) — lifted/removed when saltBridgeIn === false!
      const lift = lc.saltBridgeIn ? 0 : -46;
      c.save();
      c.strokeStyle = lc.saltBridgeIn ? 'rgba(240, 249, 255, 0.88)' : 'rgba(148, 163, 184, 0.45)';
      c.lineWidth = 8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(b1X + 14, lc.y - 38 + lift); c.lineTo(b1X + 14, lc.y - 84 + lift);
      c.quadraticCurveTo(lx - 3, lc.y - 102 + lift, b2X - 14, lc.y - 84 + lift); c.lineTo(b2X - 14, lc.y - 38 + lift); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2.2; c.stroke();
      c.fillStyle = '#0f172a'; c.font = '700 7.5px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText('KCl', lx - 3, lc.y - 94 + lift);
      c.restore();

      anodeTopX = b1X; anodeTopY = lc.y - 84; cathodeTopX = b2X; cathodeTopY = lc.y - 84;
    } else {
      // Textured Lemon(s): 1 or 2 lemons in series (with glowing red LED at 2x voltage!)
      const count = lc.seriesCount >= 2 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        const cx = count === 2 ? (lx - 26 + i * 56) : lx;
        const rx = count === 2 ? 28 : 44, ry = count === 2 ? 22 : 30;
        const lg = c.createRadialGradient(cx - 8, ly - 8, 4, cx, ly, rx);
        lg.addColorStop(0, '#fef08a'); lg.addColorStop(0.58, '#eab308'); lg.addColorStop(1, '#a16207');
        c.fillStyle = lg; c.beginPath(); c.ellipse(cx, ly, rx, ry, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 1.1; c.stroke();
        // Citrus peel dimples
        c.fillStyle = 'rgba(161, 98, 7, 0.25)';
        for (let d = 0; d < 9; d++) {
          c.beginPath(); c.arc(cx + (seededRand(d * 17 + i) - 0.5) * rx * 1.3, ly + (seededRand(d * 31 + i) - 0.5) * ry * 1.1, 1.1, 0, Math.PI * 2); c.fill();
        }
        c.fillStyle = '#cbd5e1'; c.fillRect(cx - 14, ly - 44, 8, 36);
        c.fillStyle = '#c8713e'; c.fillRect(cx + 8, ly - 44, 8, 36);
      }
      if (count === 2) {
        // Series jumper wire & glowing red LED!
        c.strokeStyle = '#fbbf24'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(lx - 14, ly - 42); c.quadraticCurveTo(lx + 2, ly - 62, lx + 20, ly - 42); c.stroke();
        const ledLit = lc.connected && Math.abs(lc.voltage) >= 1.5;
        if (ledLit) {
          const ledG = c.createRadialGradient(lx + 2, ly - 64, 1, lx + 2, ly - 64, 18);
          ledG.addColorStop(0, 'rgba(255,200,200,0.95)'); ledG.addColorStop(0.45, 'rgba(239,68,68,0.65)'); ledG.addColorStop(1, 'rgba(239,68,68,0)');
          c.fillStyle = ledG; c.beginPath(); c.arc(lx + 2, ly - 64, 18, 0, Math.PI * 2); c.fill();
        }
        c.fillStyle = ledLit ? '#ef4444' : '#7f1d1d';
        c.beginPath(); c.arc(lx + 2, ly - 64, 5.5, 0, Math.PI * 2); c.fill();
        anodeTopX = lx - 36; cathodeTopX = lx + 42;
      } else {
        const anodeLabel = lc.pair.split('-')[0];
        c.fillStyle = glassStrokeCol(0.92); c.font = '700 9.5px system-ui, sans-serif'; c.textAlign = 'center';
        c.fillText(`${anodeLabel} (−)`, lx - 10, ly - 50); c.fillText('Cu (+)', lx + 12, ly - 50);
        anodeTopX = lx - 10; cathodeTopX = lx + 12;
      }
      anodeTopY = ly - 44; cathodeTopY = ly - 44;
    }

    // Voltmeter leads (respecting reversed polarity!)
    c.lineWidth = 2.2;
    c.strokeStyle = lc.reversed ? '#ef4444' : '#38bdf8';
    c.beginPath(); c.moveTo(anodeTopX, anodeTopY); c.quadraticCurveTo(anodeTopX + 40, anodeTopY - 36, bx - 36, by - 22); c.stroke();
    c.strokeStyle = lc.reversed ? '#38bdf8' : '#ef4444';
    c.beginPath(); c.moveTo(cathodeTopX, cathodeTopY); c.quadraticCurveTo(cathodeTopX + 26, cathodeTopY - 24, bx - 18, by - 22); c.stroke();

    c.fillStyle = '#cbd5e1'; c.strokeStyle = '#64748b'; c.lineWidth = 1.5;
    c.beginPath(); c.roundRect(bx - 54, by - 46, 108, 100, 8); c.fill(); c.stroke();
    c.fillStyle = '#0f172a'; c.beginPath(); c.roundRect(bx - 46, by - 38, 74, 26, 4); c.fill();
    const showV = lc.connected ? (lc.mode === 'daniell' && !lc.saltBridgeIn ? 0 : lc.voltage) : 0;
    c.fillStyle = lc.connected && Math.abs(showV) > 0.01 ? (showV < 0 ? '#f87171' : '#34d399') : '#64748b';
    c.font = '700 12px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(`${showV >= 0 ? '' : ''}${showV.toFixed(2)} V`, bx - 9, by - 25);

    // Reverse polarity button (±)
    c.fillStyle = lc.reversed ? '#f59e0b' : '#334155';
    c.beginPath(); c.roundRect(bx + 30, by - 38, 18, 26, 4); c.fill();
    c.fillStyle = '#fff'; c.font = '700 9px system-ui, sans-serif'; c.fillText('±', bx + 39, by - 25);

    c.fillStyle = lc.connected ? '#10b981' : '#ef4444'; c.beginPath(); c.roundRect(bx - 46, by + 2, 44, 22, 5); c.fill();
    c.fillStyle = '#fff'; c.font = '700 8.5px system-ui, sans-serif'; c.fillText(lc.connected ? 'ĐO: ON' : 'ĐO', bx - 24, by + 13);

    c.fillStyle = '#1e293b'; c.beginPath(); c.roundRect(bx + 2, by + 2, 44, 22, 5); c.fill();
    c.fillStyle = '#38bdf8'; c.fillText(lc.mode === 'daniell' ? 'Zn-Cu' : lc.pair, bx + 24, by + 13);

    // Row 2: Mode toggle & Salt bridge / 2x Series toggle
    c.fillStyle = '#0f766e'; c.beginPath(); c.roundRect(bx - 46, by + 28, 44, 19, 4); c.fill();
    c.fillStyle = '#fff'; c.font = '700 8px system-ui, sans-serif'; c.fillText(lc.mode === 'daniell' ? 'Daniell' : 'Pin chanh', bx - 24, by + 37.5);

    c.fillStyle = lc.mode === 'daniell' ? (lc.saltBridgeIn ? '#0284c7' : '#b45309') : (lc.seriesCount >= 2 ? '#d97706' : '#334155');
    c.beginPath(); c.roundRect(bx + 2, by + 28, 44, 19, 4); c.fill();
    c.fillStyle = '#fff'; c.fillText(lc.mode === 'daniell' ? (lc.saltBridgeIn ? 'Cầu: CÓ' : 'Cầu: THÁO') : `${lc.seriesCount} quả`, bx + 24, by + 37.5);
    c.restore();
  }

  // -------------------- INTEGRATED ETHYLENE LAB APPARATUS (C2H5OH -> C2H4) --------------------

  function drawGlassTubePath(c, drawPathFn) {
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (isLightTheme()) {
      c.strokeStyle = 'rgba(26, 62, 106, 0.74)'; c.lineWidth = 6.6;
      c.beginPath(); drawPathFn(c); c.stroke();
      c.strokeStyle = 'rgba(214, 235, 252, 0.90)'; c.lineWidth = 3.8;
      c.beginPath(); drawPathFn(c); c.stroke();
      c.strokeStyle = 'rgba(255, 255, 255, 0.94)'; c.lineWidth = 1.3;
      c.beginPath(); drawPathFn(c); c.stroke();
    } else {
      c.strokeStyle = 'rgba(186, 224, 248, 0.46)'; c.lineWidth = 6.2;
      c.beginPath(); drawPathFn(c); c.stroke();
      c.strokeStyle = 'rgba(12, 24, 38, 0.52)'; c.lineWidth = 3.2;
      c.beginPath(); drawPathFn(c); c.stroke();
      c.strokeStyle = 'rgba(240, 250, 255, 0.72)'; c.lineWidth = 1.1;
      c.beginPath(); drawPathFn(c); c.stroke();
    }
    c.restore();
  }

  function drawEthyleneRig(c, rig) {
    c.save();
    const y = rig.y;
    const standX = rig.x - 190;
    const flaskX = rig.x - 134, flaskCY = y - 68, flaskR = 42;
    const washX = rig.x - 12, washW = 64, washH = 112;
    const br2X = rig.x + 114, kmX = rig.x + 162;
    const nozzleTipX = rig.x + (rig.showKMnO4 ? 196 : 168), nozzleTipY = y - 110;
    const heatGlow = rig.heaterOn ? clamp((rig.temp - 25) / 145, 0.25, 1) : clamp((rig.temp - 40) / 130, 0, 0.55);

    // Ground shadows
    drawShadowEllipse(c, flaskX - 10, y + 4, 88, 10, 0.5);
    drawShadowEllipse(c, washX, y + 4, 36, 7, 0.45);
    drawShadowEllipse(c, br2X, y + 4, 24, 6, 0.42);
    if (rig.showKMnO4) drawShadowEllipse(c, kmX, y + 4, 24, 6, 0.42);

    // 1. Retort Stand (left holding round-bottom flask neck)
    const baseG = c.createLinearGradient(standX - 24, y - 10, standX + 66, y);
    baseG.addColorStop(0, '#475569'); baseG.addColorStop(1, '#1e293b');
    c.fillStyle = baseG; c.beginPath(); c.roundRect(standX - 24, y - 10, 92, 10, 3); c.fill();
    const rodG = c.createLinearGradient(standX - 3, 0, standX + 3, 0);
    rodG.addColorStop(0, '#64748b'); rodG.addColorStop(0.45, '#e2e8f0'); rodG.addColorStop(1, '#475569');
    c.fillStyle = rodG; c.fillRect(standX - 3, y - 210, 6, 202);
    // Horizontal clamp arm at neck
    c.fillStyle = '#94a3b8'; c.fillRect(standX + 3, y - 134, flaskX - standX - 16, 4.5);
    c.fillStyle = '#334155'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(standX - 7, y - 140, 14, 16, 3); c.fill(); c.stroke();

    // 2. Electric Heater Base Plate under Round-Bottom Flask
    const hGrad = c.createLinearGradient(flaskX - 48, y - 24, flaskX + 48, y);
    hGrad.addColorStop(0, '#475569'); hGrad.addColorStop(0.5, '#2b3544'); hGrad.addColorStop(1, '#171f2b');
    c.fillStyle = hGrad; c.strokeStyle = 'rgba(203, 213, 225, 0.32)'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(flaskX - 48, y - 22, 96, 22, [4, 4, 3, 3]); c.fill(); c.stroke();
    // Radiant heating pad top ellipse
    if (heatGlow > 0.04) {
      const rg = c.createRadialGradient(flaskX, y - 23, 4, flaskX, y - 23, 44);
      rg.addColorStop(0, `rgba(255, 168, 76, ${heatGlow * 0.95})`);
      rg.addColorStop(0.65, `rgba(234, 88, 12, ${heatGlow * 0.72})`);
      rg.addColorStop(1, 'rgba(234, 88, 12, 0)');
      c.fillStyle = rg; c.beginPath(); c.ellipse(flaskX, y - 23, 44, 10, 0, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = heatGlow > 0.05 ? `rgba(249, 115, 22, ${0.42 + heatGlow * 0.55})` : '#334155';
    c.beginPath(); c.ellipse(flaskX, y - 22, 36, 5.5, 0, 0, Math.PI * 2); c.fill();
    // Heater power button on front-right & target temp readout on front-left
    c.fillStyle = '#0f172a'; c.beginPath(); c.roundRect(flaskX - 40, y - 17, 42, 12, 3); c.fill();
    c.fillStyle = rig.heaterOn ? '#fb923c' : '#94a3b8';
    c.font = '700 9px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(`${Math.round(rig.targetTemp)}°C`, flaskX - 19, y - 11);
    c.fillStyle = rig.heaterOn ? '#f97316' : '#334155';
    c.strokeStyle = rig.heaterOn ? '#fed7aa' : '#64748b'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(flaskX + 34, y - 11, 6.5, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#ffffff'; c.font = '700 8px system-ui, sans-serif';
    c.fillText('⏻', flaskX + 34, y - 10.5);

    // 3. Round-Bottom Flask (C2H5OH + H2SO4 conc)
    c.save();
    c.beginPath();
    c.arc(flaskX, flaskCY, flaskR - 1.5, 0, Math.PI * 2);
    c.clip();
    // Liquid inside flask (clear -> slightly amber-brown if carbonized >= 190°C)
    const liqLevelY = flaskCY + 8;
    const cd = rig.carbonDarkness || 0;
    const fLiqG = c.createLinearGradient(flaskX - flaskR, liqLevelY, flaskX + flaskR, flaskCY + flaskR);
    fLiqG.addColorStop(0, rgbaStr(204 * (1 - cd) + 58 * cd, 232 * (1 - cd) + 38 * cd, 248 * (1 - cd) + 24 * cd, 0.34 + cd * 0.48));
    fLiqG.addColorStop(1, rgbaStr(154 * (1 - cd) + 34 * cd, 206 * (1 - cd) + 22 * cd, 236 * (1 - cd) + 16 * cd, 0.44 + cd * 0.46));
    c.fillStyle = fLiqG;
    c.fillRect(flaskX - flaskR, liqLevelY, flaskR * 2, flaskR);
    c.strokeStyle = 'rgba(255,255,255,0.68)'; c.lineWidth = 1.2;
    c.beginPath(); c.ellipse(flaskX, liqLevelY, flaskR * 0.94, 4.2, 0, 0, Math.PI * 2); c.stroke();
    // Rising flask bubbles
    rig.flaskBubbles.forEach((bb) => {
      const by = flaskCY + flaskR - 6 - bb.y;
      if (by < liqLevelY) return;
      c.strokeStyle = 'rgba(255,255,255,0.88)'; c.lineWidth = 0.85;
      c.beginPath(); c.arc(flaskX + bb.rx, by, bb.r, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(flaskX + bb.rx - bb.r * 0.3, by - bb.r * 0.3, Math.max(0.4, bb.r * 0.28), 0, Math.PI * 2); c.fill();
    });
    c.restore();

    // Unified seamless Round-Bottom Flask glass silhouette (NO circle seam cutting through neck & NO horizontal cut across mouth!)
    const flGlassG = c.createLinearGradient(flaskX - flaskR, 0, flaskX + flaskR, 0);
    flGlassG.addColorStop(0, 'rgba(215, 238, 255, 0.28)'); flGlassG.addColorStop(0.28, 'rgba(255,255,255,0.06)');
    flGlassG.addColorStop(0.75, 'rgba(255,255,255,0.04)'); flGlassG.addColorStop(1, 'rgba(205, 232, 252, 0.26)');
    const neckHalf = 12;
    const joinAng = Math.acos(neckHalf / flaskR); // angle from +x to right neck join (~1.28 rad)
    const rightJoinAng = -joinAng;
    const leftJoinAng = Math.PI + joinAng;
    const neckTopY = y - 160;

    c.fillStyle = flGlassG;
    c.beginPath();
    c.moveTo(flaskX - neckHalf, neckTopY);
    c.lineTo(flaskX - neckHalf, flaskCY - Math.sin(joinAng) * flaskR - 4);
    c.arc(flaskX, flaskCY, flaskR, leftJoinAng, rightJoinAng, true);
    c.lineTo(flaskX + neckHalf, neckTopY);
    c.ellipse(flaskX, neckTopY, neckHalf, 2.6, 0, 0, Math.PI, true);
    c.fill();

    // Open-top seamless contour stroke (NO horizontal line across neck base or mouth!)
    c.strokeStyle = 'rgba(224, 242, 255, 0.68)'; c.lineWidth = 1.55; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(flaskX - neckHalf, neckTopY);
    c.lineTo(flaskX - neckHalf, flaskCY - Math.sin(joinAng) * flaskR - 1);
    c.arc(flaskX, flaskCY, flaskR, leftJoinAng, rightJoinAng, true);
    c.lineTo(flaskX + neckHalf, neckTopY);
    c.stroke();

    // Refined flared glass lip on flask neck
    c.strokeStyle = 'rgba(214, 238, 255, 0.44)'; c.lineWidth = 1.1;
    c.beginPath(); c.ellipse(flaskX, neckTopY, neckHalf + 1.4, 2.6, 0, Math.PI, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(244, 252, 255, 0.86)'; c.lineWidth = 1.35;
    c.beginPath(); c.ellipse(flaskX, neckTopY, neckHalf + 1.4, 2.6, 0, 0, Math.PI); c.stroke();

    // Specular crescent highlight on flask bulb
    c.strokeStyle = 'rgba(255, 255, 255, 0.42)'; c.lineWidth = 2.2;
    c.beginPath(); c.arc(flaskX, flaskCY, flaskR - 6, Math.PI * 0.72, Math.PI * 1.15); c.stroke();
    // Front clamp jaw over flask neck
    c.strokeStyle = '#cbd5e1'; c.lineWidth = 3.2;
    c.beginPath(); c.moveTo(flaskX - 13, y - 132); c.lineTo(flaskX + 13, y - 132); c.stroke();
    // Rubber stopper (2-hole)
    c.fillStyle = '#334155'; c.strokeStyle = '#64748b'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(flaskX - 13, y - 168, 26, 13, 3); c.fill(); c.stroke();

    // 4. Live Mercury Thermometer (0 - 200°C)
    const tx = flaskX - 5, tTop = y - 244, tBot = flaskCY + 24;
    c.strokeStyle = 'rgba(232, 244, 255, 0.76)'; c.lineWidth = 4.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(tx, tTop); c.lineTo(tx, tBot); c.stroke();
    const mercRatio = clamp((rig.temp - 0) / 200, 0.05, 1);
    const mercTop = (y - 166) - mercRatio * ((y - 166) - (tTop + 8));
    c.strokeStyle = '#ef4444'; c.lineWidth = 1.9;
    c.beginPath(); c.moveTo(tx, tBot); c.lineTo(tx, mercTop); c.stroke();
    c.fillStyle = '#ef4444'; c.beginPath(); c.arc(tx, tBot + 2, 3.6, 0, Math.PI * 2); c.fill();
    // Scale ticks along thermometer stem
    c.strokeStyle = 'rgba(226, 240, 255, 0.62)'; c.lineWidth = 0.8;
    for (let k = 0; k <= 4; k++) {
      const ty = (y - 168) - (k / 4) * ((y - 168) - (tTop + 10));
      c.beginPath(); c.moveTo(tx - 6, ty); c.lineTo(tx - 2.5, ty); c.stroke();
    }
    // Digital temp pill beside thermometer top
    c.fillStyle = 'rgba(10, 22, 36, 0.90)'; c.strokeStyle = rig.temp >= 190 ? 'rgba(248,113,113,0.75)' : 'rgba(56,189,248,0.55)'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(tx - 24, tTop - 22, 48, 17, 6); c.fill(); c.stroke();
    c.fillStyle = rig.temp >= 190 ? '#fca5a5' : (rig.temp >= 158 ? '#5eead4' : '#bae6fd');
    c.font = '700 9.5px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(`${rig.temp.toFixed(1)}°C`, tx, tTop - 13.5);

    // 5. NaOH Gas Wash Bottle (center)
    const wLeft = washX - washW * 0.5, wTop = y - washH;
    const wLiqTop = y - 58;
    // Clear NaOH solution inside wash bottle
    const wLiqG = c.createLinearGradient(wLeft + 4, 0, wLeft + washW - 4, 0);
    wLiqG.addColorStop(0, 'rgba(186, 230, 253, 0.24)'); wLiqG.addColorStop(0.5, 'rgba(224, 242, 254, 0.34)'); wLiqG.addColorStop(1, 'rgba(166, 218, 248, 0.24)');
    c.fillStyle = wLiqG;
    c.beginPath(); c.roundRect(wLeft + 3, wLiqTop, washW - 6, y - wLiqTop - 3, [2, 2, 7, 7]); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 1.1;
    c.beginPath(); c.ellipse(washX, wLiqTop, washW * 0.44, 2.8, 0, 0, Math.PI * 2); c.stroke();
    // Wash bottle bubbles when NaOH scrubbing is active
    rig.washBubbles.forEach((bb) => {
      const by = y - 16 - bb.y;
      if (by < wLiqTop) return;
      c.strokeStyle = 'rgba(255,255,255,0.88)'; c.lineWidth = 0.85;
      c.beginPath(); c.arc(washX + bb.rx, by, bb.r, 0, Math.PI * 2); c.stroke();
    });
    // Wash bottle glass outline (open at top — NO horizontal cut line across neck mouth!)
    const wgGrad = c.createLinearGradient(wLeft, 0, wLeft + washW, 0);
    wgGrad.addColorStop(0, 'rgba(218,240,255,0.32)'); wgGrad.addColorStop(0.3, 'rgba(255,255,255,0.06)'); wgGrad.addColorStop(1, 'rgba(205,232,250,0.32)');
    c.fillStyle = wgGrad;
    c.beginPath();
    c.moveTo(washX - 15, wTop + 4); c.lineTo(washX - 15, wTop + 18);
    c.quadraticCurveTo(wLeft, wTop + 26, wLeft, wTop + 36); c.lineTo(wLeft, y - 7);
    c.quadraticCurveTo(wLeft, y, wLeft + 7, y); c.lineTo(wLeft + washW - 7, y);
    c.quadraticCurveTo(wLeft + washW, y, wLeft + washW, y - 7); c.lineTo(wLeft + washW, wTop + 36);
    c.quadraticCurveTo(wLeft + washW, wTop + 26, washX + 15, wTop + 18); c.lineTo(washX + 15, wTop + 4);
    c.fill();
    c.strokeStyle = rig.naohWash ? 'rgba(94, 234, 212, 0.72)' : 'rgba(148, 163, 184, 0.45)'; c.lineWidth = 1.5; c.stroke();
    // Wash bottle rubber stopper & printed NaOH label
    c.fillStyle = '#334155'; c.beginPath(); c.roundRect(washX - 14, wTop - 4, 28, 11, 2.5); c.fill();
    c.fillStyle = 'rgba(244, 248, 252, 0.90)'; c.beginPath(); c.roundRect(washX - 22, y - 44, 44, 20, 3); c.fill();
    c.fillStyle = '#0f172a'; c.font = '700 10.5px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('NaOH', washX, y - 34);

    // 6. Helper to draw a stood property-testing tube (Br2 or KMnO4)
    const drawRigTestTube = (txCenter, label, rgbaArr, isActiveDest, mno2Amt) => {
      const tw = 26, th = 128, hw = tw * 0.5, topY = y - th - 6, botY = y - 6;
      // Sleek foot stand
      c.fillStyle = '#334155'; c.strokeStyle = '#64748b'; c.lineWidth = 1;
      c.beginPath(); c.roundRect(txCenter - 20, y - 9, 40, 9, 3); c.fill(); c.stroke();
      // Tube clip & liquid
      c.save();
      c.beginPath(); c.moveTo(txCenter - hw + 1.5, topY + 2); c.lineTo(txCenter - hw + 1.5, botY - hw);
      c.arc(txCenter, botY - hw, hw - 1.5, Math.PI, 0, true); c.lineTo(txCenter + hw - 1.5, topY + 2); c.closePath();
      c.clip();
      const liqTop = botY - 78;
      const lg = c.createLinearGradient(txCenter - hw, 0, txCenter + hw, 0);
      lg.addColorStop(0, rgbaStr(rgbaArr[0] * 0.85, rgbaArr[1] * 0.85, rgbaArr[2] * 0.85, rgbaArr[3]));
      lg.addColorStop(0.45, rgbaStr(rgbaArr[0], rgbaArr[1], rgbaArr[2], Math.min(0.95, rgbaArr[3] * 1.06)));
      lg.addColorStop(1, rgbaStr(rgbaArr[0] * 0.78, rgbaArr[1] * 0.78, rgbaArr[2] * 0.78, rgbaArr[3]));
      c.fillStyle = lg; c.fillRect(txCenter - hw, liqTop, tw, 80);
      c.strokeStyle = 'rgba(255,255,255,0.78)'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(txCenter, liqTop, hw - 1.5, 2.5, 0, 0, Math.PI * 2); c.stroke();
      // Brown MnO2 precipitate in KMnO4 tube
      if (mno2Amt > 0.03) {
        const pH = 6 + mno2Amt * 20;
        const pGrad = c.createLinearGradient(0, botY - pH, 0, botY);
        pGrad.addColorStop(0, 'rgba(92, 54, 24, 0.15)'); pGrad.addColorStop(0.4, 'rgba(78, 44, 18, 0.88)'); pGrad.addColorStop(1, 'rgba(54, 28, 12, 0.96)');
        c.fillStyle = pGrad; c.fillRect(txCenter - hw, botY - pH, tw, pH + 2);
        for (let f = 0; f < Math.round(mno2Amt * 18); f++) {
          const fx = txCenter + (seededRand(f * 29 + 7) - 0.5) * (tw - 6);
          const fy = botY - 4 - seededRand(f * 53 + 11) * (pH + 22);
          c.fillStyle = 'rgba(88, 50, 22, 0.62)';
          c.beginPath(); c.ellipse(fx, fy, 2.0, 1.1, f, 0, Math.PI * 2); c.fill();
        }
      }
      if (isActiveDest) {
        rig.testBubbles.forEach((bb) => {
          const by = botY - 10 - bb.y;
          if (by < liqTop) return;
          c.strokeStyle = 'rgba(255,255,255,0.90)'; c.lineWidth = 0.85;
          c.beginPath(); c.arc(txCenter + bb.rx, by, bb.r, 0, Math.PI * 2); c.stroke();
        });
      }
      c.restore();
      // Outer glass tube (open-top stroke + refined flared glass rim!)
      c.strokeStyle = isActiveDest ? 'rgba(94, 234, 212, 0.85)' : 'rgba(224, 242, 255, 0.62)'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(txCenter - hw, topY + 2.5); c.lineTo(txCenter - hw, botY - hw);
      c.arc(txCenter, botY - hw, hw, Math.PI, 0, true); c.lineTo(txCenter + hw, topY + 2.5); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.44)'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(txCenter - hw + 3.2, topY + 8); c.lineTo(txCenter - hw + 3.2, botY - hw - 4); c.stroke();
      c.strokeStyle = 'rgba(214,238,255,0.44)'; c.lineWidth = 1.1;
      c.beginPath(); c.ellipse(txCenter, topY + 2.4, hw + 1.1, 2.5, 0, Math.PI, Math.PI * 2); c.stroke();
      c.strokeStyle = 'rgba(244,252,255,0.88)'; c.lineWidth = 1.35;
      c.beginPath(); c.ellipse(txCenter, topY + 2.4, hw + 1.1, 2.5, 0, 0, Math.PI); c.stroke();
      // Stand label printed cleanly on base
      c.fillStyle = '#e2e8f0'; c.font = '700 8.5px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(label, txCenter, y - 4.5);
    };

    // Br2 smooth orange-amber -> pale yellow -> colorless interpolation
    const br = rig.br2Remaining;
    const brCol = [
      224 * (1 - br) + 217 * br,
      242 * (1 - br) + 119 * br,
      252 * (1 - br) + 12 * br,
      0.28 + br * 0.56
    ];
    drawRigTestTube(br2X, 'Br₂', brCol, rig.destination === 'br2', 0);

    if (rig.showKMnO4) {
      const km = rig.kmno4Remaining;
      const kmCol = [
        226 * (1 - km) + 147 * km,
        242 * (1 - km) + 42 * km,
        252 * (1 - km) + 216 * km,
        0.28 + km * 0.58
      ];
      drawRigTestTube(kmX, 'KMnO₄', kmCol, rig.destination === 'kmno4', rig.mno2Amount);
    }

    // 7. Continuous Curved Borosilicate Glass Delivery Tube (respects NaOH ON/OFF & destination!)
    const destX = rig.destination === 'kmno4' && rig.showKMnO4 ? kmX : (rig.destination === 'burn' ? nozzleTipX : br2X);
    const destTopY = rig.destination === 'burn' ? nozzleTipY : y - 144;
    const destInY = rig.destination === 'burn' ? nozzleTipY : y - 18;

    if (rig.naohWash) {
      // Segment A: Flask stopper -> Wash bottle inlet (deep into NaOH)
      drawGlassTubePath(c, (p) => {
        p.moveTo(flaskX + 5, y - 166);
        p.lineTo(flaskX + 5, y - 188);
        p.quadraticCurveTo(flaskX + 5, y - 202, flaskX + 20, y - 202);
        p.lineTo(washX - 24, y - 202);
        p.quadraticCurveTo(washX - 8, y - 202, washX - 8, y - 186);
        p.lineTo(washX - 8, y - 18);
      });
      // Segment B: Wash bottle outlet -> Active Destination (Br2 / KMnO4 / Burn nozzle)
      drawGlassTubePath(c, (p) => {
        p.moveTo(washX + 8, y - 92);
        p.lineTo(washX + 8, y - 172);
        p.quadraticCurveTo(washX + 8, y - 186, washX + 24, y - 186);
        if (rig.destination === 'burn') {
          p.lineTo(destX - 36, y - 186);
          p.quadraticCurveTo(destX - 18, y - 186, destX - 18, y - 168);
          p.lineTo(destX - 18, nozzleTipY + 14);
          p.quadraticCurveTo(destX - 18, nozzleTipY + 2, destX - 4, nozzleTipY);
        } else {
          p.lineTo(destX - 14, y - 186);
          p.quadraticCurveTo(destX, y - 186, destX, y - 172);
          p.lineTo(destX, destInY);
        }
      });
    } else {
      // Bypass mode: Glass tube arches cleanly OVER the NaOH wash bottle directly to destination!
      drawGlassTubePath(c, (p) => {
        p.moveTo(flaskX + 5, y - 166);
        p.lineTo(flaskX + 5, y - 196);
        p.quadraticCurveTo(flaskX + 5, y - 210, flaskX + 22, y - 210);
        if (rig.destination === 'burn') {
          p.lineTo(destX - 32, y - 210);
          p.quadraticCurveTo(destX - 18, y - 210, destX - 18, y - 192);
          p.lineTo(destX - 18, nozzleTipY + 14);
          p.quadraticCurveTo(destX - 18, nozzleTipY + 2, destX - 4, nozzleTipY);
        } else {
          p.lineTo(destX - 16, y - 210);
          p.quadraticCurveTo(destX, y - 210, destX, y - 194);
          p.lineTo(destX, destInY);
        }
      });
    }

    // 8. Tapered Glass Nozzle (either resting on foreground bench OR attached at burning tip)
    if (!rig.nozzleAttached) {
      const nx = rig.x + 54, ny = y - 7;
      c.fillStyle = 'rgba(215, 238, 255, 0.36)'; c.strokeStyle = 'rgba(232, 246, 255, 0.85)'; c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(nx - 26, ny - 3); c.lineTo(nx + 10, ny - 3); c.lineTo(nx + 28, ny - 1);
      c.lineTo(nx + 28, ny + 1); c.lineTo(nx + 10, ny + 3); c.lineTo(nx - 26, ny + 3); c.closePath();
      c.fill(); c.stroke();
    } else if (rig.destination === 'burn') {
      // Attached tapered glass jet pointing slightly up-right
      c.fillStyle = 'rgba(215, 238, 255, 0.44)'; c.strokeStyle = 'rgba(240, 250, 255, 0.92)'; c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(nozzleTipX - 10, nozzleTipY + 4); c.lineTo(nozzleTipX + 2, nozzleTipY - 12);
      c.lineTo(nozzleTipX + 5, nozzleTipY - 10); c.lineTo(nozzleTipX - 4, nozzleTipY + 6); c.closePath();
      c.fill(); c.stroke();

      // Bright Luminous Yellow-Orange Ethylene Combustion Flame with Blue Core!
      if (rig.nozzleLit) {
        const fx = nozzleTipX + 4, fy = nozzleTipY - 12;
        const sway = Math.sin(rig.flamePhase) * 2.8 + Math.cos(rig.flamePhase * 1.9) * 1.1;
        const halo = c.createRadialGradient(fx + sway, fy - 20, 3, fx + sway, fy - 20, 44);
        halo.addColorStop(0, 'rgba(254, 240, 138, 0.92)');
        halo.addColorStop(0.42, 'rgba(251, 146, 60, 0.56)');
        halo.addColorStop(1, 'rgba(234, 88, 12, 0)');
        c.fillStyle = halo; c.beginPath(); c.arc(fx + sway, fy - 20, 44, 0, Math.PI * 2); c.fill();
        // Outer luminous yellow-orange flame
        c.fillStyle = 'rgba(251, 146, 60, 0.88)';
        c.beginPath(); c.moveTo(fx - 8, fy); c.quadraticCurveTo(fx - 12, fy - 22, fx + sway, fy - 46);
        c.quadraticCurveTo(fx + 12, fy - 22, fx + 8, fy); c.closePath(); c.fill();
        // Bright yellow middle zone
        c.fillStyle = 'rgba(254, 240, 138, 0.95)';
        c.beginPath(); c.moveTo(fx - 5, fy); c.quadraticCurveTo(fx - 7, fy - 16, fx + sway * 0.65, fy - 33);
        c.quadraticCurveTo(fx + 7, fy - 16, fx + 5, fy); c.closePath(); c.fill();
        // Crisp blue inner combustion core
        c.fillStyle = 'rgba(56, 189, 248, 0.88)';
        c.beginPath(); c.moveTo(fx - 3, fy); c.quadraticCurveTo(fx - 3, fy - 7, fx + sway * 0.2, fy - 13);
        c.quadraticCurveTo(fx + 3, fy - 7, fx + 3, fy); c.closePath(); c.fill();
      }
    }

    c.restore();
  }

  // -------------------- MODULAR PHOTOREALISTIC 2.5D ACETYLENE APPARATUS (HÌNH 16.6) --------------------

  function drawAcetyleneRig(c, rig) {
    c.save();
    const st = NS.Engine.state;
    const light = isLightTheme();
    const standX = rig.standX, standY = rig.standY;
    const upperClampY = rig.upperClampY, upperArmLen = rig.upperArmLen;
    const lowerClampY = rig.lowerClampY, lowerArmLen = rig.lowerArmLen;
    const jackX = rig.jackX, jackY = rig.jackY, jackH = rig.jackH;
    const jackTopY = jackY - jackH;
    const flaskX = rig.flaskX, flaskY = rig.flaskY, flaskR = rig.flaskR || 46;
    const flaskCY = flaskY - flaskR;
    const neckHalf = 12;
    const neckTopY = flaskY - 154;
    const sideStartY = flaskY - 132;
    const sideEndX = flaskX + 78;
    const sideEndY = flaskY - 121;
    const sideAngle = Math.atan2(sideEndY - sideStartY, sideEndX - (flaskX + neckHalf));

    const sepX = rig.sepX, sepY = rig.sepY; // valve center
    const funnelTopY = sepY - 77;
    const funnelRingY = upperClampY;
    const washX = rig.washX, washY = rig.washY, washW = rig.washW || 78, washH = rig.washH || 124;
    const wLeft = washX - washW * 0.5, wTop = washY - washH, wNeckHalf = 22;
    const wsX = rig.washStopperX, wsY = rig.washStopperY;
    const washInX = wsX - 10, washOutX = wsX + 10;
    const outArchY = wsY - 58;
    const hov = st.hoverTarget && st.hoverTarget.uid === rig.uid ? st.hoverTarget.kind : null;
    const drg = st.dragTarget && st.dragTarget.uid === rig.uid ? st.dragTarget.kind : null;
    const act = drg || hov;

    // Ground shadows
    drawShadowEllipse(c, standX + 58, standY + 4, 96, 8.5, light ? 0.22 : 0.48);
    if (Math.abs(jackX - (standX + 82)) > 48) {
      drawShadowEllipse(c, jackX, jackY + 4, 46, 6.5, light ? 0.20 : 0.42);
    }
    drawShadowEllipse(c, washX, washY + 4, 46, 7.5, light ? 0.24 : 0.48);

    // =========================================================================
    // 1. TALL RETORT STAND & TWO TELESCOPING ADJUSTABLE IRON CLAMPS
    // =========================================================================
    const baseW = 162;
    const baseG = c.createLinearGradient(standX - 24, standY - 8, standX - 24, standY);
    baseG.addColorStop(0, '#475569'); baseG.addColorStop(0.35, '#273242'); baseG.addColorStop(1, '#0f172a');
    c.fillStyle = baseG;
    c.strokeStyle = act === 'ac_stand' ? '#38bdf8' : (light ? 'rgba(15,23,42,0.5)' : 'rgba(203,213,225,0.28)');
    c.lineWidth = act === 'ac_stand' ? 1.5 : 1;
    c.beginPath(); c.roundRect(standX - 24, standY - 7.5, baseW, 7.5, [3, 3, 2, 2]); c.fill(); c.stroke();
    // Machined chamfer specular bevel along top edge of cast-iron base
    c.strokeStyle = 'rgba(226, 232, 240, 0.36)'; c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(standX - 21, standY - 6.6); c.lineTo(standX - 24 + baseW - 3, standY - 6.6); c.stroke();

    // Mirror-polished cylindrical stainless steel pole + welded collar foot
    const rodG = c.createLinearGradient(standX - 3.6, 0, standX + 3.6, 0);
    rodG.addColorStop(0, '#334155'); rodG.addColorStop(0.28, '#cbd5e1'); rodG.addColorStop(0.46, '#ffffff');
    rodG.addColorStop(0.74, '#94a3b8'); rodG.addColorStop(1, '#1e293b');
    c.fillStyle = rodG;
    c.fillRect(standX - 3.4, standY - rig.rodH, 6.8, rig.rodH - 6.5);
    c.fillStyle = '#334155'; c.beginPath(); c.roundRect(standX - 7, standY - 12, 14, 5.5, 2); c.fill();
    c.fillStyle = '#e2e8f0'; c.beginPath(); c.ellipse(standX, standY - rig.rodH, 3.4, 1.4, 0, 0, Math.PI * 2); c.fill();

    // Helper: Machined cast-iron bosshead + knurled T-thumbscrew + telescoping rod tail!
    const drawBossheadAndRod = (by, armLen, stopGap, isHi) => {
      // Excess telescoping stainless rod tail protruding naturally left when shortened!
      const tailLen = Math.max(8, 165 - armLen) * 0.24;
      const rodArmG = c.createLinearGradient(0, by - 2.4, 0, by + 2.4);
      rodArmG.addColorStop(0, '#e2e8f0'); rodArmG.addColorStop(0.42, '#94a3b8'); rodArmG.addColorStop(1, '#334155');
      c.fillStyle = rodArmG;
      c.fillRect(standX - tailLen, by - 2.1, tailLen + armLen - stopGap, 4.2);
      c.strokeStyle = 'rgba(15,23,42,0.38)'; c.lineWidth = 0.6;
      c.strokeRect(standX - tailLen, by - 2.1, tailLen + armLen - stopGap, 4.2);

      // Left locking T-thumbscrew
      c.strokeStyle = '#64748b'; c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(standX - 18, by); c.lineTo(standX - 7, by); c.stroke();
      c.strokeStyle = '#94a3b8'; c.lineWidth = 3.2;
      c.beginPath(); c.moveTo(standX - 15, by - 7.5); c.lineTo(standX - 15, by + 7.5); c.stroke();
      c.strokeStyle = '#e2e8f0'; c.lineWidth = 1.0;
      c.beginPath(); c.moveTo(standX - 15.6, by - 6.5); c.lineTo(standX - 15.6, by + 6.5); c.stroke();

      // Anodized cast-iron bosshead housing
      const bg = c.createLinearGradient(standX - 8, by - 8.5, standX + 9, by + 8.5);
      bg.addColorStop(0, '#4b5563'); bg.addColorStop(0.45, '#1f2937'); bg.addColorStop(1, '#090d14');
      c.fillStyle = bg;
      c.strokeStyle = isHi ? '#38bdf8' : 'rgba(203,213,225,0.45)';
      c.lineWidth = isHi ? 1.5 : 0.9;
      c.beginPath(); c.roundRect(standX - 7.5, by - 8, 16, 16, 2.8); c.fill(); c.stroke();
      // Top vertical tension thumbscrew on bosshead
      c.fillStyle = '#cbd5e1'; c.beginPath(); c.arc(standX + 0.5, by, 2.2, 0, Math.PI * 2); c.fill();
    };

    // Upper Ring Clamp (BACK arc behind separatory funnel)
    const upperX = standX + upperArmLen;
    drawBossheadAndRod(funnelRingY, upperArmLen, 19, act === 'ac_upper_clamp');
    c.strokeStyle = act === 'ac_upper_clamp' ? '#38bdf8' : '#64748b';
    c.lineWidth = 3.4;
    c.beginPath(); c.ellipse(upperX, funnelRingY, 19.5, 4.4, 0, Math.PI, Math.PI * 2); c.stroke();

    // Lower Flask-Neck Utility Clamp (BACK rubberized prong behind Wurtz flask neck)
    const lowerX = standX + lowerArmLen;
    drawBossheadAndRod(lowerClampY, lowerArmLen, 16, act === 'ac_lower_clamp');
    c.fillStyle = '#1f2937'; c.strokeStyle = act === 'ac_lower_clamp' ? '#38bdf8' : '#475569'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(lowerX - 24, lowerClampY - 9, 12, 18, 2.5); c.fill(); c.stroke();
    c.strokeStyle = '#0f172a'; c.lineWidth = 4.6;
    c.beginPath(); c.ellipse(lowerX, lowerClampY, neckHalf + 2.8, 4.0, 0, Math.PI, Math.PI * 2); c.stroke();

    // =========================================================================
    // 2. MACHINED ADJUSTABLE SCISSOR LAB JACK (NÂNG LÊN HẠ XUỐNG + TAY VẶN XOAY)
    // =========================================================================
    const jackW = 82;
    const jackBotY = jackY - 4;
    const jackMidY = (jackTopY + 5 + jackBotY) * 0.5;
    const halfSpan = clamp(34 - (jackH - 24) * 0.14, 22, 35);
    const jxL = jackX - halfSpan, jxR = jackX + halfSpan;

    // 2-stage brushed-steel X-scissor struts
    const drawMachinedStrut = (x1, y1, x2, y2) => {
      c.strokeStyle = '#1e293b'; c.lineWidth = 5.0; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(x1, y1 - 0.5); c.lineTo(x2, y2 - 0.5); c.stroke();
      c.strokeStyle = '#f8fafc'; c.lineWidth = 0.8;
      c.beginPath(); c.moveTo(x1, y1 - 1.1); c.lineTo(x2, y2 - 1.1); c.stroke();
    };
    drawMachinedStrut(jxL, jackBotY, jxR, jackMidY);
    drawMachinedStrut(jxR, jackBotY, jxL, jackMidY);
    drawMachinedStrut(jxL, jackMidY, jxR, jackTopY + 5);
    drawMachinedStrut(jxR, jackMidY, jxL, jackTopY + 5);

    // Central Horizontal Threaded Stainless Lead-Screw Shaft across mid-hinges!
    const screwY = jackMidY;
    c.fillStyle = '#94a3b8'; c.fillRect(jxL - 4, screwY - 2.0, (jxR + 12) - (jxL - 4), 4.0);
    c.strokeStyle = 'rgba(15,23,42,0.42)'; c.lineWidth = 0.8;
    for (let sx = jxL; sx < jxR + 8; sx += 4.2) {
      c.beginPath(); c.moveTo(sx, screwY - 2.0); c.lineTo(sx + 1.4, screwY + 2.0); c.stroke();
    }

    // Knurled Rotating Brass/Chrome Adjustment Handwheel Knob on right!
    const knobX = jackX + 44, knobY = screwY;
    c.save();
    c.translate(knobX, knobY);
    if (act === 'ac_jack_lift') {
      c.fillStyle = 'rgba(56, 189, 248, 0.24)';
      c.beginPath(); c.arc(0, 0, 14, 0, Math.PI * 2); c.fill();
    }
    const kg = c.createLinearGradient(-5, -9, 5, 9);
    kg.addColorStop(0, '#fef08a'); kg.addColorStop(0.45, '#ca8a04'); kg.addColorStop(1, '#713f12');
    c.fillStyle = kg; c.strokeStyle = act === 'ac_jack_lift' ? '#38bdf8' : '#422006'; c.lineWidth = 1.0;
    c.beginPath(); c.roundRect(-5.5, -9.5, 11, 19, 3.2); c.fill(); c.stroke();
    // Rotating knurled ribs synced to jackKnobAngle
    c.strokeStyle = 'rgba(255, 251, 235, 0.65)'; c.lineWidth = 1.0;
    const kPhase = ((rig.jackKnobAngle || 0) % 1 + 1) % 1;
    for (let r = -7 + kPhase * 3.5; r <= 7.5; r += 3.5) {
      c.beginPath(); c.moveTo(-4.2, r); c.lineTo(4.2, r); c.stroke();
    }
    c.restore();

    // Brass hinge pivot rivets
    [[jackX, (jackBotY + jackMidY) * 0.5], [jackX, (jackMidY + jackTopY + 5) * 0.5], [jxL, jackMidY], [jxR, jackMidY]].forEach(([px, py]) => {
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(px, py, 2.7, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fde68a'; c.beginPath(); c.arc(px - 0.5, py - 0.5, 1.3, 0, Math.PI * 2); c.fill();
    });

    // Bottom base plate & Top brushed-aluminum platform + dark anti-slip silicone pad
    const jpGrad = c.createLinearGradient(jackX - jackW * 0.5, 0, jackX + jackW * 0.5, 0);
    jpGrad.addColorStop(0, '#334155'); jpGrad.addColorStop(0.28, '#cbd5e1'); jpGrad.addColorStop(0.68, '#64748b'); jpGrad.addColorStop(1, '#1e293b');
    c.fillStyle = jpGrad;
    c.strokeStyle = act === 'ac_jack_body' ? '#38bdf8' : 'rgba(15,23,42,0.6)'; c.lineWidth = act === 'ac_jack_body' ? 1.4 : 1;
    c.beginPath(); c.roundRect(jackX - jackW * 0.5 + 3, jackBotY - 1, jackW - 6, 5.2, 1.8); c.fill(); c.stroke();
    // Top lift platform
    c.fillStyle = jpGrad;
    c.strokeStyle = act === 'ac_jack_lift' ? '#38bdf8' : 'rgba(15,23,42,0.6)'; c.lineWidth = act === 'ac_jack_lift' ? 1.5 : 1;
    c.beginPath(); c.roundRect(jackX - jackW * 0.5 - 2, jackTopY + 1, jackW + 4, 5.2, 2); c.fill(); c.stroke();
    // Dark charcoal anti-slip silicone rubber top pad
    c.fillStyle = '#1e293b';
    c.beginPath(); c.roundRect(jackX - jackW * 0.5 + 2, jackTopY - 1.2, jackW - 4, 2.6, 1); c.fill();

    // =========================================================================
    // 3. DETACHABLE ROUND-BOTTOM WURTZ FLASK WITH ANGLED SIDE-ARM (CaC2)
    // =========================================================================
    const liqH = 8 + (rig.flaskLiquid || 0.05) * 44;
    const flaskSurfY = flaskCY + flaskR - 3 - liqH;
    c.save();
    c.beginPath(); c.arc(flaskX, flaskCY, flaskR - 1.5, 0, Math.PI * 2); c.clip();

    // Accumulated water + swirling milky Ca(OH)2 slurry
    const milk = rig.milkiness || 0;
    const flLiqG = c.createLinearGradient(flaskX - flaskR, flaskSurfY, flaskX + flaskR, flaskCY + flaskR);
    if (light) {
      flLiqG.addColorStop(0, rgbaStr(132 * (1 - milk) + 236 * milk, 196 * (1 - milk) + 242 * milk, 238 * (1 - milk) + 248 * milk, 0.34 + milk * 0.52));
      flLiqG.addColorStop(1, rgbaStr(98 * (1 - milk) + 216 * milk, 168 * (1 - milk) + 226 * milk, 224 * (1 - milk) + 236 * milk, 0.46 + milk * 0.48));
    } else {
      flLiqG.addColorStop(0, rgbaStr(164 * (1 - milk) + 236 * milk, 214 * (1 - milk) + 242 * milk, 246 * (1 - milk) + 248 * milk, 0.24 + milk * 0.56));
      flLiqG.addColorStop(1, rgbaStr(126 * (1 - milk) + 218 * milk, 190 * (1 - milk) + 226 * milk, 232 * (1 - milk) + 236 * milk, 0.34 + milk * 0.54));
    }
    c.fillStyle = flLiqG; c.fillRect(flaskX - flaskR, flaskSurfY, flaskR * 2, liqH + 6);
    if (milk > 0.05) {
      const mG = c.createLinearGradient(0, flaskCY + flaskR - 24, 0, flaskCY + flaskR);
      mG.addColorStop(0, `rgba(248, 250, 252, ${milk * 0.24})`);
      mG.addColorStop(1, `rgba(241, 245, 249, ${milk * 0.90})`);
      c.fillStyle = mG; c.fillRect(flaskX - flaskR, flaskCY + flaskR - 24, flaskR * 2, 26);
    }
    // Meniscus + micro-foam shimmer when actively fizzing
    const surfHalfW = Math.sqrt(Math.max(4, (flaskR - 2) * (flaskR - 2) - (flaskSurfY - flaskCY) * (flaskSurfY - flaskCY)));
    if (rig.reactionActivity > 0.08) {
      c.fillStyle = `rgba(255, 255, 255, ${clamp(rig.reactionActivity * 0.42, 0, 0.42)})`;
      c.beginPath(); c.ellipse(flaskX, flaskSurfY, surfHalfW * 0.92, 3.6, 0, 0, Math.PI * 2); c.fill();
    }
    c.strokeStyle = light ? 'rgba(30, 84, 140, 0.50)' : 'rgba(255,255,255,0.72)'; c.lineWidth = 1.15;
    c.beginPath(); c.ellipse(flaskX, flaskSurfY, surfHalfW, 3.0, 0, 0, Math.PI * 2); c.stroke();

    // Detailed faceted mineral CaC2 (đất đèn) chunks
    if (rig.cac2Left > 0.02) {
      const scaleC = 0.46 + 0.54 * Math.sqrt(rig.cac2Left);
      const lumps = [
        { dx: -17, dy: -5, r: 6.4, s: 11 }, { dx: -7, dy: -7.5, r: 7.6, s: 23 },
        { dx: 6, dy: -6.8, r: 7.2, s: 37 }, { dx: 17, dy: -4.8, r: 6.0, s: 53 },
        { dx: -11, dy: -11.5, r: 5.6, s: 67 }, { dx: 1, dy: -12, r: 6.0, s: 83 }, { dx: 11, dy: -10.2, r: 5.2, s: 97 }
      ];
      lumps.forEach((lp) => {
        const lx = flaskX + lp.dx * (0.72 + 0.28 * scaleC);
        const ly = flaskCY + flaskR - 3 + lp.dy * scaleC;
        const lr = lp.r * scaleC;
        c.fillStyle = light ? '#5b6778' : '#525b69';
        c.strokeStyle = light ? '#1e293b' : '#94a3b8'; c.lineWidth = 0.85;
        drawIrregularPoly(c, lx, ly, lr, lp.s, 6, 1.18, 0.84); c.fill(); c.stroke();
        c.fillStyle = light ? 'rgba(226, 232, 240, 0.58)' : 'rgba(203, 213, 225, 0.36)';
        drawIrregularPoly(c, lx - lr * 0.24, ly - lr * 0.22, lr * 0.46, lp.s + 5, 5, 1.1, 0.7); c.fill();
      });
    }
    rig.flaskBubbles.forEach((bb) => {
      const by = flaskCY + flaskR - 8 - bb.y;
      if (by < flaskSurfY - 3) return;
      drawRealisticBubble(c, flaskX + bb.rx, by, bb.r);
    });
    c.restore();

    // Falling glistening H2O teardrops (world coordinates!)
    (rig.fallingDrops || []).forEach((dr) => {
      const r = dr.r || 2.8;
      c.save();
      c.fillStyle = light ? 'rgba(37, 134, 218, 0.74)' : 'rgba(125, 211, 252, 0.86)';
      c.strokeStyle = light ? 'rgba(14, 74, 138, 0.78)' : 'rgba(224, 242, 254, 0.92)'; c.lineWidth = 0.9;
      c.beginPath();
      c.moveTo(dr.x, dr.y - r * 1.95);
      c.bezierCurveTo(dr.x + r * 1.15, dr.y - r * 0.3, dr.x + r * 1.05, dr.y + r * 1.1, dr.x, dr.y + r * 1.15);
      c.bezierCurveTo(dr.x - r * 1.05, dr.y + r * 1.1, dr.x - r * 1.15, dr.y - r * 0.3, dr.x, dr.y - r * 1.95);
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.92)';
      c.beginPath(); c.arc(dr.x - r * 0.28, dr.y + r * 0.15, r * 0.32, 0, Math.PI * 2); c.fill();
      c.restore();
    });

    // Dropping funnel lower stem & tapered rubber stopper (drawn BEFORE front Wurtz glass neck when seated!)
    const drawSepStemAndStopper = () => {
      c.save();
      c.fillStyle = createGlassBodyGrad(c, sepX - 3.2, sepX + 3.2);
      c.strokeStyle = glassStrokeCol(0.80); c.lineWidth = 1.1;
      // Upper stem below stopcock down to rubber stopper
      c.beginPath(); c.rect(sepX - 3.2, sepY + 5, 6.4, 17); c.fill(); c.stroke();
      // Tapered drip tip below rubber stopper
      c.beginPath();
      c.moveTo(sepX - 3.0, sepY + 35); c.lineTo(sepX - 3.0, sepY + 48);
      c.lineTo(sepX - 1.5, sepY + 54); c.lineTo(sepX + 1.5, sepY + 54);
      c.lineTo(sepX + 3.0, sepY + 48); c.lineTo(sepX + 3.0, sepY + 35);
      c.closePath(); c.fill(); c.stroke();
      if (rig.valveMode > 0 && rig.waterLevel > 0.01) {
        c.fillStyle = light ? 'rgba(37, 134, 218, 0.70)' : 'rgba(125, 211, 252, 0.82)';
        c.beginPath(); c.arc(sepX, sepY + 55.5, 2.1, 0, Math.PI * 2); c.fill();
      }
      // Solid matte-black 1-hole rubber stopper mounted on funnel stem!
      const stTopY = sepY + 21;
      const fStopG = c.createLinearGradient(sepX - 13, 0, sepX + 13, 0);
      fStopG.addColorStop(0, '#111827'); fStopG.addColorStop(0.36, '#475569'); fStopG.addColorStop(0.75, '#1f2937'); fStopG.addColorStop(1, '#090d14');
      c.fillStyle = fStopG; c.strokeStyle = 'rgba(148,163,184,0.45)'; c.lineWidth = 0.9;
      c.beginPath();
      c.moveTo(sepX - 13, stTopY); c.lineTo(sepX + 13, stTopY);
      c.lineTo(sepX + 10.6, stTopY + 15); c.lineTo(sepX - 10.6, stTopY + 15);
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#334155';
      c.beginPath(); c.ellipse(sepX, stTopY, 13, 2.4, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.restore();
    };
    if (rig.sepInFlask) drawSepStemAndStopper();

    // Seamless Hand-Blown Borosilicate Round-Bottom Wurtz Flask + Side-Arm
    const joinAng = Math.acos(neckHalf / flaskR);
    const rightJoinAng = -joinAng, leftJoinAng = Math.PI + joinAng;
    c.fillStyle = createGlassBodyGrad(c, flaskX - flaskR, flaskX + flaskR);
    c.beginPath();
    c.moveTo(flaskX - neckHalf, neckTopY);
    c.lineTo(flaskX - neckHalf, flaskCY - Math.sin(joinAng) * flaskR - 3);
    c.arc(flaskX, flaskCY, flaskR, leftJoinAng, rightJoinAng, true);
    c.lineTo(flaskX + neckHalf, neckTopY);
    c.ellipse(flaskX, neckTopY, neckHalf, 2.5, 0, 0, Math.PI, true);
    c.fill();

    // Inner Pyrex refraction wall rim
    c.strokeStyle = light ? 'rgba(255,255,255,0.52)' : 'rgba(186,230,253,0.18)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(flaskX, flaskCY, flaskR - 2.4, 0.25, Math.PI - 0.25); c.stroke();

    // Crisp outer glass silhouette
    c.strokeStyle = act === 'ac_flask_body' ? (light ? '#0284c7' : '#7dd3fc') : glassStrokeCol(0.88);
    c.lineWidth = light ? 1.75 : 1.6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(flaskX - neckHalf, neckTopY);
    c.lineTo(flaskX - neckHalf, flaskCY - Math.sin(joinAng) * flaskR - 1);
    c.arc(flaskX, flaskCY, flaskR, leftJoinAng, rightJoinAng, true);
    c.lineTo(flaskX + neckHalf, sideStartY + 3.6);
    c.moveTo(flaskX + neckHalf, sideStartY - 3.6);
    c.lineTo(flaskX + neckHalf, neckTopY);
    c.stroke();

    // Blown borosilicate angled side-arm
    drawGlassTubePath(c, (p) => { p.moveTo(flaskX + neckHalf - 0.5, sideStartY); p.lineTo(sideEndX, sideEndY); });

    // Flared borosilicate rolled lip on Wurtz flask neck
    c.strokeStyle = glassStrokeCol(0.48); c.lineWidth = 1.0;
    c.beginPath(); c.ellipse(flaskX, neckTopY, neckHalf + 1.8, 2.7, 0, Math.PI, Math.PI * 2); c.stroke();
    c.strokeStyle = glassStrokeCol(0.96); c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(flaskX, neckTopY, neckHalf + 1.8, 2.7, 0, 0, Math.PI); c.stroke();

    // Dual optical Fresnel specular crescents on spherical bulb
    c.strokeStyle = light ? 'rgba(255, 255, 255, 0.80)' : 'rgba(255, 255, 255, 0.48)'; c.lineWidth = 2.8;
    c.beginPath(); c.arc(flaskX, flaskCY, flaskR - 6.5, Math.PI * 0.74, Math.PI * 1.18); c.stroke();
    c.strokeStyle = light ? 'rgba(255, 255, 255, 0.48)' : 'rgba(255, 255, 255, 0.24)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(flaskX, flaskCY, flaskR - 6.5, -Math.PI * 0.26, Math.PI * 0.14); c.stroke();
    c.strokeStyle = light ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.36)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(flaskX - neckHalf + 3.2, neckTopY + 12); c.lineTo(flaskX - neckHalf + 3.2, flaskCY - flaskR + 4); c.stroke();

    // FRONT curved rubber-lined utility clamp jaw (drawn IN FRONT of Wurtz neck!)
    c.strokeStyle = act === 'ac_lower_clamp' ? '#0284c7' : '#111827'; c.lineWidth = 5.4; c.lineCap = 'round';
    c.beginPath(); c.ellipse(lowerX, lowerClampY, neckHalf + 2.8, 4.0, 0, 0.08, Math.PI - 0.08); c.stroke();
    c.strokeStyle = '#64748b'; c.lineWidth = 1.25;
    c.beginPath(); c.ellipse(lowerX, lowerClampY - 1.2, neckHalf + 2.2, 3.2, 0, 0.2, Math.PI - 0.2); c.stroke();

    // =========================================================================
    // 4. DETACHABLE PEAR-SHAPED SEPARATORY / DROPPING FUNNEL (Phễu chiết H2O)
    // =========================================================================
    if (!rig.sepInFlask) drawSepStemAndStopper();
    const traceFunnelPear = (ins) => {
      const i = ins || 0;
      c.beginPath();
      c.moveTo(sepX - 7.8 + i, funnelTopY);
      c.lineTo(sepX - 7.8 + i, funnelTopY + 8);
      c.bezierCurveTo(sepX - 28 + i, funnelTopY + 15, sepX - 27 + i, sepY - 34, sepX - 4.4 + i, sepY - 10);
      c.lineTo(sepX + 4.4 - i, sepY - 10);
      c.bezierCurveTo(sepX + 27 - i, sepY - 34, sepX + 28 - i, funnelTopY + 15, sepX + 7.8 - i, funnelTopY + 8);
      c.lineTo(sepX + 7.8 - i, funnelTopY);
      c.closePath();
    };

    c.save(); traceFunnelPear(1.8); c.clip();
    const wLvl = clamp(rig.waterLevel || 0, 0, 1);
    if (wLvl > 0.01) {
      const fLiqBot = sepY - 10;
      const fLiqTop = fLiqBot - (8 + wLvl * 48);
      c.fillStyle = createClearLiquidGrad(c, sepX - 28, sepX + 28);
      c.fillRect(sepX - 30, fLiqTop, 60, fLiqBot - fLiqTop + 4);
      c.fillStyle = light ? 'rgba(84, 162, 228, 0.24)' : 'rgba(125, 211, 252, 0.18)';
      c.fillRect(sepX - 30, fLiqTop, 60, fLiqBot - fLiqTop + 4);
      c.strokeStyle = light ? 'rgba(26, 92, 162, 0.58)' : 'rgba(255, 255, 255, 0.82)'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(sepX, fLiqTop, 22, 2.9, 0, 0, Math.PI * 2); c.stroke();
    }
    c.restore();

    // Faceted penny-head ground-glass top stopper (when closed, drawn seated INSIDE neck; when open, drawn in detached foreground pass!)
    if (!rig.topStopperOpen) {
      const stX = rig.topStopperX !== undefined ? rig.topStopperX : sepX;
      const stY = rig.topStopperY !== undefined ? rig.topStopperY : (funnelTopY - 1);
      drawAcetyleneFunnelStopper(c, stX, stY, act === 'ac_stopper', false);
    }

    // Pear funnel Pyrex glass wall + frosted neck joint band + specular reflection
    c.fillStyle = createGlassBodyGrad(c, sepX - 28, sepX + 28); traceFunnelPear(0); c.fill();
    // Subtle frosted ground-glass band on top neck
    c.fillStyle = light ? 'rgba(203, 213, 225, 0.34)' : 'rgba(226, 232, 240, 0.16)';
    c.fillRect(sepX - 7.4, funnelTopY + 1, 14.8, 7.5);
    c.strokeStyle = act === 'ac_sep_body' ? (light ? '#0284c7' : '#7dd3fc') : glassStrokeCol(0.90);
    c.lineWidth = light ? 1.7 : 1.55; traceFunnelPear(0); c.stroke();
    c.strokeStyle = light ? 'rgba(255,255,255,0.80)' : 'rgba(255,255,255,0.50)'; c.lineWidth = 2.1;
    c.beginPath(); c.moveTo(sepX - 19, funnelTopY + 18); c.quadraticCurveTo(sepX - 21, sepY - 34, sepX - 9, sepY - 16); c.stroke();
    // Rolled glass neck mouth rim
    c.strokeStyle = glassStrokeCol(0.96); c.lineWidth = 1.45;
    c.beginPath(); c.ellipse(sepX, funnelTopY, 8.6, 2.2, 0, 0, Math.PI); c.stroke();

    // FRONT chrome support ring cradling the dropping funnel
    c.strokeStyle = act === 'ac_upper_clamp' ? '#38bdf8' : '#94a3b8'; c.lineWidth = 3.4;
    c.beginPath(); c.ellipse(upperX, funnelRingY, 19.5, 4.4, 0, 0, Math.PI); c.stroke();
    c.strokeStyle = '#f1f5f9'; c.lineWidth = 1.0;
    c.beginPath(); c.ellipse(upperX, funnelRingY - 0.9, 18.8, 3.8, 0, 0.25, Math.PI - 0.25); c.stroke();

    // Glossy Crimson-Red PTFE Stopcock Valve (Khóa phễu chiết)
    c.save();
    c.translate(sepX, sepY);
    if (act === 'ac_valve') {
      c.fillStyle = light ? 'rgba(2, 132, 199, 0.16)' : 'rgba(56, 189, 248, 0.26)';
      c.beginPath(); c.arc(0, 0, 15, 0, Math.PI * 2); c.fill();
    }
    // Frosted ground-glass barrel + white PTFE retaining nut on left
    c.fillStyle = '#f1f5f9'; c.strokeStyle = '#475569'; c.lineWidth = 1.0;
    c.beginPath(); c.roundRect(-9.5, -3.8, 19, 7.6, 2.4); c.fill(); c.stroke();
    c.fillStyle = '#e2e8f0'; c.fillRect(-11.5, -4.6, 3.2, 9.2); c.strokeRect(-11.5, -4.6, 3.2, 9.2);
    const vAng = rig.valveMode === 2 ? Math.PI * 0.5 : (rig.valveMode === 1 ? 0.92 : 0);
    c.save(); c.rotate(vAng);
    const vg = c.createLinearGradient(-13, -4, 13, 4);
    vg.addColorStop(0, '#f87171'); vg.addColorStop(0.35, '#dc2626'); vg.addColorStop(1, '#7f1d1d');
    c.fillStyle = vg; c.strokeStyle = '#7f1d1d'; c.lineWidth = 0.9;
    c.beginPath(); c.roundRect(-13, -3.2, 26, 6.4, 2.6); c.fill(); c.stroke();
    c.fillStyle = rig.valveMode > 0 ? '#86efac' : '#fecaca';
    c.beginPath(); c.arc(0, 0, 2.4, 0, Math.PI * 2); c.fill();
    c.restore(); c.restore();

    // =========================================================================
    // 5. HEAVY-BASE WIDE-MOUTH BOROSILICATE GAS WASHING BOTTLE (Bình rửa khí NaOH)
    // =========================================================================
    const naohLvl = clamp(rig.naohLevel || 0, 0, 0.85);
    const wLiqTop = washY - 6 - naohLvl * 76;

    // Clipped interior NaOH solution
    c.save();
    c.beginPath();
    c.moveTo(washX - wNeckHalf + 1.6, wTop + 14);
    c.quadraticCurveTo(wLeft + 1.6, wTop + 22, wLeft + 1.6, wTop + 34);
    c.lineTo(wLeft + 1.6, washY - 7);
    c.quadraticCurveTo(wLeft + 1.6, washY - 2, wLeft + 8, washY - 2);
    c.lineTo(wLeft + washW - 8, washY - 2);
    c.quadraticCurveTo(wLeft + washW - 1.6, washY - 2, wLeft + washW - 1.6, washY - 7);
    c.lineTo(wLeft + washW - 1.6, wTop + 34);
    c.quadraticCurveTo(wLeft + washW - 1.6, wTop + 22, washX + wNeckHalf - 1.6, wTop + 14);
    c.closePath();
    c.clip();
    if (naohLvl > 0.01) {
      c.fillStyle = createClearLiquidGrad(c, wLeft, wLeft + washW);
      c.fillRect(wLeft, wLiqTop, washW, washY - wLiqTop);
      c.fillStyle = light ? 'rgba(186, 224, 248, 0.34)' : 'rgba(186, 230, 253, 0.16)';
      c.fillRect(wLeft, wLiqTop, washW, washY - wLiqTop);
      c.strokeStyle = light ? 'rgba(34, 94, 154, 0.56)' : 'rgba(255, 255, 255, 0.78)'; c.lineWidth = 1.25;
      c.beginPath(); c.ellipse(washX, wLiqTop, washW * 0.46, 3.2, 0, 0, Math.PI * 2); c.stroke();
    }
    c.restore();

    // =========================================================================
    // 6. INTERACTIVE GAS DELIVERY TUBES & REMOVABLE 2-HOLE RUBBER STOPPER
    // =========================================================================
    const drawFlowShimmer = (pathFn, isFlowing) => {
      if (!isFlowing) return;
      c.save();
      const t = (st.time || 0) * 2.4;
      c.strokeStyle = light
        ? `rgba(14, 116, 144, ${clamp(rig.reactionActivity * 0.72, 0.22, 0.72)})`
        : `rgba(186, 242, 255, ${clamp(rig.reactionActivity * 0.62, 0.22, 0.62)})`;
      c.lineWidth = 2.0; c.setLineDash([5, 11]); c.lineDashOffset = -t * 36;
      c.beginPath(); pathFn(c); c.stroke(); c.setLineDash([]);
      c.restore();
    };

    // Tube A (Wash bottle long inlet tube -> curves left to rubber sleeve #1)
    const s1x = rig.sleeve1X, s1y = rig.sleeve1Y;
    const inStartX = rig.sleeve1Connected ? (s1x + 10) : (s1x + 12);
    const inStartY = rig.sleeve1Connected ? (s1y + 1.6) : s1y;
    const tubeA = (p) => {
      p.moveTo(inStartX, inStartY);
      const midY = Math.min(inStartY + 2, wsY - 40);
      p.lineTo(washInX - 12, midY);
      p.quadraticCurveTo(washInX, midY, washInX, midY + 12);
      p.lineTo(washInX, wsY + washH - 16);
    };
    drawGlassTubePath(c, tubeA);
    drawFlowShimmer(tubeA, rig.gasToWash);

    // Tube B Left (Wash bottle short headspace outlet -> curves right to rubber sleeve #2)
    const s2x = rig.sleeve2X, s2y = rig.sleeve2Y;
    const tubeBLeft = (p) => {
      p.moveTo(washOutX, wsY + 18);
      p.lineTo(washOutX, outArchY + 12);
      p.quadraticCurveTo(washOutX, outArchY, washOutX + 12, outArchY);
      p.lineTo(wsX + 42, outArchY);
    };
    drawGlassTubePath(c, tubeBLeft);
    drawFlowShimmer(tubeBLeft, rig.gasToWash);

    // Wash bottle bubbles rising around submerged inlet tip (only when stopper seated & NaOH present!)
    if (rig.washStopperSeated && rig.naohWash) {
      rig.washBubbles.forEach((bb) => {
        const by = washY - 17 - bb.y;
        if (by < wLiqTop + 1) return;
        drawRealisticBubble(c, washInX + bb.rx, by, bb.r);
      });
    }

    // Removable Thick Matte-Black Ribbed 2-Hole Rubber Stopper
    const wStopG = c.createLinearGradient(wsX - 24, 0, wsX + 24, 0);
    wStopG.addColorStop(0, '#0f172a'); wStopG.addColorStop(0.32, '#374151'); wStopG.addColorStop(0.7, '#1f2937'); wStopG.addColorStop(1, '#090d14');
    c.fillStyle = wStopG;
    c.strokeStyle = act === 'ac_wash_stopper' ? '#38bdf8' : 'rgba(148,163,184,0.45)';
    c.lineWidth = act === 'ac_wash_stopper' ? 1.5 : 0.95;
    c.beginPath();
    c.moveTo(wsX - 24.5, wsY - 9); c.lineTo(wsX + 24.5, wsY - 9);
    c.lineTo(wsX + 21, wsY + 10); c.lineTo(wsX - 21, wsY + 10);
    c.closePath(); c.fill(); c.stroke();
    // Subtle ribbed sealing groove around stopper
    c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 0.8;
    c.beginPath(); c.moveTo(wsX - 23.5, wsY - 4); c.lineTo(wsX + 23.5, wsY - 4); c.stroke();
    c.fillStyle = '#334155';
    c.beginPath(); c.ellipse(wsX, wsY - 9, 24.5, 3.0, 0, 0, Math.PI * 2); c.fill(); c.stroke();

    // Front Heavy-Base Pyrex Glass Walls of Gas Washing Bottle (drawn AFTER stopper when seated!)
    c.fillStyle = createGlassBodyGrad(c, wLeft, wLeft + washW);
    c.beginPath();
    c.moveTo(washX - wNeckHalf, wTop + 2); c.lineTo(washX - wNeckHalf, wTop + 14);
    c.quadraticCurveTo(wLeft, wTop + 22, wLeft, wTop + 34);
    c.lineTo(wLeft, washY - 7); c.quadraticCurveTo(wLeft, washY, wLeft + 7, washY);
    c.lineTo(wLeft + washW - 7, washY); c.quadraticCurveTo(wLeft + washW, washY, wLeft + washW, washY - 7);
    c.lineTo(wLeft + washW, wTop + 34); c.quadraticCurveTo(wLeft + washW, wTop + 22, washX + wNeckHalf, wTop + 14);
    c.lineTo(washX + wNeckHalf, wTop + 2);
    c.fill();
    // Heavy molded Pyrex optical glass base thickness band
    c.fillStyle = light ? 'rgba(90, 140, 192, 0.24)' : 'rgba(200, 232, 255, 0.16)';
    c.beginPath(); c.roundRect(wLeft + 2, washY - 6.5, washW - 4, 5.5, [1, 1, 5, 5]); c.fill();
    c.strokeStyle = act === 'ac_wash_body' ? (light ? '#0284c7' : '#5eead4') : glassStrokeCol(0.88);
    c.lineWidth = light ? 1.75 : 1.6; c.stroke();
    // Flared wide bottle mouth rim (back + front arcs)
    c.strokeStyle = glassStrokeCol(0.45); c.lineWidth = 1.0;
    c.beginPath(); c.ellipse(washX, wTop + 2, wNeckHalf + 1.8, 3.0, 0, Math.PI, Math.PI * 2); c.stroke();
    c.strokeStyle = glassStrokeCol(0.96); c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(washX, wTop + 2, wNeckHalf + 1.8, 3.0, 0, 0, Math.PI); c.stroke();
    // Optical vertical specular reflections
    c.strokeStyle = light ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.48)'; c.lineWidth = 2.8;
    c.beginPath(); c.moveTo(wLeft + 7, wTop + 34); c.lineTo(wLeft + 7, washY - 10); c.stroke();
    c.strokeStyle = light ? 'rgba(255,255,255,0.46)' : 'rgba(255,255,255,0.22)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(wLeft + washW - 6, wTop + 36); c.lineTo(wLeft + washW - 6, washY - 12); c.stroke();

    // Matte-Black Rubber Tubing Sleeve #1 (disconnectable!)
    c.save();
    c.translate(s1x, s1y);
    c.rotate(rig.sleeve1Connected ? sideAngle : 0.12);
    const rs1 = c.createLinearGradient(0, -5.4, 0, 5.4);
    rs1.addColorStop(0, '#374151'); rs1.addColorStop(0.32, '#4b5563'); rs1.addColorStop(0.68, '#1f2937'); rs1.addColorStop(1, '#090d14');
    c.fillStyle = rs1;
    c.strokeStyle = act === 'ac_sleeve1' ? '#38bdf8' : 'rgba(15,23,42,0.8)'; c.lineWidth = act === 'ac_sleeve1' ? 1.5 : 0.9;
    c.beginPath(); c.roundRect(-14.5, -5.0, 29, 10.0, 2.4); c.fill(); c.stroke();
    c.restore();

    // Tube B Right: Draggable bent borosilicate glass delivery leg plunging into ANY real test tube!
    const dstTube = rig.targetVesselUid ? st.vessels.find((v) => v.uid === rig.targetVesselUid && v.kind === 'tube') : null;
    const ox = rig.outletX, oy = rig.outletY;
    const rightStartX = rig.sleeve2Connected ? (s2x + 17) : (s2x + 15);
    const rightStartY = rig.sleeve2Connected ? s2y : s2y;
    const bendTopY = dstTube
      ? Math.min(rightStartY, dstTube.y - dstTube.bounds.h - 28, oy - 24)
      : Math.min(rightStartY, oy - 26);
    const tubeBRight = (p) => {
      p.moveTo(rightStartX, rightStartY);
      if (Math.abs(bendTopY - rightStartY) > 6) {
        const midX = (rightStartX + ox) * 0.5;
        p.quadraticCurveTo(midX, rightStartY, midX, (rightStartY + bendTopY) * 0.5);
        p.quadraticCurveTo(midX, bendTopY, ox - 12, bendTopY);
      } else {
        p.lineTo(ox - 12, bendTopY);
      }
      p.quadraticCurveTo(ox, bendTopY, ox, bendTopY + 12);
      p.lineTo(ox, oy);
    };
    if (act === 'ac_outlet') {
      c.save();
      c.strokeStyle = 'rgba(56, 189, 248, 0.34)'; c.lineWidth = 11; c.lineCap = 'round';
      c.beginPath(); tubeBRight(c); c.stroke();
      c.restore();
    }
    drawGlassTubePath(c, tubeBRight);
    drawFlowShimmer(tubeBRight, rig.gasToOutlet);

    // Beveled glass nozzle ring at outlet tip + subtle translucent silicone grip collar on vertical leg
    c.fillStyle = act === 'ac_outlet' ? 'rgba(14, 165, 233, 0.50)' : (light ? 'rgba(148, 194, 232, 0.55)' : 'rgba(224, 244, 255, 0.36)');
    c.strokeStyle = act === 'ac_outlet' ? '#38bdf8' : glassStrokeCol(0.86); c.lineWidth = 1.15;
    c.beginPath(); c.ellipse(ox, oy, 3.4, 1.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();

    const gripY = dstTube
      ? clamp(dstTube.y - dstTube.bounds.h - 14, bendTopY + 14, oy - 16)
      : clamp(bendTopY + 18, bendTopY + 10, oy - 10);
    if (oy - bendTopY > 20) {
      c.fillStyle = act === 'ac_outlet' ? 'rgba(56, 189, 248, 0.58)' : (light ? 'rgba(100, 148, 196, 0.52)' : 'rgba(148, 184, 214, 0.42)');
      c.strokeStyle = act === 'ac_outlet' ? '#7dd3fc' : glassStrokeCol(0.84); c.lineWidth = 1.1;
      c.beginPath(); c.roundRect(ox - 5.2, gripY - 6, 10.4, 12, 3); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 0.85;
      c.beginPath(); c.moveTo(ox - 3, gripY - 2); c.lineTo(ox + 3, gripY - 2); c.moveTo(ox - 3, gripY + 2); c.lineTo(ox + 3, gripY + 2); c.stroke();
    }

    // When docked inside a real test tube, draw the test tube's FRONT rolled glass lip OVER the descending glass tube!
    if (dstTube) {
      const thw = dstTube.bounds.w * 0.5;
      const mouthY = dstTube.y - dstTube.bounds.h;
      c.strokeStyle = glassStrokeCol(0.96); c.lineWidth = light ? 1.7 : 1.5;
      c.beginPath(); c.ellipse(dstTube.x, mouthY + 2.4, thw + 1.3, 2.7, 0, 0, Math.PI); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 0.85;
      c.beginPath(); c.ellipse(dstTube.x, mouthY + 2.2, thw + 0.5, 2.2, 0, Math.PI * 0.58, Math.PI * 0.88); c.stroke();
    }

    // Matte-Black Rubber Tubing Sleeve #2 (horizontal connector under C2H2 arrow — disconnectable!)
    c.save();
    c.translate(s2x, s2y);
    const rs2 = c.createLinearGradient(0, -5.4, 0, 5.4);
    rs2.addColorStop(0, '#374151'); rs2.addColorStop(0.32, '#4b5563'); rs2.addColorStop(0.68, '#1f2937'); rs2.addColorStop(1, '#090d14');
    c.fillStyle = rs2;
    c.strokeStyle = act === 'ac_sleeve2' ? '#38bdf8' : 'rgba(15,23,42,0.8)'; c.lineWidth = act === 'ac_sleeve2' ? 1.5 : 0.9;
    c.beginPath(); c.roundRect(-21, -5.0, 42, 10.0, 2.4); c.fill(); c.stroke();
    c.restore();

    // =========================================================================
    // 7. CLEAN DYNAMIC TEXTBOOK LABELS & FLOW ARROWS (HÌNH 16.6 — TOGGLEABLE)
    // =========================================================================
    if (rig.showLabels !== false && st.mode !== 'practice') {
      const ink = light ? '#0f172a' : '#e2f1ff';
      const arrowCol = (rig.gasToWash || rig.gasToOutlet) ? (light ? '#0369a1' : '#38bdf8') : ink;
      const drawArrow = (x1, y1, x2, y2, activeF) => {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        c.save();
        c.strokeStyle = activeF ? arrowCol : ink; c.fillStyle = activeF ? arrowCol : ink;
        c.lineWidth = 2.0; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
        c.beginPath();
        c.moveTo(x2, y2);
        c.lineTo(x2 - 8 * Math.cos(ang - 0.42), y2 - 8 * Math.sin(ang - 0.42));
        c.lineTo(x2 - 5.5 * Math.cos(ang), y2 - 5.5 * Math.sin(ang));
        c.lineTo(x2 - 8 * Math.cos(ang + 0.42), y2 - 8 * Math.sin(ang + 0.42));
        c.closePath(); c.fill(); c.restore();
      };
      const drawLeader = (x1, y1, x2, y2) => {
        c.save(); c.strokeStyle = ink; c.lineWidth = 1.35; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore();
      };

      c.save();
      c.font = '700 12.5px system-ui, -apple-system, sans-serif';
      c.textBaseline = 'middle';

      // H2O label on dropping funnel
      drawLeader(sepX + 14, sepY - 40, sepX + 32, sepY - 54);
      c.fillStyle = ink; c.textAlign = 'left';
      c.fillText('H₂O', sepX + 35, sepY - 56);

      // Flow arrow above Wurtz side-arm
      drawArrow(flaskX + 24, flaskY - 145, flaskX + 68, flaskY - 138, rig.gasToWash);

      // CaC2 label on Wurtz flask
      drawLeader(flaskX + 18, flaskY - 10, flaskX + 48, flaskY - 7);
      c.fillStyle = ink; c.textAlign = 'left';
      c.fillText('CaC₂', flaskX + 51, flaskY - 7);

      // C2H2 label + flow arrow above horizontal rubber sleeve #2
      c.fillStyle = rig.gasToOutlet ? arrowCol : ink; c.textAlign = 'center';
      c.fillText('C₂H₂', s2x, s2y - 28);
      drawArrow(s2x - 20, s2y - 14, s2x + 22, s2y - 14, rig.gasToOutlet);

      // Gas Washing Bottle label (shows NaOH filled vs empty prompt!)
      drawLeader(washX + 24, washY - 29, washX + 50, washY - 24);
      c.fillStyle = rig.naohWash ? ink : (light ? '#b45309' : '#fbbf24');
      c.font = '700 11.5px system-ui, -apple-system, sans-serif';
      c.textAlign = 'left';
      if (rig.naohWash) {
        c.fillText('Dung dịch', washX + 54, washY - 31);
        c.fillText('NaOH', washX + 54, washY - 16);
      } else {
        c.fillText('Bình rửa', washX + 54, washY - 31);
        c.fillText('(Rót NaOH)', washX + 54, washY - 16);
      }
      c.restore();
    }

    c.restore();
  }

  function drawAcetyleneFunnelStopper(c, sx, sy, isHi, withShadow) {
    const light = isLightTheme();
    c.save();
    if (withShadow) drawShadowEllipse(c, sx, sy + 7, 10, 3, light ? 0.18 : 0.34);
    c.fillStyle = light ? 'rgba(182, 212, 238, 0.94)' : 'rgba(220, 238, 254, 0.88)';
    c.strokeStyle = isHi ? (light ? '#0284c7' : '#7dd3fc') : glassStrokeCol(0.92);
    c.lineWidth = isHi ? 1.6 : 1.2;
    // Frosted tapered ground-glass plug
    c.beginPath(); c.moveTo(sx - 5.2, sy + 6); c.lineTo(sx - 6.5, sy - 1); c.lineTo(sx + 6.5, sy - 1); c.lineTo(sx + 5.2, sy + 6); c.closePath(); c.fill(); c.stroke();
    // Penny-head flat knob top
    c.beginPath(); c.roundRect(sx - 9.5, sy - 8.8, 19, 7.8, 3.2); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.78)'; c.lineWidth = 1.0;
    c.beginPath(); c.moveTo(sx - 6, sy - 6.2); c.lineTo(sx + 5, sy - 6.2); c.stroke();
    c.restore();
  }

  function drawDetachedAcetyleneStoppers(c, st) {
    const fy = NS.Engine ? NS.Engine.getFloorY() : 465;
    (st.acetyleneRigs || []).forEach((rig) => {
      if (!rig.topStopperOpen) return;
      const sx = rig.topStopperX !== undefined ? rig.topStopperX : (rig.sepX + 34);
      const sy = rig.topStopperY !== undefined ? rig.topStopperY : (rig.sepY - 82);
      const isHi = (st.hoverTarget && st.hoverTarget.kind === 'ac_stopper' && st.hoverTarget.uid === rig.uid)
        || (st.dragTarget && st.dragTarget.kind === 'ac_stopper' && st.dragTarget.uid === rig.uid);
      drawAcetyleneFunnelStopper(c, sx, sy, isHi, sy >= fy - 24);
    });
  }

  function drawPHMeter(c, ins) {
    c.save(); c.translate(ins.x, ins.y);
    const bg = c.createLinearGradient(-18, -50, 18, 22);
    bg.addColorStop(0, '#3b4a5e'); bg.addColorStop(1, '#1e293b');
    c.fillStyle = bg; c.strokeStyle = '#64748b'; c.lineWidth = 1.4;
    c.beginPath(); c.roundRect(-19, -52, 38, 74, 8); c.fill(); c.stroke();
    // LCD screen (2 decimal places!)
    c.fillStyle = '#081523'; c.beginPath(); c.roundRect(-15, -44, 30, 22, 3); c.fill();
    c.fillStyle = ins.readingPH !== null ? '#34d399' : '#64748b';
    c.font = '700 9.5px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(ins.readingPH !== null ? ins.readingPH.toFixed(2) : 'pH', 0, -33);
    c.fillStyle = ins.dirty ? '#fbbf24' : '#94a3b8'; c.font = '600 7.5px system-ui, sans-serif';
    c.fillText(ins.dirty ? 'RỬA CỰC' : (ins.readingPH !== null ? `${ins.readingTemp.toFixed(0)}°C` : 'READY'), 0, -12);
    // ON/HOLD tactile micro-buttons
    c.fillStyle = '#10b981'; c.beginPath(); c.arc(-7, 4, 3.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(7, 4, 3.2, 0, Math.PI * 2); c.fill();
    // Protective probe guard & glass sensing bulb
    c.fillStyle = '#cbd5e1'; c.fillRect(-3.5, 22, 7, 24);
    c.strokeStyle = '#94a3b8'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(-6, 42); c.lineTo(-6, 52); c.moveTo(6, 42); c.lineTo(6, 52); c.stroke();
    c.fillStyle = ins.dirty ? 'rgba(251, 191, 36, 0.85)' : 'rgba(125,211,252,0.82)';
    c.beginPath(); c.arc(0, 50, 4.4, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawScale(c, ins) {
    c.save(); drawShadowEllipse(c, ins.x, ins.y + 3, 74, 9, 0.5);
    // Brushed inox oval weighing pan
    const panG = c.createLinearGradient(ins.x - 58, 0, ins.x + 58, 0);
    panG.addColorStop(0, '#94a3b8'); panG.addColorStop(0.35, '#f1f5f9'); panG.addColorStop(1, '#64748b');
    c.fillStyle = panG; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(ins.x - 58, ins.y - ins.h - 4, 116, 8, 3); c.fill(); c.stroke();
    // Scale housing
    const g = c.createLinearGradient(ins.x - 68, ins.y - ins.h, ins.x + 68, ins.y);
    g.addColorStop(0, '#334155'); g.addColorStop(1, '#1e293b');
    c.fillStyle = g; c.beginPath(); c.roundRect(ins.x - 68, ins.y - ins.h + 4, 136, ins.h - 4, 6); c.fill();
    c.strokeStyle = '#475569'; c.stroke();
    // Green spirit level bubble
    c.fillStyle = '#10b981'; c.beginPath(); c.arc(ins.x - 58, ins.y - 31, 3.2, 0, Math.PI * 2); c.fill();
    // Digital 0.01 g LCD readout
    c.fillStyle = '#07111e'; c.beginPath(); c.roundRect(ins.x - 46, ins.y - 40, 92, 20, 4); c.fill();
    c.fillStyle = '#34d399'; c.font = '700 12px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(`${(ins.grams || 0).toFixed(2)} g`, ins.x, ins.y - 30);
    // TARE, M1, M2 interactive buttons
    c.fillStyle = '#0284c7'; c.beginPath(); c.roundRect(ins.x - 58, ins.y - 16, 32, 13, 3); c.fill();
    c.fillStyle = '#fff'; c.font = '700 7.5px system-ui, sans-serif'; c.fillText('TARE', ins.x - 42, ins.y - 9.5);
    c.fillStyle = ins.m1 !== null ? '#0f766e' : '#475569';
    c.beginPath(); c.roundRect(ins.x + 30, ins.y - 16, 22, 13, 3); c.fill();
    c.fillStyle = '#fff'; c.fillText('M₁', ins.x + 41, ins.y - 9.5);
    c.fillStyle = ins.m2 !== null ? '#0f766e' : '#475569';
    c.beginPath(); c.roundRect(ins.x + 54, ins.y - 16, 20, 13, 3); c.fill();
    c.fillStyle = '#fff'; c.fillText('M₂', ins.x + 64, ins.y - 9.5);
    if (ins.m1 !== null) {
      c.fillStyle = '#cbd5e1'; c.font = '600 7.2px monospace'; c.textAlign = 'center';
      c.fillText(`M₁=${ins.m1.toFixed(1)}${ins.m2 !== null ? ` M₂=${ins.m2.toFixed(1)}` : ''}`, ins.x, ins.y - 9.5);
    }
    c.restore();
  }

  function drawConductivityTester(c, ins) {
    c.save(); c.translate(ins.x, ins.y);
    const br = clamp(ins.brightness !== undefined ? ins.brightness : (ins.isLit ? 1 : 0), 0, 1);
    // 3-Level incandescent bulb brightness: 0 (off) / 0.26 (dim weak electrolyte) / 1.0 (bright strong electrolyte)!
    if (br > 0.05) {
      const rGlow = 18 + br * 28;
      const gg = c.createRadialGradient(0, -36, 2, 0, -36, rGlow);
      gg.addColorStop(0, br > 0.6 ? 'rgba(255,254,224,0.98)' : 'rgba(253,224,71,0.72)');
      gg.addColorStop(0.5, br > 0.6 ? 'rgba(250,204,21,0.62)' : 'rgba(245,158,11,0.34)');
      gg.addColorStop(1, 'rgba(250,204,21,0)');
      c.fillStyle = gg; c.beginPath(); c.arc(0, -36, rGlow, 0, Math.PI * 2); c.fill();
    }
    // Glass bulb + glowing tungsten filament
    c.fillStyle = br > 0.6 ? '#fef08a' : (br > 0.1 ? 'rgba(251,191,36,0.52)' : 'rgba(203,213,225,0.28)');
    c.strokeStyle = br > 0.1 ? '#facc15' : '#94a3b8'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(0, -36, 13, 0, Math.PI * 2); c.fill(); c.stroke();
    c.strokeStyle = br > 0.6 ? '#ffffff' : (br > 0.1 ? '#f97316' : '#64748b'); c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-4, -27); c.lineTo(-3, -36); c.lineTo(0, -33); c.lineTo(3, -36); c.lineTo(4, -27); c.stroke();
    // Ceramic socket & 6V DC box
    c.fillStyle = '#cbd5e1'; c.fillRect(-7, -25, 14, 5);
    c.fillStyle = '#1e293b'; c.strokeStyle = '#64748b';
    c.beginPath(); c.roundRect(-24, -20, 48, 34, 6); c.fill(); c.stroke();
    c.fillStyle = br > 0.6 ? '#34d399' : (br > 0.1 ? '#fbbf24' : '#94a3b8'); c.font = '700 8px system-ui, sans-serif'; c.textAlign = 'center';
    c.fillText(br > 0.6 ? 'SÁNG MẠNH' : (br > 0.1 ? 'SÁNG MỜ' : '6V TEST'), 0, -2);
    // Red & black insulated leads + carbon/metal probes
    c.strokeStyle = '#ef4444'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-8, 14); c.lineTo(-8, 28); c.stroke();
    c.strokeStyle = '#38bdf8'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(8, 14); c.lineTo(8, 28); c.stroke();
    c.strokeStyle = '#e2e8f0'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(-8, 28); c.lineTo(-8, 48); c.moveTo(8, 28); c.lineTo(8, 48); c.stroke();
    c.restore();
  }

  function drawMagnet(c, ins) {
    c.save(); c.translate(ins.x, ins.y);
    c.fillStyle = '#dc2626'; c.beginPath(); c.roundRect(-34, -10, 34, 20, [4, 0, 0, 4]); c.fill();
    c.fillStyle = '#2563eb'; c.beginPath(); c.roundRect(0, -10, 34, 20, [0, 4, 4, 0]); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1; c.strokeRect(-34, -10, 68, 20);
    c.fillStyle = '#ffffff'; c.font = '800 11px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('N', -17, 0); c.fillText('S', 17, 0);
    c.restore();
  }

  // -------------------- GAS JAR / ERLENMEYER FLASK (O2 / CO2 / Cl2) --------------------

  function traceErlenmeyerContour(c, gj, inset, closeTop) {
    const ins = inset || 0;
    const top = gj.y - gj.h + 2;
    const neckHW = (gj.neckW || 38) * 0.5 - ins;
    const shoulderY = top + (gj.neckH || 36);
    const baseHW = gj.w * 0.5 - ins;
    const botY = gj.y - ins;
    const cornerR = Math.max(8, 13 - ins);
    c.beginPath();
    c.moveTo(gj.x - neckHW, top);
    c.lineTo(gj.x - neckHW, shoulderY - 4);
    c.quadraticCurveTo(gj.x - neckHW, shoulderY + 4, gj.x - neckHW - 3.5, shoulderY + 10);
    c.lineTo(gj.x - baseHW + 2.5, botY - cornerR);
    c.quadraticCurveTo(gj.x - baseHW, botY, gj.x - baseHW + cornerR, botY);
    c.lineTo(gj.x + baseHW - cornerR, botY);
    c.quadraticCurveTo(gj.x + baseHW, botY, gj.x + baseHW - 2.5, botY - cornerR);
    c.lineTo(gj.x + neckHW + 3.5, shoulderY + 10);
    c.quadraticCurveTo(gj.x + neckHW, shoulderY + 4, gj.x + neckHW, shoulderY - 4);
    c.lineTo(gj.x + neckHW, top);
    if (closeTop) c.closePath();
  }

  function drawContainedSparksForJar(c, gj) {
    const st = NS.Engine && NS.Engine.state;
    if (!st || !st.sparks || !st.sparks.length) return;
    st.sparks.forEach((s) => {
      if (s.containJarUid !== gj.uid) return;
      const alpha = Math.max(0, s.life / s.maxLife);
      c.save();
      c.strokeStyle = s.color; c.lineWidth = 3.0; c.lineCap = 'round';
      c.globalAlpha = alpha * 0.36;
      c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * 0.048, s.y - s.vy * 0.048); c.stroke();
      c.globalAlpha = alpha;
      c.strokeStyle = s.color; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * 0.036, s.y - s.vy * 0.036); c.stroke();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(s.x, s.y, 1.4, 0, Math.PI * 2); c.fill();
      c.restore();
    });
  }

  function drawGasJar(c, gj) {
    const left = gj.x - gj.w * 0.5, top = gj.y - gj.h;
    const isErlen = gj.shape === 'erlenmeyer';
    c.save();
    drawShadowEllipse(c, gj.x, gj.y + 4, gj.w * 0.54, 9, 0.45);

    const burningWire = NS.Engine && NS.Engine.state.ironWires.find((iw) => {
      if (!iw.burningInO2) return false;
      const tip = NS.Engine.getWireActiveTip ? NS.Engine.getWireActiveTip(iw) : { x: iw.x, y: iw.y + iw.len };
      return Math.abs(tip.x - gj.x) < gj.w * 0.52 && tip.y > top;
    });

    // Clip all interior effects (glow, Cl2 gas, smoke, powder, liquid, AND contained sparks!) strictly inside glass cavity
    c.save();
    if (isErlen) {
      traceErlenmeyerContour(c, gj, 2.2, true);
    } else {
      c.beginPath();
      c.moveTo(gj.x - 26, top + 3);
      c.lineTo(gj.x - 26, top + 14);
      c.quadraticCurveTo(left + 2.5, top + 15, left + 2.5, top + 24);
      c.lineTo(left + 2.5, gj.y - 9);
      c.quadraticCurveTo(left + 2.5, gj.y - 2.2, left + 10, gj.y - 2.2);
      c.lineTo(left + gj.w - 10, gj.y - 2.2);
      c.quadraticCurveTo(left + gj.w - 2.5, gj.y - 2.2, left + gj.w - 2.5, gj.y - 9);
      c.lineTo(left + gj.w - 2.5, top + 24);
      c.quadraticCurveTo(left + gj.w - 2.5, top + 15, gj.x + 26, top + 14);
      c.lineTo(gj.x + 26, top + 3);
      c.closePath();
    }
    c.clip();

    // 1. Dynamic internal illumination bloom when wire/spoon is actively burning inside
    if (burningWire) {
      const tip = NS.Engine.getWireActiveTip ? NS.Engine.getWireActiveTip(burningWire) : { x: burningWire.x, y: burningWire.y + burningWire.len - 18 };
      const isS = burningWire.metal === 'S';
      const isNa = burningWire.metal === 'Na';
      const bGrad = c.createRadialGradient(tip.x, tip.y, 4, gj.x, gj.y - gj.h * 0.44, gj.w * 0.92);
      bGrad.addColorStop(0, isS ? 'rgba(147, 197, 253, 0.65)' : (isNa ? 'rgba(255, 252, 200, 0.72)' : 'rgba(255, 246, 196, 0.62)'));
      bGrad.addColorStop(0.5, isS ? 'rgba(59, 130, 246, 0.25)' : (isNa ? 'rgba(250, 204, 21, 0.30)' : 'rgba(251, 146, 60, 0.26)'));
      bGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      c.fillStyle = bGrad;
      c.fillRect(left, top, gj.w, gj.h);
    }

    // 2. Translucent Yellow-Green Cl2 gas inside
    if (gj.gasType === 'Cl2' && gj.gasRemaining > 0.05) {
      const clG = c.createLinearGradient(0, top + 16, 0, gj.y - 4);
      clG.addColorStop(0, `rgba(196, 236, 92, ${0.18 * gj.gasRemaining})`);
      clG.addColorStop(1, `rgba(176, 224, 68, ${0.36 * gj.gasRemaining})`);
      c.fillStyle = clG;
      c.fillRect(left, top, gj.w, gj.h);
    }

    // 3. Layered organic reaction smoke puffs inside flask/jar (red-brown FeCl3 or white NaCl / MgO)
    if (gj.smokeDensity > 0.02 && gj.smokeColor) {
      const sRgb = parseColorToRGB(gj.smokeColor);
      const tS = ((NS.Engine && NS.Engine.state.time) || 0) * 0.85;
      for (let k = 0; k < 12; k++) {
        const px = left + 14 + seededRand(k * 23.1) * (gj.w - 28) + Math.sin(tS + k * 1.4) * 5;
        const py = top + 34 + seededRand(k * 41.7) * (gj.h - 48) + Math.cos(tS * 0.8 + k) * 4;
        const pr = 22 + seededRand(k * 13.3) * 20;
        const pg = c.createRadialGradient(px, py, 2, px, py, pr);
        pg.addColorStop(0, rgbaStr(sRgb[0], sRgb[1], sRgb[2], gj.smokeDensity * 0.62));
        pg.addColorStop(1, rgbaStr(sRgb[0], sRgb[1], sRgb[2], 0));
        c.fillStyle = pg; c.beginPath(); c.arc(px, py, pr, 0, Math.PI * 2); c.fill();
      }
    }

    // 4. White powder deposit (NaCl / MgO) & subtle wall crystal frost
    if (gj.whitePowder > 0.02) {
      drawPowderMound(c, gj.x, gj.y - 3, gj.w - 16, 3.5 + gj.whitePowder * 9, [244, 248, 252, 1], 88, 28);
      c.fillStyle = `rgba(248, 250, 252, ${gj.whitePowder * 0.24})`;
      c.fillRect(left + 2, top + 28, gj.w - 4, gj.h - 32);
    }

    // 4b. Dry sand cushion at bottom (protecting flask when burning Fe/Na in Cl2 #019/#020)
    if (gj.hasSandCushion) {
      drawPowderMound(c, gj.x, gj.y - 2, gj.w - 6, 14, [217, 179, 114, 1], 31, 44);
    }

    // 4c. Water-displacement O2 jar in water trough (#109)
    if (gj.inWaterTrough) {
      const wH = Math.max(8, (gj.h - 20) * clamp(gj.waterLevel || 0, 0, 1));
      const wy = gj.y - wH;
      c.fillStyle = 'rgba(148, 212, 248, 0.36)';
      c.fillRect(left + 2, wy, gj.w - 4, wH);
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(gj.x, wy, gj.w * 0.44, 3.4, 0, 0, Math.PI * 2); c.stroke();
    }

    // 4d. Shimmering water-droplet condensation on dry inverted Erlenmeyer (#024 butane combustion!)
    if ((gj.condensation || 0) > 0.04) {
      const cnt = Math.round(8 + gj.condensation * 22);
      c.fillStyle = `rgba(226, 244, 255, ${0.35 + gj.condensation * 0.48})`;
      for (let d = 0; d < cnt; d++) {
        const dx = gj.x + (seededRand(d * 19.3) - 0.5) * (gj.w * 0.68);
        const dy = top + 30 + seededRand(d * 43.7) * (gj.h - 46);
        c.beginPath(); c.arc(dx, dy, 1.3 + seededRand(d * 7.1) * 1.4, 0, Math.PI * 2); c.fill();
      }
    }

    // 5. Bottom liquid cushion (O2 / CO2 limewater / litmus water turning red in SO2 #056!)
    if (gj.liquidVol > 0.5 && !gj.inWaterTrough) {
      const lh = Math.min(gj.h * 0.36, 10 + gj.liquidVol * 0.9), ly = gj.y - lh;
      if (gj.hasLitmusWater) {
        const ac = clamp(gj.litmusWaterAcid || 0, 0, 1);
        c.fillStyle = `rgba(${Math.round(lerp(138, 239, ac))}, ${Math.round(lerp(92, 68, ac))}, ${Math.round(lerp(202, 68, ac))}, 0.62)`;
      } else {
        c.fillStyle = gj.milkiness > 0.05 ? `rgba(242,248,254,${0.38 + gj.milkiness * 0.52})` : 'rgba(156,214,248,0.30)';
      }
      c.fillRect(left + 2, ly, gj.w - 4, lh);
      c.strokeStyle = 'rgba(255,255,255,0.72)'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(gj.x, ly, gj.w * 0.44, 3.8, 0, 0, Math.PI * 2); c.stroke();
    }

    // 6. Fe3O4 molten beads & strictly wall-contained sparks!
    gj.fe3o4Beads.forEach((bd) => { c.fillStyle = bd.settled ? '#2c2526' : '#fb923c'; c.beginPath(); c.arc(bd.x, bd.y, bd.r, 0, Math.PI * 2); c.fill(); });
    drawContainedSparksForJar(c, gj);
    c.restore();

    // 7. Outer borosilicate glass walls (NO horizontal line across mouth!)
    const light = isLightTheme();
    const jGrad = createGlassBodyGrad(c, left, left + gj.w);

    if (isErlen) {
      const neckHW = (gj.neckW || 38) * 0.5;
      const shoulderY = top + 2 + (gj.neckH || 36);
      // Fill translucent conical glass body
      c.fillStyle = jGrad;
      traceErlenmeyerContour(c, gj, 0, true);
      c.fill();
      // Stroke ONLY outer silhouette (open at top — zero straight horizontal line!)
      c.strokeStyle = glassStrokeCol(0.80); c.lineWidth = light ? 1.85 : 1.65; c.lineCap = 'round';
      traceErlenmeyerContour(c, gj, 0, false);
      c.stroke();
      // Thick glass base refraction arc
      c.strokeStyle = glassStrokeCol(0.50); c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(gj.x - gj.w * 0.5 + 15, gj.y - 2.4); c.lineTo(gj.x + gj.w * 0.5 - 15, gj.y - 2.4); c.stroke();
      // Conical left specular highlight band
      c.strokeStyle = light ? 'rgba(255,255,255,0.68)' : 'rgba(255,255,255,0.34)'; c.lineWidth = 3.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(gj.x - neckHW + 4, shoulderY + 12); c.lineTo(gj.x - gj.w * 0.5 + 13, gj.y - 18); c.stroke();
      // Subtle graduation marks on right slope
      c.strokeStyle = glassStrokeCol(0.52); c.lineWidth = 0.95;
      [0.34, 0.52, 0.70].forEach((f) => {
        const my = shoulderY + 12 + f * (gj.y - shoulderY - 26);
        const mhw = NS.Engine.getJarInnerHalfWidthAtY(gj, my);
        c.beginPath(); c.moveTo(gj.x + mhw - 10, my); c.lineTo(gj.x + mhw - 2, my); c.stroke();
      });
      // Refined rolled glass rim at neck mouth
      c.strokeStyle = glassStrokeCol(0.52); c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(gj.x, top + 2.2, neckHW + 1.8, 3.2, 0, Math.PI, Math.PI * 2); c.stroke();
      c.strokeStyle = glassStrokeCol(0.32); c.lineWidth = 2.6;
      c.beginPath(); c.ellipse(gj.x, top + 2.4, neckHW + 1.8, 3.2, 0, 0.04 * Math.PI, 0.96 * Math.PI); c.stroke();
      c.strokeStyle = glassStrokeCol(0.92); c.lineWidth = 1.5;
      c.beginPath(); c.ellipse(gj.x, top + 2.2, neckHW + 1.8, 3.2, 0, 0, Math.PI); c.stroke();
      // Compact Cl2 label positioned near the BOTTOM of the Erlenmeyer flask so the entire central chamber stays clear!
      c.fillStyle = 'rgba(248, 250, 252, 0.94)'; c.strokeStyle = light ? 'rgba(30, 58, 95, 0.45)' : 'rgba(15, 23, 42, 0.24)'; c.lineWidth = 0.9;
      c.beginPath(); c.roundRect(gj.x - 19, gj.y - 27, 38, 19, 3); c.fill(); c.stroke();
      c.fillStyle = '#0f172a'; c.font = '700 11.5px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(gj.gasType === 'Cl2' ? 'Cl₂' : (gj.gasType === 'CO2' ? 'CO₂' : 'O₂'), gj.x, gj.y - 17.5);
      // Ground-glass cover plate sized neatly for Erlenmeyer neck
      c.fillStyle = light ? 'rgba(174, 206, 236, 0.78)' : 'rgba(226,242,255,0.58)';
      c.strokeStyle = glassStrokeCol(0.92); c.lineWidth = 1.4;
      c.beginPath(); c.roundRect(gj.lidX - 25, gj.lidY - 3.5, 50, 6.5, 2); c.fill(); c.stroke();
    } else {
      // Cylindrical gas jar (O2 / CO2) with seamless open-top outline (NO horizontal cut across mouth!)
      c.fillStyle = jGrad;
      c.beginPath();
      c.moveTo(gj.x - 28, top + 2);
      c.lineTo(gj.x - 28, top + 13);
      c.quadraticCurveTo(left, top + 14, left, top + 23);
      c.lineTo(left, gj.y - 8);
      c.quadraticCurveTo(left, gj.y, left + 8, gj.y);
      c.lineTo(left + gj.w - 8, gj.y);
      c.quadraticCurveTo(left + gj.w, gj.y, left + gj.w, gj.y - 8);
      c.lineTo(left + gj.w, top + 23);
      c.quadraticCurveTo(left + gj.w, top + 14, gj.x + 28, top + 13);
      c.lineTo(gj.x + 28, top + 2);
      c.fill();
      c.strokeStyle = glassStrokeCol(0.78); c.lineWidth = light ? 1.85 : 1.65; c.lineCap = 'round';
      c.stroke();

      // Refined rolled mouth rim
      c.strokeStyle = glassStrokeCol(0.50); c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(gj.x, top + 2, 30, 4.0, 0, Math.PI, Math.PI * 2); c.stroke();
      c.strokeStyle = glassStrokeCol(0.92); c.lineWidth = 1.55;
      c.beginPath(); c.ellipse(gj.x, top + 2, 30, 4.0, 0, 0, Math.PI); c.stroke();

      c.fillStyle = 'rgba(248,250,252,0.94)'; c.strokeStyle = light ? 'rgba(30, 58, 95, 0.42)' : 'rgba(15, 23, 42, 0.22)'; c.lineWidth = 0.9;
      c.beginPath(); c.roundRect(gj.x - 22, gj.y - 84, 44, 24, 3); c.fill(); c.stroke();
      c.fillStyle = '#0f172a'; c.font = '700 13px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(gj.gasType === 'Cl2' ? 'Cl₂' : (gj.gasType === 'CO2' ? 'CO₂' : 'O₂'), gj.x, gj.y - 72);

      c.fillStyle = light ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.16)'; c.fillRect(left + 9, top + 20, 9, gj.h - 32);
      if (!gj.inWaterTrough) {
        c.fillStyle = light ? 'rgba(174, 206, 236, 0.78)' : 'rgba(226,242,255,0.56)';
        c.strokeStyle = glassStrokeCol(0.92); c.lineWidth = 1.45;
        c.beginPath(); c.roundRect(gj.lidX - 34, gj.lidY - 4, 68, 7, 2); c.fill(); c.stroke();
      }
    }

    // Optional custom label & Flip/Shake controls for inverted dry butane combustion Erlenmeyer (#024)
    if (gj.inverted) {
      c.fillStyle = 'rgba(14, 165, 233, 0.88)'; c.beginPath(); c.roundRect(gj.x - 32, top - 16, 64, 14, 7); c.fill();
      c.fillStyle = '#fff'; c.font = '700 8px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('Úp ngược', gj.x, top - 9);
    }
    if (gj.emptyInitially || gj.inverted || gj.condensation > 0.05) {
      c.fillStyle = '#0284c7'; c.beginPath(); c.roundRect(gj.x - 46, gj.y + 7, 42, 17, 5); c.fill();
      c.fillStyle = '#fff'; c.font = '700 8.2px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(gj.inverted ? 'Lật ngửa' : 'Úp bình', gj.x - 25, gj.y + 15.5);
      c.fillStyle = '#0f766e'; c.beginPath(); c.roundRect(gj.x + 4, gj.y + 7, 42, 17, 5); c.fill();
      c.fillStyle = '#fff'; c.fillText('Lắc bình', gj.x + 25, gj.y + 15.5);
    }
    c.restore();
  }

  // -------------------- BOTTLES, SPIRIT LAMP, MATCHBOX, TOOLS --------------------

  function drawBottle(c, b) {
    const chem = (NS.CHEMICALS && NS.CHEMICALS[b.chemId]) || { formula: b.chemId, color: '#cbd5e1', bottleStyle: 'clear' };
    c.save();
    if (b.state === 'paper') {
      drawShadowEllipse(c, b.x, b.y + 3, 28, 5, 0.42);
      const left = b.x - b.w * 0.5, top = b.y - b.h;
      c.fillStyle = chem.color || '#8c74b8'; c.beginPath(); c.roundRect(left + 5, top, b.w - 10, b.h * 0.48, [3, 3, 0, 0]); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 1;
      for (let s = 1; s <= 3; s++) { c.beginPath(); c.moveTo(left + 5, top + s * 7); c.lineTo(left + b.w - 5, top + s * 7); c.stroke(); }
      const covGrad = c.createLinearGradient(left, top + b.h * 0.45, left + b.w, b.y);
      covGrad.addColorStop(0, '#f1f5f9'); covGrad.addColorStop(1, '#cbd5e1');
      c.fillStyle = covGrad; c.beginPath(); c.roundRect(left, top + b.h * 0.44, b.w, b.h * 0.56, [2, 2, 4, 4]); c.fill();
      if (isLightTheme()) { c.strokeStyle = '#64748b'; c.lineWidth = 1.1; c.stroke(); }
      if (b.chemId === 'pHBook') {
        const pal = ['#dc2626','#ea580c','#f59e0b','#eab308','#84cc16','#22c55e','#14b8a6','#06b6d4','#3b82f6','#6366f1','#7c3aed'];
        const sw = (b.w - 8) / pal.length;
        pal.forEach((col, ci) => { c.fillStyle = col; c.fillRect(left + 4 + ci * sw, top + b.h * 0.48, sw + 0.5, 6); });
      }
      c.fillStyle = '#0f172a'; c.font = '700 9.5px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(chem.formula, b.x, top + b.h * 0.78);
      c.restore(); return;
    }

    const floorY = NS.Engine ? NS.Engine.getFloorY() : 465;
    const tilt = b.pourTilt || 0;
    const isTilted = Math.abs(tilt) > 0.01;
    if (!isTilted && b.y >= floorY - 14) drawShadowEllipse(c, b.x, b.y + 3, b.w * 0.56, 6, 0.45);
    const left = b.x - b.w * 0.5, top = b.y - b.h, neckW = b.state === 'solid' ? 28 : 20;
    const isAmber = chem.bottleStyle === 'amber' || chem.bottleStyle === 'dropper_amber';
    const fillH = (b.y - (top + 24) - 3) * (b.state === 'solid' ? 0.48 : 0.66);

    // Smooth neck-pivoted rotation when poised or pouring!
    const gPour = (NS.Engine && NS.Engine.getBottlePourGeom) ? NS.Engine.getBottlePourGeom(b) : { pivX: b.x, pivY: b.y - b.h + 22 };
    c.save();
    if (isTilted) {
      c.translate(gPour.pivX, gPour.pivY);
      c.rotate(tilt);
      c.translate(-gPour.pivX, -gPour.pivY);
    }

    if (b.state === 'solid') {
      drawSolidInBottle(c, b, chem, left, top, fillH);
    } else {
      const lRgb = parseColorToRGB(chem.color);
      const liqTopY = b.y - fillH - 3;
      const isClearBot = (Math.max(lRgb[0], lRgb[1], lRgb[2]) - Math.min(lRgb[0], lRgb[1], lRgb[2])) < 38 && lRgb[3] < 0.46;
      if (isTilted) {
        // Clip inside bottle cavity (including shoulder & neck!) and keep liquid horizontally level under gravity!
        c.save();
        c.beginPath();
        c.moveTo(b.x - neckW * 0.5 + 2, top + 13);
        c.lineTo(b.x - neckW * 0.5 + 2, top + 24);
        c.quadraticCurveTo(left + 2.5, top + 28, left + 2.5, top + 36);
        c.lineTo(left + 2.5, b.y - 7);
        c.quadraticCurveTo(left + 2.5, b.y - 2.5, left + 7, b.y - 2.5);
        c.lineTo(left + b.w - 7, b.y - 2.5);
        c.quadraticCurveTo(left + b.w - 2.5, b.y - 2.5, left + b.w - 2.5, b.y - 7);
        c.lineTo(left + b.w - 2.5, top + 36);
        c.quadraticCurveTo(left + b.w - 2.5, top + 28, b.x + neckW * 0.5 - 2, top + 24);
        c.lineTo(b.x + neckW * 0.5 - 2, top + 13);
        c.closePath();
        c.clip();
        const pivotLy = lerp(liqTopY, b.y - b.h * 0.52, clamp(Math.abs(tilt) / 1.6, 0, 0.72));
        c.translate(b.x, pivotLy);
        c.rotate(-tilt);
        c.fillStyle = isClearBot
          ? (isLightTheme() ? 'rgba(64, 152, 222, 0.36)' : 'rgba(148, 212, 248, 0.30)')
          : rgbaStr(lRgb[0], lRgb[1], lRgb[2], Math.max(0.56, lRgb[3]));
        c.fillRect(-b.h * 1.4, 0, b.h * 2.8, b.h * 1.8);
        c.strokeStyle = isLightTheme() ? 'rgba(26, 92, 162, 0.56)' : 'rgba(244, 252, 255, 0.84)';
        c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(-b.h * 1.2, 0.6); c.lineTo(b.h * 1.2, 0.6); c.stroke();
        c.restore();
      } else {
        const lGrad = isClearBot ? createClearLiquidGrad(c, left + 3, left + b.w - 3) : c.createLinearGradient(left + 3, 0, left + b.w - 3, 0);
        if (!isClearBot) {
          lGrad.addColorStop(0, rgbaStr(lRgb[0] * 0.78, lRgb[1] * 0.78, lRgb[2] * 0.78, lRgb[3]));
          lGrad.addColorStop(0.42, rgbaStr(lRgb[0] * 1.06, lRgb[1] * 1.06, lRgb[2] * 1.06, Math.min(0.95, lRgb[3] * 1.04)));
          lGrad.addColorStop(1, rgbaStr(lRgb[0] * 0.72, lRgb[1] * 0.72, lRgb[2] * 0.72, lRgb[3]));
        }
        c.fillStyle = lGrad;
        c.beginPath(); c.roundRect(left + 3, liqTopY, b.w - 6, fillH, [3, 3, 6, 6]); c.fill();
        c.strokeStyle = isLightTheme() ? 'rgba(18, 62, 108, 0.46)' : 'rgba(10, 32, 56, 0.26)'; c.lineWidth = 1.25;
        c.beginPath(); c.ellipse(b.x, liqTopY + 1.8, b.w * 0.42, 2.3, 0, 0, Math.PI); c.stroke();
        c.strokeStyle = isLightTheme() ? 'rgba(30, 92, 148, 0.52)' : 'rgba(244, 252, 255, 0.82)'; c.lineWidth = 1.1;
        c.beginPath(); c.ellipse(b.x, liqTopY + 1, b.w * 0.42, 2.2, 0, 0, Math.PI * 2); c.stroke();
      }
    }

    const light = isLightTheme();
    const sw = neckW * 0.44;
    const rimRx = neckW * 0.5 + 1.4;

    // Back half of flared bottle lip rim (behind inserted stopper when closed)
    c.strokeStyle = isAmber
      ? (light ? 'rgba(120,54,16,0.62)' : 'rgba(232,174,108,0.44)')
      : glassStrokeCol(0.52);
    c.lineWidth = 1.1;
    c.beginPath(); c.ellipse(b.x, top + 12.8, rimRx, 2.5, 0, Math.PI, Math.PI * 2); c.stroke();

    // When bottle cap is CLOSED, draw stopper BEFORE the front glass body & front flared lip rim so the bottle's outer neck walls and mouth rim remain clearly visible!
    if (!b.isOpen) {
      c.fillStyle = isAmber ? '#334155' : (light ? 'rgba(176, 206, 236, 0.90)' : 'rgba(218, 236, 252, 0.82)');
      c.strokeStyle = isAmber ? (light ? '#0f172a' : '#64748b') : glassStrokeCol(0.86);
      c.lineWidth = light ? 1.3 : 1.1;
      // Internal plug stem seated INSIDE glass neck (b.capY - 2 .. b.capY + 8)
      c.beginPath(); c.roundRect(b.capX - sw + 2, b.capY - 2, (sw - 2) * 2, 10, 2); c.fill(); c.stroke();
      // Upper cap flange resting cleanly ABOVE the front glass lip rim
      c.fillStyle = isAmber ? '#334155' : (light ? 'rgba(186, 214, 240, 0.95)' : 'rgba(226, 240, 254, 0.88)');
      c.strokeStyle = isAmber ? (light ? '#0f172a' : '#64748b') : glassStrokeCol(0.94);
      c.lineWidth = light ? 1.4 : 1.2;
      c.beginPath(); c.roundRect(b.capX - sw - 3, b.capY - 9.8, (sw + 3) * 2, 8, 3); c.fill(); c.stroke();
    }

    const glassGrad = isAmber ? c.createLinearGradient(left, 0, left + b.w, 0) : createGlassBodyGrad(c, left, left + b.w);
    if (isAmber) {
      glassGrad.addColorStop(0, 'rgba(120,58,16,0.78)'); glassGrad.addColorStop(0.35, 'rgba(180,96,32,0.48)');
      glassGrad.addColorStop(0.75, 'rgba(128,62,18,0.58)'); glassGrad.addColorStop(1, 'rgba(84,38,10,0.82)');
    }
    // Bottle glass body (open-top stroke — NO straight horizontal line cutting through the mouth!)
    c.fillStyle = glassGrad;
    c.beginPath();
    c.moveTo(b.x - neckW * 0.5, top + 13);
    c.lineTo(b.x - neckW * 0.5, top + 24);
    c.quadraticCurveTo(left, top + 28, left, top + 36);
    c.lineTo(left, b.y - 7);
    c.quadraticCurveTo(left, b.y, left + 7, b.y);
    c.lineTo(left + b.w - 7, b.y);
    c.quadraticCurveTo(left + b.w, b.y, left + b.w, b.y - 7);
    c.lineTo(left + b.w, top + 36);
    c.quadraticCurveTo(left + b.w, top + 28, b.x + neckW * 0.5, top + 24);
    c.lineTo(b.x + neckW * 0.5, top + 13);
    c.fill();
    c.strokeStyle = isAmber
      ? (light ? 'rgba(108, 46, 12, 0.86)' : 'rgba(245,184,118,0.55)')
      : glassStrokeCol(0.86);
    c.lineWidth = light ? 1.65 : 1.4; c.lineCap = 'round';
    c.stroke();

    // Front flared bottle lip rim drawn IN FRONT OF the closed stopper junction!
    c.strokeStyle = isAmber
      ? (light ? 'rgba(146,72,22,0.42)' : 'rgba(245,190,126,0.34)')
      : glassStrokeCol(0.36);
    c.lineWidth = 2.5;
    c.beginPath(); c.ellipse(b.x, top + 12.9, rimRx, 2.5, 0, 0.05 * Math.PI, 0.95 * Math.PI); c.stroke();
    c.strokeStyle = isAmber
      ? (light ? 'rgba(108,46,12,0.92)' : 'rgba(250,208,154,0.88)')
      : glassStrokeCol(0.95);
    c.lineWidth = light ? 1.6 : 1.45;
    c.beginPath(); c.ellipse(b.x, top + 12.8, rimRx, 2.5, 0, 0, Math.PI); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.92)'; c.lineWidth = 0.9;
    c.beginPath(); c.ellipse(b.x, top + 12.6, rimRx - 0.6, 2.0, 0, Math.PI * 0.62, Math.PI * 0.86); c.stroke();

    c.fillStyle = 'rgba(250,252,255,0.96)'; c.beginPath(); c.roundRect(left + 4, b.y - 55, b.w - 8, 30, 3); c.fill();
    c.strokeStyle = light ? 'rgba(30,58,95,0.48)' : 'rgba(15,23,42,0.28)'; c.lineWidth = light ? 1.0 : 0.8; c.stroke();
    c.fillStyle = '#0f172a';
    c.font = chem.formula.length > 9 ? '700 6.8px system-ui, sans-serif' : (chem.formula.length > 6 ? '700 7.8px system-ui, sans-serif' : '700 10.2px system-ui, sans-serif');
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const hasGhs = Array.isArray(chem.ghs) && chem.ghs.length > 0;
    c.fillText(chem.formula, b.x, hasGhs ? (b.y - 45) : (b.y - 40));
    // Authentic miniature GHS Hazard Diamond Pictograms on chemical bottles!
    if (hasGhs) {
      const icons = chem.ghs.slice(0, 2);
      icons.forEach((hType, hi) => {
        const gx = b.x + (icons.length === 2 ? (hi === 0 ? -9 : 9) : 0);
        const gy = b.y - 32;
        c.save(); c.translate(gx, gy); c.rotate(Math.PI / 4);
        c.fillStyle = '#ffffff'; c.strokeStyle = '#dc2626'; c.lineWidth = 1.3;
        c.fillRect(-4.2, -4.2, 8.4, 8.4); c.strokeRect(-4.2, -4.2, 8.4, 8.4);
        c.restore();
        c.fillStyle = '#0f172a'; c.font = '800 5.5px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        const sym = hType === 'flammable' ? '🔥' : (hType === 'corrosive' ? '!' : (hType === 'toxic' ? '☠' : (hType === 'oxidizer' ? 'O' : '!')));
        c.fillText(sym === '🔥' ? 'F' : (sym === '☠' ? 'T' : sym), gx, gy + 0.3);
      });
    }

    c.fillStyle = light ? 'rgba(255,255,255,0.46)' : 'rgba(255,255,255,0.22)'; c.fillRect(left + 6, top + 36, 4, b.y - top - 46);
    c.restore();

    // When bottle cap is OPEN (detached), draw the free cap on the bench/hand
    if (b.isOpen) {
      c.fillStyle = isAmber ? '#334155' : (light ? 'rgba(182, 210, 238, 0.92)' : 'rgba(222,238,252,0.85)');
      c.strokeStyle = isAmber ? (light ? '#0f172a' : '#64748b') : glassStrokeCol(0.92);
      c.lineWidth = light ? 1.45 : 1.2;
      c.beginPath(); c.roundRect(b.capX - sw + 2, b.capY - 2, (sw - 2) * 2, 10, 2); c.fill(); if (light) c.stroke();
      c.beginPath(); c.roundRect(b.capX - sw - 3, b.capY - 9, (sw + 3) * 2, 8, 3); c.fill(); c.stroke();
    }

    // Tactile bottom-lift pour handle when bottle is poised ready at a receiving mouth!
    if (b.pourReady && b.isOpen && NS.Engine && NS.Engine.getBottlePourGeom) {
      const st = NS.Engine.state;
      const isHi = (st.hoverTarget && st.hoverTarget.kind === 'bottle_pour_bottom' && st.hoverTarget.uid === b.uid)
        || (st.dragTarget && st.dragTarget.kind === 'bottle_pour_bottom' && st.dragTarget.uid === b.uid);
      drawPourBottomHint(c, gPour, true, isHi, !!b.isLiftingBottom, !!b.pouringStream);
    }
    c.restore();
  }

  function drawSpiritLamp(c, lm) {
    c.save();
    const light = isLightTheme();
    drawShadowEllipse(c, lm.x, lm.y + 3, 40, 7.5, light ? 0.44 : 0.52);

    const traceLampBody = () => {
      c.beginPath();
      c.moveTo(lm.x - 13.5, lm.y - 56);
      c.lineTo(lm.x - 15, lm.y - 49);
      c.quadraticCurveTo(lm.x - 36, lm.y - 36, lm.x - 36, lm.y - 18);
      c.quadraticCurveTo(lm.x - 36, lm.y, lm.x - 21, lm.y);
      c.lineTo(lm.x + 21, lm.y);
      c.quadraticCurveTo(lm.x + 36, lm.y, lm.x + 36, lm.y - 18);
      c.quadraticCurveTo(lm.x + 36, lm.y - 36, lm.x + 15, lm.y - 49);
      c.lineTo(lm.x + 13.5, lm.y - 56);
      c.closePath();
    };

    c.save();
    traceLampBody();
    c.clip();
    const alcTopY = lm.y - 31;
    c.fillStyle = createClearLiquidGrad(c, lm.x - 35, lm.x + 35);
    c.fillRect(lm.x - 38, alcTopY, 76, 33);
    c.strokeStyle = light ? 'rgba(18, 62, 108, 0.52)' : 'rgba(12, 36, 62, 0.30)'; c.lineWidth = 1.4;
    c.beginPath(); c.ellipse(lm.x, alcTopY + 1.2, 32, 3.6, 0, 0, Math.PI); c.stroke();
    c.strokeStyle = light ? 'rgba(30, 88, 146, 0.58)' : 'rgba(244, 252, 255, 0.85)'; c.lineWidth = 1.3;
    c.beginPath(); c.ellipse(lm.x, alcTopY, 32, 3.5, 0, 0, Math.PI * 2); c.stroke();

    if (light) {
      c.strokeStyle = 'rgba(71, 60, 44, 0.52)'; c.lineWidth = 6.0; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(lm.x, lm.y - 56);
      c.bezierCurveTo(lm.x - 1, lm.y - 36, lm.x - 8, lm.y - 16, lm.x + 12, lm.y - 6);
      c.stroke();
    }
    c.strokeStyle = light ? 'rgba(224, 214, 196, 0.96)' : 'rgba(238, 233, 222, 0.78)'; c.lineWidth = 4.6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(lm.x, lm.y - 56);
    c.bezierCurveTo(lm.x - 1, lm.y - 36, lm.x - 8, lm.y - 16, lm.x + 12, lm.y - 6);
    c.stroke();
    c.strokeStyle = light ? 'rgba(120, 106, 86, 0.68)' : 'rgba(180, 170, 155, 0.55)'; c.lineWidth = 1.2;
    c.setLineDash([3, 3]);
    c.beginPath();
    c.moveTo(lm.x, lm.y - 54);
    c.bezierCurveTo(lm.x - 1, lm.y - 36, lm.x - 8, lm.y - 16, lm.x + 12, lm.y - 6);
    c.stroke();
    c.setLineDash([]);
    c.restore();

    c.fillStyle = createGlassBodyGrad(c, lm.x - 36, lm.x + 36);
    traceLampBody();
    c.fill();
    c.strokeStyle = glassStrokeCol(0.86); c.lineWidth = light ? 1.85 : 1.65; c.stroke();
    c.strokeStyle = glassStrokeCol(0.56); c.lineWidth = 2.8;
    c.beginPath(); c.moveTo(lm.x - 21, lm.y - 2.2); c.lineTo(lm.x + 21, lm.y - 2.2); c.stroke();
    c.strokeStyle = light ? 'rgba(255, 255, 255, 0.78)' : 'rgba(255, 255, 255, 0.54)'; c.lineWidth = 2.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(lm.x - 14, lm.y - 44); c.quadraticCurveTo(lm.x - 29, lm.y - 32, lm.x - 28, lm.y - 12); c.stroke();

    const colG = c.createLinearGradient(lm.x - 14, 0, lm.x + 14, 0);
    colG.addColorStop(0, '#9a712c'); colG.addColorStop(0.32, '#f5d796'); colG.addColorStop(0.68, '#c69340'); colG.addColorStop(1, '#6e4c18');
    c.fillStyle = colG; c.strokeStyle = light ? 'rgba(92, 58, 16, 0.72)' : 'rgba(255,245,215,0.45)'; c.lineWidth = light ? 1.15 : 0.9;
    c.beginPath(); c.roundRect(lm.x - 14, lm.y - 61, 28, 7.5, 3); c.fill(); c.stroke();
    const tubeG = c.createLinearGradient(lm.x - 6, 0, lm.x + 6, 0);
    tubeG.addColorStop(0, '#805b1e'); tubeG.addColorStop(0.4, '#f3d289'); tubeG.addColorStop(1, '#5e4012');
    c.fillStyle = tubeG;
    c.beginPath(); c.roundRect(lm.x - 5.2, lm.y - 67.5, 10.4, 7.2, 2); c.fill();
    if (light) { c.strokeStyle = 'rgba(92, 58, 16, 0.72)'; c.lineWidth = 0.95; c.stroke(); }

    c.fillStyle = light ? '#d8ceb9' : '#e7e2d5';
    c.beginPath(); c.roundRect(lm.x - 2.7, lm.y - 75, 5.4, 8.5, 1.5); c.fill();
    if (light) { c.strokeStyle = 'rgba(71, 60, 44, 0.65)'; c.lineWidth = 0.85; c.stroke(); }
    c.fillStyle = lm.isLit ? '#292524' : '#44403c';
    c.beginPath(); c.roundRect(lm.x - 2.5, lm.y - 75.5, 5.0, 2.8, 1.2); c.fill();

    if (lm.isLit) {
      const ph = lm.flamePhase || 0;
      // Balanced alcohol lamp flame (~43px tall, +25% larger than compact 34px flame, vivid on light & dark themes)
      const sway = Math.sin(ph * 1.15) * 1.95 + Math.cos(ph * 2.3) * 0.82;
      const breathe = Math.sin(ph * 1.9) * 2.4;
      const fy = lm.y - 74;
      const deflect = lm.flameDeflect;
      const lightBg = light;

      // Check if Cobalt Glass filter is held in front of this flame (reveals pure lilac K+ through Na+ glare!)
      const st = NS.Engine && NS.Engine.state;
      const hasCobaltOver = !!(st && (st.accessories || []).some((ac) =>
        ac.type === 'cobalt_glass' && Math.abs(ac.x - lm.x) < 48 && ac.y > fy - 58 && ac.y - ac.h < fy + 8
      ));
      const effFlameColor = (lm.flameColor === 'Na+K' && hasCobaltOver) ? 'K' : lm.flameColor;

      // Dynamic flame bounce glow cast onto the lab bench beneath the spirit lamp
      const floorGlow = c.createRadialGradient(lm.x, lm.y + 2, 2.5, lm.x, lm.y + 2, 45);
      floorGlow.addColorStop(0, effFlameColor === 'Na' || effFlameColor === 'Na+K' ? 'rgba(250,204,21,0.22)' : (effFlameColor === 'Li' ? 'rgba(244,63,94,0.22)' : (effFlameColor === 'K' ? 'rgba(192,132,252,0.22)' : (lightBg ? 'rgba(37,99,235,0.20)' : 'rgba(56,152,255,0.18)'))));
      floorGlow.addColorStop(1, 'rgba(56,152,255,0)');
      c.fillStyle = floorGlow;
      c.beginPath(); c.ellipse(lm.x, lm.y + 3, 45, 10, 0, 0, Math.PI * 2); c.fill();

      // Natural alcohol flame palette (richer cobalt-sapphire on light classroom background for unmistakable clarity!)
      const natHaloA = lightBg ? 'rgba(37, 99, 235, 0.34)' : 'rgba(56, 152, 255, 0.30)';
      const natHaloB = lightBg ? 'rgba(29, 78, 216, 0.16)' : 'rgba(37, 99, 235, 0.11)';
      const natOuterTop = lightBg ? 'rgba(37, 99, 235, 0.62)' : 'rgba(96, 186, 255, 0.24)';
      const natOuterMid = lightBg ? 'rgba(29, 78, 216, 0.88)' : 'rgba(56, 152, 255, 0.56)';
      const natOuterBase = lightBg ? 'rgba(30, 64, 175, 0.96)' : 'rgba(29, 92, 235, 0.72)';
      const natMidC = lightBg ? 'rgba(96, 165, 250, 0.92)' : 'rgba(135, 214, 255, 0.66)';
      const natCoreC = lightBg ? 'rgba(240, 249, 255, 0.96)' : 'rgba(232, 248, 255, 0.80)';

      let ionHaloA = natHaloA, ionHaloB = natHaloB;
      let ionOuterTop = natOuterTop, ionOuterMid = natOuterMid, ionOuterBase = natOuterBase;
      let ionMidC = natMidC, ionCoreC = natCoreC;
      if (effFlameColor === 'Li') {
        ionHaloA = 'rgba(244,63,94,0.46)'; ionHaloB = 'rgba(225,29,72,0.14)';
        ionOuterTop = 'rgba(251,113,133,0.58)'; ionOuterMid = 'rgba(244,63,94,0.90)'; ionOuterBase = 'rgba(225,29,72,0.86)';
        ionMidC = 'rgba(253,164,175,0.92)'; ionCoreC = 'rgba(255,241,242,0.96)';
      } else if (effFlameColor === 'Na' || effFlameColor === 'Na+K') {
        ionHaloA = 'rgba(245,158,11,0.50)'; ionHaloB = 'rgba(217,119,6,0.16)';
        ionOuterTop = 'rgba(251,191,36,0.68)'; ionOuterMid = 'rgba(245,158,11,0.94)'; ionOuterBase = 'rgba(217,119,6,0.84)';
        ionMidC = 'rgba(254,240,138,0.94)'; ionCoreC = 'rgba(255,253,238,0.98)';
      } else if (effFlameColor === 'K') {
        ionHaloA = 'rgba(168,85,247,0.46)'; ionHaloB = 'rgba(126,34,206,0.16)';
        ionOuterTop = 'rgba(192,132,252,0.62)'; ionOuterMid = 'rgba(147,51,234,0.90)'; ionOuterBase = 'rgba(126,34,206,0.84)';
        ionMidC = 'rgba(233,213,255,0.92)'; ionCoreC = 'rgba(250,245,255,0.96)';
      }

      if (deflect && deflect.amount > 0.08) {
        const a = deflect.amount;
        const hcX = deflect.hcX !== undefined ? deflect.hcX : deflect.hitX;
        const hcY = deflect.hcY !== undefined ? deflect.hcY : (deflect.hitY - 14);
        const R = deflect.tubeR || ((deflect.tubeW || 28) * 0.5);
        const contactY = Math.min(fy - 6, Math.max(fy - 54, deflect.hitY));

        // Luminous halo centered at contact zone
        const haloR = 32 + a * 10;
        const halo = c.createRadialGradient(hcX, contactY, 2.5, hcX, contactY - 2.5, haloR);
        halo.addColorStop(0, ionHaloA); halo.addColorStop(0.55, ionHaloB); halo.addColorStop(1, 'rgba(37, 99, 235, 0)');
        c.fillStyle = halo; c.beginPath(); c.arc(hcX, contactY - 2.5, haloR, 0, Math.PI * 2); c.fill();

        // 1. Pinched blue flame column rising from wick to vessel underside
        const stemG = c.createLinearGradient(0, contactY, 0, fy + 1.5);
        stemG.addColorStop(0, ionOuterMid);
        stemG.addColorStop(0.55, natOuterMid);
        stemG.addColorStop(1, natOuterBase);
        c.fillStyle = stemG;
        c.beginPath();
        c.moveTo(lm.x - 6.3, fy + 1.2);
        c.quadraticCurveTo(lm.x - 5.3, (fy + contactY) * 0.5, hcX - 4.4 + sway * 0.35, contactY + 0.6);
        c.lineTo(hcX + 4.4 + sway * 0.35, contactY + 0.6);
        c.quadraticCurveTo(lm.x + 5.3, (fy + contactY) * 0.5, lm.x + 6.3, fy + 1.2);
        c.closePath();
        c.fill();

        // Bright translucent inner core along stem
        c.fillStyle = natCoreC;
        c.beginPath();
        c.moveTo(lm.x - 2.8, fy - 0.6);
        c.quadraticCurveTo(lm.x - 2.3, (fy + contactY) * 0.55, hcX + sway * 0.2, contactY + 1.8);
        c.quadraticCurveTo(lm.x + 2.3, (fy + contactY) * 0.55, lm.x + 2.8, fy - 0.6);
        c.closePath();
        c.fill();

        // 2. Flame mantle hugging vessel bottom & licking cleanly around glass edges
        if (!deflect.isBeaker) {
          const wrapHalf = (0.30 + 0.20 * a) * Math.PI;
          const arcStart = Math.PI * 0.5 - wrapHalf;
          const arcEnd = Math.PI * 0.5 + wrapHalf;
          const thinOuter = 5.3 + a * 2.5 + breathe * 0.35;
          const thinInner = 2.6 + a * 1.25;

          const hugG = c.createLinearGradient(0, hcY + R + thinOuter, 0, hcY + R * Math.sin(arcStart) - 5);
          hugG.addColorStop(0, natOuterBase);
          hugG.addColorStop(0.42, ionOuterMid);
          hugG.addColorStop(0.78, ionOuterTop);
          hugG.addColorStop(1, 'rgba(56, 152, 255, 0)');

          c.save();
          c.strokeStyle = hugG; c.lineWidth = thinOuter; c.lineCap = 'round';
          c.beginPath(); c.arc(hcX + sway * 0.22, hcY, R + thinOuter * 0.34, arcStart, arcEnd); c.stroke();

          const innerHugG = c.createLinearGradient(0, hcY + R + 1.8, 0, hcY + R * Math.sin(arcStart + 0.16));
          innerHugG.addColorStop(0, natMidC);
          innerHugG.addColorStop(0.55, lightBg ? 'rgba(96, 165, 250, 0.50)' : 'rgba(135, 214, 255, 0.36)');
          innerHugG.addColorStop(1, 'rgba(135, 214, 255, 0)');
          c.strokeStyle = innerHugG; c.lineWidth = thinInner;
          c.beginPath(); c.arc(hcX + sway * 0.16, hcY, R + 1.2, arcStart + 0.12, arcEnd - 0.12); c.stroke();
          c.restore();
        } else {
          const halfSpan = 18 + a * 14;
          const bgG = c.createRadialGradient(hcX, contactY + 1.8, 2.5, hcX, contactY + 1.8, halfSpan + 4);
          bgG.addColorStop(0, natMidC); bgG.addColorStop(0.55, ionOuterMid); bgG.addColorStop(1, 'rgba(56, 152, 255, 0)');
          c.fillStyle = bgG;
          c.beginPath(); c.ellipse(hcX + sway * 0.25, contactY + 1.8, halfSpan, 4.8 + a * 1.5, 0, 0, Math.PI * 2); c.fill();
        }
      } else {
        // FREE-STANDING ALCOHOL LAMP FLAME (~43px tall, +25% larger than 34px!)
        const fh = 43 + breathe;
        const tipX = lm.x + sway;
        const haloR = 38;
        const halo = c.createRadialGradient(lm.x + sway * 0.3, fy - fh * 0.48, 2.5, lm.x + sway * 0.3, fy - fh * 0.48, haloR);
        halo.addColorStop(0, ionHaloA); halo.addColorStop(0.52, ionHaloB); halo.addColorStop(1, 'rgba(56, 152, 255, 0)');
        c.fillStyle = halo; c.beginPath(); c.arc(lm.x + sway * 0.3, fy - fh * 0.48, haloR, 0, Math.PI * 2); c.fill();

        const traceOuterFlame = () => {
          c.beginPath();
          c.moveTo(lm.x - 6.6, fy + 1.5);
          c.bezierCurveTo(lm.x - 10.1, fy - 12.6, lm.x - 6.1 + sway * 0.4, fy - fh * 0.68, tipX, fy - fh);
          c.bezierCurveTo(lm.x + 6.1 + sway * 0.4, fy - fh * 0.68, lm.x + 10.1, fy - 12.6, lm.x + 6.6, fy + 1.5);
          c.closePath();
        };
        const traceMidFlame = () => {
          c.beginPath();
          c.moveTo(lm.x - 4.3, fy + 0.3);
          c.bezierCurveTo(lm.x - 6.3, fy - 10.4, lm.x - 3.7 + sway * 0.3, fy - fh * 0.56, lm.x + sway * 0.7, fy - fh * 0.78);
          c.bezierCurveTo(lm.x + 3.7 + sway * 0.3, fy - fh * 0.56, lm.x + 6.3, fy - 10.4, lm.x + 4.3, fy + 0.3);
          c.closePath();
        };
        const traceCoreFlame = () => {
          c.beginPath();
          c.moveTo(lm.x - 2.3, fy - 1.2);
          c.quadraticCurveTo(lm.x - 2.5, fy - 12.6, lm.x + sway * 0.3, fy - fh * 0.48);
          c.quadraticCurveTo(lm.x + 2.5, fy - 12.6, lm.x + 2.3, fy - 1.2);
          c.closePath();
        };

        // Pass 1: Natural sapphire-blue alcohol flame across full height
        const outG = c.createLinearGradient(0, fy - fh, 0, fy + 1.8);
        outG.addColorStop(0, natOuterTop);
        outG.addColorStop(0.45, natOuterMid);
        outG.addColorStop(1, natOuterBase);
        c.fillStyle = outG; traceOuterFlame(); c.fill();
        c.fillStyle = natMidC; traceMidFlame(); c.fill();
        c.fillStyle = natCoreC; traceCoreFlame(); c.fill();

        // Pass 2: When Pt-wire dips ion into flame, tint ONLY the upper flame zone above ptHitY!
        if (effFlameColor) {
          const splitY = clamp(lm.ptHitY !== null && lm.ptHitY !== undefined ? lm.ptHitY + 4 : (fy - 13), fy - fh + 8, fy - 5);
          c.save();
          c.beginPath(); c.rect(lm.x - 22, fy - fh - 5, 44, splitY - (fy - fh - 5)); c.clip();
          const ionG = c.createLinearGradient(0, fy - fh, 0, splitY);
          ionG.addColorStop(0, ionOuterTop); ionG.addColorStop(0.5, ionOuterMid); ionG.addColorStop(1, ionOuterBase);
          c.fillStyle = ionG; traceOuterFlame(); c.fill();
          c.fillStyle = ionMidC; traceMidFlame(); c.fill();
          c.fillStyle = ionCoreC; traceCoreFlame(); c.fill();
          c.restore();
        }

        // Cool dark inner unburned alcohol vapor cone right above wick tip
        c.fillStyle = lightBg ? 'rgba(15, 32, 74, 0.48)' : 'rgba(18, 36, 72, 0.38)';
        c.beginPath();
        c.moveTo(lm.x - 2.1, fy + 0.6);
        c.quadraticCurveTo(lm.x, fy - 9, lm.x + 2.1, fy + 0.6);
        c.closePath();
        c.fill();
      }
    }

    const capG = createGlassBodyGrad(c, lm.capX - 13, lm.capX + 13);
    c.fillStyle = capG; c.strokeStyle = glassStrokeCol(0.90); c.lineWidth = light ? 1.65 : 1.4;
    c.beginPath();
    c.moveTo(lm.capX - 13.5, lm.capY + 8);
    c.lineTo(lm.capX - 10.5, lm.capY - 12);
    c.quadraticCurveTo(lm.capX, lm.capY - 17, lm.capX + 10.5, lm.capY - 12);
    c.lineTo(lm.capX + 13.5, lm.capY + 8);
    c.closePath();
    c.fill(); c.stroke();
    c.beginPath(); c.arc(lm.capX, lm.capY - 17.5, 4.0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.restore();
  }

  function drawMatchbox(c, mb) {
    const left = mb.x - mb.w * 0.5, top = mb.y - mb.h;
    c.save(); drawShadowEllipse(c, mb.x, mb.y + 3, 40, 5, 0.42);
    c.fillStyle = '#e8d8be'; c.strokeStyle = '#92400e'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(left, top, mb.w, mb.h - 12, [3, 3, 0, 0]); c.fill(); c.stroke();
    c.fillStyle = '#7c2d12'; c.font = '700 10px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('HỘP DIÊM', mb.x, top + 13);
    c.fillStyle = '#6c2d23'; c.fillRect(left, mb.y - 13, mb.w, 12);
    c.fillStyle = 'rgba(245,190,150,0.28)';
    for (let x = left + 4; x < left + mb.w - 3; x += 5) c.fillRect(x, mb.y - 10 + (x % 3), 2, 2);
    c.restore();
  }

  function drawMatchstick(c, ms) {
    c.save(); c.translate(ms.x, ms.y);
    c.fillStyle = '#e7c28e'; c.beginPath(); c.roundRect(-24, -2, 52, 4, 1); c.fill();
    c.fillStyle = ms.isCharred ? '#1f2937' : '#b91c1c'; c.beginPath(); c.ellipse(-27, 0, 5.2, 3.4, 0, 0, Math.PI * 2); c.fill();
    if (ms.isLit) {
      const fx = -28, fy = -3;
      const fg = c.createRadialGradient(fx, fy - 8, 1, fx, fy - 8, 16);
      fg.addColorStop(0, 'rgba(254,240,138,0.95)'); fg.addColorStop(0.55, 'rgba(251,146,60,0.58)'); fg.addColorStop(1, 'rgba(239,68,68,0)');
      c.fillStyle = fg; c.beginPath(); c.arc(fx, fy - 8, 16, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fef08a'; c.beginPath(); c.moveTo(fx - 4, fy); c.quadraticCurveTo(fx - 5, fy - 11, fx, fy - 19); c.quadraticCurveTo(fx + 5, fy - 11, fx + 4, fy); c.closePath(); c.fill();
    }
    c.restore();
  }

  function drawDropper(c, d) {
    c.save(); c.translate(d.x, d.y);
    const light = isLightTheme();
    c.fillStyle = light ? 'rgba(156, 200, 236, 0.42)' : 'rgba(220,242,255,0.25)';
    c.strokeStyle = glassStrokeCol(0.88);
    c.lineWidth = light ? 1.55 : 1.2;
    c.beginPath(); c.moveTo(-3.4, -20); c.lineTo(-3.4, 46); c.lineTo(-1.3, 62); c.lineTo(1.3, 62); c.lineTo(3.4, 46); c.lineTo(3.4, -20); c.closePath(); c.fill(); c.stroke();
    if (d.fillLevel > 0.02 && d.chemId) {
      const chem = NS.CHEMICALS && NS.CHEMICALS[d.chemId], lh = 56 * d.fillLevel;
      const rgb = parseColorToRGB((chem && chem.color) || 'rgba(186,230,253,0.7)');
      const isClearD = (Math.max(rgb[0], rgb[1], rgb[2]) - Math.min(rgb[0], rgb[1], rgb[2])) < 38 && rgb[3] < 0.48;
      c.fillStyle = (light && isClearD) ? 'rgba(38, 134, 212, 0.52)' : ((chem && chem.color) || 'rgba(186,230,253,0.7)');
      c.beginPath(); c.moveTo(-2.4, 58 - lh); c.lineTo(-2.4, 46); c.lineTo(-1.1, 60); c.lineTo(1.1, 60); c.lineTo(2.4, 46); c.lineTo(2.4, 58 - lh); c.closePath(); c.fill();
    }
    if (light) {
      c.strokeStyle = 'rgba(255,255,255,0.82)'; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(-1.6, -16); c.lineTo(-1.6, 44); c.stroke();
    }
    const sq = d.bulbSqueeze * 2.8;
    const bGrad = c.createRadialGradient(-3, -41, 2, 0, -38, 15);
    bGrad.addColorStop(0, '#e0533c'); bGrad.addColorStop(0.65, '#a82d1c'); bGrad.addColorStop(1, '#68180d');
    c.fillStyle = bGrad;
    c.beginPath(); c.moveTo(-5, -20); c.bezierCurveTo(-12 + sq, -28, -11 + sq, -50, 0, -52); c.bezierCurveTo(11 - sq, -50, 12 - sq, -28, 5, -20); c.closePath(); c.fill();
    if (light) { c.strokeStyle = 'rgba(90, 20, 12, 0.65)'; c.lineWidth = 1.0; c.stroke(); }
    c.restore();
  }

  function drawSpatula(c, sp) {
    c.save(); c.translate(sp.x, sp.y); c.rotate((1 - sp.verticalBlend) * 0.48 + sp.tiltAnim * 0.35);
    const light = isLightTheme();
    const sGrad = c.createLinearGradient(-3, 0, 3, 0);
    if (light) {
      sGrad.addColorStop(0, '#94a3b8'); sGrad.addColorStop(0.45, '#f1f5f9'); sGrad.addColorStop(1, '#64748b');
    } else {
      sGrad.addColorStop(0, 'rgba(216,238,252,0.65)'); sGrad.addColorStop(0.5, 'rgba(255,255,255,0.88)'); sGrad.addColorStop(1, 'rgba(182,214,240,0.60)');
    }
    c.fillStyle = sGrad; c.beginPath(); c.roundRect(-2.4, -44, 4.8, 82, 2.4); c.fill();
    if (light) { c.strokeStyle = 'rgba(30, 58, 95, 0.78)'; c.lineWidth = 1.0; c.stroke(); }
    c.fillStyle = light ? 'rgba(203, 213, 225, 0.88)' : 'rgba(220,242,255,0.56)';
    c.strokeStyle = light ? 'rgba(30, 58, 95, 0.85)' : 'rgba(240,250,255,0.85)'; c.lineWidth = 1.25;
    c.beginPath(); c.ellipse(0, 44, 5.2, 7.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    if (sp.hasSolid && sp.chemId) {
      const chem = NS.CHEMICALS && NS.CHEMICALS[sp.chemId];
      drawSolidScoop(c, 0, 42.5, chem, 1.0);
    }
    c.restore();
  }

  function drawForceps(c, fp) {
    c.save(); c.translate(fp.x, fp.y);
    const light = isLightTheme();
    const pinch = fp.hasSolid ? 2.5 : 6.2;
    const fg = c.createLinearGradient(-8, -42, 8, 44);
    if (light) {
      fg.addColorStop(0, '#64748b'); fg.addColorStop(0.45, '#94a3b8'); fg.addColorStop(1, '#334155');
    } else {
      fg.addColorStop(0, '#f8fafc'); fg.addColorStop(0.5, '#94a3b8'); fg.addColorStop(1, '#475569');
    }
    c.strokeStyle = fg; c.lineWidth = 3.2; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, -44); c.quadraticCurveTo(-8.5, -10, -pinch, 44);
    c.moveTo(0, -44); c.quadraticCurveTo(8.5, -10, pinch, 44);
    c.stroke();
    c.fillStyle = light ? '#475569' : '#cbd5e1'; c.beginPath(); c.arc(0, -44, 3.0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(30, 41, 59, 0.55)'; c.lineWidth = 0.9;
    for (let gy = -14; gy <= 6; gy += 4) {
      c.beginPath(); c.moveTo(-7.2, gy); c.lineTo(-4.8, gy); c.moveTo(4.8, gy); c.lineTo(7.2, gy); c.stroke();
    }
    if (fp.hasSolid && fp.chemId) {
      const chem = NS.CHEMICALS && NS.CHEMICALS[fp.chemId];
      if (chem && chem.solidForm === 'nail') {
        drawIronNail(c, 0, 50, 38, 0.12, null, 0);
      } else {
        drawSolidScoop(c, 0, 44, chem, 1.05);
      }
    }
    c.restore();
  }

  function drawStirRod(c, sr) {
    c.save();
    c.translate(sr.x, sr.y);
    c.rotate(sr.angle || 0.14);
    const light = isLightTheme();
    const rg = c.createLinearGradient(-3.2, 0, 3.2, 0);
    if (light) {
      rg.addColorStop(0, 'rgba(72, 122, 174, 0.58)');
      rg.addColorStop(0.32, 'rgba(255, 255, 255, 0.92)');
      rg.addColorStop(0.68, 'rgba(176, 212, 242, 0.56)');
      rg.addColorStop(1, 'rgba(56, 108, 162, 0.62)');
    } else {
      rg.addColorStop(0, 'rgba(186, 228, 252, 0.52)');
      rg.addColorStop(0.32, 'rgba(255, 255, 255, 0.88)');
      rg.addColorStop(0.68, 'rgba(210, 238, 255, 0.28)');
      rg.addColorStop(1, 'rgba(164, 214, 246, 0.54)');
    }
    c.fillStyle = rg;
    c.strokeStyle = glassStrokeCol(0.88); c.lineWidth = light ? 1.25 : 0.9;
    c.beginPath(); c.roundRect(-2.8, -58, 5.6, 116, 2.8); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255, 255, 255, 0.86)'; c.lineWidth = 1.0;
    c.beginPath(); c.moveTo(-0.9, -53); c.lineTo(-0.9, 53); c.stroke();
    c.restore();
  }

  function drawFreeWoodenClamp(c, cl) {
    c.save();
    c.translate(cl.x, cl.y);
    drawWoodenClampBackJaw(c, 0, 0);
    drawWoodenClampGeometry(c, 0, 0, false);
    c.restore();
  }

  function drawWoodenClampBackJaw(c, cx, cy) {
    // Realistic back beechwood jaw cupping behind the cylindrical glass test tube
    c.save();
    const backG = c.createLinearGradient(0, cy - 11, 0, cy + 11);
    backG.addColorStop(0, '#9a6337'); backG.addColorStop(0.5, '#7c4c26'); backG.addColorStop(1, '#583316');
    c.fillStyle = backG; c.strokeStyle = '#3d220e'; c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(cx - 17, cy - 8.5);
    c.quadraticCurveTo(cx - 20, cy, cx - 17, cy + 8.5);
    c.lineTo(cx + 22, cy + 7.5);
    c.lineTo(cx + 22, cy - 7.5);
    c.closePath();
    c.fill(); c.stroke();
    c.restore();
  }

  function drawWoodenClampGeometry(c, cx, cy, isClamped) {
    c.save();
    // 1. Long ergonomic upper beechwood handle (tapers smoothly, curved nose cradling glass tube)
    const upperG = c.createLinearGradient(0, cy - 12, 0, cy + 1);
    upperG.addColorStop(0, '#e8bc8a');
    upperG.addColorStop(0.32, '#d59d65');
    upperG.addColorStop(0.72, '#b0723e');
    upperG.addColorStop(1, '#7c4922');
    c.fillStyle = upperG; c.strokeStyle = '#4a2911'; c.lineWidth = 0.95;
    c.beginPath();
    c.moveTo(cx - 16, cy - 9.5);
    c.quadraticCurveTo(cx - 19, cy - 10.5, cx - 14, cy - 11.5);
    c.lineTo(cx + 24, cy - 10.2);
    c.lineTo(cx + 128, cy - 8.2);
    c.quadraticCurveTo(cx + 135, cy - 7.5, cx + 135, cy - 4.0);
    c.quadraticCurveTo(cx + 135, cy - 0.6, cx + 128, cy - 0.4);
    c.lineTo(cx + 25, cy - 1.6);
    c.quadraticCurveTo(cx + 10, cy - 2.0, cx - 13, cy - 2.6);
    c.quadraticCurveTo(cx - 16.5, cy - 3.5, cx - 16, cy - 9.5);
    c.closePath();
    c.fill(); c.stroke();

    // Soft bevel highlight + organic wood grain on long handle
    c.strokeStyle = 'rgba(255, 236, 206, 0.36)'; c.lineWidth = 0.85;
    c.beginPath(); c.moveTo(cx - 10, cy - 9.8); c.lineTo(cx + 128, cy - 6.8); c.stroke();
    c.strokeStyle = 'rgba(72, 38, 14, 0.24)'; c.lineWidth = 0.65;
    c.beginPath();
    c.moveTo(cx - 6, cy - 6.8); c.quadraticCurveTo(cx + 55, cy - 5.4, cx + 125, cy - 4.4);
    c.moveTo(cx + 8, cy - 4.2); c.quadraticCurveTo(cx + 68, cy - 3.4, cx + 120, cy - 2.5);
    c.stroke();

    // 2. Shorter ergonomic lower thumb-lever arm (authentic clothespin-style laboratory wooden clamp!)
    const lowerG = c.createLinearGradient(0, cy + 1, 0, cy + 15);
    lowerG.addColorStop(0, '#d8a16b');
    lowerG.addColorStop(0.42, '#b57743');
    lowerG.addColorStop(0.82, '#8b5429');
    lowerG.addColorStop(1, '#5e3516');
    c.fillStyle = lowerG; c.strokeStyle = '#4a2911'; c.lineWidth = 0.95;
    c.beginPath();
    c.moveTo(cx - 16, cy + 2.6);
    c.quadraticCurveTo(cx + 8, cy + 2.0, cx + 26, cy + 2.0);
    c.lineTo(cx + 76, cy + 6.5);
    c.quadraticCurveTo(cx + 84, cy + 7.4, cx + 84, cy + 10.6);
    c.quadraticCurveTo(cx + 84, cy + 14.0, cx + 75, cy + 13.8);
    c.lineTo(cx + 24, cy + 10.0);
    c.lineTo(cx - 14, cy + 11.2);
    c.quadraticCurveTo(cx - 18.5, cy + 10.2, cx - 16, cy + 2.6);
    c.closePath();
    c.fill(); c.stroke();

    // Thumb-grip grooves & grain on lower lever
    c.strokeStyle = 'rgba(72, 38, 14, 0.25)'; c.lineWidth = 0.65;
    c.beginPath();
    c.moveTo(cx - 8, cy + 6.8); c.quadraticCurveTo(cx + 35, cy + 7.2, cx + 76, cy + 10.4);
    c.stroke();
    c.strokeStyle = 'rgba(255, 232, 200, 0.28)'; c.lineWidth = 0.8;
    c.beginPath(); c.moveTo(cx + 34, cy + 4.4); c.lineTo(cx + 74, cy + 8.0); c.stroke();

    // Contoured front gripping pad (softly curved around glass test tube when clamped)
    if (isClamped) {
      const bandG = c.createLinearGradient(cx - 14, cy - 10, cx + 14, cy + 10);
      bandG.addColorStop(0, 'rgba(92, 52, 24, 0.72)');
      bandG.addColorStop(0.5, 'rgba(184, 126, 74, 0.85)');
      bandG.addColorStop(1, 'rgba(92, 52, 24, 0.72)');
      c.fillStyle = bandG;
      c.beginPath(); c.roundRect(cx - 14.5, cy - 3.0, 29, 6.0, 2.2); c.fill();
      c.strokeStyle = 'rgba(60, 32, 12, 0.45)'; c.lineWidth = 0.7; c.stroke();
    } else {
      // Semicircular concave test-tube notch visible between open jaws
      c.fillStyle = 'rgba(15, 23, 42, 0.42)';
      c.beginPath(); c.ellipse(cx - 2, cy, 11.5, 3.2, 0, 0, Math.PI * 2); c.fill();
    }

    // 3. Coiled steel wire spring clip wrapping neatly around fulcrum grooves
    const spX = cx + 25;
    // Recessed wood groove shadow under wire spring
    c.fillStyle = 'rgba(34, 18, 8, 0.55)';
    c.fillRect(spX - 1.5, cy - 11.2, 10, 22.4);
    // Metallic spring steel U-band + coiled wire turns
    const metG = c.createLinearGradient(spX, cy - 12, spX + 8, cy + 12);
    metG.addColorStop(0, '#64748b');
    metG.addColorStop(0.32, '#f8fafc');
    metG.addColorStop(0.65, '#94a3b8');
    metG.addColorStop(1, '#334155');
    c.fillStyle = metG; c.strokeStyle = '#1e293b'; c.lineWidth = 0.75;
    c.beginPath(); c.roundRect(spX, cy - 11.8, 7.6, 23.6, 2.5); c.fill(); c.stroke();
    // Spring wire coil ridges & crisp metallic highlight
    c.strokeStyle = 'rgba(30, 41, 59, 0.45)'; c.lineWidth = 0.85;
    c.beginPath();
    c.moveTo(spX + 3.8, cy - 11.2); c.lineTo(spX + 3.8, cy + 11.2);
    c.stroke();
    c.strokeStyle = 'rgba(255, 255, 255, 0.82)'; c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(spX + 1.8, cy - 9.5); c.lineTo(spX + 1.8, cy + 9.5);
    c.stroke();
    // Central pivot wire loop coil
    c.fillStyle = '#cbd5e1'; c.strokeStyle = '#334155'; c.lineWidth = 0.7;
    c.beginPath(); c.arc(spX + 3.8, cy + 0.2, 3.2, 0, Math.PI * 2); c.fill(); c.stroke();
    c.restore();
  }

  function drawIronWire(c, iw) {
    c.save();
    c.translate(iw.x, iw.y);
    const g = iw.glowTemp || 0;
    const rem = clamp(iw.burnRemaining !== undefined ? iw.burnRemaining : 1, 0, 1);

    if (iw.style === 'spoon') {
      // ---- STAINLESS STEEL COMBUSTION SPOON (Muỗng inox đốt hóa chất) ----
      const cupY = iw.len - 4;
      // Looped brushed stainless steel top handle grip
      c.strokeStyle = '#94a3b8'; c.lineWidth = 3.4; c.lineCap = 'round';
      c.beginPath(); c.ellipse(0, -18, 5.2, 9.5, 0, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = 'rgba(248, 250, 252, 0.75)'; c.lineWidth = 1.1;
      c.beginPath(); c.ellipse(-0.8, -18.5, 4.4, 8.6, 0, Math.PI * 0.75, Math.PI * 1.45); c.stroke();

      // Long slender polished stainless-steel stem
      const stemG = c.createLinearGradient(-2.6, 0, 2.6, 0);
      stemG.addColorStop(0, '#475569'); stemG.addColorStop(0.35, '#f8fafc');
      stemG.addColorStop(0.68, '#94a3b8'); stemG.addColorStop(1, '#334155');
      c.fillStyle = stemG;
      c.beginPath(); c.roundRect(-2.1, -9, 4.2, cupY + 4, 1.8); c.fill();
      // Small stainless steel collar flange near top of stem
      c.fillStyle = stemG; c.strokeStyle = '#334155'; c.lineWidth = 0.6;
      c.beginPath(); c.roundRect(-4.6, -9, 9.2, 3.6, 1.4); c.fill(); c.stroke();

      // Combustion aura: Sulfur vivid blue-violet flame (#056), Mg blinding white star-bloom (#097), Na golden-yellow!
      if (g > 0.35 && iw.metal && rem > 0.04) {
        const tNow = (NS.Engine && NS.Engine.state.time) || 0;
        const auraR = iw.burningInO2 ? 42 : (iw.metal === 'Mg' ? 48 : 22);
        const aura = c.createRadialGradient(0, cupY - 2, 2, 0, cupY - 2, auraR);
        if (iw.metal === 'S') {
          aura.addColorStop(0, 'rgba(224, 242, 255, 0.96)');
          aura.addColorStop(0.38, 'rgba(99, 102, 241, 0.85)');
          aura.addColorStop(0.75, 'rgba(59, 130, 246, 0.42)');
          aura.addColorStop(1, 'rgba(59, 130, 246, 0)');
          c.fillStyle = aura; c.beginPath(); c.arc(0, cupY - 4, auraR, 0, Math.PI * 2); c.fill();
          const sw = Math.sin(tNow * 18) * 2.5;
          c.fillStyle = 'rgba(129, 140, 248, 0.86)';
          c.beginPath(); c.moveTo(-7, cupY - 3); c.quadraticCurveTo(-9, cupY - 20, sw, cupY - (iw.burningInO2 ? 38 : 24));
          c.quadraticCurveTo(9, cupY - 20, 7, cupY - 3); c.closePath(); c.fill();
        } else if (iw.metal === 'Mg') {
          aura.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
          aura.addColorStop(0.35, 'rgba(240, 249, 255, 0.92)');
          aura.addColorStop(0.7, 'rgba(186, 230, 253, 0.44)');
          aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
          c.fillStyle = aura; c.beginPath(); c.arc(0, cupY - 2, auraR, 0, Math.PI * 2); c.fill();
          // Blinding 4-point star-bloom glare!
          c.strokeStyle = 'rgba(255, 255, 255, 0.95)'; c.lineWidth = 2.6; c.lineCap = 'round';
          c.beginPath();
          c.moveTo(-36, cupY - 2); c.lineTo(36, cupY - 2);
          c.moveTo(0, cupY - 38); c.lineTo(0, cupY + 34);
          c.stroke();
        } else if (iw.metal === 'Na') {
          aura.addColorStop(0, iw.burningInO2 ? 'rgba(255, 254, 224, 0.98)' : `rgba(254, 240, 138, ${g * 0.78})`);
          aura.addColorStop(0.42, iw.burningInO2 ? 'rgba(250, 204, 21, 0.78)' : `rgba(245, 158, 11, ${g * 0.42})`);
          aura.addColorStop(1, 'rgba(245, 158, 11, 0)');
          c.fillStyle = aura; c.beginPath(); c.arc(0, cupY - 2, auraR, 0, Math.PI * 2); c.fill();
        } else {
          aura.addColorStop(0, 'rgba(255, 250, 210, 0.92)');
          aura.addColorStop(1, 'rgba(251, 146, 60, 0)');
          c.fillStyle = aura; c.beginPath(); c.arc(0, cupY - 2, auraR, 0, Math.PI * 2); c.fill();
        }
      }

      // Hemispherical stainless-steel combustion cup/bowl at bottom
      const cupBackG = c.createLinearGradient(-9, cupY - 3, 9, cupY + 7);
      cupBackG.addColorStop(0, '#334155'); cupBackG.addColorStop(0.5, '#64748b'); cupBackG.addColorStop(1, '#1e293b');
      c.fillStyle = cupBackG;
      c.beginPath(); c.ellipse(0, cupY - 1.5, 8.6, 3.0, 0, 0, Math.PI * 2); c.fill();

      // Chemical sample sitting inside the stainless cup (Na silvery chunk -> molten golden globule!)
      if (iw.metal && rem > 0.04) {
        const sR = 2.0 + 3.6 * Math.cbrt(rem);
        if (iw.metal === 'Na') {
          const naG = c.createRadialGradient(-1.2, cupY - 3.5, 0.6, 0, cupY - 2.2, sR + 0.8);
          if (g > 0.45) {
            naG.addColorStop(0, '#ffffff');
            naG.addColorStop(0.45, '#fef08a');
            naG.addColorStop(0.85, '#f59e0b');
            naG.addColorStop(1, '#b45309');
          } else {
            naG.addColorStop(0, '#ffffff');
            naG.addColorStop(0.45, '#e2e8f0');
            naG.addColorStop(0.82, '#94a3b8');
            naG.addColorStop(1, '#475569');
          }
          c.fillStyle = naG;
          if (g > 0.4) {
            // Melted shiny globule when heated on spirit lamp
            c.beginPath(); c.arc(0, cupY - 2.2, sR, 0, Math.PI * 2); c.fill();
          } else {
            // Angular freshly cut metallic Na chunk
            drawIrregularPoly(c, 0, cupY - 2.4, sR * 1.08, 41, 5, 1.15, 0.88);
            c.fill(); c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 0.6; c.stroke();
          }
        } else {
          c.fillStyle = iw.metal === 'S' ? '#eab308' : '#cbd5e1';
          drawIrregularPoly(c, 0, cupY - 2.2, sR, 29, 6, 1.1, 0.85); c.fill();
        }
      } else if (iw.metal === 'Na') {
        // Subtle white NaCl residue left in cup after combustion completes
        c.fillStyle = 'rgba(244, 248, 252, 0.72)';
        c.beginPath(); c.ellipse(0, cupY - 1.2, 4.2, 1.6, 0, 0, Math.PI * 2); c.fill();
      }

      // Front stainless cup bowl exterior wall (2.5D curved brushed inox!)
      const cupFrontG = c.createLinearGradient(-9, cupY, 9, cupY);
      cupFrontG.addColorStop(0, '#475569'); cupFrontG.addColorStop(0.30, '#f1f5f9');
      cupFrontG.addColorStop(0.62, '#94a3b8'); cupFrontG.addColorStop(1, '#334155');
      c.fillStyle = cupFrontG; c.strokeStyle = 'rgba(226, 232, 240, 0.72)'; c.lineWidth = 0.9;
      c.beginPath();
      c.moveTo(-8.6, cupY - 1.5);
      c.arc(0, cupY - 1.5, 8.6, Math.PI, 0, true);
      c.ellipse(0, cupY - 1.5, 8.6, 2.8, 0, 0, Math.PI);
      c.fill();
      c.beginPath(); c.arc(0, cupY - 1.5, 8.6, Math.PI, 0, true); c.stroke();
      // Crisp bright inox lip rim
      c.strokeStyle = 'rgba(248, 250, 252, 0.88)'; c.lineWidth = 1.05;
      c.beginPath(); c.ellipse(0, cupY - 1.5, 8.6, 2.7, 0, 0, Math.PI); c.stroke();
      c.restore();
      return;
    }

    // ---- PHOTOREALISTIC 2.5D COILED IRON SPRING WIRE (Dây sắt lò xo) ----
    // 1. Turned wooden handle with cylindrical shading + brass ferrule
    const hGrad = c.createLinearGradient(-5.5, 0, 5.5, 0);
    hGrad.addColorStop(0, '#5c3518'); hGrad.addColorStop(0.35, '#b87a46'); hGrad.addColorStop(0.75, '#8a5328'); hGrad.addColorStop(1, '#45240e');
    c.fillStyle = hGrad; c.strokeStyle = '#361b0a'; c.lineWidth = 0.8;
    c.beginPath(); c.roundRect(-5.2, -28, 10.4, 30, [4.5, 4.5, 2, 2]); c.fill(); c.stroke();
    // Brass collar ferrule
    const ferG = c.createLinearGradient(-4.5, 0, 4.5, 0);
    ferG.addColorStop(0, '#785216'); ferG.addColorStop(0.4, '#f5d68a'); ferG.addColorStop(1, '#5c3d0e');
    c.fillStyle = ferG;
    c.beginPath(); c.roundRect(-4.2, 1, 8.4, 5.5, 1.4); c.fill();

    // 2. Straight upper steel wire shaft
    const maxCoil = 46;
    const coilTop = iw.len - maxCoil;
    const coilLen = Math.max(4, maxCoil * rem);
    const coilBot = coilTop + coilLen;
    const wireShaftG = c.createLinearGradient(-1.5, 0, 1.5, 0);
    wireShaftG.addColorStop(0, '#475569'); wireShaftG.addColorStop(0.45, '#e2e8f0'); wireShaftG.addColorStop(1, '#334155');
    c.strokeStyle = wireShaftG; c.lineWidth = 2.0; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 6); c.lineTo(0, coilTop + 1); c.stroke();

    // 3. Incandescent glowing aura right at the burning/heated active bottom tip!
    if (g > 0.35 && rem > 0.04) {
      const auraR = iw.burningInO2 ? 34 : 18;
      const aura = c.createRadialGradient(0, coilBot - 2, 1.5, 0, coilBot - 2, auraR);
      const auraCol = iw.metal === 'S' && iw.burningInO2 ? 'rgba(96,165,250,0.92)'
        : (iw.burningInO2 ? 'rgba(255,248,205,0.95)' : `rgba(251,146,60,${g * 0.62})`);
      aura.addColorStop(0, auraCol);
      aura.addColorStop(0.45, iw.burningInO2 ? 'rgba(249,115,22,0.48)' : `rgba(234,88,12,${g * 0.28})`);
      aura.addColorStop(1, 'rgba(251,146,60,0)');
      c.fillStyle = aura; c.beginPath(); c.arc(0, coilBot - 2, auraR, 0, Math.PI * 2); c.fill();
    }

    // 4. True 2.5D Helical Spring Coil (back half-turns shaded dark, front half-turns gleaming metallic -> glowing hot tip!)
    const turns = Math.max(1.0, 6.2 * rem);
    const coilR = 6.2;
    const segs = Math.max(18, Math.round(turns * 16));
    const heatColor = (tAlong, isFront) => {
      // Bottom portion near coilBot glows cherry-red -> orange -> white-hot!
      const tipHeat = clamp((tAlong - 0.55) / 0.45, 0, 1) * g;
      if (tipHeat > 0.12) {
        const rr = Math.round(lerp(isFront ? 190 : 95, 255, Math.min(1, tipHeat * 1.4)));
        const gg = Math.round(lerp(isFront ? 198 : 102, iw.burningInO2 ? 236 : 165, tipHeat));
        const bb = Math.round(lerp(isFront ? 210 : 114, iw.burningInO2 ? 155 : 54, tipHeat));
        return `rgb(${rr},${gg},${bb})`;
      }
      if (iw.metal === 'S') return isFront ? '#eab308' : '#a16207';
      return isFront ? '#cbd5e1' : '#475569';
    };

    // Pass A: Back half of helix (cos(theta) < 0)
    c.lineCap = 'round';
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const th0 = t0 * turns * Math.PI * 2, th1 = t1 * turns * Math.PI * 2;
      const midCos = Math.cos((th0 + th1) * 0.5);
      if (midCos >= 0) continue;
      const x0 = Math.sin(th0) * coilR, y0 = coilTop + t0 * coilLen;
      const x1 = Math.sin(th1) * coilR, y1 = coilTop + t1 * coilLen;
      c.strokeStyle = heatColor((t0 + t1) * 0.5, false);
      c.lineWidth = 2.0;
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    }
    // Pass B: Front half of helix (cos(theta) >= 0) with crisp metallic specular ridge
    for (let i = 0; i < segs; i++) {
      const t0 = i / segs, t1 = (i + 1) / segs;
      const th0 = t0 * turns * Math.PI * 2, th1 = t1 * turns * Math.PI * 2;
      const midCos = Math.cos((th0 + th1) * 0.5);
      if (midCos < 0) continue;
      const x0 = Math.sin(th0) * coilR, y0 = coilTop + t0 * coilLen;
      const x1 = Math.sin(th1) * coilR, y1 = coilTop + t1 * coilLen;
      c.strokeStyle = heatColor((t0 + t1) * 0.5, true);
      c.lineWidth = 2.35;
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
      // Subtle specular highlight wire sheen
      c.strokeStyle = 'rgba(255, 255, 255, 0.52)';
      c.lineWidth = 0.75;
      c.beginPath(); c.moveTo(x0, y0 - 0.5); c.lineTo(x1, y1 - 0.5); c.stroke();
    }

    // 5. Incandescent molten glowing bead right at the shortening tip when heated/burning
    if (g > 0.55 && rem > 0.04) {
      const tipX = Math.sin(turns * Math.PI * 2) * coilR;
      c.fillStyle = iw.burningInO2 ? '#ffffff' : '#fde047';
      c.beginPath(); c.arc(tipX, coilBot, iw.burningInO2 ? 3.2 : 2.1, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  function drawPtWire(c, pw) {
    c.save(); c.translate(pw.x, pw.y);
    const light = isLightTheme();
    c.fillStyle = light ? 'rgba(168, 206, 238, 0.78)' : 'rgba(216,238,255,0.65)';
    c.strokeStyle = light ? 'rgba(24, 58, 98, 0.82)' : '#94a3b8'; c.lineWidth = 1.15;
    c.beginPath(); c.roundRect(-3.5, -22, 7, 54, 3); c.fill(); c.stroke();
    c.strokeStyle = light ? '#475569' : '#e2e8f0'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(0, 32); c.lineTo(0, pw.len - 6); c.stroke();
    c.beginPath(); c.arc(0, pw.len, 5, 0, Math.PI * 2); c.stroke();
    if (pw.dippedIon) {
      c.fillStyle = pw.dippedIon === 'Li' ? '#fb7185' : (pw.dippedIon === 'Na' ? '#fde047' : '#d8b4fe');
      c.beginPath(); c.arc(0, pw.len, 3.2, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  function drawSplint(c, sp) {
    c.save(); c.translate(sp.x, sp.y);
    c.fillStyle = '#dcb57e'; c.beginPath(); c.roundRect(-56, -2.5, 118, 5, 1.5); c.fill();
    const tx = -56;
    if (sp.state === 'burning') {
      const fg = c.createRadialGradient(tx, -10, 2, tx, -10, 22);
      fg.addColorStop(0, 'rgba(254,249,195,0.96)'); fg.addColorStop(0.5, 'rgba(251,146,60,0.65)'); fg.addColorStop(1, 'rgba(239,68,68,0)');
      c.fillStyle = fg; c.beginPath(); c.arc(tx, -10, 22, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fef08a'; c.beginPath(); c.moveTo(tx - 5, 0); c.quadraticCurveTo(tx - 7, -14, tx, -26); c.quadraticCurveTo(tx + 7, -14, tx + 5, 0); c.closePath(); c.fill();
    } else if (sp.state === 'glowing') {
      const eg = c.createRadialGradient(tx, 0, 1, tx, 0, 12);
      eg.addColorStop(0, 'rgba(254,215,170,0.95)'); eg.addColorStop(0.45, 'rgba(239,68,68,0.72)'); eg.addColorStop(1, 'rgba(239,68,68,0)');
      c.fillStyle = eg; c.beginPath(); c.arc(tx, 0, 12, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(tx, 0, 3.6, 0, Math.PI * 2); c.fill();
    } else if (sp.state === 'extinguished') {
      c.fillStyle = '#1f2937'; c.fillRect(tx - 2, -2.6, 8, 5.2);
    }
    c.restore();
  }

  function drawParticles(c, st) {
    st.fallingDrops.forEach((dr) => {
      if (dr.delay > 0) return;
      c.save(); c.fillStyle = dr.color;
      c.beginPath(); c.moveTo(dr.x, dr.y - 5.5); c.quadraticCurveTo(dr.x + 3.5, dr.y, dr.x, dr.y + 3.5); c.quadraticCurveTo(dr.x - 3.5, dr.y, dr.x, dr.y - 5.5); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.arc(dr.x - 0.8, dr.y, 0.9, 0, Math.PI * 2); c.fill(); c.restore();
    });
    st.fallingSolids.forEach((fs) => {
      const rgb = parseColorToRGB(fs.color);
      const r = fs.r || 2.6;
      if (fs.form === 'powder') {
        // Fine drifting powder micro-grains (NOT round balls!)
        c.fillStyle = rgbaStr(rgb[0], rgb[1], rgb[2], 0.92);
        c.fillRect(fs.x - r * 0.65, fs.y - r * 0.55, r * 1.35, r * 1.15);
        c.fillStyle = rgbaStr(rgb[0] * 1.15, rgb[1] * 1.15, rgb[2] * 1.15, 0.45);
        c.fillRect(fs.x + 1.1, fs.y - 1.4, 0.9, 0.9);
      } else if (fs.form === 'crystals') {
        drawCrystalFacet(c, fs.x, fs.y, r * 0.95, fs.x * 7 + fs.y * 3, rgb);
      } else if (fs.form === 'ribbon') {
        drawRibbonPiece(c, fs.x, fs.y, r * 1.1, fs.x * 5, rgb);
      } else if (fs.form === 'cotton') {
        drawCottonTuft(c, fs.x, fs.y, r * 1.1, fs.x * 3);
      } else if (fs.form === 'tablet') {
        drawTabletPiece(c, fs.x, fs.y, r, rgb);
      } else if (fs.form === 'nail') {
        drawIronNail(c, fs.x, fs.y, 34, 0.12, null, 0);
      } else if (fs.form === 'ice_cube') {
        drawIceCubePiece(c, fs.x, fs.y, r, fs.x * 9);
      } else {
        c.fillStyle = fs.color;
        drawIrregularPoly(c, fs.x, fs.y, r * 1.05, fs.x * 11 + fs.y, 5, 1.1, 0.88);
        c.fill();
      }
    });
    st.sparks.forEach((s) => {
      if (s.containJarUid) return; // Jar-contained sparks are drawn inside drawGasJar's interior glass clip!
      const alpha = Math.max(0, s.life / s.maxLife);
      c.save(); c.globalAlpha = alpha;
      // Outer glowing motion trail
      c.strokeStyle = s.color; c.lineWidth = 3.2; c.lineCap = 'round';
      c.globalAlpha = alpha * 0.36;
      c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * 0.055, s.y - s.vy * 0.055); c.stroke();
      // Sharp bright inner streak
      c.globalAlpha = alpha;
      c.strokeStyle = s.color; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * 0.042, s.y - s.vy * 0.042); c.stroke();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(s.x, s.y, 1.5, 0, Math.PI * 2); c.fill();
      c.restore();
    });
    st.smoke.forEach((sm) => {
      const ratio = Math.max(0, sm.life / sm.maxLife);
      if (sm.isWhiteJet) {
        const a = sm.inTube ? (0.34 + 0.24 * ratio) : (Math.sin(ratio * Math.PI * 0.85) * 0.72);
        const rad = sm.inTube ? sm.r * 1.15 : sm.r * (1.1 + (1 - ratio) * 1.55);
        const sg = c.createRadialGradient(sm.x, sm.y, 1, sm.x, sm.y, rad);
        sg.addColorStop(0, `rgba(255, 255, 255, ${a})`);
        sg.addColorStop(0.45, `rgba(238, 247, 255, ${a * 0.72})`);
        sg.addColorStop(0.8, `rgba(218, 236, 250, ${a * 0.28})`);
        sg.addColorStop(1, 'rgba(218, 236, 250, 0)');
        c.fillStyle = sg; c.beginPath(); c.arc(sm.x, sm.y, rad, 0, Math.PI * 2); c.fill();
      } else {
        const a = ratio * 0.36;
        const sg = c.createRadialGradient(sm.x, sm.y, 1, sm.x, sm.y, sm.r * 1.25);
        sg.addColorStop(0, `rgba(226, 236, 246, ${a})`);
        sg.addColorStop(0.55, `rgba(210, 224, 238, ${a * 0.55})`);
        sg.addColorStop(1, 'rgba(210, 224, 238, 0)');
        c.fillStyle = sg; c.beginPath(); c.arc(sm.x, sm.y, sm.r * 1.25, 0, Math.PI * 2); c.fill();
      }
    });
  }

  // -------------------- 10 NEW KNTT 2.5D APPARATUS RENDERERS --------------------

  function drawPipette(c, p) {
    c.save(); c.translate(p.x, p.y);
    const light = isLightTheme();
    // Volumetric 10 mL glass pipette with center bulb & calibration ring
    c.fillStyle = light ? 'rgba(156, 200, 236, 0.40)' : 'rgba(220,242,255,0.24)';
    c.strokeStyle = glassStrokeCol(0.88); c.lineWidth = light ? 1.5 : 1.25;
    c.beginPath();
    c.moveTo(-2.6, -34); c.lineTo(-2.6, -4);
    c.quadraticCurveTo(-8.2, 8, -2.6, 22);
    c.lineTo(-2.4, 54); c.lineTo(-1.1, 68); c.lineTo(1.1, 68); c.lineTo(2.4, 54);
    c.lineTo(2.6, 22); c.quadraticCurveTo(8.2, 8, 2.6, -4);
    c.lineTo(2.6, -34); c.closePath();
    c.fill(); c.stroke();
    // Calibration mark ("10 mL")
    c.strokeStyle = light ? '#0284c7' : '#38bdf8'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-4, -18); c.lineTo(4, -18); c.stroke();
    if (p.fillLevel > 0.02 && p.chemId) {
      const chem = NS.CHEMICALS && NS.CHEMICALS[p.chemId];
      c.fillStyle = (chem && chem.color) || 'rgba(186,230,253,0.65)';
      c.beginPath();
      const topFill = lerp(60, -18, clamp(p.fillLevel, 0, 1));
      c.rect(-2.0, topFill, 4.0, 64 - topFill);
      if (p.fillLevel > 0.45) { c.ellipse(0, 9, 6.2, 11, 0, 0, Math.PI * 2); }
      c.fill();
    }
    // Red rubber pipette filler bulb at top (-54)
    const sq = (p.bulbSqueeze || 0) * 2.5;
    const bGrad = c.createRadialGradient(-3, -57, 2, 0, -54, 15);
    bGrad.addColorStop(0, '#ef4444'); bGrad.addColorStop(0.65, '#b91c1c'); bGrad.addColorStop(1, '#7f1d1d');
    c.fillStyle = bGrad;
    c.beginPath(); c.ellipse(0, -52, 10.5 - sq, 15.5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#991b1b'; c.fillRect(-4, -39, 8, 6);
    c.restore();
  }

  function drawBurette(c, bur) {
    c.save();
    const standX = bur.x - 36, tubeX = bur.x + 18, topY = bur.y - 294, botTubeY = bur.y - 140;
    const valveY = bur.y - 134, tipY = bur.y - 114;
    drawShadowEllipse(c, bur.x - 6, bur.y + 4, 62, 10, 0.46);

    // Stand base + stainless vertical rod + double burette clamp
    c.fillStyle = '#27303c'; c.strokeStyle = '#64748b'; c.lineWidth = 1.1;
    c.beginPath(); c.roundRect(bur.x - 60, bur.y - 14, 114, 14, 4); c.fill(); c.stroke();
    const rodG = c.createLinearGradient(standX - 3.5, 0, standX + 3.5, 0);
    rodG.addColorStop(0, '#475569'); rodG.addColorStop(0.4, '#f8fafc'); rodG.addColorStop(1, '#334155');
    c.fillStyle = rodG; c.fillRect(standX - 3, topY - 10, 6, bur.y - topY);
    c.fillStyle = '#94a3b8'; c.fillRect(standX + 3, bur.y - 226, tubeX - standX - 6, 5);
    c.fillStyle = '#334155'; c.beginPath(); c.roundRect(standX - 8, bur.y - 232, 16, 16, 3); c.fill();

    // Liquid inside 25 mL Burette (0.00 top -> 25.00 bottom!)
    const fracUsed = clamp((bur.readingMl || 0) / (bur.maxMl || 25), 0, 1);
    const liqTopY = lerp(topY + 14, botTubeY - 8, fracUsed);
    if (fracUsed < 0.995) {
      c.fillStyle = bur.color || 'rgba(186,230,253,0.45)';
      c.fillRect(tubeX - 5.5, liqTopY, 11, botTubeY - liqTopY);
      c.strokeStyle = bur.isKMnO4 ? '#e9d5ff' : '#ffffff'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(tubeX, liqTopY, 5.4, 1.8, 0, 0, Math.PI * 2); c.stroke();
    }

    // Burette glass tube & crisp 0..25 mL graduations
    c.strokeStyle = glassStrokeCol(0.82); c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(tubeX - 6.5, topY); c.lineTo(tubeX - 6.5, botTubeY);
    c.lineTo(tubeX - 2.2, tipY); c.lineTo(tubeX + 2.2, tipY);
    c.lineTo(tubeX + 6.5, botTubeY); c.lineTo(tubeX + 6.5, topY);
    c.stroke();
    c.strokeStyle = glassStrokeCol(0.62); c.fillStyle = glassStrokeCol(0.85); c.lineWidth = 0.85;
    c.font = '600 7.2px monospace'; c.textAlign = 'left'; c.textBaseline = 'middle';
    for (let ml = 0; ml <= 25; ml += 5) {
      const ty = lerp(topY + 14, botTubeY - 8, ml / 25);
      c.beginPath(); c.moveTo(tubeX - 6, ty); c.lineTo(tubeX + 1, ty); c.stroke();
      c.fillText(String(ml), tubeX + 9, ty);
    }

    // Interactive Teflon Stopcock (closed=horizontal, drop=45deg, stream=vertical!)
    c.save(); c.translate(tubeX, valveY);
    c.fillStyle = bur.valveState === 'closed' ? '#ef4444' : (bur.valveState === 'drop' ? '#f59e0b' : '#10b981');
    c.strokeStyle = '#0f172a'; c.lineWidth = 1;
    c.beginPath(); c.arc(0, 0, 5.5, 0, Math.PI * 2); c.fill(); c.stroke();
    const vAng = bur.valveState === 'closed' ? 0 : (bur.valveState === 'drop' ? 0.72 : Math.PI * 0.5);
    c.rotate(vAng);
    c.fillStyle = '#f8fafc'; c.beginPath(); c.roundRect(-14, -2.6, 28, 5.2, 2); c.fill(); c.stroke();
    c.restore();

    // Active continuous stream when valveState === 'stream'
    if (bur.valveState === 'stream' && fracUsed < 0.995) {
      c.strokeStyle = bur.isKMnO4 ? 'rgba(168, 85, 247, 0.88)' : 'rgba(186, 230, 253, 0.82)'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(tubeX, tipY); c.lineTo(tubeX, bur.y - 36); c.stroke();
    }

    // Circular Meniscus Loupe Zoom (concave bottom-read for NaOH vs UPPER-edge reading for dark purple KMnO4!)
    const lx = bur.x + 76, ly = bur.y - 230;
    c.save();
    c.fillStyle = 'rgba(15, 23, 42, 0.92)'; c.strokeStyle = '#38bdf8'; c.lineWidth = 1.8;
    c.beginPath(); c.arc(lx, ly, 31, 0, Math.PI * 2); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.arc(lx, ly, 29, 0, Math.PI * 2); c.clip();
    // Zoomed liquid & meniscus curve
    c.fillStyle = bur.isKMnO4 ? 'rgba(147, 51, 234, 0.92)' : 'rgba(125, 211, 252, 0.45)';
    c.beginPath();
    c.moveTo(lx - 14, ly - 5);
    c.quadraticCurveTo(lx, ly + 4, lx + 14, ly - 5);
    c.lineTo(lx + 14, ly + 30); c.lineTo(lx - 14, ly + 30); c.closePath(); c.fill();
    // Eye-level reading dashed line: upper edge for KMnO4, lower concave trough for colorless NaOH!
    const readLineY = bur.isKMnO4 ? (ly - 5) : (ly + 0.5);
    c.strokeStyle = '#fbbf24'; c.lineWidth = 1.2; c.setLineDash([3, 2]);
    c.beginPath(); c.moveTo(lx - 26, readLineY); c.lineTo(lx + 26, readLineY); c.stroke(); c.setLineDash([]);
    c.restore();
    c.fillStyle = '#34d399'; c.font = '700 10px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(`${(bur.readingMl || 0).toFixed(2)} mL`, lx, ly - 17);
    c.fillStyle = '#cbd5e1'; c.font = '600 7px system-ui, sans-serif';
    c.fillText(bur.isKMnO4 ? 'Đọc mép trên' : 'Đọc đáy lõm', lx, ly + 20);
    c.restore();

    // Refill & Record Trial pills stacked cleanly below the Meniscus Loupe (zero overlap with flask below!)
    c.fillStyle = '#0284c7'; c.beginPath(); c.roundRect(lx - 26, ly + 38, 52, 18, 5); c.fill();
    c.fillStyle = '#fff'; c.font = '700 8px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('Nạp 0.00', lx, ly + 47);
    c.fillStyle = '#0f766e'; c.beginPath(); c.roundRect(lx - 26, ly + 60, 52, 18, 5); c.fill();
    c.fillStyle = '#fff'; c.fillText(`Ghi (${(bur.trials || []).length})`, lx, ly + 69);
    c.restore();
  }

  function drawSepFunnel(c, sf) {
    c.save();
    const standX = sf.x - 42, cx = sf.x + 16;
    const topY = sf.y - 246, bulbY = sf.y - 196, valveY = sf.y - 134, tipY = sf.y - 108;
    const shakeOff = sf.shakeAnim > 0.05 ? Math.sin((NS.Engine.state.time || 0) * 34) * 6 * sf.shakeAnim : 0;
    drawShadowEllipse(c, sf.x - 6, sf.y + 4, 60, 10, 0.46);

    // Retort stand & metal ring holding pear funnel
    c.fillStyle = '#27303c'; c.strokeStyle = '#64748b'; c.lineWidth = 1.1;
    c.beginPath(); c.roundRect(sf.x - 62, sf.y - 14, 114, 14, 4); c.fill(); c.stroke();
    c.fillStyle = '#cbd5e1'; c.fillRect(standX - 3, topY - 8, 6, sf.y - topY);
    c.strokeStyle = '#94a3b8'; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(standX + 3, sf.y - 178); c.lineTo(cx - 24, sf.y - 178); c.stroke();
    c.beginPath(); c.ellipse(cx, sf.y - 178, 25, 5, 0, 0, Math.PI * 2); c.stroke();

    c.save(); c.translate(shakeOff, 0);
    const tracePear = (ins) => {
      const i = ins || 0;
      c.beginPath();
      c.moveTo(cx - 10 + i, topY + 6);
      c.lineTo(cx - 10 + i, topY + 24);
      c.bezierCurveTo(cx - 34 + i, bulbY - 12, cx - 34 + i, bulbY + 18, cx - 5 + i, valveY - 12);
      c.lineTo(cx - 3.5, tipY); c.lineTo(cx + 3.5, tipY);
      c.lineTo(cx + 5 - i, valveY - 12);
      c.bezierCurveTo(cx + 34 - i, bulbY + 18, cx + 34 - i, bulbY - 12, cx + 10 - i, topY + 24);
      c.lineTo(cx + 10 - i, topY + 6);
      c.closePath();
    };
    c.save(); tracePear(2); c.clip();
    const totalV = (sf.lowerVol || 0) + (sf.upperVol || 0);
    if (totalV > 1) {
      const maxH = 84;
      const lowH = maxH * clamp((sf.lowerVol || 0) / 100, 0, 0.85);
      const upH = maxH * clamp((sf.upperVol || 0) / 100, 0, 0.85);
      const botL = valveY - 12;
      if ((sf.emulsion || 0) > 0.15) {
        c.fillStyle = 'rgba(251, 146, 60, 0.78)';
        c.fillRect(cx - 36, botL - lowH - upH, 72, lowH + upH + 2);
      } else {
        if (lowH > 1) {
          c.fillStyle = rgbaStr(sf.lowerRGBA[0], sf.lowerRGBA[1], sf.lowerRGBA[2], sf.lowerRGBA[3]);
          c.fillRect(cx - 36, botL - lowH, 72, lowH + 2);
        }
        if (upH > 1) {
          c.fillStyle = rgbaStr(sf.upperRGBA[0], sf.upperRGBA[1], sf.upperRGBA[2], sf.upperRGBA[3]);
          c.fillRect(cx - 36, botL - lowH - upH, 72, upH + 2);
          c.strokeStyle = 'rgba(255,255,255,0.92)'; c.lineWidth = 1.4;
          c.beginPath(); c.moveTo(cx - 32, botL - lowH); c.lineTo(cx + 32, botL - lowH); c.stroke();
        }
      }
    }
    c.restore();

    // Glass stopper (when seated, draw BEFORE front glass neck wall & rim so outer glass rim stays clearly visible!)
    const stX = sf.stoppered ? cx : (cx + 28), stY = sf.stoppered ? (topY + 3) : (topY - 6);
    if (sf.stoppered) {
      c.fillStyle = isLightTheme() ? 'rgba(182, 210, 238, 0.90)' : 'rgba(226, 242, 255, 0.86)';
      c.strokeStyle = glassStrokeCol(0.86); c.lineWidth = 1.1;
      c.beginPath(); c.roundRect(stX - 8, stY - 7, 16, 12, 3); c.fill(); c.stroke();
    }

    // Glass pear funnel wall
    c.fillStyle = createGlassBodyGrad(c, cx - 34, cx + 34); tracePear(0); c.fill();
    c.strokeStyle = glassStrokeCol(0.88); c.lineWidth = 1.65; tracePear(0); c.stroke();
    // Front mouth rim over seated stopper
    c.strokeStyle = glassStrokeCol(0.94); c.lineWidth = 1.45;
    c.beginPath(); c.ellipse(cx, topY + 6, 10.8, 2.2, 0, 0, Math.PI); c.stroke();

    if (!sf.stoppered) {
      c.fillStyle = isLightTheme() ? 'rgba(182, 210, 238, 0.90)' : 'rgba(226, 242, 255, 0.86)';
      c.strokeStyle = glassStrokeCol(0.86); c.lineWidth = 1.1;
      c.beginPath(); c.roundRect(stX - 9, stY - 7, 18, 12, 3); c.fill(); c.stroke();
    }

    // Teflon Stopcock
    c.save(); c.translate(cx, valveY);
    c.fillStyle = sf.valveOpen ? '#10b981' : '#ef4444'; c.strokeStyle = '#0f172a'; c.lineWidth = 1;
    c.beginPath(); c.arc(0, 0, 5.5, 0, Math.PI * 2); c.fill(); c.stroke();
    c.rotate(sf.valveOpen ? Math.PI * 0.5 : 0);
    c.fillStyle = '#f8fafc'; c.beginPath(); c.roundRect(-13, -2.5, 26, 5, 2); c.fill(); c.stroke();
    c.restore();

    if (sf.valveOpen && sf.streamColor) {
      c.strokeStyle = sf.streamColor; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(cx, tipY); c.lineTo(cx, sf.y - 36); c.stroke();
    }
    c.restore();

    // Interactive Shake & Vent buttons stacked beside the upper pear bulb (zero overlap with flasks below!)
    c.fillStyle = '#0284c7'; c.beginPath(); c.roundRect(sf.x + 58, sf.y - 222, 48, 19, 5); c.fill();
    c.fillStyle = '#fff'; c.font = '700 8px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('Lắc đều', sf.x + 82, sf.y - 212.5);
    c.fillStyle = sf.vented ? '#0f766e' : '#d97706'; c.beginPath(); c.roundRect(sf.x + 58, sf.y - 198, 48, 19, 5); c.fill();
    c.fillStyle = '#fff'; c.fillText('Xả khí', sf.x + 82, sf.y - 188.5);
    c.restore();
  }

  function drawTripod(c, tr) {
    c.save();
    const topY = tr.y - tr.h;
    drawShadowEllipse(c, tr.x, tr.y + 4, 54, 9, 0.44);
    // 3 Forged black steel legs splayed cleanly to bench floor
    c.strokeStyle = '#334155'; c.lineWidth = 5.2; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(tr.x - 36, topY + 6); c.lineTo(tr.x - 48, tr.y);
    c.moveTo(tr.x + 36, topY + 6); c.lineTo(tr.x + 48, tr.y);
    c.moveTo(tr.x, topY + 8); c.lineTo(tr.x, tr.y - 6);
    c.stroke();
    // Upper cast-iron ring
    c.strokeStyle = '#1e293b'; c.lineWidth = 5.5;
    c.beginPath(); c.ellipse(tr.x, topY + 5, 44, 8.5, 0, 0, Math.PI * 2); c.stroke();
    // Square woven wire gauze with ceramic asbestos-free center disc!
    c.fillStyle = 'rgba(148, 163, 184, 0.45)'; c.strokeStyle = '#64748b'; c.lineWidth = 1.2;
    c.beginPath(); c.ellipse(tr.x, topY + 2, 48, 9.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    // Ceramic center glow when spirit lamp heats from underneath!
    const gl = clamp(tr.gauzeGlow || 0, 0, 1);
    c.fillStyle = gl > 0.08 ? `rgba(251, 146, 60, ${0.42 + gl * 0.55})` : '#e2e8f0';
    c.beginPath(); c.ellipse(tr.x, topY + 2, 22, 4.5, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawCalorimeter(c, cal) {
    c.save();
    const hw = cal.w * 0.5, top = cal.y - cal.h;
    drawShadowEllipse(c, cal.x, cal.y + 4, hw + 6, 8, 0.44);
    // White double-wall insulated foam calorimeter cup
    const fg = c.createLinearGradient(cal.x - hw, 0, cal.x + hw, 0);
    fg.addColorStop(0, '#cbd5e1'); fg.addColorStop(0.35, '#ffffff'); fg.addColorStop(0.8, '#e2e8f0'); fg.addColorStop(1, '#94a3b8');
    c.fillStyle = fg; c.strokeStyle = '#94a3b8'; c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(cal.x - hw, top + 12); c.lineTo(cal.x - hw + 8, cal.y - 6);
    c.quadraticCurveTo(cal.x - hw + 9, cal.y, cal.x - hw + 16, cal.y);
    c.lineTo(cal.x + hw - 16, cal.y);
    c.quadraticCurveTo(cal.x + hw - 9, cal.y, cal.x + hw - 8, cal.y - 6);
    c.lineTo(cal.x + hw, top + 12); c.closePath(); c.fill(); c.stroke();
    // Insulated lid with probe port
    c.fillStyle = '#475569'; c.beginPath(); c.ellipse(cal.x, top + 12, hw + 2, 7.5, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.2; c.stroke();
    // High-precision 0.1°C red-column thermometer inserted through lid
    c.strokeStyle = 'rgba(232,244,255,0.88)'; c.lineWidth = 4.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(cal.x, top - 44); c.lineTo(cal.x, top + 14); c.stroke();
    const frac = clamp((cal.temp - 5) / 60, 0.05, 1);
    c.strokeStyle = cal.temp < 23 ? '#38bdf8' : '#ef4444'; c.lineWidth = 2.0;
    c.beginPath(); c.moveTo(cal.x, top + 12); c.lineTo(cal.x, lerp(top + 8, top - 38, frac)); c.stroke();
    // Large live °C & ΔT readout badge
    const dT = (cal.temp || 25) - (cal.initTemp || 25);
    c.fillStyle = 'rgba(10, 22, 36, 0.92)'; c.strokeStyle = Math.abs(dT) > 0.5 ? (dT > 0 ? '#f97316' : '#38bdf8') : '#64748b'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(cal.x - 36, cal.y - 62, 72, 34, 6); c.fill(); c.stroke();
    c.fillStyle = dT > 0.5 ? '#fb923c' : (dT < -0.5 ? '#7dd3fc' : '#34d399');
    c.font = '700 11.5px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(`${(cal.temp || 25).toFixed(1)}°C`, cal.x, cal.y - 51);
    c.fillStyle = '#cbd5e1'; c.font = '600 8.5px monospace';
    c.fillText(`ΔT ${dT >= 0 ? '+' : ''}${dT.toFixed(1)}°C`, cal.x, cal.y - 36);
    c.restore();
  }

  function drawStopwatch(c, sw) {
    c.save();
    const left = sw.x - sw.w * 0.5, top = sw.y - sw.h;
    drawShadowEllipse(c, sw.x, sw.y + 3, sw.w * 0.5, 6, 0.42);
    c.fillStyle = '#1e293b'; c.strokeStyle = '#64748b'; c.lineWidth = 1.5;
    c.beginPath(); c.roundRect(left, top, sw.w, sw.h, 10); c.fill(); c.stroke();
    // Digital LCD display
    c.fillStyle = '#07111e'; c.beginPath(); c.roundRect(left + 8, top + 8, sw.w - 16, 32, 5); c.fill();
    c.fillStyle = sw.running ? '#34d399' : '#e2e8f0'; c.font = '700 15px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(`${(sw.elapsed || 0).toFixed(1)} s`, sw.x, top + 24);
    // Start/Stop, Lap, Reset buttons
    c.fillStyle = sw.running ? '#ef4444' : '#10b981';
    c.beginPath(); c.roundRect(sw.x - 46, sw.y - 26, 32, 19, 5); c.fill();
    c.fillStyle = '#fff'; c.font = '700 7.8px system-ui, sans-serif'; c.fillText(sw.running ? 'DỪNG' : 'BẤM', sw.x - 30, sw.y - 16.5);
    c.fillStyle = '#0284c7'; c.beginPath(); c.roundRect(sw.x - 12, sw.y - 26, 24, 19, 5); c.fill();
    c.fillStyle = '#fff'; c.fillText('LAP', sw.x, sw.y - 16.5);
    c.fillStyle = '#475569'; c.beginPath(); c.roundRect(sw.x + 14, sw.y - 26, 32, 19, 5); c.fill();
    c.fillStyle = '#fff'; c.fillText('RESET', sw.x + 30, sw.y - 16.5);
    // Last lap preview pill above stopwatch
    if (sw.laps && sw.laps.length) {
      const last = sw.laps[sw.laps.length - 1];
      c.fillStyle = 'rgba(15,23,42,0.88)'; c.beginPath(); c.roundRect(sw.x - 34, top - 18, 68, 15, 4); c.fill();
      c.fillStyle = '#fbbf24'; c.font = '700 8px monospace'; c.fillText(`Lap${sw.laps.length}: ${last.toFixed(1)}s`, sw.x, top - 10.5);
    }
    c.restore();
  }

  function drawButaneLighter(c, bl) {
    c.save();
    drawShadowEllipse(c, bl.x, bl.y + 3, 42, 5, 0.36);
    // Translucent plastic body showing liquid butane gas reservoir
    c.fillStyle = 'rgba(239, 68, 68, 0.85)'; c.strokeStyle = '#991b1b'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(bl.x - 44, bl.y - 24, 52, 22, 6); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(bl.x - 38, bl.y - 16, 40, 10);
    // Clickable igniter trigger
    c.fillStyle = bl.isLit ? '#fbbf24' : '#334155'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(bl.x - 4, bl.y - 28, 20, 18, 4); c.fill(); c.stroke();
    // Long stainless steel gas lighter nozzle pointing right
    c.fillStyle = '#cbd5e1'; c.strokeStyle = '#475569'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(bl.x + 14, bl.y - 20, 32, 7, 2); c.fill(); c.stroke();
    if (bl.isLit) {
      const fx = bl.x + 48, fy = bl.y - 18;
      const sway = Math.sin(bl.flamePhase || 0) * 2.5;
      const fg = c.createRadialGradient(fx + sway, fy - 16, 2, fx + sway, fy - 16, 30);
      fg.addColorStop(0, 'rgba(254,249,195,0.98)'); fg.addColorStop(0.5, 'rgba(251,146,60,0.68)'); fg.addColorStop(1, 'rgba(249,115,22,0)');
      c.fillStyle = fg; c.beginPath(); c.arc(fx + sway, fy - 16, 30, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f59e0b';
      c.beginPath(); c.moveTo(fx - 5, fy); c.quadraticCurveTo(fx - 7, fy - 16, fx + sway, fy - 34); c.quadraticCurveTo(fx + 7, fy - 16, fx + 5, fy); c.closePath(); c.fill();
      c.fillStyle = '#38bdf8';
      c.beginPath(); c.moveTo(fx - 2.5, fy); c.quadraticCurveTo(fx, fy - 10, fx + 2.5, fy); c.closePath(); c.fill();
    }
    c.restore();
  }

  function drawUVLamp(c, uv) {
    c.save();
    const left = uv.x - uv.w * 0.5, top = uv.y - uv.h;
    drawShadowEllipse(c, uv.x, uv.y + 4, uv.w * 0.5, 6, 0.36);
    if (uv.uvOn) {
      // Translucent ultraviolet beam cone shining downward onto reaction tube/flask!
      const cone = c.createLinearGradient(0, uv.y, 0, uv.y + 185);
      cone.addColorStop(0, 'rgba(167, 139, 250, 0.44)');
      cone.addColorStop(0.6, 'rgba(139, 92, 246, 0.22)');
      cone.addColorStop(1, 'rgba(139, 92, 246, 0)');
      c.fillStyle = cone;
      c.beginPath();
      c.moveTo(left + 12, uv.y); c.lineTo(left + uv.w - 12, uv.y);
      c.lineTo(uv.x + 88, uv.y + 185); c.lineTo(uv.x - 88, uv.y + 185);
      c.closePath(); c.fill();
    }
    c.fillStyle = '#1e293b'; c.strokeStyle = uv.uvOn ? '#a78bfa' : '#64748b'; c.lineWidth = 1.6;
    c.beginPath(); c.roundRect(left, top, uv.w, uv.h, 8); c.fill(); c.stroke();
    // UV quartz tube glowing violet
    c.fillStyle = uv.uvOn ? '#c4b5fd' : '#475569';
    c.beginPath(); c.roundRect(left + 10, uv.y - 12, uv.w - 20, 8, 4); c.fill();
    c.fillStyle = '#e2e8f0'; c.font = '700 9.5px system-ui, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText('ĐÈN UV 365nm', left + 10, top + 16);
    // Toggle switch
    c.fillStyle = uv.uvOn ? '#8b5cf6' : '#475569';
    c.beginPath(); c.roundRect(uv.x + 18, top + 8, 32, 18, 5); c.fill();
    c.fillStyle = '#fff'; c.font = '700 8.5px system-ui, sans-serif'; c.textAlign = 'center';
    c.fillText(uv.uvOn ? 'ON' : 'OFF', uv.x + 34, top + 17);
    c.restore();
  }

  function drawAccessory(c, ac) {
    c.save();
    if (ac.type === 'filter_paper') {
      drawShadowEllipse(c, ac.x, ac.y + 2, 42, 6, 0.34);
      c.fillStyle = '#f8fafc'; c.strokeStyle = isLightTheme() ? '#64748b' : '#cbd5e1'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(ac.x, ac.y - 6, 39, 10.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      for (let s = 0; s < Math.min(4, ac.oilSpots || 0); s++) {
        c.fillStyle = 'rgba(217, 179, 114, 0.42)';
        c.beginPath(); c.ellipse(ac.x - 14 + s * 9, ac.y - 6, 6, 3.2, 0, 0, Math.PI * 2); c.fill();
      }
      c.fillStyle = '#475569'; c.font = '600 7.5px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText('Giấy thấm', ac.x, ac.y - 4);
    } else if (ac.type === 'cobalt_glass') {
      c.fillStyle = 'rgba(30, 64, 175, 0.56)'; c.strokeStyle = '#93c5fd'; c.lineWidth = 2.0;
      c.beginPath(); c.roundRect(ac.x - 27, ac.y - 66, 54, 66, 4); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.20)'; c.fillRect(ac.x - 22, ac.y - 60, 10, 54);
      c.fillStyle = '#e0f2fe'; c.font = '700 8px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText('Kính Coban', ac.x, ac.y - 8);
    } else if (ac.type === 'wash_bottle') {
      const light = isLightTheme();
      drawShadowEllipse(c, ac.x, ac.y + 3, 28, 6, 0.42);
      c.fillStyle = light ? 'rgba(204, 228, 248, 0.85)' : 'rgba(226, 240, 252, 0.72)'; c.strokeStyle = glassStrokeCol(0.85); c.lineWidth = light ? 1.55 : 1.3;
      c.beginPath(); c.roundRect(ac.x - 22, ac.y - 76, 44, 76, 8); c.fill(); c.stroke();
      c.fillStyle = 'rgba(56, 162, 232, 0.42)'; c.fillRect(ac.x - 19, ac.y - 52, 38, 48);
      c.fillStyle = '#0284c7'; c.beginPath(); c.roundRect(ac.x - 13, ac.y - 90, 26, 14, 3); c.fill();
      // Curved squeeze delivery spout
      if (light) {
        c.strokeStyle = 'rgba(24, 58, 98, 0.72)'; c.lineWidth = 4.6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(ac.x, ac.y - 90); c.lineTo(ac.x, ac.y - 104); c.quadraticCurveTo(ac.x + 2, ac.y - 112, ac.x + 24, ac.y - 100); c.stroke();
      }
      c.strokeStyle = '#f1f5f9'; c.lineWidth = 2.8; c.lineCap = 'round';
      c.beginPath(); c.moveTo(ac.x, ac.y - 90); c.lineTo(ac.x, ac.y - 104); c.quadraticCurveTo(ac.x + 2, ac.y - 112, ac.x + 24, ac.y - 100); c.stroke();
      c.fillStyle = '#0f172a'; c.font = '700 8px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText('H₂O cất', ac.x, ac.y - 26);
    } else if (ac.type === 'ph_chart') {
      drawShadowEllipse(c, ac.x, ac.y + 3, 80, 6, 0.36);
      c.fillStyle = '#f8fafc'; c.strokeStyle = '#64748b'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(ac.x - 79, ac.y - 52, 158, 52, 6); c.fill(); c.stroke();
      c.fillStyle = '#0f172a'; c.font = '700 8.5px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText('Thang chuẩn pH (1 – 14)', ac.x, ac.y - 40);
      const sw = 144 / 14;
      for (let p = 1; p <= 14; p++) {
        c.fillStyle = NS.Engine.universalPHColor ? NS.Engine.universalPHColor(p) : '#22c55e';
        c.fillRect(ac.x - 72 + (p - 1) * sw, ac.y - 31, sw - 0.6, 17);
        c.fillStyle = '#0f172a'; c.font = '700 6.5px monospace';
        c.fillText(String(p), ac.x - 72 + (p - 0.5) * sw, ac.y - 7);
      }
    } else if (ac.type === 'thermometer') {
      const top = ac.y - 132;
      const light = isLightTheme();
      if (light) {
        c.strokeStyle = 'rgba(24, 58, 98, 0.72)'; c.lineWidth = 7.0; c.lineCap = 'round';
        c.beginPath(); c.moveTo(ac.x, top + 8); c.lineTo(ac.x, ac.y - 6); c.stroke();
      }
      c.strokeStyle = light ? 'rgba(241,248,255,0.96)' : 'rgba(232,244,255,0.88)'; c.lineWidth = 5.4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(ac.x, top + 8); c.lineTo(ac.x, ac.y - 6); c.stroke();
      const frac = clamp(((ac.readingTemp || 25) + 10) / 120, 0.06, 1);
      c.strokeStyle = '#ef4444'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(ac.x, ac.y - 6); c.lineTo(ac.x, lerp(ac.y - 14, top + 14, frac)); c.stroke();
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(ac.x, ac.y - 4, 4.4, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(10, 22, 36, 0.90)'; c.strokeStyle = '#38bdf8'; c.lineWidth = 1;
      c.beginPath(); c.roundRect(ac.x - 24, top - 16, 48, 17, 5); c.fill(); c.stroke();
      c.fillStyle = (ac.readingTemp || 25) >= 99 ? '#fca5a5' : ((ac.readingTemp || 25) <= 2 ? '#7dd3fc' : '#34d399');
      c.font = '700 9px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(`${(ac.readingTemp || 25).toFixed(1)}°C`, ac.x, top - 7.5);
    } else if (ac.type === 'glass_funnel') {
      // Photorealistic 60° Conical Borosilicate Glass Funnel (Phễu thủy tinh rót H2O vào phễu chiết!)
      const light = isLightTheme();
      const topY = ac.y - 54;
      const coneBotY = ac.y - 24;
      const stemBotY = ac.y - 2;
      const rimHW = 21;
      const stemHW = 3.2;
      if (!ac.seatedOnRigUid) drawShadowEllipse(c, ac.x, ac.y + 2, 18, 4.5, light ? 0.20 : 0.38);

      // Liquid sheet flowing inside funnel when pouring water from beaker
      if ((ac.pourFlowAlpha || 0) > 0.04) {
        const a = clamp(ac.pourFlowAlpha, 0, 1);
        c.fillStyle = light ? `rgba(56, 152, 232, ${0.38 * a})` : `rgba(125, 211, 252, ${0.42 * a})`;
        c.beginPath();
        c.moveTo(ac.x - rimHW + 4, topY + 6);
        c.lineTo(ac.x - stemHW + 0.6, coneBotY);
        c.lineTo(ac.x - stemHW + 0.6, stemBotY);
        c.lineTo(ac.x + stemHW - 0.6, stemBotY + 3);
        c.lineTo(ac.x + stemHW - 0.6, coneBotY);
        c.lineTo(ac.x + rimHW - 4, topY + 6);
        c.closePath();
        c.fill();
        // Glistening stream descending out of funnel stem into separatory funnel!
        if (ac.seatedOnRigUid) {
          c.strokeStyle = light ? `rgba(56, 152, 232, ${0.72 * a})` : `rgba(186, 230, 253, ${0.78 * a})`;
          c.lineWidth = 2.6;
          c.beginPath(); c.moveTo(ac.x, stemBotY); c.lineTo(ac.x, stemBotY + 26); c.stroke();
        }
      }

      // Borosilicate glass cone & diagonal-beveled stem fill
      c.fillStyle = createGlassBodyGrad(c, ac.x - rimHW, ac.x + rimHW);
      c.beginPath();
      c.moveTo(ac.x - rimHW, topY);
      c.lineTo(ac.x - stemHW, coneBotY);
      c.lineTo(ac.x - stemHW, stemBotY);
      c.lineTo(ac.x + stemHW, stemBotY + 3.5);
      c.lineTo(ac.x + stemHW, coneBotY);
      c.lineTo(ac.x + rimHW, topY);
      c.ellipse(ac.x, topY, rimHW, 4.2, 0, 0, Math.PI, true);
      c.fill();

      // Crisp outer borosilicate glass walls
      c.strokeStyle = glassStrokeCol(0.90);
      c.lineWidth = light ? 1.55 : 1.45;
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(ac.x - rimHW, topY);
      c.lineTo(ac.x - stemHW, coneBotY);
      c.lineTo(ac.x - stemHW, stemBotY);
      c.lineTo(ac.x + stemHW, stemBotY + 3.5);
      c.lineTo(ac.x + stemHW, coneBotY);
      c.lineTo(ac.x + rimHW, topY);
      c.stroke();

      // Back & front rolled glass mouth ellipse
      c.strokeStyle = glassStrokeCol(0.50); c.lineWidth = 1.1;
      c.beginPath(); c.ellipse(ac.x, topY, rimHW + 0.8, 4.2, 0, Math.PI, Math.PI * 2); c.stroke();
      c.strokeStyle = glassStrokeCol(0.96); c.lineWidth = 1.5;
      c.beginPath(); c.ellipse(ac.x, topY, rimHW + 0.8, 4.2, 0, 0, Math.PI); c.stroke();

      // Specular glass reflection streak along left cone wall
      c.strokeStyle = light ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.52)';
      c.lineWidth = 2.0;
      c.beginPath(); c.moveTo(ac.x - rimHW + 5, topY + 6); c.lineTo(ac.x - stemHW - 1.5, coneBotY - 2); c.stroke();
      c.strokeStyle = light ? 'rgba(255,255,255,0.65)' : 'rgba(255,255,255,0.40)';
      c.lineWidth = 1.0;
      c.beginPath(); c.moveTo(ac.x - 1.0, coneBotY + 2); c.lineTo(ac.x - 1.0, stemBotY - 2); c.stroke();
    }
    c.restore();
  }

  NS.Renderer25D = {
    init, syncCanvasSize, screenToWorld, worldToScreen, render, hitTest,
    hitTestMatchstick, hitTestDropperBulb, hitTestInteractiveControls, hitTestToolItem, hitTestDeliveryTube,
    hitTestBottleCap, hitTestLampCap, hitTestBottle, hitTestSpiritLamp, hitTestMatchbox,
    hitTestIronStandTilt, hitTestIronStandClamp, hitTestVessel, hitTestNewApparatus, hitTestTubeRack, hitTestIronStandBody, hitTestWaterBath
  };
})(window);
