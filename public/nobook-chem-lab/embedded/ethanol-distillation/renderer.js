/* ==========================================================================
   Chưng cất ethanol 2.5D — Photorealistic 2.5D Canvas Renderer (v3)
   Upgrades:
   - True 2.5D split-pass Erlenmeyer mouth/body so the curved glass outlet
     tube clearly plunges INSIDE the Erlenmeyer flask (behind front glass & lip)
   - Scientifically accurate COLORLESS & TRANSPARENT ethanol vapor and
     condensed distillate droplets / receiver liquid
   - Realistic nucleation boiling from pumice stones + undulating meniscus &
     bursting surface capillary bubbles
   - High-contrast studio slate background + bright pearl-white/amber ribbed
     bottle cap (visibly resting on bench when detached) + terracotta stopper
   - Mouth-pivoted bottle tilting: tilts at flask mouth (-78°) and tips bottom
     UPWARD (-106°) to pour without ever snapping upright on its own
   ========================================================================== */
(function (global) {
  'use strict';

  const WORLD_W = 820;
  const WORLD_H = 430;
  const FLOOR_Y = 386;
  const FLASK_R = 44;
  const HP_HEIGHT = 44;

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // -------------------- GEOMETRY ANCHOR COMPUTATIONS --------------------

  function getGeometry(st) {
    const it = st.items;
    const s1BotY = (it.stand1 && typeof it.stand1.y === 'number') ? it.stand1.y : FLOOR_Y;
    const s2BotY = (it.stand2 && typeof it.stand2.y === 'number') ? it.stand2.y : FLOOR_Y;

    // Stand 1 jaw position (clamps flask neck; elevated default so outlet enters Erlenmeyer from ABOVE!)
    const s1JawX = it.stand1.x - 66;
    const s1JawY = s1BotY - (FLOOR_Y - it.stand1.clampY);

    // Lab Jack & Hotplate vertical anchors
    const ljBotY = (it.labjack && typeof it.labjack.y === 'number') ? it.labjack.y : FLOOR_Y;
    const ljLift = (it.labjack && typeof it.labjack.liftH === 'number') ? it.labjack.liftH : 72;
    const ljTopY = ljBotY - ljLift;
    const ljKnob = { x: (it.labjack ? it.labjack.x : 180) + 66, y: ljBotY - ljLift * 0.5 };

    const hpOnJack = !!(it.hotplate.onJack && it.labjack && it.labjack.onBench);
    const hpX = hpOnJack ? it.labjack.x : it.hotplate.x;
    const hpBotY = hpOnJack ? ljTopY : ((typeof it.hotplate.y === 'number') ? it.hotplate.y : FLOOR_Y);
    const hpTopY = hpBotY - HP_HEIGHT;

    // Flask center & anchors (sleek 250 mL blown bulb R = 44)
    const fx = (it.flask.clamped && it.stand1.onBench) ? s1JawX : it.flask.x;
    const fy = (it.flask.clamped && it.stand1.onBench) ? (s1JawY + 68) : it.flask.y;
    const flaskMouth = { x: fx, y: fy - 104 };
    const flaskSideBase = { x: fx + 10.5, y: fy - 76 };
    const flaskSideTip = { x: fx + 74, y: fy - 48 }; // ~23.2 deg (0.405 rad) down-right

    // Stand 2 jaw position
    const s2JawX = it.stand2.x - 38;
    const s2JawY = s2BotY - (FLOOR_Y - it.stand2.clampY);

    // Condenser center & angle (0.405 rad matching flask side-arm; +25% longer: cHalfLen = 120!)
    const cAng = 0.405;
    const cosA = Math.cos(cAng), sinA = Math.sin(cAng);
    const cHalfLen = 120;
    let cx = it.condenser.x, cy = it.condenser.y;
    if (it.condenser.joinedFlask && it.flask.onBench) {
      cx = flaskSideTip.x + cosA * (cHalfLen - 6);
      cy = flaskSideTip.y + sinA * (cHalfLen - 6);
    } else if (it.condenser.clamped && it.stand2.onBench) {
      cx = s2JawX - cosA * 30;
      cy = s2JawY - sinA * 30;
    }

    const condInlet = { x: cx - cosA * cHalfLen, y: cy - sinA * cHalfLen };
    const condOutlet = { x: cx + cosA * cHalfLen, y: cy + sinA * cHalfLen };

    // Ribbed glass water barbs flush on outer jacket wall (jacketR = 14.3)
    const perpX = -sinA, perpY = cosA;
    const portLow = {
      baseX: cx + cosA * 67.5 + perpX * 14.1,
      baseY: cy + sinA * 67.5 + perpY * 14.1,
      tipX: cx + cosA * 70 + perpX * 28.0,
      tipY: cy + sinA * 70 + perpY * 28.0,
      dirX: perpX,
      dirY: perpY
    };
    const portHigh = {
      baseX: cx - cosA * 67.5 - perpX * 14.1,
      baseY: cy - sinA * 67.5 - perpY * 14.1,
      tipX: cx - cosA * 70 - perpX * 28.0,
      tipY: cy - sinA * 70 - perpY * 28.0,
      dirX: -perpX,
      dirY: -perpY
    };

    // Erlenmeyer vertical anchor
    const erlBotY = ((typeof it.erlenmeyer.y === 'number') ? it.erlenmeyer.y : FLOOR_Y) - 2;
    const erlTopY = erlBotY - 96; // default 288

    // Curved glass takeoff adapter (outlet tube):
    let outInX = it.outlet.x - 17, outInY = it.outlet.y - 24;
    if (it.outlet.joinedCondenser && it.condenser.onBench) {
      outInX = condOutlet.x - cosA * 5;
      outInY = condOutlet.y - sinA * 5;
    }
    const outStemX = outInX + 33.5;
    const outBendY = outInY + 14;
    const outTip = { x: outStemX, y: outInY + 48 }; // plunges ~24px INSIDE Erlenmeyer neck!

    // Basin & Submersible Pump
    const basinW = 140, basinH = 96;
    const basinBotY = (typeof it.basin.y === 'number') ? it.basin.y : FLOOR_Y;
    const basinTopY = basinBotY - basinH;
    const basinWaterY = basinBotY - basinH * 0.74;

    const pumpInBasin = !!(it.pump.inBasin && it.basin.onBench);
    const pumpX = pumpInBasin ? (it.basin.x - 20) : it.pump.x;
    const pumpY = pumpInBasin ? (basinBotY - 24) : it.pump.y;

    const pumpNozzleAng = -2.24;
    const pumpBarbBase = { x: pumpX - 6, y: pumpY - 14 };
    const pumpBarb = {
      x: pumpBarbBase.x + Math.cos(pumpNozzleAng) * 16,
      y: pumpBarbBase.y + Math.sin(pumpNozzleAng) * 16,
      ang: pumpNozzleAng,
      dirX: Math.cos(pumpNozzleAng),
      dirY: Math.sin(pumpNozzleAng)
    };

    const basinReturn = {
      x: it.basin.x + 34,
      y: basinBotY - 22,
      rimX: it.basin.x + 24,
      rimY: basinTopY - 6
    };

    const hpKnob = { x: hpX + 41, y: hpBotY - 20 };
    const hpSwitch = { x: hpX + 2, y: hpBotY - 20 };

    // Tilted bottle mouth-pivot geometry when poised at flask mouth!
    const b = it.bottle;
    const tiltExtra = (b && typeof b.tiltExtra === 'number') ? b.tiltExtra : 0;
    const bottleTiltAng = -1.34 - tiltExtra * 0.52; // -77 deg idle -> -107 deg (bottom lifted UP!) when pouring
    const bottlePivot = { x: flaskMouth.x + 7, y: flaskMouth.y - 5 };
    // Local point (0, yLocal) after translate(pivot) -> rotate(ang) -> translate(0, 34):
    // worldX = pivot.x - (yLocal + 34)*sin(ang), worldY = pivot.y + (yLocal + 34)*cos(ang)
    const toBottleWorld = (lx, ly) => {
      const ca = Math.cos(bottleTiltAng), sa = Math.sin(bottleTiltAng);
      const ry = ly + 34;
      return {
        x: bottlePivot.x + lx * ca - ry * sa,
        y: bottlePivot.y + lx * sa + ry * ca
      };
    };
    const bottleTiltedCenter = toBottleWorld(0, 2);
    const bottleTiltedBottom = toBottleWorld(0, 36); // Đáy lọ!

    // Detached bottle cap coordinates on bench
    const capX = (b && typeof b.capX === 'number') ? b.capX : ((b ? b.x : 76) + 38);
    const capY = (b && typeof b.capY === 'number') ? b.capY : (FLOOR_Y - 5);

    return {
      s1BotY, s2BotY, s1JawX, s1JawY,
      ljBotY, ljLift, ljTopY, ljKnob,
      hpOnJack, hpX, hpBotY, hpTopY, hpKnob, hpSwitch,
      fx, fy, flaskR: FLASK_R, flaskMouth, flaskSideBase, flaskSideTip,
      s2JawX, s2JawY, cx, cy, cAng, cosA, sinA, cHalfLen,
      condInlet, condOutlet, portLow, portHigh,
      outInX, outInY, outStemX, outBendY, outTip,
      erlBotY, erlTopY,
      basinW, basinH, basinBotY, basinTopY, basinWaterY,
      pumpInBasin, pumpX, pumpY, pumpBarbBase, pumpBarb, basinReturn,
      bottlePivot, bottleTiltAng, bottleTiltedCenter, bottleTiltedBottom, toBottleWorld,
      capX, capY
    };
  }

  // -------------------- MULTI-BEND UNDULATING SILICONE HOSE SPLINES --------------------

  function evalCubicPt(p0, p1, p2, p3, t) {
    const mt = 1 - t;
    const c0 = mt * mt * mt;
    const c1 = 3 * mt * mt * t;
    const c2 = 3 * mt * t * t;
    const c3 = t * t * t;
    return {
      x: c0 * p0.x + c1 * p1.x + c2 * p2.x + c3 * p3.x,
      y: c0 * p0.y + c1 * p1.y + c2 * p2.y + c3 * p3.y
    };
  }

  function sampleCubicSegments(segs, samplesPerSeg) {
    const pts = [];
    for (let s = 0; s < segs.length; s++) {
      const [p0, p1, p2, p3] = segs[s];
      const startI = s === 0 ? 0 : 1;
      for (let i = startI; i <= samplesPerSeg; i++) {
        pts.push(evalCubicPt(p0, p1, p2, p3, i / samplesPerSeg));
      }
    }
    return pts;
  }

  function sampleHosePoints(st, g, which) {
    const it = st.items;
    if (which === 'hoseLow') {
      if (it.hoseLow.attached && it.pump.onBench && it.condenser.onBench) {
        const p0 = { x: g.pumpBarb.x, y: g.pumpBarb.y };
        const pEnd = { x: g.portLow.tipX, y: g.portLow.tipY };
        const crestX = g.pumpInBasin ? (it.basin.x - g.basinW * 0.5 - 12) : lerp(p0.x, pEnd.x, 0.26);
        const crestY = g.pumpInBasin ? Math.min(p0.y - 26, g.basinTopY - 10) : (Math.min(p0.y, pEnd.y) - 18);
        const bellyX = it.erlenmeyer.onBench ? (it.erlenmeyer.x + 6) : lerp(crestX, pEnd.x, 0.55);
        const bellyY = it.erlenmeyer.onBench ? clamp(g.erlBotY - 26, 260, FLOOR_Y - 12) : (Math.max(p0.y, pEnd.y) + 34);

        const seg1 = [
          p0,
          { x: p0.x + g.pumpBarb.dirX * 30, y: p0.y + g.pumpBarb.dirY * 30 },
          { x: crestX + 22, y: crestY - 6 },
          { x: crestX, y: crestY }
        ];
        const seg2 = [
          { x: crestX, y: crestY },
          { x: crestX - 24, y: crestY + 8 },
          { x: bellyX + 34, y: bellyY + 4 },
          { x: bellyX, y: bellyY }
        ];
        const seg3 = [
          { x: bellyX, y: bellyY },
          { x: bellyX - 36, y: bellyY - 4 },
          { x: pEnd.x + g.portLow.dirX * 26, y: pEnd.y + g.portLow.dirY * 26 },
          pEnd
        ];
        return sampleCubicSegments([seg1, seg2, seg3], 18);
      }
      const cx = it.hoseLow.x, cy = it.hoseLow.y;
      const s1 = [{ x: cx - 42, y: cy + 6 }, { x: cx - 24, y: cy - 16 }, { x: cx - 8, y: cy + 16 }, { x: cx + 4, y: cy + 2 }];
      const s2 = [{ x: cx + 4, y: cy + 2 }, { x: cx + 16, y: cy - 12 }, { x: cx + 30, y: cy + 12 }, { x: cx + 42, y: cy - 4 }];
      return sampleCubicSegments([s1, s2], 16);
    }

    if (it.hoseHigh.attached && it.condenser.onBench && it.basin.onBench) {
      const p0 = { x: g.portHigh.tipX, y: g.portHigh.tipY };
      const pEnd = { x: g.basinReturn.x, y: g.basinReturn.y };
      const midX = lerp(p0.x, g.basinReturn.rimX, 0.46);
      // Arch cleanly ABOVE Stand 2's bosshead & condenser top wall for uncluttered 2.5D separation
      const midY = lerp(p0.y, g.basinReturn.rimY, 0.44) + 2;
      const rimPt = { x: g.basinReturn.rimX, y: g.basinReturn.rimY };

      const seg1 = [
        p0,
        { x: p0.x + g.portHigh.dirX * 30, y: p0.y + g.portHigh.dirY * 30 },
        { x: midX - 42, y: midY - 12 },
        { x: midX, y: midY }
      ];
      const seg2 = [
        { x: midX, y: midY },
        { x: midX + 42, y: midY + 10 },
        { x: rimPt.x - 28, y: rimPt.y - 16 },
        rimPt
      ];
      const seg3 = [
        rimPt,
        { x: rimPt.x + 16, y: rimPt.y + 8 },
        { x: pEnd.x - 2, y: g.basinWaterY + 12 },
        pEnd
      ];
      return sampleCubicSegments([seg1, seg2, seg3], 18);
    }

    const cx = it.hoseHigh.x, cy = it.hoseHigh.y;
    const s1 = [{ x: cx - 42, y: cy - 4 }, { x: cx - 22, y: cy + 16 }, { x: cx - 6, y: cy - 16 }, { x: cx + 6, y: cy - 2 }];
    const s2 = [{ x: cx + 6, y: cy - 2 }, { x: cx + 18, y: cy + 12 }, { x: cx + 30, y: cy - 12 }, { x: cx + 42, y: cy + 5 }];
    return sampleCubicSegments([s1, s2], 16);
  }

  function tracePolyline(ctx, pts) {
    if (!pts.length) return;
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  }

  function drawUndulatingHose(c, pts, flowing, flowPhase, submergedOpts) {
    if (!pts || pts.length < 2) return;
    c.save();
    c.lineCap = 'round';
    c.lineJoin = 'round';

    // Subtle recessed drop shadow behind silicone tubing for crisp 2.5D depth separation
    c.strokeStyle = 'rgba(2, 8, 18, 0.34)';
    c.lineWidth = 6.4;
    c.save();
    c.translate(0.8, 2.0);
    c.beginPath(); tracePolyline(c, pts); c.stroke();
    c.restore();

    c.strokeStyle = flowing ? 'rgba(156, 224, 255, 0.62)' : 'rgba(182, 212, 238, 0.44)';
    c.lineWidth = 5.4;
    c.beginPath(); tracePolyline(c, pts); c.stroke();

    c.strokeStyle = flowing ? 'rgba(12, 110, 178, 0.88)' : 'rgba(9, 19, 32, 0.78)';
    c.lineWidth = 3.1;
    c.beginPath(); tracePolyline(c, pts); c.stroke();

    if (flowing) {
      c.strokeStyle = 'rgba(56, 189, 248, 0.95)';
      c.lineWidth = 2.4;
      c.beginPath(); tracePolyline(c, pts); c.stroke();

      c.save();
      c.strokeStyle = 'rgba(232, 250, 255, 0.92)';
      c.lineWidth = 1.15;
      c.setLineDash([7, 10]);
      c.lineDashOffset = -flowPhase * 42;
      c.beginPath(); tracePolyline(c, pts); c.stroke();
      c.restore();

      const n = pts.length - 1;
      for (let k = 0; k < 5; k++) {
        const u = (flowPhase + k * 0.2) % 1;
        const idx = Math.min(n - 1, Math.floor(u * n));
        const frac = u * n - idx;
        const bx = lerp(pts[idx].x, pts[idx + 1].x, frac);
        const by = lerp(pts[idx].y, pts[idx + 1].y, frac);
        c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(bx, by, 0.95, 0, Math.PI * 2); c.fill();
      }
    }

    c.strokeStyle = 'rgba(255, 255, 255, 0.38)';
    c.lineWidth = 0.85;
    c.beginPath(); tracePolyline(c, pts); c.stroke();

    const pStart = pts[0], pNext = pts[1];
    const pEnd = pts[pts.length - 1], pPrev = pts[pts.length - 2];

    const drawCuff = (pt, refPt, hasClampCollar) => {
      const ang = Math.atan2(refPt.y - pt.y, refPt.x - pt.x);
      c.save();
      c.translate(pt.x, pt.y);
      c.rotate(ang);
      c.fillStyle = 'rgba(165, 224, 252, 0.54)';
      c.strokeStyle = 'rgba(226, 246, 255, 0.85)';
      c.lineWidth = 0.9;
      c.beginPath(); c.roundRect(-2.5, -3.4, 8.5, 6.8, 2.2); c.fill(); c.stroke();
      if (hasClampCollar) {
        c.fillStyle = '#cbd5e1'; c.strokeStyle = '#475569'; c.lineWidth = 0.75;
        c.beginPath(); c.roundRect(0.2, -3.9, 2.8, 7.8, 1); c.fill(); c.stroke();
      }
      c.restore();
    };

    if (!submergedOpts || !submergedOpts.isReturnSubmerged) {
      if (!submergedOpts || !submergedOpts.skipStartCuff) {
        drawCuff(pStart, pNext, !!(submergedOpts && submergedOpts.clampedStart));
      }
      if (!submergedOpts || !submergedOpts.skipEndCuff) {
        drawCuff(pEnd, pPrev, !!(submergedOpts && submergedOpts.clampedEnd));
      }
    } else {
      if (!submergedOpts.skipStartCuff) {
        drawCuff(pStart, pNext, true);
      }
      const wy = submergedOpts.basinWaterY;
      for (let i = 1; i < pts.length; i++) {
        if (pts[i - 1].y <= wy && pts[i].y >= wy) {
          const f = (wy - pts[i - 1].y) / Math.max(0.001, pts[i].y - pts[i - 1].y);
          const ix = lerp(pts[i - 1].x, pts[i].x, f);
          c.strokeStyle = 'rgba(204, 242, 255, 0.82)';
          c.lineWidth = 1.1;
          c.beginPath(); c.ellipse(ix, wy, 5.2, 1.8, 0, 0, Math.PI * 2); c.stroke();
          break;
        }
      }
      c.fillStyle = 'rgba(148, 218, 252, 0.55)';
      c.strokeStyle = 'rgba(226, 246, 255, 0.78)';
      c.lineWidth = 0.9;
      c.beginPath(); c.arc(pEnd.x, pEnd.y, 2.7, 0, Math.PI * 2); c.fill(); c.stroke();

      if (flowing) {
        const ug = c.createRadialGradient(pEnd.x, pEnd.y + 4, 1, pEnd.x, pEnd.y + 10, 16);
        ug.addColorStop(0, 'rgba(125, 224, 255, 0.55)');
        ug.addColorStop(1, 'rgba(56, 189, 248, 0)');
        c.fillStyle = ug;
        c.beginPath(); c.ellipse(pEnd.x + 1, pEnd.y + 8, 9, 14, 0, 0, Math.PI * 2); c.fill();

        for (let b = 0; b < 3; b++) {
          const bu = (flowPhase * 1.4 + b * 0.33) % 1;
          const by = lerp(pEnd.y + 2, wy + 3, bu);
          const bx = pEnd.x + Math.sin(bu * 6 + b * 2.1) * 4.5 + 3;
          c.strokeStyle = `rgba(224, 248, 255, ${(1 - bu * 0.65) * 0.82})`;
          c.lineWidth = 0.85;
          c.beginPath(); c.arc(bx, by, 1.2 + (1 - bu) * 0.7, 0, Math.PI * 2); c.stroke();
        }
      }
    }
    c.restore();
  }

  // -------------------- GLASS, JOINT & COLORLESS DROPLET PRIMITIVES --------------------

  function drawShadow(c, x, botY, rx, ry, alpha) {
    const distAboveFloor = Math.max(0, FLOOR_Y - botY);
    if (distAboveFloor > 120) return;
    const scale = clamp(1 - distAboveFloor / 140, 0.35, 1);
    const a = (alpha || 0.45) * scale;
    c.save();
    const sy = Math.max(botY + 3, FLOOR_Y + 2);
    const g = c.createRadialGradient(x, sy, rx * 0.1, x, sy, rx * scale);
    g.addColorStop(0, `rgba(0,0,0,${a})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g;
    c.beginPath(); c.ellipse(x, sy, rx * scale, ry * scale, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  // Crystal-clear COLORLESS refractive droplet (no green/yellow tint!)
  function drawColorlessDroplet(c, x, y, rx, ry, isTeardrop, tipJoinY) {
    c.save();
    c.beginPath();
    if (isTeardrop && tipJoinY !== undefined) {
      c.moveTo(x - rx * 0.62, tipJoinY);
      c.quadraticCurveTo(x - rx * 1.18, y, x, y + ry);
      c.quadraticCurveTo(x + rx * 1.18, y, x + rx * 0.62, tipJoinY);
      c.closePath();
    } else if (isTeardrop) {
      c.moveTo(x, y - ry * 1.18);
      c.quadraticCurveTo(x + rx * 1.15, y + ry * 0.18, x, y + ry);
      c.quadraticCurveTo(x - rx * 1.15, y + ry * 0.18, x, y - ry * 1.18);
      c.closePath();
    } else {
      c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    }

    const dg = c.createRadialGradient(x - rx * 0.32, y - ry * 0.28, 0.3, x, y, Math.max(rx, ry) * 1.25);
    dg.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
    dg.addColorStop(0.45, 'rgba(226, 242, 255, 0.28)');
    dg.addColorStop(0.85, 'rgba(186, 218, 248, 0.36)');
    dg.addColorStop(1, 'rgba(240, 249, 255, 0.82)');
    c.fillStyle = dg;
    c.fill();

    c.strokeStyle = 'rgba(244, 251, 255, 0.90)';
    c.lineWidth = 1.0;
    c.stroke();

    // Crisp pinpoint specular highlight + opposite caustic arc
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(x - rx * 0.32, y - ry * 0.22, Math.max(0.75, rx * 0.28), 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawHollowGlassTube(c, pathFn, outerW, lumenCol) {
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = 'rgba(208, 236, 255, 0.80)';
    c.lineWidth = outerW;
    c.beginPath(); pathFn(c); c.stroke();

    c.strokeStyle = 'rgba(9, 20, 34, 0.86)';
    c.lineWidth = Math.max(1.8, outerW - 3.0);
    c.beginPath(); pathFn(c); c.stroke();

    if (lumenCol) {
      c.strokeStyle = lumenCol;
      c.lineWidth = Math.max(1.6, outerW - 3.4);
      c.beginPath(); pathFn(c); c.stroke();
    }

    c.strokeStyle = 'rgba(255, 255, 255, 0.76)';
    c.lineWidth = 1.05;
    c.beginPath(); pathFn(c); c.stroke();
    c.restore();
  }

  function drawGroundGlassJoint(c, x, y, angle, len, w, hasKeckClip) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    const hw = w * 0.5;
    const hl = len * 0.5;

    // 1. Back collar of Keck clip behind the frosted joint
    if (hasKeckClip) {
      c.fillStyle = '#065f46';
      c.strokeStyle = '#042f2e';
      c.lineWidth = 0.8;
      c.beginPath();
      c.roundRect(-4.0, -hw - 1.9, 6.2, w + 3.8, 2.2);
      c.fill(); c.stroke();
    }

    // 2. Back elliptical socket lip rim (recessed behind inner cone)
    c.strokeStyle = 'rgba(148, 198, 232, 0.45)';
    c.lineWidth = 0.9;
    c.beginPath();
    c.ellipse(-hl + 0.6, 0, 1.5, hw + 0.3, 0, Math.PI * 0.5, Math.PI * 1.5);
    c.stroke();

    // 3. Inner male taper subtly visible INSIDE the frosted outer female socket
    const innerG = c.createLinearGradient(0, -hw * 0.72, 0, hw * 0.72);
    innerG.addColorStop(0, 'rgba(182, 214, 238, 0.38)');
    innerG.addColorStop(0.5, 'rgba(110, 152, 188, 0.22)');
    innerG.addColorStop(1, 'rgba(165, 202, 230, 0.34)');
    c.fillStyle = innerG;
    c.beginPath();
    c.moveTo(-hl + 1.2, -hw * 0.76);
    c.lineTo(hl - 1.2, -hw * 0.62);
    c.lineTo(hl - 1.2, hw * 0.62);
    c.lineTo(-hl + 1.2, hw * 0.76);
    c.closePath();
    c.fill();

    // 4. Outer frosted borosilicate taper socket (clearly wrapping outside!)
    const fg = c.createLinearGradient(0, -hw, 0, hw);
    fg.addColorStop(0, 'rgba(232, 245, 255, 0.68)');
    fg.addColorStop(0.28, 'rgba(248, 252, 255, 0.44)');
    fg.addColorStop(0.58, 'rgba(186, 214, 238, 0.32)');
    fg.addColorStop(1, 'rgba(218, 238, 252, 0.62)');
    c.fillStyle = fg;
    c.strokeStyle = 'rgba(238, 249, 255, 0.88)';
    c.lineWidth = 1.05;
    c.beginPath();
    c.moveTo(-hl, -hw - 0.35);
    c.lineTo(hl, -hw + 0.45);
    c.quadraticCurveTo(hl + 1.4, 0, hl, hw - 0.45);
    c.lineTo(-hl, hw + 0.35);
    c.quadraticCurveTo(-hl - 1.0, 0, -hl, -hw - 0.35);
    c.closePath();
    c.fill(); c.stroke();

    // Fine frosted ground-glass grain lines
    c.strokeStyle = 'rgba(255, 255, 255, 0.30)';
    c.lineWidth = 0.7;
    for (let rx = -hl + 2.6; rx <= hl - 2.4; rx += 2.8) {
      c.beginPath(); c.moveTo(rx, -hw + 1.0); c.lineTo(rx, hw - 1.0); c.stroke();
    }

    // Crisp outer glass specular reflection on front of frosted joint
    c.strokeStyle = 'rgba(255, 255, 255, 0.68)';
    c.lineWidth = 1.0;
    c.beginPath();
    c.moveTo(-hl + 2, -hw + 1.4);
    c.lineTo(hl - 2, -hw + 1.9);
    c.stroke();

    // Front elliptical socket lip rim (crossing IN FRONT!)
    c.strokeStyle = 'rgba(244, 251, 255, 0.92)';
    c.lineWidth = 1.15;
    c.beginPath();
    c.ellipse(-hl + 0.6, 0, 1.5, hw + 0.35, 0, -Math.PI * 0.5, Math.PI * 0.5);
    c.stroke();

    // 5. Front contoured Keck clip hugging OUTSIDE of joint (with subtle cast shadow)
    if (hasKeckClip) {
      c.fillStyle = 'rgba(3, 12, 24, 0.32)';
      c.beginPath();
      c.roundRect(-2.4, -hw - 1.2, 6.4, w + 2.6, 2);
      c.fill();

      const kg = c.createLinearGradient(0, -hw - 1.6, 0, hw + 1.6);
      kg.addColorStop(0, '#34d399');
      kg.addColorStop(0.35, '#10b981');
      kg.addColorStop(0.75, '#059669');
      kg.addColorStop(1, '#047857');
      c.fillStyle = kg;
      c.strokeStyle = '#a7f3d0';
      c.lineWidth = 0.85;
      c.beginPath();
      c.roundRect(-2.8, -hw - 1.7, 5.6, w + 3.4, 2.0);
      c.fill(); c.stroke();

      // Tiny clip highlight ridge
      c.strokeStyle = 'rgba(236, 253, 245, 0.72)';
      c.lineWidth = 0.8;
      c.beginPath();
      c.moveTo(-1.0, -hw - 0.6);
      c.lineTo(-1.0, hw + 0.6);
      c.stroke();
    }
    c.restore();
  }

  function drawCondenserPort(c, bx, by, tx, ty, wLvl, flowing, flowPhase, isAttached) {
    const ang = Math.atan2(ty - by, tx - bx);
    const len = Math.hypot(tx - bx, ty - by);
    c.save();
    c.translate(bx, by);
    c.rotate(ang);

    // 0. Open hydraulic glass-weld port passage bridging seamlessly through the outer jacket wall (no blocking contour line!)
    c.fillStyle = wLvl > 0.05
      ? `rgba(18, 128, 200, ${0.58 * wLvl + 0.22})`
      : 'rgba(8, 20, 36, 0.80)';
    c.beginPath();
    c.roundRect(-2.4, -2.0, 6.2, 4.0, 1.2);
    c.fill();

    // 1. Blown-glass flared weld fillet joining outer water jacket seamlessly to port stem
    const weldG = c.createLinearGradient(0, -6.4, 0, 6.4);
    weldG.addColorStop(0, 'rgba(216, 240, 255, 0.56)');
    weldG.addColorStop(0.5, 'rgba(180, 222, 248, 0.14)');
    weldG.addColorStop(1, 'rgba(196, 232, 252, 0.52)');
    c.fillStyle = weldG;
    c.beginPath();
    c.moveTo(-1.8, -6.4);
    c.quadraticCurveTo(2.2, -3.7, 5.2, -3.1);
    c.lineTo(5.2, 3.1);
    c.quadraticCurveTo(2.2, 3.7, -1.8, 6.4);
    c.closePath();
    c.fill();

    // 2. Smooth blown-glass ribbed olive hose barb (3 rounded glass olives)
    const traceBarb = () => {
      c.beginPath();
      c.moveTo(-1.2, -5.8);
      c.quadraticCurveTo(1.8, -3.4, 4.6, -3.1);
      c.lineTo(len * 0.38, -2.9);
      c.quadraticCurveTo(len * 0.48, -4.1, len * 0.56, -2.85);
      c.lineTo(len * 0.68, -2.7);
      c.quadraticCurveTo(len * 0.78, -3.9, len * 0.86, -2.55);
      c.lineTo(len, -2.15);
      c.lineTo(len, 2.15);
      c.lineTo(len * 0.86, 2.55);
      c.quadraticCurveTo(len * 0.78, 3.9, len * 0.68, 2.7);
      c.lineTo(len * 0.56, 2.85);
      c.quadraticCurveTo(len * 0.48, 4.1, len * 0.38, 2.9);
      c.lineTo(4.6, 3.1);
      c.quadraticCurveTo(1.8, 3.4, -1.2, 5.8);
      c.closePath();
    };

    const barbG = c.createLinearGradient(0, -3.8, 0, 3.8);
    barbG.addColorStop(0, 'rgba(224, 245, 255, 0.56)');
    barbG.addColorStop(0.45, 'rgba(188, 226, 252, 0.14)');
    barbG.addColorStop(1, 'rgba(196, 232, 252, 0.52)');
    c.fillStyle = barbG;
    traceBarb();
    c.fill();

    // 3. Inner lumen of glass barb (tinted blue when cooling water fills condenser!)
    c.fillStyle = wLvl > 0.05
      ? `rgba(18, 134, 208, ${0.54 + 0.28 * wLvl})`
      : 'rgba(8, 19, 34, 0.76)';
    c.beginPath();
    c.roundRect(-2.0, -1.5, len + 1.8, 3.0, 1);
    c.fill();

    if (flowing && wLvl > 0.2) {
      c.fillStyle = 'rgba(210, 246, 255, 0.82)';
      const bu = (flowPhase * 1.8) % 1;
      const bx2 = 1.5 + bu * (len - 3.5);
      c.beginPath(); c.arc(bx2, 0, 0.85, 0, Math.PI * 2); c.fill();
    }

    // 4. Outer glass barb side walls (open at jacket entry x=-1.2 so glass flows seamlessly into jacket wall!)
    c.strokeStyle = 'rgba(228, 246, 255, 0.90)';
    c.lineWidth = 1.05;
    c.beginPath();
    c.moveTo(-1.2, -5.8);
    c.quadraticCurveTo(1.8, -3.4, 4.6, -3.1);
    c.lineTo(len * 0.38, -2.9);
    c.quadraticCurveTo(len * 0.48, -4.1, len * 0.56, -2.85);
    c.lineTo(len * 0.68, -2.7);
    c.quadraticCurveTo(len * 0.78, -3.9, len * 0.86, -2.55);
    c.lineTo(len, -2.15);
    c.lineTo(len, 2.15);
    c.lineTo(len * 0.86, 2.55);
    c.quadraticCurveTo(len * 0.78, 3.9, len * 0.68, 2.7);
    c.lineTo(len * 0.56, 2.85);
    c.quadraticCurveTo(len * 0.48, 4.1, len * 0.38, 2.9);
    c.lineTo(4.6, 3.1);
    c.quadraticCurveTo(1.8, 3.4, -1.2, 5.8);
    c.stroke();

    c.strokeStyle = 'rgba(255, 255, 255, 0.74)';
    c.lineWidth = 0.85;
    c.beginPath();
    c.moveTo(2.4, -2.0);
    c.lineTo(len - 2.2, -1.5);
    c.stroke();

    // Front blown-glass ring-weld specular arc on outer jacket shoulder
    c.strokeStyle = 'rgba(244, 251, 255, 0.78)';
    c.lineWidth = 1.05;
    c.beginPath();
    c.ellipse(0.4, 0, 1.3, 4.2, 0, -Math.PI * 0.5, Math.PI * 0.5);
    c.stroke();

    // 5. When silicone hose is attached: translucent silicone sleeve wraps OVER the outside of glass olives!
    if (isAttached) {
      const cuffStart = len * 0.42;
      const cuffLen = len - cuffStart + 3.2;
      // Outer translucent silicone wall (lets glass olive ridges inside remain visibly recognizable!)
      const cg = c.createLinearGradient(0, -4.3, 0, 4.3);
      cg.addColorStop(0, 'rgba(176, 230, 255, 0.58)');
      cg.addColorStop(0.5, 'rgba(125, 206, 248, 0.24)');
      cg.addColorStop(1, 'rgba(148, 218, 252, 0.54)');
      c.fillStyle = cg;
      c.strokeStyle = 'rgba(226, 247, 255, 0.88)';
      c.lineWidth = 0.95;
      c.beginPath();
      c.roundRect(cuffStart, -3.9, cuffLen, 7.8, 2.1);
      c.fill(); c.stroke();

      // Specular streak on outer silicone sleeve
      c.strokeStyle = 'rgba(255, 255, 255, 0.58)';
      c.lineWidth = 0.8;
      c.beginPath();
      c.moveTo(cuffStart + 1.2, -2.4);
      c.lineTo(cuffStart + cuffLen - 1.2, -2.4);
      c.stroke();

      // Stainless-steel spring clamp collar gripping outside of cuff
      const clg = c.createLinearGradient(0, -4.4, 0, 4.4);
      clg.addColorStop(0, '#f8fafc');
      clg.addColorStop(0.5, '#cbd5e1');
      clg.addColorStop(1, '#475569');
      c.fillStyle = clg;
      c.strokeStyle = '#1e293b';
      c.lineWidth = 0.75;
      c.beginPath();
      c.roundRect(cuffStart + 2.4, -4.35, 2.8, 8.7, 1.0);
      c.fill(); c.stroke();
    }

    c.restore();
  }

  // -------------------- INDIVIDUAL APPARATUS RENDERERS --------------------

  function drawKnurledBrassKnob(c, x, y, w, h) {
    const bg = c.createLinearGradient(x, y, x, y + h);
    bg.addColorStop(0, '#b45309');
    bg.addColorStop(0.28, '#fde047');
    bg.addColorStop(0.55, '#f59e0b');
    bg.addColorStop(0.85, '#b45309');
    bg.addColorStop(1, '#78350f');
    c.fillStyle = bg;
    c.strokeStyle = '#451a03';
    c.lineWidth = 0.85;
    c.beginPath();
    c.roundRect(x, y, w, h, 1.8);
    c.fill();
    c.stroke();
    // Fine knurling grooves
    c.strokeStyle = 'rgba(69, 26, 3, 0.45)';
    c.lineWidth = 0.65;
    for (let ky = y + 2.1; ky < y + h - 1.4; ky += 2.2) {
      c.beginPath();
      c.moveTo(x + 0.9, ky);
      c.lineTo(x + w - 0.9, ky);
      c.stroke();
    }
  }

  function drawBrassWingNut(c, cx, cy, scale, angle) {
    c.save();
    c.translate(cx, cy);
    if (angle) c.rotate(angle);
    const sc = scale || 1;
    c.scale(sc, sc);
    const wg = c.createLinearGradient(-6, -2.5, 6, 2.5);
    wg.addColorStop(0, '#b45309');
    wg.addColorStop(0.28, '#fef08a');
    wg.addColorStop(0.5, '#f59e0b');
    wg.addColorStop(0.75, '#fde047');
    wg.addColorStop(1, '#92400e');
    c.fillStyle = wg;
    c.strokeStyle = '#451a03';
    c.lineWidth = 0.85;
    // Twin sculpted brass wing ears
    c.beginPath();
    c.moveTo(-2.2, -1.5);
    c.quadraticCurveTo(-5.8, -2.6, -6.4, -0.4);
    c.quadraticCurveTo(-6.2, 2.0, -2.2, 1.5);
    c.lineTo(2.2, 1.5);
    c.quadraticCurveTo(6.2, 2.0, 6.4, -0.4);
    c.quadraticCurveTo(5.8, -2.6, 2.2, -1.5);
    c.closePath();
    c.fill();
    c.stroke();
    // Central hub collar
    c.fillStyle = '#fbbf24';
    c.beginPath();
    c.roundRect(-2.1, -1.8, 4.2, 3.6, 1.1);
    c.fill();
    c.stroke();
    c.restore();
  }

  function drawStandAndClamp(c, stItem, botY, jawX, jawY, isRightStand, isHoveredClamp, isClamped, condAngle) {
    const sx = stItem.x;
    const clamped = isClamped !== false;
    drawShadow(c, sx - 8, botY, 48, 6.5, 0.50);

    // 1. Heavy Powder-Coated Cast-Iron Base with Rubber Feet & Hex Rod Mount Collar
    const bLeft = isRightStand ? (sx - 35) : (sx - 48);
    const bWidth = isRightStand ? 58 : 84;
    c.save();
    // Anti-slip rubber foot pads
    c.fillStyle = '#090f1a';
    c.beginPath();
    c.roundRect(bLeft + 4, botY - 2.2, 11, 2.8, 1);
    c.roundRect(bLeft + bWidth - 15, botY - 2.2, 11, 2.8, 1);
    c.fill();

    // Bevelled cast-iron base plate
    const bg = c.createLinearGradient(bLeft, botY - 12, bLeft, botY);
    bg.addColorStop(0, '#64748b');
    bg.addColorStop(0.22, '#3b4a5e');
    bg.addColorStop(0.7, '#222f42');
    bg.addColorStop(1, '#111927');
    c.fillStyle = bg;
    c.strokeStyle = 'rgba(203, 213, 225, 0.42)';
    c.lineWidth = 1.05;
    c.beginPath();
    c.roundRect(bLeft, botY - 11.5, bWidth, 10.5, 3.2);
    c.fill();
    c.stroke();
    // Top specular bevel edge
    c.strokeStyle = 'rgba(241, 245, 249, 0.36)';
    c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(bLeft + 4, botY - 10.2);
    c.lineTo(bLeft + bWidth - 4, botY - 10.2);
    c.stroke();

    // Machined hex rod-mount collar & brass lock-ring on base
    const cg = c.createLinearGradient(sx - 7.5, 0, sx + 7.5, 0);
    cg.addColorStop(0, '#334155');
    cg.addColorStop(0.42, '#cbd5e1');
    cg.addColorStop(1, '#1e293b');
    c.fillStyle = cg;
    c.strokeStyle = '#0f172a';
    c.lineWidth = 0.9;
    c.beginPath();
    c.roundRect(sx - 7.2, botY - 15.5, 14.4, 4.6, 1.3);
    c.fill();
    c.stroke();
    c.fillStyle = '#d97706';
    c.fillRect(sx - 5.2, botY - 16.6, 10.4, 1.5);

    // 2. Polished Stainless-Steel Vertical Rod + Rounded Finial Cap
    const rodTop = botY - 266;
    const rg = c.createLinearGradient(sx - 3.4, 0, sx + 3.4, 0);
    rg.addColorStop(0, '#334155');
    rg.addColorStop(0.28, '#94a3b8');
    rg.addColorStop(0.48, '#ffffff');
    rg.addColorStop(0.72, '#64748b');
    rg.addColorStop(1, '#1e293b');
    c.fillStyle = rg;
    c.fillRect(sx - 3.3, rodTop, 6.6, 250.5);
    c.beginPath();
    c.arc(sx, rodTop, 3.3, Math.PI, 0);
    c.fill();

    // 3. Extension Shaft & Back Clamp Prongs (drawn BEFORE glassware!)
    const bossY = isRightStand ? jawY : (jawY + 4.5);

    if (!isRightStand) {
      // ---- STAND 1: 2-PRONG ROUND-BOTTOM FLASK NECK CLAMP (BACK PASS) ----
      // Positioned cleanly at gy = jawY + 5.5 (below side-arm takeoff, gripping vertical 21px glass neck)
      const gy = jawY + 5.5;
      const openSpread = clamped ? 0 : 2.6;
      const openDepth = clamped ? 0 : 1.4;

      // Cylindrical brushed-chrome horizontal extension shaft
      const armLeft = jawX + 21;
      const armRight = sx - 8;
      const armG = c.createLinearGradient(0, gy - 3, 0, gy + 3);
      armG.addColorStop(0, '#334155');
      armG.addColorStop(0.28, '#cbd5e1');
      armG.addColorStop(0.46, '#ffffff');
      armG.addColorStop(0.76, '#64748b');
      armG.addColorStop(1, '#1e293b');
      c.fillStyle = armG;
      c.strokeStyle = '#0f172a';
      c.lineWidth = 0.85;
      c.beginPath();
      c.roundRect(armLeft, gy - 2.9, Math.max(4, armRight - armLeft), 5.2, 1.2);
      c.fill();
      c.stroke();

      // Machined swivel sleeve & cast alloy Y-yoke housing (compact vertically so side-arm above stays clear!)
      const yg = c.createLinearGradient(0, gy - 5.2, 0, gy + 5.2);
      yg.addColorStop(0, '#94a3b8');
      yg.addColorStop(0.35, '#e2e8f0');
      yg.addColorStop(0.75, '#475569');
      yg.addColorStop(1, '#1e293b');
      c.fillStyle = yg;
      c.strokeStyle = '#0f172a';
      c.lineWidth = 0.9;
      c.beginPath();
      c.roundRect(jawX + 19.2, gy - 4.1, 6.2, 7.8, 1.8);
      c.fill();
      c.stroke();
      // Flared Y-fork body
      c.beginPath();
      c.moveTo(jawX + 19.6, gy - 3.9);
      c.lineTo(jawX + 13.4, gy - 4.9);
      c.lineTo(jawX + 12.6, gy + 4.9);
      c.lineTo(jawX + 19.6, gy + 3.6);
      c.closePath();
      c.fill();
      c.stroke();
      // Tiny brass locking set-screw on sleeve
      c.fillStyle = '#f59e0b';
      c.beginPath();
      c.arc(jawX + 22.3, gy - 0.3, 1.3, 0, Math.PI * 2);
      c.fill();

      // Curved Back Steel Prong arching BEHIND vertical glass neck (darker recessed shadow tone!)
      c.lineCap = 'round';
      const traceBackProng = () => {
        c.beginPath();
        c.moveTo(jawX + 14.0, gy - 2.0);
        c.bezierCurveTo(
          jawX + 7.5, gy - 5.4 - openDepth,
          jawX - 7.5 - openSpread * 0.5, gy - 5.4 - openDepth,
          jawX - 13.8 - openSpread, gy - 0.7
        );
      };
      c.strokeStyle = '#090f1a'; c.lineWidth = 4.6; traceBackProng(); c.stroke();
      c.strokeStyle = '#3b4a5e'; c.lineWidth = 2.7; traceBackProng(); c.stroke();
      c.strokeStyle = 'rgba(148, 163, 184, 0.55)'; c.lineWidth = 0.7; traceBackProng(); c.stroke();

      // Back Terracotta-Silicone Cushion Pad (darker shadow hue so it reads unmistakably BEHIND glass neck)
      const traceBackPad = () => {
        c.beginPath();
        c.moveTo(jawX + 11.0 + openSpread * 0.35, gy - 1.0);
        c.bezierCurveTo(
          jawX + 5.5, gy - 3.6 - openDepth,
          jawX - 5.5 - openSpread * 0.4, gy - 3.6 - openDepth,
          jawX - 11.2 - openSpread, gy - 0.4
        );
      };
      c.strokeStyle = '#431407'; c.lineWidth = 3.2; traceBackPad(); c.stroke();
      c.strokeStyle = '#7c2d12'; c.lineWidth = 1.6; traceBackPad(); c.stroke();
    } else {
      // ---- STAND 2: 360° SWIVEL DUAL-FINGER ANGLED CONDENSER CLAMP (BACK PASS) ----
      const cAng = typeof condAngle === 'number' ? condAngle : 0.405;
      const openGap = clamped ? 0 : 2.8;
      const wx = jawX + 12.5;
      const wy = jawY - 3.5;

      // Cylindrical chrome extension rod from bosshead to 360° swivel turret joint
      const rodAng = Math.atan2(wy - bossY, wx - (sx - 8));
      const rodLen = Math.hypot(wx - (sx - 8), wy - bossY);
      c.save();
      c.translate(sx - 8, bossY);
      c.rotate(rodAng);
      const armG = c.createLinearGradient(0, -2.8, 0, 2.8);
      armG.addColorStop(0, '#334155');
      armG.addColorStop(0.28, '#cbd5e1');
      armG.addColorStop(0.46, '#ffffff');
      armG.addColorStop(0.78, '#64748b');
      armG.addColorStop(1, '#1e293b');
      c.fillStyle = armG;
      c.strokeStyle = '#0f172a';
      c.lineWidth = 0.85;
      c.beginPath();
      c.roundRect(0, -2.7, rodLen + 2, 5.4, 1.2);
      c.fill();
      c.stroke();
      c.restore();

      // Cast alloy wrist strut from swivel turret into rotated condenser clamp spine
      c.strokeStyle = '#0f172a'; c.lineWidth = 6.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(wx, wy); c.lineTo(jawX, jawY); c.stroke();
      c.strokeStyle = '#94a3b8'; c.lineWidth = 3.8;
      c.beginPath(); c.moveTo(wx, wy); c.lineTo(jawX, jawY); c.stroke();

      // 360° Machined Swivel Turret Joint with Brass Angle-Lock Bolt
      const tg = c.createRadialGradient(wx - 1.5, wy - 1.5, 0.8, wx, wy, 5.8);
      tg.addColorStop(0, '#e2e8f0');
      tg.addColorStop(0.55, '#64748b');
      tg.addColorStop(1, '#1e293b');
      c.fillStyle = tg;
      c.strokeStyle = '#0f172a';
      c.lineWidth = 1.0;
      c.beginPath();
      c.arc(wx, wy, 5.6, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      // Central brass locking bolt
      c.fillStyle = '#f59e0b';
      c.strokeStyle = '#451a03';
      c.lineWidth = 0.8;
      c.beginPath();
      c.arc(wx, wy, 2.3, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      // Rotated Dual-Finger Back Cradle (perpendicular to Graham condenser axis!)
      c.save();
      c.translate(jawX, jawY);
      c.rotate(cAng);

      // Rear connecting spine bar behind the cooling jacket (dark recessed cast-metal shade)
      c.fillStyle = '#1e293b';
      c.strokeStyle = '#090f1a';
      c.lineWidth = 0.9;
      c.beginPath();
      c.roundRect(-10.2, -3.4, 20.4, 6.8, 2);
      c.fill();
      c.stroke();

      // Two parallel rear curved steel fingers + rear cork/silicone cushion pads (cooler/darker to recede cleanly BEHIND glass!)
      c.lineCap = 'round';
      [-8.5, 8.5].forEach((lx) => {
        const yTop = -15.4 - openGap * 0.5;
        const yBot = 15.8 + openGap * 0.5;
        const traceRearFinger = () => {
          c.beginPath();
          c.moveTo(lx, yTop);
          c.quadraticCurveTo(lx - 6.8, 0, lx, yBot);
        };
        c.strokeStyle = '#090f1a'; c.lineWidth = 4.3; traceRearFinger(); c.stroke();
        c.strokeStyle = '#334155'; c.lineWidth = 2.5; traceRearFinger(); c.stroke();

        // Rear terracotta/cork friction liner hugging back wall of glass jacket (deep shadow tone)
        c.strokeStyle = '#5c1d0c'; c.lineWidth = 2.4;
        c.beginPath();
        c.moveTo(lx, yTop + 1.8);
        c.quadraticCurveTo(lx - 4.4, 0, lx, yBot - 1.8);
        c.stroke();
      });
      c.restore();
    }

    // 4. Die-Cast Dual-Screw Bosshead (Khớp chữ thập đúc hợp kim + vít đồng khía)
    if (isHoveredClamp) {
      c.save();
      c.strokeStyle = 'rgba(74, 222, 128, 0.52)';
      c.lineWidth = 3.2;
      c.beginPath();
      c.roundRect(sx - 12.5, bossY - 14, 25, 28, 5.5);
      c.stroke();
      c.restore();
    }

    // Threaded steel stud for right-side vertical-lock thumbscrew
    c.fillStyle = '#94a3b8';
    c.strokeStyle = '#1e293b';
    c.lineWidth = 0.7;
    c.fillRect(sx + 9.5, bossY - 2.1, 4.2, 4.2);
    c.strokeRect(sx + 9.5, bossY - 2.1, 4.2, 4.2);

    // Knurled solid-brass vertical-lock thumbscrew on right
    drawKnurledBrassKnob(c, sx + 13.0, bossY - 5.6, 6.4, 11.2);

    // Sculpted die-cast bosshead housing
    const bhg = c.createLinearGradient(sx - 11, bossY - 12.5, sx + 10.5, bossY + 12.5);
    if (isHoveredClamp) {
      bhg.addColorStop(0, '#2a4d78');
      bhg.addColorStop(0.5, '#1d3759');
      bhg.addColorStop(1, '#102238');
    } else {
      bhg.addColorStop(0, '#475a75');
      bhg.addColorStop(0.45, '#28364b');
      bhg.addColorStop(1, '#152030');
    }
    c.fillStyle = bhg;
    c.strokeStyle = isHoveredClamp ? '#4ade80' : '#cbd5e1';
    c.lineWidth = 1.3;
    c.beginPath();
    c.roundRect(sx - 10.8, bossY - 12.2, 21.4, 24.4, 4.2);
    c.fill();
    c.stroke();

    // Machined horizontal collar grooves & specular top bevel on bosshead
    c.strokeStyle = 'rgba(241, 245, 249, 0.28)';
    c.lineWidth = 0.85;
    c.beginPath();
    c.moveTo(sx - 8.5, bossY - 10.5);
    c.lineTo(sx + 8.5, bossY - 10.5);
    c.stroke();
    c.strokeStyle = 'rgba(15, 23, 42, 0.55)';
    c.beginPath();
    c.moveTo(sx - 10.2, bossY - 6.8); c.lineTo(sx + 10.0, bossY - 6.8);
    c.moveTo(sx - 10.2, bossY + 6.8); c.lineTo(sx + 10.0, bossY + 6.8);
    c.stroke();

    // Front brass locking screw head for horizontal arm
    c.fillStyle = '#f59e0b';
    c.strokeStyle = '#451a03';
    c.lineWidth = 0.8;
    c.beginPath();
    c.arc(sx - 6.0, bossY - 6.2, 2.3, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.strokeStyle = '#78350f';
    c.lineWidth = 0.7;
    c.beginPath();
    c.moveTo(sx - 7.3, bossY - 6.2);
    c.lineTo(sx - 4.7, bossY - 6.2);
    c.stroke();

    // Crisp ⇅ height-slide affordance label
    c.fillStyle = isHoveredClamp ? '#4ade80' : '#f1f5f9';
    c.font = '800 10px system-ui';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('⇅', sx + 1.5, bossY + 1.2);

    c.restore();
  }

  function drawClampFrontJaw(c, jawX, cy, isRightStand, isClamped, condAngle) {
    const clamped = isClamped !== false;
    c.save();

    if (!isRightStand) {
      // ---- STAND 1: FRONT FLASK-NECK JAW (WRAPS ACROSS FRONT OF VERTICAL GLASS NECK) ----
      const gy = cy + 5.5;
      const openSpread = clamped ? 0 : 2.6;
      const openDepth = clamped ? 0 : 1.5;

      // 0. Soft cast shadow thrown by front jaw onto front glass neck (instant 3D front-vs-back pop!)
      if (clamped) {
        c.lineCap = 'round';
        c.strokeStyle = 'rgba(3, 10, 22, 0.36)';
        c.lineWidth = 6.2;
        c.beginPath();
        c.moveTo(jawX + 11.2, gy + 2.4);
        c.bezierCurveTo(jawX + 5.8, gy + 7.2, jawX - 5.8, gy + 7.2, jawX - 11.2, gy + 2.0);
        c.stroke();
      }

      // 1. Moulded Terracotta-Orange Silicone Front Grip Cushion (hugging cylindrical neck)
      c.lineCap = 'round';
      const traceFrontPad = () => {
        c.beginPath();
        c.moveTo(jawX + 11.4 + openSpread * 0.35, gy + 0.6);
        c.bezierCurveTo(
          jawX + 6.0, gy + 4.3 + openDepth,
          jawX - 6.0 - openSpread * 0.4, gy + 4.3 + openDepth,
          jawX - 11.4 - openSpread, gy + 0.2
        );
      };
      c.strokeStyle = '#7c2d12'; c.lineWidth = 4.2; traceFrontPad(); c.stroke();
      const padG = c.createLinearGradient(jawX - 12, gy, jawX + 12, gy + 4);
      padG.addColorStop(0, '#c2410c');
      padG.addColorStop(0.45, '#fb923c');
      padG.addColorStop(1, '#ea580c');
      c.strokeStyle = padG; c.lineWidth = 2.6; traceFrontPad(); c.stroke();

      // Subtle anti-slip grip notches on silicone cushion
      c.strokeStyle = 'rgba(124, 45, 18, 0.55)';
      c.lineWidth = 0.8;
      [-6, -2, 2, 6].forEach((ox) => {
        const py = gy + 3.2 + openDepth * 0.8 - Math.abs(ox) * 0.16;
        c.beginPath();
        c.moveTo(jawX + ox, py - 1.3);
        c.lineTo(jawX + ox, py + 1.1);
        c.stroke();
      });

      // 2. Forged 3D Brushed-Stainless Front Steel Prong (curving across front to rounded left tip)
      const traceFrontProng = (yShift) => {
        c.beginPath();
        c.moveTo(jawX + 16.0, gy + 1.8 + (yShift || 0));
        c.bezierCurveTo(
          jawX + 8.5, gy + 6.0 + openDepth + (yShift || 0),
          jawX - 8.5 - openSpread * 0.5, gy + 6.0 + openDepth + (yShift || 0),
          jawX - 14.2 - openSpread, gy + 0.3 + (yShift || 0)
        );
      };
      c.strokeStyle = '#0f172a'; c.lineWidth = 5.0; traceFrontProng(0); c.stroke();
      const steelG = c.createLinearGradient(jawX - 14, gy, jawX + 16, gy + 6);
      steelG.addColorStop(0, '#64748b');
      steelG.addColorStop(0.32, '#e2e8f0');
      steelG.addColorStop(0.62, '#cbd5e1');
      steelG.addColorStop(1, '#475569');
      c.strokeStyle = steelG; c.lineWidth = 3.2; traceFrontProng(0); c.stroke();
      c.strokeStyle = 'rgba(255, 255, 255, 0.88)'; c.lineWidth = 1.0; traceFrontProng(-0.85); c.stroke();

      // Rounded tip cap on left end of prong
      c.fillStyle = '#cbd5e1';
      c.strokeStyle = '#0f172a';
      c.lineWidth = 0.8;
      c.beginPath();
      c.arc(jawX - 14.2 - openSpread, gy + 0.3, 1.9, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      // 3. Front Hinge Pivot Ear, Rivet Pin, Compression Spring & Brass Wing-Nut Tightener
      c.fillStyle = '#94a3b8';
      c.strokeStyle = '#0f172a';
      c.lineWidth = 0.9;
      c.beginPath();
      c.roundRect(jawX + 13.6, gy - 0.6, 5.8, 4.5, 1.4);
      c.fill();
      c.stroke();

      // Machined silver hinge rivet
      c.fillStyle = '#f8fafc';
      c.strokeStyle = '#1e293b';
      c.lineWidth = 0.85;
      c.beginPath();
      c.arc(jawX + 17.2, gy + 1.6, 1.75, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      // Threaded tightening screw & 3-coil silver compression spring
      const screwX = jawX + 14.5;
      c.fillStyle = '#cbd5e1';
      c.strokeStyle = '#1e293b';
      c.lineWidth = 0.7;
      c.fillRect(screwX - 1.0, gy + 2.6, 2.0, 6.2);
      c.strokeRect(screwX - 1.0, gy + 2.6, 2.0, 6.2);
      c.strokeStyle = '#f1f5f9';
      c.lineWidth = 0.95;
      for (let i = 0; i < 3; i++) {
        const sy = gy + 3.6 + i * 1.4;
        c.beginPath();
        c.moveTo(screwX - 2.3, sy);
        c.lineTo(screwX + 2.3, sy + 0.45);
        c.stroke();
      }
      // Solid-brass wing-nut tightener below front yoke
      drawBrassWingNut(c, screwX, gy + 8.6, 0.86, 0);
    } else {
      // ---- STAND 2: FRONT DUAL-FINGER ANGLED CONDENSER CLAMP (WRAPS OVER OUTER JACKET!) ----
      const cAng = typeof condAngle === 'number' ? condAngle : 0.405;
      const openGap = clamped ? 0 : 2.8;
      const yTop = -15.4 - openGap * 0.5;
      const yBot = 15.8 + openGap * 0.5;

      c.translate(jawX, cy);
      c.rotate(cAng);
      c.lineCap = 'round';

      // 0. Subtle cast shadow on the front outer glass jacket surface underneath the front fingers!
      if (clamped) {
        [-8.5, 8.5].forEach((lx) => {
          c.strokeStyle = 'rgba(2, 10, 22, 0.36)';
          c.lineWidth = 5.6;
          c.beginPath();
          c.moveTo(lx + 1.5, yTop + 1.6);
          c.quadraticCurveTo(lx + 8.6, 1.0, lx + 1.8, yBot - 1.2);
          c.stroke();
        });
      }

      // 1. Two Parallel Moulded Terracotta-Silicone Front Grip Pads (leaving open center window to see inner tube!)
      [-8.5, 8.5].forEach((lx) => {
        const traceFrontPad = () => {
          c.beginPath();
          c.moveTo(lx, yTop + 1.3);
          c.quadraticCurveTo(lx + 5.8, 0, lx, yBot - 1.5);
        };
        c.strokeStyle = '#7c2d12'; c.lineWidth = 3.8; traceFrontPad(); c.stroke();
        const padG = c.createLinearGradient(lx, yTop, lx + 5, yBot);
        padG.addColorStop(0, '#c2410c');
        padG.addColorStop(0.5, '#fb923c');
        padG.addColorStop(1, '#ea580c');
        c.strokeStyle = padG; c.lineWidth = 2.3; traceFrontPad(); c.stroke();
      });

      // 2. Slim Front Brushed-Steel Stabilizing Tie-Bridge uniting the two front fingers
      const brG = c.createLinearGradient(0, -2, 0, 2);
      brG.addColorStop(0, '#64748b');
      brG.addColorStop(0.42, '#f8fafc');
      brG.addColorStop(1, '#334155');
      c.fillStyle = brG;
      c.strokeStyle = '#0f172a';
      c.lineWidth = 0.8;
      c.beginPath();
      c.roundRect(-4.8, -1.65, 17.2, 3.3, 1.2);
      c.fill();
      c.stroke();

      // 3. Sleek Upper Hinge Pin Bar (compact at yTop so hoseHigh above stays 100% clear!)
      c.fillStyle = '#94a3b8';
      c.strokeStyle = '#0f172a';
      c.lineWidth = 0.85;
      c.beginPath();
      c.roundRect(-10.2, yTop - 1.4, 20.4, 2.8, 1.2);
      c.fill();
      c.stroke();

      // 4. Lower Clamping Bridge Bar uniting the two lower jaw lugs
      c.fillStyle = '#94a3b8';
      c.strokeStyle = '#0f172a';
      c.lineWidth = 0.85;
      c.beginPath();
      c.roundRect(-10.0, yBot - 1.5, 20.6, 3.0, 1.3);
      c.fill();
      c.stroke();

      // 5. Two Parallel 3D Brushed-Stainless Front Fingers curving OVER the glass cooling jacket
      [-8.5, 8.5].forEach((lx) => {
        const traceFrontSteel = (xShift) => {
          c.beginPath();
          c.moveTo(lx + (xShift || 0), yTop);
          c.quadraticCurveTo(lx + 7.4 + (xShift || 0), 0, lx + 0.4 + (xShift || 0), yBot);
        };
        c.strokeStyle = '#0f172a'; c.lineWidth = 4.6; traceFrontSteel(0); c.stroke();
        const stG = c.createLinearGradient(lx, yTop, lx + 7, yBot);
        stG.addColorStop(0, '#64748b');
        stG.addColorStop(0.35, '#f1f5f9');
        stG.addColorStop(0.68, '#cbd5e1');
        stG.addColorStop(1, '#475569');
        c.strokeStyle = stG; c.lineWidth = 2.8; traceFrontSteel(0); c.stroke();
        c.strokeStyle = 'rgba(255, 255, 255, 0.90)'; c.lineWidth = 0.95; traceFrontSteel(0.65); c.stroke();

        // Upper hinge rivet pin & lower clamp lug rivet
        [yTop, yBot].forEach((ry) => {
          c.fillStyle = '#f8fafc';
          c.strokeStyle = '#0f172a';
          c.lineWidth = 0.8;
          c.beginPath();
          c.arc(lx + (ry > 0 ? 0.4 : 0), ry, 1.55, 0, Math.PI * 2);
          c.fill();
          c.stroke();
        });
      });

      // 6. Lower Threaded Tightening Screw, Compression Spring & Solid-Brass Wing-Nut (unobstructed below condenser!)
      c.fillStyle = '#cbd5e1';
      c.strokeStyle = '#0f172a';
      c.lineWidth = 0.75;
      c.fillRect(-1.1, yBot + 1.0, 2.2, 8.2);
      c.strokeRect(-1.1, yBot + 1.0, 2.2, 8.2);

      // 3-coil silver compression spring
      c.strokeStyle = '#f1f5f9';
      c.lineWidth = 0.95;
      for (let i = 0; i < 3; i++) {
        const sy = yBot + 2.2 + i * 1.45;
        c.beginPath();
        c.moveTo(-2.5, sy);
        c.lineTo(2.5, sy + 0.5);
        c.stroke();
      }
      // Sculpted solid-brass wing-nut tightener
      drawBrassWingNut(c, 0, yBot + 7.2, 0.95, 0);
    }

    c.restore();
  }

  function drawLabJack(c, st, g) {
    const lj = st.items.labjack;
    const x = lj.x;
    const botY = g.ljBotY;
    const topY = g.ljTopY;
    const midY = (botY + topY) * 0.5;
    const plateW = 126;
    const halfSpan = clamp(50 - (g.ljLift - 16) * 0.26, 26, 50);
    const activeKnob = st.hoverKind === 'labjack_knob' || st.draggingKind === 'labjack_knob';

    drawShadow(c, x, botY, 68, 7, 0.52);

    c.save();
    [-50, 50].forEach((ox) => {
      c.fillStyle = '#0f172a';
      c.beginPath(); c.roundRect(x + ox - 7, botY - 3, 14, 3.5, 1.2); c.fill();
    });

    c.lineCap = 'round';
    c.strokeStyle = '#64748b'; c.lineWidth = 4.6;
    c.beginPath();
    c.moveTo(x - halfSpan, botY - 6); c.lineTo(x, midY); c.lineTo(x - halfSpan, topY + 5);
    c.moveTo(x + halfSpan, botY - 6); c.lineTo(x, midY); c.lineTo(x + halfSpan, topY + 5);
    c.stroke();

    c.strokeStyle = '#cbd5e1'; c.lineWidth = 3.2;
    c.beginPath(); c.moveTo(x - halfSpan - 6, midY); c.lineTo(g.ljKnob.x, midY); c.stroke();
    c.strokeStyle = 'rgba(15, 23, 42, 0.55)'; c.lineWidth = 1;
    for (let tx = x - halfSpan; tx < g.ljKnob.x - 8; tx += 4) {
      c.beginPath(); c.moveTo(tx, midY - 1.6); c.lineTo(tx + 1, midY + 1.6); c.stroke();
    }

    c.strokeStyle = '#e2e8f0'; c.lineWidth = 3.4;
    c.beginPath();
    c.moveTo(x - halfSpan, botY - 6); c.lineTo(x + halfSpan, topY + 5);
    c.moveTo(x + halfSpan, botY - 6); c.lineTo(x - halfSpan, topY + 5);
    c.stroke();

    [[x, midY], [x - halfSpan, botY - 6], [x + halfSpan, botY - 6], [x - halfSpan, topY + 5], [x + halfSpan, topY + 5]].forEach(([px, py], i) => {
      c.fillStyle = i === 0 ? '#f59e0b' : '#f8fafc';
      c.strokeStyle = '#1e293b'; c.lineWidth = 0.9;
      c.beginPath(); c.arc(px, py, i === 0 ? 3.2 : 2.3, 0, Math.PI * 2); c.fill(); c.stroke();
    });

    const drawPlate = (py, isTop) => {
      const pg = c.createLinearGradient(x - plateW * 0.5, py, x + plateW * 0.5, py + 6);
      pg.addColorStop(0, '#3b82f6');
      pg.addColorStop(0.5, '#2563eb');
      pg.addColorStop(1, '#1d4ed8');
      c.fillStyle = pg;
      c.strokeStyle = 'rgba(219, 234, 254, 0.78)';
      c.lineWidth = 1.1;
      c.beginPath(); c.roundRect(x - plateW * 0.5, py, plateW, 6.2, 2.2); c.fill(); c.stroke();
      if (isTop) {
        c.fillStyle = '#0f172a';
        c.fillRect(x - plateW * 0.44, py - 1.6, plateW * 0.88, 1.8);
      }
    };
    drawPlate(botY - 8.5, false);
    drawPlate(topY, true);

    const kx = g.ljKnob.x, ky = g.ljKnob.y;
    const hg = c.createRadialGradient(kx - 2, ky - 2, 1, kx, ky, 10);
    hg.addColorStop(0, activeKnob ? '#34d399' : '#fbbf24');
    hg.addColorStop(1, activeKnob ? '#065f46' : '#b45309');
    c.fillStyle = hg;
    c.strokeStyle = activeKnob ? '#a7f3d0' : '#fef3c7';
    c.lineWidth = 1.4;
    c.beginPath(); c.roundRect(kx - 5, ky - 10.5, 11, 21, 3.5); c.fill(); c.stroke();

    c.strokeStyle = 'rgba(15, 23, 42, 0.55)'; c.lineWidth = 1;
    for (let ry = ky - 7; ry <= ky + 7; ry += 3.5) {
      c.beginPath(); c.moveTo(kx - 4, ry); c.lineTo(kx + 5, ry); c.stroke();
    }
    c.fillStyle = activeKnob ? '#ecfdf5' : '#fef3c7';
    c.font = '800 9px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('⇅', kx + 14, ky);
    c.restore();
  }

  function drawHotplate(c, st, g) {
    const x = g.hpX;
    const botY = g.hpBotY;
    const hpW = 128, hpL = x - hpW * 0.5, hpTop = g.hpTopY;
    const heatGlow = clamp((st.plateTemp - 27) / 65, 0, 1);

    if (!g.hpOnJack) drawShadow(c, x, botY, 68, 7, 0.50);

    const bodyG = c.createLinearGradient(hpL, hpTop, hpL + hpW, botY);
    bodyG.addColorStop(0, '#475569'); bodyG.addColorStop(0.5, '#2d3d52'); bodyG.addColorStop(1, '#192330');
    c.fillStyle = bodyG; c.strokeStyle = 'rgba(203, 224, 248, 0.48)'; c.lineWidth = 1.35;
    c.beginPath();
    c.moveTo(hpL + 6, hpTop + 6);
    c.lineTo(hpL + hpW - 6, hpTop + 6);
    c.lineTo(hpL + hpW, botY - 3);
    c.quadraticCurveTo(hpL + hpW, botY, hpL + hpW - 5, botY);
    c.lineTo(hpL + 5, botY);
    c.quadraticCurveTo(hpL, botY, hpL, botY - 3);
    c.closePath();
    c.fill(); c.stroke();

    c.fillStyle = '#1e293b';
    c.strokeStyle = '#64748b'; c.lineWidth = 1.2;
    c.beginPath(); c.ellipse(x, hpTop + 6, 50, 7.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    if (heatGlow > 0.02) {
      const rg = c.createRadialGradient(x, hpTop + 6, 4, x, hpTop + 6, 54);
      rg.addColorStop(0, `rgba(255, 146, 72, ${0.96 * heatGlow})`);
      rg.addColorStop(0.55, `rgba(239, 68, 68, ${0.78 * heatGlow})`);
      rg.addColorStop(1, 'rgba(239, 68, 68, 0)');
      c.fillStyle = rg;
      c.beginPath(); c.ellipse(x, hpTop + 6, 54, 15, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = `rgba(254, 215, 170, ${0.74 * heatGlow})`; c.lineWidth = 1.25;
      c.beginPath(); c.ellipse(x, hpTop + 6, 32, 4.4, 0, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.ellipse(x, hpTop + 6, 18, 2.5, 0, 0, Math.PI * 2); c.stroke();
    }

    c.fillStyle = '#070e18'; c.strokeStyle = 'rgba(125, 211, 252, 0.35)'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(hpL + 9, hpTop + 15, 44, 20, 4); c.fill(); c.stroke();
    c.fillStyle = st.heaterOn ? '#fb923c' : '#cbd5e1';
    c.font = '700 10px ui-monospace, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(`${Math.round(st.targetTemp)}°C`, hpL + 31, hpTop + 25);

    const sw = g.hpSwitch;
    c.fillStyle = st.heaterOn ? '#ea580c' : '#1e293b';
    c.strokeStyle = st.heaterOn ? '#fed7aa' : '#94a3b8'; c.lineWidth = 1.35;
    c.beginPath(); c.roundRect(sw.x - 11, sw.y - 10, 22, 20, 4.5); c.fill(); c.stroke();
    c.fillStyle = '#ffffff'; c.font = '700 11.5px system-ui';
    c.fillText('⏻', sw.x, sw.y + 0.5);

    const kn = g.hpKnob;
    const draggingKnob = st.draggingKind === 'stove_knob';
    for (let k = 0; k <= 5; k++) {
      const a = (-215 + (k / 5) * 250) * Math.PI / 180;
      c.fillStyle = 'rgba(226, 232, 240, 0.65)';
      c.beginPath(); c.arc(kn.x + Math.cos(a) * 16.5, kn.y + Math.sin(a) * 16.5, 1.0, 0, Math.PI * 2); c.fill();
    }
    const kg = c.createRadialGradient(kn.x - 3, kn.y - 3, 2, kn.x, kn.y, 13.5);
    kg.addColorStop(0, '#475569'); kg.addColorStop(1, '#0f172a');
    c.fillStyle = kg;
    c.strokeStyle = draggingKnob ? '#4ade80' : '#cbd5e1';
    c.lineWidth = 1.5;
    c.beginPath(); c.arc(kn.x, kn.y, 13, 0, Math.PI * 2); c.fill(); c.stroke();

    const kAng = (-215 + ((st.targetTemp - 25) / 75) * 250) * Math.PI / 180;
    c.strokeStyle = '#fb923c'; c.lineWidth = 2.5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(kn.x + Math.cos(kAng) * 2.5, kn.y + Math.sin(kAng) * 2.5);
    c.lineTo(kn.x + Math.cos(kAng) * 10.5, kn.y + Math.sin(kAng) * 10.5);
    c.stroke();

    if (draggingKnob) {
      c.save();
      c.fillStyle = 'rgba(9, 18, 32, 0.94)';
      c.strokeStyle = '#4ade80';
      c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(kn.x - 34, kn.y - 38, 68, 19, 6); c.fill(); c.stroke();
      c.fillStyle = '#ecfdf5'; c.font = '800 10px ui-monospace, monospace';
      c.fillText(`◀ ${Math.round(st.targetTemp)}°C ▶`, kn.x, kn.y - 28.5);
      c.restore();
    }
  }

  // -------------------- SPLIT-PASS DISTILLATION FLASK (TRUE 2.5D INNER/OUTER & NO DASHED LINES) --------------------

  function traceDistillationFlaskEnvelope(ctx, fx, fy, R, neckHW, neckTopY, shoulderY) {
    const startAng = -Math.PI * 0.5 + Math.asin(neckHW / R);
    const endAng = Math.PI * 1.5 - Math.asin(neckHW / R);
    ctx.moveTo(fx - neckHW, neckTopY);
    ctx.lineTo(fx - neckHW, shoulderY - 4);
    ctx.quadraticCurveTo(fx - neckHW, shoulderY, fx - neckHW - 1.2, shoulderY + 2.5);
    ctx.arc(fx, fy, R, endAng, startAng, true);
    ctx.quadraticCurveTo(fx + neckHW, shoulderY, fx + neckHW, shoulderY - 4);
    ctx.lineTo(fx + neckHW, neckTopY);
  }

  // PASS 1 (BEHIND Stopper & Thermometer): Shadow, Back Glass Cavity, Back Rim, Liquid, Bubbles, Vapor & Side-Arm!
  function drawDistillationFlaskBack(c, st, g) {
    const fx = g.fx, fy = g.fy, R = FLASK_R;
    const neckHW = 10.5;
    const neckTopY = fy - 104;
    const shoulderY = fy - Math.sqrt(R * R - neckHW * neckHW);
    const boilStrength = clamp((st.liquidTemp - 71) / 10, 0, 1) * (st.heaterOn && !st.batchDone ? 1 : 0);

    if (!st.items.flask.clamped) drawShadow(c, fx, fy + R, 34, 5.5, 0.38);

    // Back half of flared top mouth rim (PI -> 2*PI, sits BEHIND rubber stopper!)
    c.save();
    c.strokeStyle = 'rgba(186, 224, 248, 0.68)';
    c.lineWidth = 1.65;
    c.beginPath();
    c.ellipse(fx, neckTopY, neckHW + 1.4, 2.6, 0, Math.PI, Math.PI * 2);
    c.stroke();

    // Subtle dark recessed interior backing inside flask so inner liquid/bubbles/thermometer pop cleanly
    c.beginPath();
    traceDistillationFlaskEnvelope(c, fx, fy, R, neckHW, neckTopY, shoulderY);
    c.closePath();
    c.fillStyle = 'rgba(6, 16, 30, 0.28)';
    c.fill();
    c.restore();

    c.save();
    c.beginPath();
    c.arc(fx, fy, R - 1.5, 0, Math.PI * 2);
    c.rect(fx - neckHW + 1, neckTopY, (neckHW - 1) * 2, fy - neckTopY);
    c.clip();

    // Porous pumice boiling stones at bottom (only rendered when Đá bọt has been added!)
    const hasChips = !!(st.items.chips && st.items.chips.inFlask);
    if (hasChips) {
      [[-9, R - 5.5], [-2, R - 3.8], [6, R - 4.8], [12, R - 7.5]].forEach(([ox, oy], idx) => {
        c.fillStyle = idx % 2 === 0 ? '#f1f5f9' : '#cbd5e1';
        c.beginPath();
        c.moveTo(fx + ox - 3, fy + oy);
        c.lineTo(fx + ox, fy + oy - 3.6);
        c.lineTo(fx + ox + 3.5, fy + oy - 0.8);
        c.lineTo(fx + ox + 1.8, fy + oy + 2.2);
        c.closePath(); c.fill();
      });
    }

    // Colorless water-ethanol solution + realistic rolling ebullition (NO dashed reference line!)
    let liqY = fy + R;
    if (st.flaskVol > 0.05) {
      const fillFrac = clamp(Math.pow(clamp(st.flaskVol / 85, 0, 1), 0.78), 0.06, 0.86);
      liqY = fy + R - fillFrac * (R * 1.72);
      const halfChord = Math.sqrt(Math.max(12, R * R - Math.pow(liqY - fy, 2)));
      const tWave = st.modelTime * 5.2 + performance.now() * 0.008;
      const bumpMult = hasChips ? 1.0 : 2.35;

      const waveOffset = (xOff) => {
        if (boilStrength <= 0.01) return 0;
        return (Math.sin(xOff * 0.24 + tWave) * 1.6 + Math.cos(xOff * 0.41 - tWave * 1.3) * 1.0) * boilStrength * bumpMult;
      };

      // Clear colorless liquid body with crisp refractive contrast against empty headspace
      const lg = c.createLinearGradient(fx - R, liqY, fx + R, fy + R);
      lg.addColorStop(0, 'rgba(218, 240, 255, 0.36)');
      lg.addColorStop(0.55, 'rgba(188, 224, 250, 0.44)');
      lg.addColorStop(1, 'rgba(152, 202, 240, 0.52)');
      c.fillStyle = lg;
      c.beginPath();
      c.moveTo(fx - R, fy + R + 4);
      c.lineTo(fx - R, liqY + waveOffset(-R));
      for (let sx = -R + 4; sx <= R; sx += 4) {
        c.lineTo(fx + sx, liqY + waveOffset(sx));
      }
      c.lineTo(fx + R, fy + R + 4);
      c.closePath();
      c.fill();

      // 3D perspective meniscus + rolling boil wave highlight
      c.fillStyle = 'rgba(244, 251, 255, 0.26)';
      c.strokeStyle = 'rgba(255, 255, 255, 0.95)';
      c.lineWidth = 1.5;
      if (boilStrength > 0.02) {
        c.beginPath();
        for (let i = 0; i <= 24; i++) {
          const u = i / 24;
          const ang = u * Math.PI * 2;
          const ex = fx + Math.cos(ang) * halfChord * 0.96;
          const ey = liqY + Math.sin(ang) * 3.8 + waveOffset(Math.cos(ang) * halfChord) * 0.75;
          if (i === 0) c.moveTo(ex, ey); else c.lineTo(ex, ey);
        }
        c.closePath();
        c.fill(); c.stroke();
      } else {
        c.beginPath(); c.ellipse(fx, liqY, halfChord * 0.95, 4.0, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      }

      // Realistic rising nucleation bubbles (expanding & wobbling as they ascend!)
      const liqDepth = Math.max(8, (fy + R - 6) - liqY);
      st.flaskBubbles.forEach((b) => {
        const u = clamp(b.y / liqDepth, 0, 1);
        const by = (fy + R - 6) - b.y;
        if (by < liqY + 0.8) return;
        const wobbleX = Math.sin(u * 9.5 + (b.phase || 0)) * (1.2 + u * 1.8);
        const bx = fx + b.rx + wobbleX;
        const br = b.r * (0.75 + u * 0.85);

        c.fillStyle = 'rgba(240, 249, 255, 0.16)';
        c.strokeStyle = 'rgba(255, 255, 255, 0.88)';
        c.lineWidth = 0.9;
        c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#ffffff';
        c.beginPath(); c.arc(bx - br * 0.32, by - br * 0.32, Math.max(0.45, br * 0.26), 0, Math.PI * 2); c.fill();
      });

      // Bursting surface bubble domes & capillary pop-rings along boiling meniscus!
      (st.flaskSurfacePops || []).forEach((pop) => {
        const px = fx + clamp(pop.rx, -halfChord * 0.82, halfChord * 0.82);
        const py = liqY + waveOffset(pop.rx) * 0.6;
        const a = clamp(1 - pop.u, 0, 1);
        if (pop.u < 0.45) {
          const dr = 1.6 + pop.u * 4.5;
          c.strokeStyle = `rgba(255, 255, 255, ${0.85 * a})`;
          c.fillStyle = `rgba(240, 250, 255, ${0.22 * a})`;
          c.lineWidth = 0.95;
          c.beginPath(); c.arc(px, py, dr, Math.PI, Math.PI * 2); c.fill(); c.stroke();
        } else {
          const rr = 2.5 + (pop.u - 0.45) * 14;
          c.strokeStyle = `rgba(248, 252, 255, ${0.72 * a})`;
          c.lineWidth = 0.85;
          c.beginPath(); c.ellipse(px, py, rr, rr * 0.28, 0, 0, Math.PI * 2); c.stroke();
          const jetY = py - Math.sin(((pop.u - 0.45) / 0.55) * Math.PI) * 5.5;
          c.fillStyle = `rgba(255, 255, 255, ${0.85 * a})`;
          c.beginPath(); c.arc(px, jetY, 0.85, 0, Math.PI * 2); c.fill();
        }
      });
    }

    // COLORLESS & TRANSPARENT ETHANOL VAPOR SHIMMER rising inside bulb & neck!
    if (st.vaporIntensity > 0.02) {
      const vi = st.vaporIntensity;
      const vg = c.createLinearGradient(0, neckTopY + 4, 0, liqY);
      vg.addColorStop(0, `rgba(241, 248, 255, ${0.22 * vi})`);
      vg.addColorStop(0.55, `rgba(232, 244, 255, ${0.15 * vi})`);
      vg.addColorStop(1, `rgba(226, 240, 255, ${0.06 * vi})`);
      c.fillStyle = vg;
      c.fillRect(fx - R, neckTopY, R * 2, Math.max(0, liqY - neckTopY));

      st.flaskVaporPlumes.forEach((pl) => {
        const py = lerp(liqY - 4, neckTopY + 12, pl.u);
        const narrow = pl.u > 0.52 ? lerp(1, 0.26, (pl.u - 0.52) / 0.48) : 1;
        const px = fx + Math.sin(pl.u * 7 + pl.seed) * 14 * narrow;
        const pr = (6 + pl.u * 8.5) * (pl.u > 0.62 ? 0.62 : 1);
        const alpha = Math.sin(pl.u * Math.PI) * 0.28 * vi;
        const pg = c.createRadialGradient(px, py, 1, px, py, pr);
        pg.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        pg.addColorStop(1, 'rgba(240, 248, 255, 0)');
        c.fillStyle = pg;
        c.beginPath(); c.arc(px, py, pr, 0, Math.PI * 2); c.fill();
      });
    }
    c.restore();

    // Hollow Side-Arm with COLORLESS vapor wisps
    const lumenTint = st.vaporIntensity > 0.04 ? `rgba(240, 248, 255, ${0.28 * st.vaporIntensity})` : null;
    drawHollowGlassTube(c, (p) => {
      p.moveTo(g.flaskSideBase.x - 1.5, g.flaskSideBase.y);
      p.lineTo(g.flaskSideTip.x, g.flaskSideTip.y);
    }, 7.6, lumenTint);

    c.strokeStyle = 'rgba(226, 244, 255, 0.72)'; c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(fx + neckHW, g.flaskSideBase.y - 6.5);
    c.quadraticCurveTo(fx + neckHW + 2, g.flaskSideBase.y - 2.5, fx + neckHW + 7, g.flaskSideBase.y - 0.5);
    c.moveTo(fx + neckHW, g.flaskSideBase.y + 6.5);
    c.quadraticCurveTo(fx + neckHW + 2, g.flaskSideBase.y + 3.2, fx + neckHW + 6.5, g.flaskSideBase.y + 5.8);
    c.stroke();

    if (st.vaporIntensity > 0.04) {
      st.sideArmWisps.forEach((w) => {
        const wx = lerp(g.flaskSideBase.x, g.flaskSideTip.x, w.u);
        const wy = lerp(g.flaskSideBase.y, g.flaskSideTip.y, w.u);
        c.fillStyle = `rgba(248, 252, 255, ${0.52 * st.vaporIntensity * Math.sin(w.u * Math.PI)})`;
        c.beginPath(); c.ellipse(wx, wy, 4.2, 1.8, 0.405, 0, Math.PI * 2); c.fill();
      });
    }
  }

  // PASS 2 (IN FRONT OF Inserted Lower Stopper & Lower Thermometer Stem!): Outer Borosilicate Envelope, Frosted Neck & Front Rim!
  function drawDistillationFlaskFront(c, st, g) {
    const fx = g.fx, fy = g.fy, R = FLASK_R;
    const neckHW = 10.5;
    const neckTopY = fy - 104;
    const shoulderY = fy - Math.sqrt(R * R - neckHW * neckHW);

    c.save();
    // Front borosilicate bulb curvature sheen
    const bulbG = c.createRadialGradient(fx - 15, fy - 15, 5, fx, fy, R);
    bulbG.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
    bulbG.addColorStop(0.66, 'rgba(186, 226, 252, 0.06)');
    bulbG.addColorStop(1, 'rgba(205, 236, 255, 0.34)');
    c.fillStyle = bulbG;
    c.beginPath(); traceDistillationFlaskEnvelope(c, fx, fy, R, neckHW, neckTopY, shoulderY); c.closePath(); c.fill();

    // Translucent front neck glass sheen crossing OVER the inner thermometer stem & bulb!
    const neckG = c.createLinearGradient(fx - neckHW, 0, fx + neckHW, 0);
    neckG.addColorStop(0, 'rgba(212, 238, 255, 0.32)');
    neckG.addColorStop(0.38, 'rgba(255, 255, 255, 0.07)');
    neckG.addColorStop(0.65, 'rgba(186, 224, 250, 0.06)');
    neckG.addColorStop(1, 'rgba(200, 232, 252, 0.30)');
    c.fillStyle = neckG;
    c.fillRect(fx - neckHW, neckTopY, neckHW * 2, shoulderY - neckTopY);

    // Outer glass wall contour
    c.strokeStyle = 'rgba(226, 244, 255, 0.86)';
    c.lineWidth = 1.65;
    c.beginPath();
    const sAng = -Math.PI * 0.5 + Math.asin(neckHW / R);
    const eAng = Math.PI * 1.5 - Math.asin(neckHW / R);
    c.moveTo(fx - neckHW, neckTopY);
    c.lineTo(fx - neckHW, shoulderY);
    c.arc(fx, fy, R, eAng, sAng, true);
    c.lineTo(fx + neckHW, g.flaskSideBase.y + 4.5);
    c.moveTo(fx + neckHW, g.flaskSideBase.y - 4.5);
    c.lineTo(fx + neckHW, neckTopY);
    c.stroke();

    c.save();
    c.fillStyle = 'rgba(241, 245, 249, 0.58)';
    c.font = '700 7.5px ui-monospace, monospace';
    c.textAlign = 'center';
    c.fillText('250mL', fx + 12, fy - 12);
    c.font = '600 5.5px system-ui';
    c.fillText('BORO 3.3', fx + 12, fy - 5);
    c.restore();

    // Translucent frosted neck ground-glass collar veiling the inserted lower half of rubber stopper!
    const collarG = c.createLinearGradient(fx - neckHW, 0, fx + neckHW, 0);
    collarG.addColorStop(0, 'rgba(232, 245, 255, 0.52)');
    collarG.addColorStop(0.42, 'rgba(210, 232, 248, 0.24)');
    collarG.addColorStop(1, 'rgba(222, 240, 252, 0.48)');
    c.fillStyle = collarG;
    c.strokeStyle = 'rgba(236, 248, 255, 0.68)';
    c.lineWidth = 0.95;
    c.beginPath();
    c.roundRect(fx - neckHW - 0.3, neckTopY + 1.0, (neckHW + 0.3) * 2, 12.2, 1.8);
    c.fill(); c.stroke();

    if (!st.items.condenser.joinedFlask || !st.items.condenser.onBench) {
      drawGroundGlassJoint(c, g.flaskSideTip.x - 5, g.flaskSideTip.y - 2, 0.405, 12, 8.6, false);
    }

    // Crisp outer glass specular reflection arcs (neck streak visibly runs IN FRONT OF thermometer stem!)
    c.strokeStyle = 'rgba(255, 255, 255, 0.58)'; c.lineWidth = 2.2; c.lineCap = 'round';
    c.beginPath(); c.arc(fx, fy, R - 5.8, Math.PI * 0.72, Math.PI * 1.18); c.stroke();
    c.strokeStyle = 'rgba(255, 255, 255, 0.62)'; c.lineWidth = 1.45;
    c.beginPath(); c.moveTo(fx - neckHW + 3.2, neckTopY + 14); c.lineTo(fx - neckHW + 3.2, shoulderY - 3); c.stroke();

    // FRONT HALF of flared mouth rim (0 -> PI) wrapping BOLDLY IN FRONT OF rubber stopper!
    c.strokeStyle = 'rgba(248, 253, 255, 0.98)'; c.lineWidth = 2.1;
    c.beginPath(); c.ellipse(fx, neckTopY, neckHW + 1.4, 2.6, 0, 0, Math.PI); c.stroke();
    c.restore();
  }

  function drawStopperAndThermometer(c, st, g) {
    const ins = st.items.stopper.inserted && st.items.flask.onBench;
    const sx = ins ? g.flaskMouth.x : st.items.stopper.x;
    const sy = ins ? (g.flaskMouth.y + 3) : st.items.stopper.y;
    if (!ins) drawShadow(c, sx, sy + 28, 20, 4.5, 0.35);

    const thTop = sy - 92;
    const thBot = ins ? (g.flaskSideBase.y - 1.5) : (sy + 24);
    const tempVal = ins ? st.vaporTemp : 25;
    const mFrac = clamp(tempVal / 100, 0.06, 1);
    const mTopY = (sy - 8) - mFrac * ((sy - 8) - (thTop + 8));

    // 1. LOWER thermometer glass stem & red bulb (extends DOWN from stopper bottom into flask neck!)
    drawHollowGlassTube(c, (p) => { p.moveTo(sx, sy + 6); p.lineTo(sx, thBot); }, 4.8, 'rgba(226, 242, 255, 0.14)');
    c.strokeStyle = '#ef4444'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(sx, thBot); c.lineTo(sx, sy + 6); c.stroke();
    c.fillStyle = '#dc2626'; c.strokeStyle = 'rgba(255,255,255,0.72)'; c.lineWidth = 0.8;
    c.beginPath(); c.arc(sx, thBot + 2.0, 3.4, 0, Math.PI * 2); c.fill(); c.stroke();
    // Tiny specular dot on red thermometer bulb
    c.fillStyle = 'rgba(255, 255, 255, 0.72)';
    c.beginPath(); c.arc(sx - 1.1, thBot + 0.9, 0.9, 0, Math.PI * 2); c.fill();

    // 2. High-contrast 3D Terracotta-Amber Laboratory Rubber Stopper with drilled center bore!
    const rg = c.createLinearGradient(sx - 12.4, 0, sx + 12.4, 0);
    rg.addColorStop(0, '#9a3412');
    rg.addColorStop(0.36, '#ea580c');
    rg.addColorStop(0.68, '#c2410c');
    rg.addColorStop(1, '#7c2d12');
    c.fillStyle = rg; c.strokeStyle = '#fdba74'; c.lineWidth = 1.05;
    c.beginPath();
    c.moveTo(sx - 12.2, sy - 8.5);
    c.lineTo(sx + 12.2, sy - 8.5);
    c.lineTo(sx + 9.4, sy + 8.5);
    c.lineTo(sx - 9.4, sy + 8.5);
    c.closePath();
    c.fill(); c.stroke();

    // 3D elliptical top face of rubber stopper + central drilled bore hole
    c.fillStyle = '#d9531e';
    c.strokeStyle = '#fed7aa';
    c.lineWidth = 0.95;
    c.beginPath();
    c.ellipse(sx, sy - 8.5, 12.2, 2.5, 0, 0, Math.PI * 2);
    c.fill(); c.stroke();

    // Dark recessed bore hole where thermometer passes through rubber stopper
    c.fillStyle = '#431407';
    c.beginPath();
    c.ellipse(sx, sy - 8.5, 3.2, 1.1, 0, 0, Math.PI * 2);
    c.fill();

    // 3. UPPER thermometer shaft emerging OUT of stopper's central bore hole (clearly OUTSIDE!)
    drawHollowGlassTube(c, (p) => { p.moveTo(sx, thTop); p.lineTo(sx, sy - 8.3); }, 5.0, 'rgba(248, 252, 255, 0.22)');
    // White enamel backing stripe inside upper thermometer glass
    c.strokeStyle = 'rgba(248, 250, 252, 0.55)'; c.lineWidth = 2.0;
    c.beginPath(); c.moveTo(sx + 0.5, thTop + 4); c.lineTo(sx + 0.5, sy - 9.2); c.stroke();
    // Red thermometer column above stopper
    c.strokeStyle = '#ef4444'; c.lineWidth = 1.85;
    c.beginPath(); c.moveTo(sx, sy - 8.5); c.lineTo(sx, mTopY); c.stroke();

    // Front rubber lip of stopper bore wrapping around the emerging thermometer stem!
    c.strokeStyle = '#9a3412'; c.lineWidth = 1.2;
    c.beginPath();
    c.ellipse(sx, sy - 8.4, 3.3, 1.15, 0, 0, Math.PI);
    c.stroke();

    // Clean thermometer graduation ticks (NO horizontal dashed alignment line!)
    c.font = '600 7.8px ui-monospace, monospace'; c.textAlign = 'left';
    [{ l: '100', y: thTop + 8 }, { l: '78', y: (sy - 8) - 0.783 * ((sy - 8) - (thTop + 8)) }, { l: '50', y: (thTop + sy) * 0.5 }, { l: '0', y: sy - 10 }].forEach((tk) => {
      c.fillStyle = tk.l === '78' ? '#4ade80' : 'rgba(226, 242, 255, 0.82)';
      c.fillRect(sx + 2.8, tk.y, 4.2, 1);
      c.fillText(tk.l, sx + 8.2, tk.y + 2.5);
    });
  }

  // -------------------- PHOTOREALISTIC 2.5D LAYERED LIEBIG & GRAHAM CONDENSER --------------------

  function traceCondenserJacketPath(c, bodyHalf, sealHalf, outerR, innerTubeR) {
    c.beginPath();
    c.moveTo(-bodyHalf, -outerR);
    c.lineTo(bodyHalf, -outerR);
    // Right blown-glass tapered ring-seal shoulder
    c.bezierCurveTo(bodyHalf + 6.5, -outerR, sealHalf - 4.0, -innerTubeR - 1.3, sealHalf, -innerTubeR);
    c.lineTo(sealHalf, innerTubeR);
    c.bezierCurveTo(sealHalf - 4.0, innerTubeR + 1.3, bodyHalf + 6.5, outerR, bodyHalf, outerR);
    c.lineTo(-bodyHalf, outerR);
    // Left blown-glass tapered ring-seal shoulder
    c.bezierCurveTo(-bodyHalf - 6.5, outerR, -sealHalf + 4.0, innerTubeR + 1.3, -sealHalf, innerTubeR);
    c.lineTo(-sealHalf, -innerTubeR);
    c.bezierCurveTo(-sealHalf + 4.0, -innerTubeR - 1.3, -bodyHalf - 6.5, -outerR, -bodyHalf, -outerR);
    c.closePath();
  }

  function drawGrahamCondenser(c, st, g) {
    const { cx, cy, cAng, cHalfLen } = g;
    const isGraham = st.condenserType === 'graham';
    const bodyHalf = 79.5;      // cylindrical jacket section (-79.5 to +79.5)
    const sealHalf = 93.0;      // concentric ring-seal ends (-93 to +93)
    const jacketR = 14.3;       // outer borosilicate wall radius
    const wallT = 1.9;          // visible borosilicate wall thickness
    const innerR = jacketR - wallT; // water cavity radius = 12.4
    const innerTubeR = 4.2;     // inner vapor tube outer radius (Liebig)
    const boreR = 3.0;          // inner vapor tube lumen radius
    const turns = 10, coilStart = -78.5, coilEnd = 78.5, coilSpan = coilEnd - coilStart;
    const coilAmp = 7.6;

    const wLvl = clamp(st.waterInCondenser, 0, 1);
    const hasWater = wLvl > 0.02;
    const vapFlow = st.condenserVaporLevel;
    const flowing = !!(st.pumpRunningEffective && hasWater);
    const lowAttached = !!(st.items.hoseLow && st.items.hoseLow.onBench && st.items.hoseLow.attached && st.items.pump.onBench);
    const highAttached = !!(st.items.hoseHigh && st.items.hoseHigh.onBench && st.items.hoseHigh.attached && st.items.basin.onBench);

    if (!st.items.condenser.clamped && !st.items.condenser.joinedFlask) {
      drawShadow(c, cx, cy + 25, 78, 5.5, 0.36);
    }

    c.save();
    c.translate(cx, cy);
    c.rotate(cAng);

    // =========================================================================
    // LAYER 1 (BACK-MOST): Outer Jacket Back Cavity & Back Elliptical Ring-Seals
    // =========================================================================
    // Deep recessed glass backing (dims Stand 2 rear clamp fingers behind the glass!)
    const backCavG = c.createLinearGradient(0, -jacketR, 0, jacketR);
    backCavG.addColorStop(0, 'rgba(14, 32, 54, 0.44)');
    backCavG.addColorStop(0.5, 'rgba(6, 17, 32, 0.34)');
    backCavG.addColorStop(1, 'rgba(10, 26, 46, 0.50)');
    c.fillStyle = backCavG;
    traceCondenserJacketPath(c, bodyHalf, sealHalf, jacketR, innerTubeR + 0.5);
    c.fill();

    // Back halves of 3D elliptical shoulder rings & fused glass ring-seals (curving toward -x BEHIND inner tube!)
    c.strokeStyle = 'rgba(128, 186, 224, 0.36)';
    c.lineWidth = 1.05;
    [-bodyHalf, bodyHalf].forEach((sx) => {
      c.beginPath();
      c.ellipse(sx, 0, 3.3, jacketR - 0.6, 0, Math.PI * 0.5, Math.PI * 1.5);
      c.stroke();
    });
    c.strokeStyle = 'rgba(142, 200, 236, 0.42)';
    c.lineWidth = 1.25;
    [-sealHalf, sealHalf].forEach((sx) => {
      c.beginPath();
      c.ellipse(sx, 0, 1.9, innerTubeR + 1.0, 0, Math.PI * 0.5, Math.PI * 1.5);
      c.stroke();
    });

    // =========================================================================
    // LAYER 2 (BACK HALF OF COOLING WATER — BEHIND THE INNER TUBE!)
    // =========================================================================
    // Progressive rising water fill from lower inlet (+sealHalf) upward to upper outlet (-sealHalf)
    const waterFillLeftX = wLvl >= 0.99 ? (-sealHalf - 2) : lerp(sealHalf - 1, -sealHalf + 1, wLvl);

    const clipWaterRegion = () => {
      traceCondenserJacketPath(c, bodyHalf - 0.5, sealHalf - 2.0, innerR, innerTubeR + 0.7);
      c.clip();
      if (wLvl < 0.99) {
        c.beginPath();
        // Slight horizontal-gravity tilt on rising water front as condenser fills
        c.moveTo(waterFillLeftX - 4.5, -innerR - 2);
        c.lineTo(sealHalf + 4, -innerR - 2);
        c.lineTo(sealHalf + 4, innerR + 2);
        c.lineTo(waterFillLeftX + 4.5, innerR + 2);
        c.closePath();
        c.clip();
      }
    };

    if (hasWater) {
      c.save();
      clipWaterRegion();

      // Deeper, cooler back-half water gradient (cooler blue near lower inlet +x, slightly lighter toward warm outlet -x)
      const backWG = c.createLinearGradient(bodyHalf, -innerR, -bodyHalf, innerR);
      backWG.addColorStop(0, `rgba(10, 110, 184, ${0.42 * wLvl})`);
      backWG.addColorStop(0.55, `rgba(22, 134, 206, ${0.34 * wLvl})`);
      backWG.addColorStop(1, `rgba(38, 156, 224, ${0.28 * wLvl})`);
      c.fillStyle = backWG;
      c.fillRect(-sealHalf, -innerR, sealHalf * 2, innerR * 2);

      // Rear-plane distant water streamlines & micro-bubbles (dimmer & lower contrast -> reads BEHIND inner tube!)
      if (flowing) {
        for (let row = 0; row < 2; row++) {
          const wy = row === 0 ? -8.4 : 8.4;
          for (let k = 0; k < 4; k++) {
            const u = (st.waterFlowPhase * 0.85 + k * 0.25 + row * 0.13) % 1;
            // Counter-current: flows from right (+76) leftward toward (-76)!
            const sx = lerp(78, -78, u);
            const segLen = 20;
            const sg = c.createLinearGradient(sx + segLen * 0.5, wy, sx - segLen * 0.5, wy);
            sg.addColorStop(0, 'rgba(148, 224, 255, 0)');
            sg.addColorStop(0.5, 'rgba(148, 224, 255, 0.24)');
            sg.addColorStop(1, 'rgba(148, 224, 255, 0)');
            c.strokeStyle = sg;
            c.lineWidth = 1.0;
            c.beginPath();
            c.moveTo(sx + segLen * 0.5, wy);
            c.lineTo(sx - segLen * 0.5, wy);
            c.stroke();
          }
        }
        // Subtle distant rear micro-bubbles behind inner tube
        for (let b = 0; b < 6; b++) {
          const u = (st.waterFlowPhase * 0.72 + b * 0.167) % 1;
          const bx = lerp(74, -74, u);
          const by = Math.sin(u * 10 + b * 2.1) * 8.2;
          c.fillStyle = 'rgba(186, 236, 255, 0.28)';
          c.beginPath(); c.arc(bx, by, 0.75, 0, Math.PI * 2); c.fill();
        }
      }
      c.restore();
    }

    // =========================================================================
    // LAYER 3: OPEN-AIR STEMS (OUTSIDE JACKET — SAME DOUBLE-WALL PROFILE, CRISP & UNVEILED!)
    // =========================================================================
    const drawOpenAirStem = (x0, x1, tint, hasCondensate) => {
      const len = x1 - x0;
      const stemG = c.createLinearGradient(0, -innerTubeR, 0, innerTubeR);
      stemG.addColorStop(0, 'rgba(224, 245, 255, 0.84)');
      stemG.addColorStop(0.24, 'rgba(22, 42, 66, 0.58)');
      stemG.addColorStop(0.5, 'rgba(7, 18, 32, 0.84)');
      stemG.addColorStop(0.76, 'rgba(18, 36, 58, 0.58)');
      stemG.addColorStop(1, 'rgba(206, 236, 254, 0.82)');
      c.fillStyle = stemG;
      c.fillRect(x0, -innerTubeR, len, innerTubeR * 2);

      if (tint) {
        c.fillStyle = tint;
        c.fillRect(x0, -boreR, len, boreR * 2);
      }
      if (hasCondensate && vapFlow > 0.04) {
        c.fillStyle = `rgba(232, 248, 255, ${0.58 * vapFlow})`;
        c.fillRect(x0, 1.0, len, boreR - 1.0);
      }

      // Crisp unveiled borosilicate outer walls & inner bore lines (noticeably brighter than inside jacket!)
      c.strokeStyle = 'rgba(232, 248, 255, 0.94)';
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(x0, -innerTubeR); c.lineTo(x1, -innerTubeR);
      c.moveTo(x0, innerTubeR); c.lineTo(x1, innerTubeR);
      c.stroke();

      c.strokeStyle = 'rgba(164, 212, 242, 0.52)';
      c.lineWidth = 0.75;
      c.beginPath();
      c.moveTo(x0, -boreR); c.lineTo(x1, -boreR);
      c.moveTo(x0, boreR); c.lineTo(x1, boreR);
      c.stroke();

      // Bright crisp open-air specular reflection (aligned seamlessly with inner tube highlight!)
      c.strokeStyle = 'rgba(255, 255, 255, 0.88)';
      c.lineWidth = 1.15;
      c.beginPath();
      c.moveTo(x0 + 2, -innerTubeR + 1.5); c.lineTo(x1 - 2, -innerTubeR + 1.5);
      c.stroke();
    };

    const upperStemTint = vapFlow > 0.04 ? `rgba(241, 248, 255, ${0.30 * vapFlow})` : null;
    const lowerStemTint = (vapFlow > 0.04 && hasWater) ? `rgba(226, 244, 255, ${0.38 * vapFlow})` : upperStemTint;
    drawOpenAirStem(-cHalfLen, -sealHalf + 0.5, upperStemTint, false);
    drawOpenAirStem(sealHalf - 0.5, cHalfLen, lowerStemTint, hasWater);

    // =========================================================================
    // LAYER 4: INNER CORE (INSIDE THE ANNULAR WATER JACKET!)
    // =========================================================================
    if (isGraham) {
      // ---- GRAHAM SPIRAL: PASS 4A — BACK HALF OF 3D HELICAL COIL (COOLER, DARKER & RECESSED!) ----
      const steps = turns * 18;
      for (let i = 0; i < steps; i++) {
        const u0 = i / steps, u1 = (i + 1) / steps;
        const um = (u0 + u1) * 0.5;
        const phase = um * Math.PI * 2 * turns;
        if (Math.cos(phase) >= 0) continue;
        const x0 = coilStart + u0 * coilSpan, y0 = Math.sin(u0 * Math.PI * 2 * turns) * coilAmp;
        const x1 = coilStart + u1 * coilSpan, y1 = Math.sin(u1 * Math.PI * 2 * turns) * coilAmp;
        c.lineCap = 'round';
        // Noticeably darker & cooler rear glass loops so back vs. front spiral depth is instant!
        c.strokeStyle = 'rgba(94, 152, 196, 0.38)'; c.lineWidth = 5.0;
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        c.strokeStyle = 'rgba(5, 16, 30, 0.80)'; c.lineWidth = 2.7;
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        if (vapFlow > 0.03) {
          c.strokeStyle = `rgba(196, 224, 244, ${(hasWater && um > 0.3 ? 0.24 : 0.15) * vapFlow})`;
          c.lineWidth = 2.2;
          c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        }
      }

      // Mid-core water veil separating rear coil loops from front coil loops!
      if (hasWater) {
        c.save();
        clipWaterRegion();
        c.fillStyle = `rgba(10, 108, 184, ${0.18 * wLvl})`;
        c.fillRect(-sealHalf, -innerR, sealHalf * 2, innerR * 2);
        c.restore();
      }

      // ---- GRAHAM SPIRAL: PASS 4B — FRONT HALF OF 3D HELICAL COIL (CASTS SHADOW ON BACK COIL!) ----
      for (let i = 0; i < steps; i++) {
        const u0 = i / steps, u1 = (i + 1) / steps;
        const um = (u0 + u1) * 0.5;
        const phase = um * Math.PI * 2 * turns;
        if (Math.cos(phase) < 0) continue;
        const x0 = coilStart + u0 * coilSpan, y0 = Math.sin(u0 * Math.PI * 2 * turns) * coilAmp;
        const x1 = coilStart + u1 * coilSpan, y1 = Math.sin(u1 * Math.PI * 2 * turns) * coilAmp;
        c.lineCap = 'round';
        // Crisp dark ambient occlusion shadow behind front loop onto back loop
        c.strokeStyle = 'rgba(2, 10, 24, 0.44)'; c.lineWidth = 7.2;
        c.beginPath(); c.moveTo(x0, y0 + 1.2); c.lineTo(x1, y1 + 1.2); c.stroke();
        // Front coil glass wall (brighter than rear loops, yet softer than outer jacket glass!)
        c.strokeStyle = 'rgba(202, 236, 255, 0.80)'; c.lineWidth = 5.6;
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        c.strokeStyle = 'rgba(8, 22, 38, 0.76)'; c.lineWidth = 3.1;
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        if (vapFlow > 0.03) {
          const innerTint = (hasWater && um > 0.32)
            ? `rgba(226, 244, 255, ${0.42 * vapFlow})`
            : `rgba(244, 250, 255, ${0.28 * vapFlow})`;
          c.strokeStyle = innerTint; c.lineWidth = 2.5;
          c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
        }
        c.strokeStyle = 'rgba(235, 248, 255, 0.60)'; c.lineWidth = 0.9;
        c.beginPath(); c.moveTo(x0, y0 - 1.25); c.lineTo(x1, y1 - 1.25); c.stroke();
      }

      // Connect coil ends neatly into inlet/outlet stems
      drawHollowGlassTube(c, (p) => { p.moveTo(-sealHalf, 0); p.lineTo(coilStart, 0); }, 5.6, upperStemTint);
      drawHollowGlassTube(c, (p) => { p.moveTo(coilEnd, 0); p.lineTo(sealHalf, 0); }, 5.4, lowerStemTint);

      st.coilPackets.forEach((pk) => {
        const px = coilStart + pk.u * coilSpan;
        const py = Math.sin(pk.u * Math.PI * 2 * turns) * coilAmp;
        const isFront = Math.cos(pk.u * Math.PI * 2 * turns) >= 0;
        if (!hasWater || pk.u < 0.34) {
          c.fillStyle = `rgba(248, 252, 255, ${isFront ? 0.48 : 0.24})`;
          c.beginPath(); c.arc(px, py, 1.5, 0, Math.PI * 2); c.fill();
        } else {
          c.fillStyle = `rgba(226, 244, 255, ${isFront ? 0.48 : 0.24})`;
          c.strokeStyle = `rgba(255, 255, 255, ${isFront ? 0.82 : 0.38})`;
          c.lineWidth = 0.7;
          c.beginPath(); c.arc(px, py, 1.55, 0, Math.PI * 2); c.fill(); c.stroke();
        }
      });
    } else {
      // ---- STRAIGHT LIEBIG INNER VAPOR/CONDENSATE TUBE (CLEARLY SUSPENDED INSIDE WATER JACKET!) ----
      // 1. Soft shadow cast by inner tube onto back wall/back water -> instant depth separation!
      c.fillStyle = 'rgba(3, 12, 26, 0.28)';
      c.fillRect(-sealHalf + 2, -innerTubeR + 1.8, (sealHalf - 2) * 2, innerTubeR * 2 + 0.6);

      // 2. Inner tube borosilicate body (subtly veiled vs open-air stems outside ±sealHalf!)
      const inGlassG = c.createLinearGradient(0, -innerTubeR, 0, innerTubeR);
      inGlassG.addColorStop(0, hasWater ? 'rgba(176, 224, 250, 0.56)' : 'rgba(202, 234, 252, 0.62)');
      inGlassG.addColorStop(0.24, 'rgba(24, 48, 72, 0.42)');
      inGlassG.addColorStop(0.5, hasWater ? 'rgba(12, 34, 58, 0.48)' : 'rgba(9, 22, 38, 0.62)');
      inGlassG.addColorStop(0.76, 'rgba(20, 44, 68, 0.44)');
      inGlassG.addColorStop(1, hasWater ? 'rgba(154, 212, 245, 0.54)' : 'rgba(186, 224, 248, 0.58)');
      c.fillStyle = inGlassG;
      c.fillRect(-sealHalf, -innerTubeR, sealHalf * 2, innerTubeR * 2);

      // 3. STRICTLY INSIDE THE INNER TUBE BORE: vapor mist, micro-dew & lower-wall ethanol condensate rivulet!
      c.save();
      c.beginPath();
      c.rect(-sealHalf, -boreR, sealHalf * 2, boreR * 2);
      c.clip();

      // Recessed inner bore core
      c.fillStyle = hasWater ? 'rgba(8, 24, 42, 0.42)' : 'rgba(7, 18, 32, 0.58)';
      c.fillRect(-sealHalf, -boreR, sealHalf * 2, boreR * 2);

      if (vapFlow > 0.03) {
        // Translucent colorless ethanol vapor mist entering from upper-left (-sealHalf -> +25)
        const vGrad = c.createLinearGradient(-sealHalf, 0, hasWater ? 32 : sealHalf, 0);
        vGrad.addColorStop(0, `rgba(244, 250, 255, ${0.34 * vapFlow})`);
        vGrad.addColorStop(0.55, `rgba(232, 245, 255, ${0.20 * vapFlow})`);
        vGrad.addColorStop(1, hasWater ? 'rgba(226, 244, 255, 0.04)' : `rgba(232, 245, 255, ${0.22 * vapFlow})`);
        c.fillStyle = vGrad;
        c.fillRect(-sealHalf, -boreR, sealHalf * 2, boreR * 2);

        if (hasWater) {
          // Subtle condensation micro-beads clinging on upper inner bore wall in the cooling transition zone
          c.fillStyle = `rgba(240, 250, 255, ${0.46 * vapFlow})`;
          for (let dx = -38; dx <= 46; dx += 11) {
            const dy = -boreR + 0.85 + Math.sin(dx * 0.4) * 0.3;
            c.beginPath(); c.arc(dx, dy, 0.72, 0, Math.PI * 2); c.fill();
          }

          // Glistening liquid ethanol condensate film pooling along LOWER inner wall (gravity pulls downward!)
          const rivG = c.createLinearGradient(-22, 0.8, sealHalf, boreR);
          rivG.addColorStop(0, `rgba(218, 242, 255, ${0.14 * vapFlow})`);
          rivG.addColorStop(0.45, `rgba(226, 246, 255, ${0.42 * vapFlow})`);
          rivG.addColorStop(1, `rgba(240, 251, 255, ${0.64 * vapFlow})`);
          c.fillStyle = rivG;
          c.beginPath();
          c.moveTo(-26, boreR);
          c.quadraticCurveTo(18, 1.35, sealHalf, 0.85);
          c.lineTo(sealHalf, boreR);
          c.closePath();
          c.fill();

          // Bright thin meniscus glint along top edge of condensed ethanol film
          c.strokeStyle = `rgba(255, 255, 255, ${0.62 * vapFlow})`;
          c.lineWidth = 0.75;
          c.beginPath();
          c.moveTo(-18, boreR - 0.4);
          c.quadraticCurveTo(22, 1.45, sealHalf, 0.95);
          c.stroke();
        }
      }

      // Drifting vapor wisps (left) -> small sliding ethanol condensate beads (right, lower bore wall)
      st.coilPackets.forEach((pk) => {
        const px = -sealHalf + 6 + pk.u * (sealHalf * 2 - 12);
        if (!hasWater || pk.u < 0.34) {
          c.fillStyle = 'rgba(246, 251, 255, 0.42)';
          c.beginPath(); c.ellipse(px, -0.4, 3.8, 1.35, 0, 0, Math.PI * 2); c.fill();
        } else {
          // Delicate small sliding condensate droplet along bottom floor of inner tube!
          c.fillStyle = 'rgba(228, 246, 255, 0.56)';
          c.strokeStyle = 'rgba(255, 255, 255, 0.88)';
          c.lineWidth = 0.65;
          c.beginPath(); c.ellipse(px, 1.65, 2.0, 0.95, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        }
      });
      c.restore();

      // 4. Inner tube double-wall refractive lines (outer edge ±4.2 & inner bore wall ±3.0 — softer than outer jacket!)
      c.strokeStyle = hasWater ? 'rgba(176, 226, 252, 0.64)' : 'rgba(206, 236, 254, 0.72)';
      c.lineWidth = 1.05;
      c.beginPath();
      c.moveTo(-sealHalf, -innerTubeR); c.lineTo(sealHalf, -innerTubeR);
      c.moveTo(-sealHalf, innerTubeR); c.lineTo(sealHalf, innerTubeR);
      c.stroke();

      c.strokeStyle = 'rgba(116, 182, 224, 0.42)';
      c.lineWidth = 0.75;
      c.beginPath();
      c.moveTo(-sealHalf, -boreR); c.lineTo(sealHalf, -boreR);
      c.moveTo(-sealHalf, boreR); c.lineTo(sealHalf, boreR);
      c.stroke();

      // Soft inner-tube specular sheen (deliberately dimmer than outer jacket so it reads clearly INSIDE!)
      c.strokeStyle = 'rgba(235, 248, 255, 0.34)';
      c.lineWidth = 0.85;
      c.beginPath();
      c.moveTo(-sealHalf + 4, -innerTubeR + 1.5);
      c.lineTo(sealHalf - 4, -innerTubeR + 1.5);
      c.stroke();
    }

    // =========================================================================
    // LAYER 5 (FRONT HALF OF COOLING WATER — WRAPPING IN FRONT OF INNER TUBE!)
    // =========================================================================
    if (hasWater) {
      c.save();
      clipWaterRegion();

      // Translucent front water veil with cylindrical edge Fresnel refraction (clearly submerging inner tube!)
      const frontWG = c.createLinearGradient(0, -innerR, 0, innerR);
      frontWG.addColorStop(0, `rgba(56, 189, 248, ${0.32 * wLvl})`);
      frontWG.addColorStop(0.24, `rgba(125, 211, 252, ${0.15 * wLvl})`);
      frontWG.addColorStop(0.5, `rgba(148, 224, 255, ${0.12 * wLvl})`);
      frontWG.addColorStop(0.76, `rgba(56, 189, 248, ${0.20 * wLvl})`);
      frontWG.addColorStop(1, `rgba(14, 146, 222, ${0.36 * wLvl})`);
      c.fillStyle = frontWG;
      c.fillRect(-sealHalf, -innerR, sealHalf * 2, innerR * 2);

      // Rising meniscus highlight line while jacket is still filling with water
      if (wLvl > 0.04 && wLvl < 0.99) {
        c.strokeStyle = 'rgba(232, 250, 255, 0.86)';
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(waterFillLeftX - 4.5, -innerR);
        c.quadraticCurveTo(waterFillLeftX + 1.8, 0, waterFillLeftX + 4.5, innerR);
        c.stroke();
      }

      // Front-plane hydrodynamic flow ribbons & sparkling micro-bubbles crossing IN FRONT OF inner tube!
      if (flowing) {
        // Gentle entry swirl near lower port (+67.5, +11) and exit stream toward upper port (-67.5, -11)
        const inSwirl = c.createRadialGradient(67.5, 10, 1, 67.5, 6, 14);
        inSwirl.addColorStop(0, 'rgba(186, 240, 255, 0.34)');
        inSwirl.addColorStop(1, 'rgba(56, 189, 248, 0)');
        c.fillStyle = inSwirl;
        c.beginPath(); c.arc(67.5, 8, 13, 0, Math.PI * 2); c.fill();

        const outSwirl = c.createRadialGradient(-67.5, -10, 1, -67.5, -6, 12);
        outSwirl.addColorStop(0, 'rgba(186, 240, 255, 0.28)');
        outSwirl.addColorStop(1, 'rgba(56, 189, 248, 0)');
        c.fillStyle = outSwirl;
        c.beginPath(); c.arc(-67.5, -8, 11, 0, Math.PI * 2); c.fill();

        // Smooth tapered front water streamlines (NO crude dashed lines!)
        [-9.2, -1.2, 8.8].forEach((wy, idx) => {
          const count = idx === 1 ? 3 : 4;
          for (let k = 0; k < count; k++) {
            const u = (st.waterFlowPhase * (1.05 + idx * 0.08) + k / count + idx * 0.19) % 1;
            const sx = lerp(74, -74, u);
            const segLen = idx === 1 ? 18 : 24;
            const waveY = wy + Math.sin(u * Math.PI * 4 + idx) * 1.1;
            const sg = c.createLinearGradient(sx + segLen * 0.5, waveY, sx - segLen * 0.5, waveY);
            sg.addColorStop(0, 'rgba(224, 248, 255, 0)');
            sg.addColorStop(0.5, idx === 1 ? 'rgba(224, 248, 255, 0.36)' : 'rgba(224, 248, 255, 0.50)');
            sg.addColorStop(1, 'rgba(224, 248, 255, 0)');
            c.strokeStyle = sg;
            c.lineWidth = idx === 1 ? 0.95 : 1.15;
            c.beginPath();
            c.moveTo(sx + segLen * 0.5, waveY);
            c.lineTo(sx - segLen * 0.5, waveY);
            c.stroke();
          }
        });

        // Bright crisp front micro-bubbles gliding IN FRONT OF the inner tube!
        for (let b = 0; b < 7; b++) {
          const u = (st.waterFlowPhase * 1.12 + b * 0.143) % 1;
          const bx = lerp(71, -71, u);
          const by = lerp(8.5, -8.5, u) * 0.45 + Math.sin(u * 13 + b * 1.9) * 6.8;
          c.fillStyle = 'rgba(236, 252, 255, 0.72)';
          c.beginPath(); c.arc(bx, by, 0.85 + (b % 2) * 0.3, 0, Math.PI * 2); c.fill();
        }
      }
      c.restore();
    }

    // =========================================================================
    // LAYER 6 (OUTSIDE FRONT): Outer Borosilicate Glass Jacket, Ring-Seals,
    // Wall Thickness, Studio Specular Reflections & Etched Markings!
    // =========================================================================
    // Outer borosilicate cylindrical glass Fresnel gloss across the front face
    const glassFrontG = c.createLinearGradient(0, -jacketR, 0, jacketR);
    glassFrontG.addColorStop(0, 'rgba(226, 246, 255, 0.34)');
    glassFrontG.addColorStop(0.16, 'rgba(255, 255, 255, 0.14)');
    glassFrontG.addColorStop(0.45, 'rgba(255, 255, 255, 0.02)');
    glassFrontG.addColorStop(0.84, 'rgba(186, 228, 252, 0.08)');
    glassFrontG.addColorStop(1, 'rgba(210, 240, 255, 0.32)');
    c.fillStyle = glassFrontG;
    traceCondenserJacketPath(c, bodyHalf, sealHalf, jacketR, innerTubeR + 0.5);
    c.fill();

    // Subtle dark outer optical rim for sharp contrast against background & rear stand hardware
    c.strokeStyle = 'rgba(3, 12, 26, 0.50)';
    c.lineWidth = 3.0;
    traceCondenserJacketPath(c, bodyHalf, sealHalf, jacketR, innerTubeR + 0.5);
    c.stroke();

    // Inner-wall refraction line showing real ~1.9px borosilicate glass wall thickness!
    c.strokeStyle = 'rgba(196, 236, 255, 0.36)';
    c.lineWidth = 0.9;
    traceCondenserJacketPath(c, bodyHalf - 0.5, sealHalf - 2.0, innerR, innerTubeR + 0.7);
    c.stroke();

    // Crisp outer glass wall contour (strongest silhouette on the entire condenser -> reads OUTSIDE!)
    c.strokeStyle = 'rgba(236, 250, 255, 0.94)';
    c.lineWidth = 1.65;
    traceCondenserJacketPath(c, bodyHalf, sealHalf, jacketR, innerTubeR + 0.5);
    c.stroke();

    // FRONT halves of 3D elliptical shoulder creases & concentric ring-seals (crossing IN FRONT OF inner tube!)
    c.strokeStyle = 'rgba(232, 248, 255, 0.56)';
    c.lineWidth = 1.1;
    [-bodyHalf, bodyHalf].forEach((sx) => {
      c.beginPath();
      c.ellipse(sx, 0, 3.3, jacketR - 0.6, 0, -Math.PI * 0.5, Math.PI * 0.5);
      c.stroke();
    });
    c.strokeStyle = 'rgba(248, 253, 255, 0.94)';
    c.lineWidth = 1.5;
    [-sealHalf, sealHalf].forEach((sx) => {
      c.beginPath();
      c.ellipse(sx, 0, 1.9, innerTubeR + 1.0, 0, -Math.PI * 0.5, Math.PI * 0.5);
      c.stroke();
    });

    // Studio softbox primary specular reflection (unbroken across outer upper-front glass surface!)
    c.save();
    c.lineCap = 'round';
    const specG = c.createLinearGradient(-bodyHalf + 4, 0, bodyHalf - 4, 0);
    specG.addColorStop(0, 'rgba(255, 255, 255, 0.24)');
    specG.addColorStop(0.15, 'rgba(255, 255, 255, 0.78)');
    specG.addColorStop(0.85, 'rgba(255, 255, 255, 0.74)');
    specG.addColorStop(1, 'rgba(255, 255, 255, 0.24)');
    // Soft luminous bloom band
    c.strokeStyle = 'rgba(236, 250, 255, 0.26)';
    c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(-bodyHalf + 4, -jacketR + 3.4); c.lineTo(bodyHalf - 4, -jacketR + 3.4); c.stroke();
    // Razor-crisp outer glass highlight core
    c.strokeStyle = specG;
    c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(-bodyHalf + 3, -jacketR + 3.0); c.lineTo(bodyHalf - 3, -jacketR + 3.0); c.stroke();
    // Secondary lower-front refractive caustic rim
    c.strokeStyle = 'rgba(196, 238, 255, 0.48)';
    c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(-bodyHalf + 6, jacketR - 2.6); c.lineTo(bodyHalf - 6, jacketR - 2.6); c.stroke();
    c.restore();

    // Subtle silkscreened lab borosilicate etching sitting cleanly on OUTER front glass surface!
    c.save();
    c.fillStyle = 'rgba(241, 248, 255, 0.46)';
    c.font = '700 5.3px ui-monospace, monospace';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(isGraham ? 'GRAHAM · BORO 3.3' : 'LIEBIG · BORO 3.3', -24, -jacketR + 7.8);
    c.restore();

    c.restore();

    // =========================================================================
    // LAYER 7: BLOWN-GLASS WATER PORTS (FUSED TO OUTER JACKET) + HOSE CUFFS OVER BARBS
    // =========================================================================
    drawCondenserPort(c, g.portLow.baseX, g.portLow.baseY, g.portLow.tipX, g.portLow.tipY, wLvl, flowing, st.waterFlowPhase, lowAttached);
    drawCondenserPort(c, g.portHigh.baseX, g.portHigh.baseY, g.portHigh.tipX, g.portHigh.tipY, wLvl, flowing, st.waterFlowPhase, highAttached);

    // =========================================================================
    // LAYER 8: GROUND-GLASS TAPER JOINTS & KECK CLIPS
    // =========================================================================
    drawGroundGlassJoint(
      c,
      g.condInlet.x + g.cosA * 6,
      g.condInlet.y + g.sinA * 6,
      cAng,
      14,
      9.0,
      st.items.condenser.joinedFlask && st.items.flask.onBench
    );
    if (!st.items.outlet.joinedCondenser || !st.items.outlet.onBench) {
      drawGroundGlassJoint(
        c,
        g.condOutlet.x - g.cosA * 5,
        g.condOutlet.y - g.sinA * 5,
        cAng,
        12.5,
        8.6,
        false
      );
    }
  }

  // -------------------- SPLIT-PASS ERLENMEYER & SUBMERGED GLASS OUTLET TUBE --------------------

  function traceErlenmeyerBody(ctx, x, topY, botY, neckW, baseW) {
    ctx.moveTo(x - neckW * 0.5, topY);
    ctx.lineTo(x - neckW * 0.5, topY + 25);
    ctx.lineTo(x - baseW * 0.5, botY - 7);
    ctx.quadraticCurveTo(x - baseW * 0.5, botY, x - baseW * 0.5 + 8, botY);
    ctx.lineTo(x + baseW * 0.5 - 8, botY);
    ctx.quadraticCurveTo(x + baseW * 0.5, botY, x + baseW * 0.5, botY - 7);
    ctx.lineTo(x + neckW * 0.5, topY + 25);
    ctx.lineTo(x + neckW * 0.5, topY);
  }

  // Physically scaled Erlenmeyer fill height matching the 20 / 40 / 60 mL ticks (zero artificial jump on drop #1!)
  function getErlenmeyerLiquidMetrics(recvVol, isCloseup) {
    const v = Math.max(0, Number(recvVol || 0));
    if (v <= 0.004) return { hasLiquid: false, isPuddle: false, liqH: 0, puddleFrac: 0 };
    if (v < 0.85) {
      const f = clamp(v / 0.85, 0, 1);
      const puddleFrac = clamp(0.18 + Math.sqrt(f) * 0.82, 0.18, 1);
      const liqH = isCloseup ? (1.3 + f * 2.2) : (0.65 + f * 0.95);
      return { hasLiquid: true, isPuddle: true, liqH, puddleFrac };
    }
    if (isCloseup) {
      const liqH = v <= 20
        ? (3.5 + ((v - 0.85) / 19.15) * 35.5)
        : (39.0 + clamp((v - 20) / 40, 0, 1.35) * 60);
      return { hasLiquid: true, isPuddle: false, liqH, puddleFrac: 1 };
    }
    // Bench scale: 20 mL -> 17px, 40 mL -> 32px, 60 mL -> 47px (exact match to front ticks!)
    const liqH = v <= 20
      ? (1.6 + ((v - 0.85) / 19.15) * 15.4)
      : (17.0 + clamp((v - 20) / 40, 0, 1.4) * 30.0);
    return { hasLiquid: true, isPuddle: false, liqH, puddleFrac: 1 };
  }

  // PASS 1 (Behind Outlet Tube): Shadow, Back Glass, Colorless Distillate Liquid, and BACK Mouth Lip!
  function drawErlenmeyerBack(c, st, g) {
    const x = st.items.erlenmeyer.x, botY = g.erlBotY;
    const topY = g.erlTopY, neckW = 20, baseW = 68;
    drawShadow(c, x, botY + 2, 38, 6, 0.46);

    c.save();
    c.beginPath(); traceErlenmeyerBody(c, x, topY, botY, neckW, baseW); c.closePath();
    c.save(); c.clip();
    // Subtle dark glass refractive backing (keeps empty upper cone dark so clear ethanol below stands out!)
    c.fillStyle = 'rgba(7, 16, 30, 0.52)';
    c.fillRect(x - 40, topY, 80, botY - topY + 2);

    // REALISTICALLY SCALED COLORLESS ETHANOL DISTILLATE (starts as a small spreading wet puddle, rises accurately to 20/40/60 mL!)
    const lm = getErlenmeyerLiquidMetrics(st.recvVol, false);
    if (lm.hasLiquid) {
      const surfY = botY - lm.liqH;
      if (lm.isPuddle) {
        const prx = Math.max(4.5, (baseW * 0.43) * lm.puddleFrac);
        const pry = Math.max(1.1, lm.liqH * 1.15);
        const pg = c.createRadialGradient(x, botY - 1.2, 0.5, x, botY - 1.2, prx);
        pg.addColorStop(0, 'rgba(232, 248, 255, 0.54)');
        pg.addColorStop(0.75, 'rgba(186, 224, 250, 0.42)');
        pg.addColorStop(1, 'rgba(244, 251, 255, 0.72)');
        c.fillStyle = pg;
        c.strokeStyle = 'rgba(255, 255, 255, 0.84)';
        c.lineWidth = 0.9;
        c.beginPath();
        c.ellipse(x, botY - 1.4, prx, pry, 0, 0, Math.PI * 2);
        c.fill(); c.stroke();

        st.ripples.forEach((rp) => {
          const rx = Math.min(prx * 0.92, rp.r * 0.38);
          c.strokeStyle = `rgba(255, 255, 255, ${rp.alpha * 0.85})`; c.lineWidth = 0.9;
          c.beginPath(); c.ellipse(x, botY - 1.5, rx, Math.max(0.6, rx * 0.22), 0, 0, Math.PI * 2); c.stroke();
        });
      } else {
        const lg = c.createLinearGradient(x - 34, surfY, x + 34, botY);
        lg.addColorStop(0, 'rgba(226, 244, 255, 0.42)');
        lg.addColorStop(0.5, 'rgba(196, 228, 252, 0.48)');
        lg.addColorStop(1, 'rgba(164, 210, 246, 0.58)');
        c.fillStyle = lg;
        c.fillRect(x - 40, surfY, 80, lm.liqH + 4);

        // Luminous internal refraction band & bottom caustic gleam of clear ethanol
        c.fillStyle = 'rgba(255, 255, 255, 0.16)';
        c.fillRect(x - 16, surfY + 2, 11, Math.max(0, lm.liqH - 4));
        c.strokeStyle = 'rgba(255, 255, 255, 0.52)'; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(x - 24, botY - 2.2); c.lineTo(x + 24, botY - 2.2); c.stroke();

        const surfHalfW = lerp(neckW * 0.5, baseW * 0.5, clamp((surfY - (topY + 25)) / 68, 0.18, 1));
        c.fillStyle = 'rgba(248, 252, 255, 0.28)';
        c.strokeStyle = 'rgba(255, 255, 255, 0.96)'; c.lineWidth = 1.45;
        c.beginPath(); c.ellipse(x, surfY, surfHalfW * 0.94, 3.0, 0, 0, Math.PI * 2); c.fill(); c.stroke();

        st.ripples.forEach((rp) => {
          c.strokeStyle = `rgba(255, 255, 255, ${rp.alpha})`; c.lineWidth = 1.05;
          c.beginPath(); c.ellipse(x, surfY, Math.min(surfHalfW * 0.85, rp.r * 0.46), rp.r * 0.13, 0, 0, Math.PI * 2); c.stroke();
        });
      }
    }
    c.restore();

    // Back half of top flared mouth rim (PI -> 2*PI, drawn BEHIND the outlet glass stem!)
    c.strokeStyle = 'rgba(196, 228, 250, 0.72)'; c.lineWidth = 1.7;
    c.beginPath(); c.ellipse(x, topY, neckW * 0.5 + 1.8, 3.2, 0, Math.PI, Math.PI * 2); c.stroke();
    c.restore();
  }

  // PASS 2 (Middle): Curved Glass Outlet Adapter plunging vertically DOWN INSIDE the Erlenmeyer neck!
  function drawOutletAdapter(c, st, g) {
    const ix = g.outInX, iy = g.outInY, sx = g.outStemX, bendY = g.outBendY, tx = g.outTip.x, ty = g.outTip.y;
    const tint = (st.dropsCount > 0 || st.dropPhase !== 'idle') ? 'rgba(232, 245, 255, 0.34)' : null;

    if (!st.items.outlet.joinedCondenser) drawShadow(c, (ix + tx) * 0.5, ty + 6, 22, 4.5, 0.34);

    // Smoothly bends from 23 deg condenser angle into a straight VERTICAL stem plunging inside Erlenmeyer!
    drawHollowGlassTube(c, (p) => {
      p.moveTo(ix, iy);
      p.bezierCurveTo(ix + 18, iy + 7, sx, iy + 6, sx, bendY + 8);
      p.lineTo(tx, ty);
    }, 6.8, tint);

    // Open safety vent side-stub above the bend
    drawHollowGlassTube(c, (p) => {
      p.moveTo(ix + 16, iy + 5);
      p.lineTo(ix + 23, iy - 5);
    }, 4.4, null);

    drawGroundGlassJoint(
      c,
      ix + 4,
      iy + 2,
      0.405,
      13.5,
      9.6,
      st.items.outlet.joinedCondenser && st.items.condenser.onBench
    );

    // Realistic small low-surface-tension ethanol pendant & falling droplet(s) inside the Erlenmeyer!
    if (st.dropGrow > 0.04) {
      const r = 0.75 + clamp(st.dropGrow, 0, 1) * 1.15;
      drawColorlessDroplet(c, tx, ty + r * 0.92, r, r * 1.22, true, ty);
    }

    const lm = getErlenmeyerLiquidMetrics(st.recvVol, false);
    const targetBottomY = st.items.erlenmeyer.onBench
      ? (g.erlBotY - (lm.hasLiquid ? Math.max(1.5, lm.liqH) : 1.5))
      : (FLOOR_Y - 4);
    const fDrops = Array.isArray(st.fallingDrops) && st.fallingDrops.length
      ? st.fallingDrops
      : (st.dropPhase === 'falling' ? [{ u: st.dropFallY }] : []);
    fDrops.forEach((d) => {
      const dy = lerp(ty + 2.5, Math.max(ty + 8, targetBottomY), clamp(d.u, 0, 1));
      drawColorlessDroplet(c, tx, dy, 1.42, 2.25, true);
    });
  }

  // PASS 3 (In Front of Outlet Tube!): Front Borosilicate Glass Wall, Specular Streak, Ticks & FRONT Mouth Lip!
  function drawErlenmeyerFront(c, st, g) {
    const x = st.items.erlenmeyer.x, botY = g.erlBotY;
    const topY = g.erlTopY, neckW = 20, baseW = 68;

    c.save();
    c.beginPath(); traceErlenmeyerBody(c, x, topY, botY, neckW, baseW); c.closePath();

    // Subtle transparent front borosilicate sheen (light enough so the clear ethanol level inside pops crisply!)
    const eg = c.createLinearGradient(x - baseW * 0.5, 0, x + baseW * 0.5, 0);
    eg.addColorStop(0, 'rgba(210, 238, 255, 0.16)');
    eg.addColorStop(0.38, 'rgba(255, 255, 255, 0.04)');
    eg.addColorStop(0.7, 'rgba(186, 224, 250, 0.05)');
    eg.addColorStop(1, 'rgba(196, 228, 252, 0.15)');
    c.fillStyle = eg;
    c.fill();

    // Outer glass wall contour
    c.strokeStyle = 'rgba(226, 244, 255, 0.86)'; c.lineWidth = 1.7;
    c.beginPath(); traceErlenmeyerBody(c, x, topY, botY, neckW, baseW); c.stroke();

    // Graduation ticks + mL scale on front glass
    c.strokeStyle = 'rgba(232, 246, 255, 0.60)'; c.lineWidth = 1.05;
    c.fillStyle = 'rgba(226, 242, 255, 0.68)'; c.font = '700 6.5px ui-monospace, monospace'; c.textAlign = 'left';
    [[17, '20'], [32, '40'], [47, '60mL']].forEach(([h, lbl]) => {
      c.beginPath(); c.moveTo(x + 5, botY - h); c.lineTo(x + 12, botY - h); c.stroke();
      c.fillText(lbl, x + 14, botY - h + 2);
    });

    // Specular reflection streaks across front neck & cone (visibly crossing in front of the inner tube!)
    c.strokeStyle = 'rgba(255, 255, 255, 0.52)'; c.lineWidth = 1.8; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - neckW * 0.32, topY + 4);
    c.lineTo(x - neckW * 0.32, topY + 24);
    c.lineTo(x - baseW * 0.38, botY - 10);
    c.stroke();

    // FRONT HALF of flared mouth rim (0 -> PI) drawn BOLDLY OVER the vertical glass outlet tube!
    c.strokeStyle = 'rgba(248, 253, 255, 0.98)'; c.lineWidth = 2.3;
    c.beginPath(); c.ellipse(x, topY, neckW * 0.5 + 1.8, 3.2, 0, 0, Math.PI); c.stroke();
    c.restore();
  }

  // -------------------- WATER BASIN & SUBMERSIBLE PUMP --------------------

  function drawBasinBack(c, st, g) {
    const bx = st.items.basin.x, w = g.basinW, h = g.basinH;
    const left = bx - w * 0.5, top = g.basinTopY, bot = g.basinBotY;
    drawShadow(c, bx, bot, w * 0.54, 8, 0.48);

    c.save();
    c.fillStyle = 'rgba(186, 224, 248, 0.08)';
    c.beginPath(); c.roundRect(left, top, w, h, [4, 4, 10, 10]); c.fill();

    const wg = c.createLinearGradient(0, g.basinWaterY, 0, bot - 3);
    wg.addColorStop(0, 'rgba(56, 189, 248, 0.20)');
    wg.addColorStop(1, 'rgba(14, 116, 184, 0.34)');
    c.fillStyle = wg;
    c.beginPath(); c.roundRect(left + 3, g.basinWaterY, w - 6, bot - g.basinWaterY - 3, [2, 2, 8, 8]); c.fill();
    c.strokeStyle = 'rgba(186, 238, 255, 0.55)'; c.lineWidth = 1.2;
    c.beginPath(); c.ellipse(bx, g.basinWaterY, w * 0.47, 4.8, 0, 0, Math.PI * 2); c.stroke();
    c.restore();
  }

  function drawBasinFront(c, st, g) {
    const bx = st.items.basin.x, w = g.basinW, h = g.basinH;
    const left = bx - w * 0.5, top = g.basinTopY, bot = g.basinBotY;
    c.save();
    const fwg = c.createLinearGradient(0, g.basinWaterY, 0, bot - 3);
    fwg.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
    fwg.addColorStop(1, 'rgba(14, 116, 184, 0.24)');
    c.fillStyle = fwg;
    c.beginPath(); c.roundRect(left + 3, g.basinWaterY, w - 6, bot - g.basinWaterY - 3, [2, 2, 8, 8]); c.fill();

    c.strokeStyle = 'rgba(200, 242, 255, 0.74)'; c.lineWidth = 1.25;
    c.beginPath(); c.ellipse(bx, g.basinWaterY, w * 0.47, 4.8, 0, 0, Math.PI); c.stroke();

    c.strokeStyle = 'rgba(220, 240, 255, 0.76)'; c.lineWidth = 2.3;
    c.beginPath(); c.roundRect(left, top, w, h, [4, 4, 10, 10]); c.stroke();
    c.strokeStyle = 'rgba(244, 251, 255, 0.90)'; c.lineWidth = 1.9;
    c.beginPath(); c.ellipse(bx, top + 2, w * 0.5, 5.5, 0, 0, Math.PI); c.stroke();
    c.fillStyle = 'rgba(255, 255, 255, 0.14)';
    c.fillRect(left + 8, top + 10, 11, h - 18);
    c.restore();
  }

  function drawSubmersiblePump(c, st, g) {
    const px = g.pumpX, py = g.pumpY;
    const running = st.pumpOn && g.pumpInBasin;
    if (!g.pumpInBasin) drawShadow(c, px, py + 19, 28, 5, 0.44);

    c.save();
    if (g.pumpInBasin) {
      const bLeft = st.items.basin.x - g.basinW * 0.5;
      c.strokeStyle = '#1e293b'; c.lineWidth = 2.8; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(px - 20, py - 4);
      c.bezierCurveTo(bLeft + 6, py - 42, bLeft - 8, g.basinTopY - 14, bLeft - 14, g.basinBotY - 6);
      c.stroke();
    }

    [-14, 14].forEach((ox) => {
      c.fillStyle = '#0f172a';
      c.beginPath(); c.ellipse(px + ox, py + 18, 5.2, 2.3, 0, 0, Math.PI * 2); c.fill();
    });

    c.save();
    c.translate(g.pumpBarbBase.x, g.pumpBarbBase.y);
    c.rotate(g.pumpBarb.ang);
    c.fillStyle = '#94a3b8'; c.strokeStyle = '#334155'; c.lineWidth = 0.9;
    c.beginPath(); c.roundRect(-1.5, -5.2, 5.5, 10.4, 1.5); c.fill(); c.stroke();
    const bg = c.createLinearGradient(0, -3.5, 0, 3.5);
    bg.addColorStop(0, '#fcd34d'); bg.addColorStop(0.5, '#d97706'); bg.addColorStop(1, '#78350f');
    c.fillStyle = bg; c.strokeStyle = '#fde68a'; c.lineWidth = 0.8;
    c.beginPath();
    c.moveTo(4, -3.5); c.lineTo(9, -3.0); c.lineTo(10.5, -3.8);
    c.lineTo(14, -2.5); c.lineTo(16.5, -2.1);
    c.lineTo(16.5, 2.1); c.lineTo(14, 2.5);
    c.lineTo(10.5, 3.8); c.lineTo(9, 3.0); c.lineTo(4, 3.5);
    c.closePath();
    c.fill(); c.stroke();
    c.fillStyle = '#0f172a';
    c.fillRect(4, -1.2, 12.5, 2.4);
    c.restore();

    const pg = c.createLinearGradient(px - 23, py - 15, px + 23, py + 17);
    pg.addColorStop(0, '#3b4c63'); pg.addColorStop(0.5, '#233146'); pg.addColorStop(1, '#111927');
    c.fillStyle = pg;
    c.strokeStyle = running ? '#38bdf8' : '#94a3b8';
    c.lineWidth = 1.45;
    c.beginPath(); c.roundRect(px - 23, py - 15, 46, 32, 7); c.fill(); c.stroke();

    c.strokeStyle = '#09111d'; c.lineWidth = 1.5;
    for (let ly = py - 8; ly <= py + 8; ly += 4.2) {
      c.beginPath(); c.moveTo(px - 19, ly); c.lineTo(px - 10, ly); c.stroke();
    }
    if (running) {
      c.strokeStyle = 'rgba(125, 211, 252, 0.72)'; c.lineWidth = 1.15;
      for (let k = 0; k < 3; k++) {
        const off = ((st.waterFlowPhase * 18 + k * 6) % 14);
        c.beginPath(); c.moveTo(px - 34 + off, py - 5 + k * 5.5); c.lineTo(px - 28 + off, py - 5 + k * 5.5); c.stroke();
      }
    }

    const rx = px + 6, ry = py + 1;
    c.fillStyle = '#081322'; c.strokeStyle = 'rgba(148, 212, 248, 0.55)'; c.lineWidth = 1.15;
    c.beginPath(); c.arc(rx, ry, 10.8, 0, Math.PI * 2); c.fill(); c.stroke();

    c.save();
    c.translate(rx, ry);
    c.rotate(st.pumpAngle);
    c.strokeStyle = running ? '#38bdf8' : '#cbd5e1';
    c.lineWidth = 1.9; c.lineCap = 'round';
    for (let b = 0; b < 6; b++) {
      c.rotate(Math.PI / 3);
      c.beginPath(); c.moveTo(1.5, 0); c.quadraticCurveTo(5.6, -3.2, 8.4, -1); c.stroke();
    }
    c.fillStyle = '#e2e8f0'; c.beginPath(); c.arc(0, 0, 2.3, 0, Math.PI * 2); c.fill();
    c.restore();

    c.fillStyle = running ? '#4ade80' : '#64748b';
    c.beginPath(); c.arc(px - 14, py - 10, 2.1, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  // -------------------- HIGH-CONTRAST CAP & MOUTH-PIVOTED ETHANOL BOTTLE --------------------

  function drawHighContrastCapShape(c, cx, cy, hovered) {
    c.save();
    c.translate(cx, cy);
    // Bright Pearl-White & Safety-Amber Ribbed Laboratory Screw Cap (huge contrast against dark slate bench!)
    const cg = c.createLinearGradient(-11.5, -5, 11.5, 5);
    cg.addColorStop(0, '#ffffff');
    cg.addColorStop(0.45, '#fef3c7');
    cg.addColorStop(1, '#f59e0b');
    c.fillStyle = cg;
    c.strokeStyle = hovered ? '#4ade80' : '#ffffff';
    c.lineWidth = 1.25;
    c.beginPath();
    c.roundRect(-11.5, -5, 23, 10, 2.8);
    c.fill(); c.stroke();

    // Safety-orange lower sealing ring
    c.fillStyle = '#ea580c';
    c.fillRect(-11, 2.2, 22, 2.4);

    // Knurled vertical grip grooves
    c.strokeStyle = 'rgba(146, 64, 14, 0.55)';
    c.lineWidth = 0.85;
    for (let rx = -8; rx <= 8; rx += 3.2) {
      c.beginPath(); c.moveTo(rx, -4); c.lineTo(rx, 1.8); c.stroke();
    }
    c.restore();
  }

  function drawEthanolBottle(c, st, g) {
    const b = st.items.bottle;
    const tilted = !!(b.atFlask && st.items.flask.onBench);

    // 1. If bottle is OPEN, render its detached HIGH-CONTRAST CAP visibly on the experiment bench!
    if (b.open) {
      drawShadow(c, g.capX, g.capY + 5, 14, 3.2, 0.52);
      drawHighContrastCapShape(c, g.capX, g.capY, st.hoverKind === 'bottle_cap_loose' || st.draggingKind === 'bottle_cap_loose');
    }

    // 2. Render Ethanol Bottle (mouth-pivoted when tilted at flask mouth!)
    c.save();
    if (tilted) {
      c.translate(g.bottlePivot.x, g.bottlePivot.y);
      c.rotate(g.bottleTiltAng);
      c.translate(0, 34); // places bottle mouth (0, -34) right at bottlePivot!
    } else {
      drawShadow(c, b.x, b.y + 36, 26, 5, 0.46);
      c.translate(b.x, b.y);
    }

    const traceBottle = () => {
      c.beginPath();
      c.moveTo(-9, -34); c.lineTo(-9, -20);
      c.quadraticCurveTo(-22, -14, -22, -4);
      c.lineTo(-22, 30); c.quadraticCurveTo(-22, 36, -15, 36);
      c.lineTo(15, 36); c.quadraticCurveTo(22, 36, 22, 30);
      c.lineTo(22, -4); c.quadraticCurveTo(22, -14, 9, -20);
      c.lineTo(9, -34); c.closePath();
    };

    // Colorless ethanol solution inside bottle (clipped & gravity-aware!)
    c.save();
    traceBottle(); c.clip();
    if (st.bottleVol > 0.2) {
      const frac = clamp(st.bottleVol / 100, 0.04, 0.86);
      if (tilted) {
        // Horizontal liquid level in world space while tilted!
        c.save();
        c.translate(0, -34);
        c.rotate(-g.bottleTiltAng);
        const surfOffY = st.pouring ? 1.5 : lerp(18, 4, frac);
        c.fillStyle = 'rgba(226, 242, 255, 0.30)';
        c.fillRect(-10, surfOffY, 95, 65);
        c.strokeStyle = 'rgba(248, 252, 255, 0.85)'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(-6, surfOffY); c.lineTo(85, surfOffY); c.stroke();
        c.restore();
      } else {
        const fillH = frac * 52;
        c.fillStyle = 'rgba(226, 242, 255, 0.28)';
        c.fillRect(-22, 35 - fillH, 44, fillH + 2);
        c.strokeStyle = 'rgba(248, 252, 255, 0.85)'; c.lineWidth = 1.15;
        c.beginPath(); c.ellipse(0, 35 - fillH, 20.5, 2.6, 0, 0, Math.PI * 2); c.stroke();
      }
    }
    c.restore();

    // Borosilicate glass bottle body
    const bg = c.createLinearGradient(-22, 0, 22, 0);
    bg.addColorStop(0, 'rgba(214, 238, 255, 0.32)');
    bg.addColorStop(0.35, 'rgba(255, 255, 255, 0.08)');
    bg.addColorStop(1, 'rgba(198, 230, 252, 0.30)');
    c.fillStyle = bg; c.strokeStyle = 'rgba(232, 246, 255, 0.88)'; c.lineWidth = 1.55;
    traceBottle(); c.fill(); c.stroke();

    // Printed bottle label
    c.fillStyle = 'rgba(248, 250, 252, 0.95)';
    c.beginPath(); c.roundRect(-18, -2, 36, 25, 3); c.fill();
    c.fillStyle = '#0284c7';
    c.beginPath(); c.roundRect(-18, -2, 36, 3.2, [3, 3, 0, 0]); c.fill();
    c.fillStyle = '#0f172a'; c.font = '800 7.2px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('ETHANOL', 0, 7.5);
    c.fillStyle = '#0369a1'; c.font = '800 8.5px system-ui';
    c.fillText(`${st.initialEthanolPct}°`, 0, 17);

    // Attached High-Contrast Cap when closed
    if (!b.open) {
      drawHighContrastCapShape(c, 0, -37.5, st.hoverKind === 'bottle_cap');
    }
    c.restore();

    // Subtle lift-up cue at the tilted bottle's bottom (`đáy lọ`) when poised at flask mouth
    if (tilted && b.open && !st.items.stopper.inserted && st.bottleVol > 0.2) {
      const bot = g.bottleTiltedBottom;
      const activeLift = st.pouring;
      c.save();
      c.fillStyle = activeLift ? 'rgba(52, 211, 153, 0.24)' : 'rgba(251, 191, 36, 0.20)';
      c.strokeStyle = activeLift ? '#4ade80' : '#fbbf24';
      c.lineWidth = 1.3;
      c.beginPath(); c.arc(bot.x + 8, bot.y, 11, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = activeLift ? '#ecfdf5' : '#fef3c7';
      c.font = '800 11px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('↑', bot.x + 8, bot.y + 0.5);
      c.restore();
    }

    // Colorless shimmering liquid pouring stream straight down into open flask mouth!
    if (st.pouring && tilted && b.open && st.items.flask.onBench && !st.items.stopper.inserted && st.bottleVol > 0.1) {
      const mx = g.flaskMouth.x, my = g.flaskMouth.y;
      c.save();
      c.strokeStyle = 'rgba(232, 246, 255, 0.85)'; c.lineWidth = 3.1; c.lineCap = 'round';
      c.beginPath(); c.moveTo(g.bottlePivot.x - 1, g.bottlePivot.y + 3); c.quadraticCurveTo(mx + 1, my + 8, mx, g.fy + 18); c.stroke();
      c.strokeStyle = '#ffffff'; c.lineWidth = 1.1; c.setLineDash([6, 7]); c.lineDashOffset = -performance.now() * 0.08;
      c.beginPath(); c.moveTo(g.bottlePivot.x - 1, g.bottlePivot.y + 3); c.quadraticCurveTo(mx + 1, my + 8, mx, g.fy + 18); c.stroke();
      c.restore();
    }
  }

  // -------------------- SNAP PREVIEW HALOS --------------------

  function drawSnapHints(c, st, g) {
    const dk = st.draggingKind;
    if (!dk) return;
    const pulse = 0.55 + Math.sin(performance.now() * 0.008) * 0.25;
    const drawRing = (x, y, r, lbl) => {
      c.save();
      c.strokeStyle = `rgba(74, 222, 128, ${pulse})`;
      c.fillStyle = `rgba(74, 222, 128, ${pulse * 0.16})`;
      c.lineWidth = 2; c.setLineDash([5, 4]);
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.stroke();
      if (lbl) {
        c.setLineDash([]);
        c.fillStyle = '#a7f3d0'; c.font = '700 10px system-ui'; c.textAlign = 'center';
        c.fillText(lbl, x, y - r - 6);
      }
      c.restore();
    };

    if (dk === 'flask' && st.items.stand1.onBench) drawRing(g.s1JawX, g.s1JawY + 68, 22, 'Tự kẹp bình cầu');
    if (dk === 'condenser') {
      if (st.items.stand2.onBench) drawRing(g.s2JawX, g.s2JawY, 20, 'Kẹp sinh hàn');
      if (st.items.flask.onBench) drawRing(g.flaskSideTip.x, g.flaskSideTip.y, 17, 'Khớp nhánh bình');
    }
    if (dk === 'outlet' && st.items.condenser.onBench) drawRing(g.condOutlet.x, g.condOutlet.y, 17, 'Gắn vào sinh hàn');
    if (dk === 'stopper' && st.items.flask.onBench) drawRing(g.flaskMouth.x, g.flaskMouth.y, 17, 'Đậy cổ bình');
    if (dk === 'bottle' && st.items.flask.onBench) drawRing(g.flaskMouth.x + 12, g.flaskMouth.y - 6, 22, 'Nghiêng miệng chai');
    if (dk === 'chips' && st.items.flask.onBench) drawRing(g.flaskMouth.x, g.flaskMouth.y, 18, 'Thả đá bọt');
    if (dk === 'bottle_cap_loose' && st.items.bottle.onBench && !st.items.bottle.atFlask) {
      drawRing(st.items.bottle.x, st.items.bottle.y - 37, 15, 'Đậy nắp lọ');
    }
    if (dk === 'pump' && st.items.basin.onBench) drawRing(st.items.basin.x - 20, g.basinBotY - 24, 22, 'Đặt vào chậu');
    if (dk === 'hoseLow') {
      if (st.items.condenser.onBench) drawRing(g.portLow.tipX, g.portLow.tipY, 16, 'Nối cổng thấp');
      if (st.items.pump.onBench) drawRing(g.pumpBarb.x, g.pumpBarb.y, 16, 'Nối máy bơm');
    }
    if (dk === 'hoseHigh') {
      if (st.items.condenser.onBench) drawRing(g.portHigh.tipX, g.portHigh.tipY, 16, 'Nối cổng cao');
      if (st.items.basin.onBench) drawRing(g.basinReturn.x, g.basinReturn.y, 18, 'Nhúng lòng chậu nước');
    }
    if (dk === 'hotplate' && st.items.labjack && st.items.labjack.onBench) {
      drawRing(st.items.labjack.x, g.ljTopY - 12, 22, 'Đặt lên bàn nâng');
    }
  }

  // -------------------- MAIN BENCH RENDER (STRICT 2.5D DEPTH ORDER) --------------------

  function renderBench(canvas, wrapEl, st) {
    if (!canvas || !wrapEl) return;
    const rect = wrapEl.getBoundingClientRect();
    const dpr = Math.min(global.devicePixelRatio || 1, 2);
    const cw = Math.max(320, Math.round(rect.width));
    const ch = Math.max(280, Math.round(rect.height));
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }

    const c = canvas.getContext('2d');
    c.save();
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, cw, ch);

    const baseScale = Math.min(cw / WORLD_W, ch / WORLD_H);
    const scale = baseScale * st.zoom;
    const ox = (cw - WORLD_W * baseScale) * 0.5 + st.panX;
    const oy = (ch - WORLD_H * baseScale) * 0.5 + st.panY;
    st._view = { cw, ch, baseScale, scale, ox, oy };

    c.translate(ox, oy);
    c.scale(scale, scale);

    // Subtle scientific grid + warmer high-contrast slate benchtop horizon
    c.strokeStyle = 'rgba(165, 205, 245, 0.045)'; c.lineWidth = 1;
    for (let gx = 0; gx <= WORLD_W; gx += 44) { c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, FLOOR_Y); c.stroke(); }
    for (let gy = 0; gy <= FLOOR_Y; gy += 44) { c.beginPath(); c.moveTo(0, gy); c.lineTo(WORLD_W, gy); c.stroke(); }

    const tg = c.createLinearGradient(0, FLOOR_Y - 2, 0, WORLD_H + 60);
    tg.addColorStop(0, '#253954'); tg.addColorStop(0.26, '#18283e'); tg.addColorStop(1, '#0c1524');
    c.fillStyle = tg; c.fillRect(-300, FLOOR_Y, WORLD_W + 600, 140);
    c.fillStyle = 'rgba(204, 232, 255, 0.34)'; c.fillRect(-300, FLOOR_Y, WORLD_W + 600, 2);

    const it = st.items;
    const g = getGeometry(st);

    const anyOnBench = Object.keys(it).some((k) => it[k] && it[k].onBench);
    if (!anyOnBench) {
      c.fillStyle = 'rgba(148, 185, 224, 0.14)';
      c.strokeStyle = 'rgba(52, 211, 153, 0.38)';
      c.lineWidth = 1.5; c.setLineDash([7, 6]);
      c.beginPath(); c.roundRect(130, 126, 560, 184, 14); c.fill(); c.stroke();
      c.setLineDash([]);
      c.fillStyle = '#a7f3d0'; c.font = '700 15px system-ui'; c.textAlign = 'center';
      c.fillText('Khu vực Tự thực hành đang trống', WORLD_W * 0.5, 206);
      c.fillStyle = '#cbe0f5'; c.font = '500 12.5px system-ui';
      c.fillText('Kéo thả chai Ethanol 50° và từng dụng cụ từ kho bên phải vào bất kì vị trí nào để lắp ráp!', WORLD_W * 0.5, 234);
    }

    // 1. Back of Water Basin & Stands
    if (it.basin.onBench) drawBasinBack(c, st, g);
    if (it.stand1.onBench) drawStandAndClamp(c, it.stand1, g.s1BotY, g.s1JawX, g.s1JawY, false, st.hoverKind === 'clamp1' || st.draggingKind === 'clamp1', !!(it.flask.onBench && it.flask.clamped), g.cAng);
    if (it.stand2.onBench) drawStandAndClamp(c, it.stand2, g.s2BotY, g.s2JawX, g.s2JawY, true, st.hoverKind === 'clamp2' || st.draggingKind === 'clamp2', !!(it.condenser.onBench && it.condenser.clamped), g.cAng);

    // 2. Scissor-Lift Lab Jack & Electric Hotplate
    if (it.labjack && it.labjack.onBench) drawLabJack(c, st, g);
    if (it.hotplate.onBench) drawHotplate(c, st, g);

    // 3. Submersible Pump inside Basin
    if (it.pump.onBench) drawSubmersiblePump(c, st, g);

    // 4. Supply Water Hose (hoseLow) — BEHIND Erlenmeyer receiving flask!
    if (it.hoseLow.onBench) {
      const ptsLow = sampleHosePoints(st, g, 'hoseLow');
      const attLow = !!(it.hoseLow.attached && it.pump.onBench && it.condenser.onBench);
      drawUndulatingHose(c, ptsLow, st.pumpRunningEffective && attLow, st.waterFlowPhase, {
        clampedStart: attLow,
        clampedEnd: attLow,
        skipEndCuff: attLow,
        isReturnSubmerged: false
      });
    }

    // 5. Return Water Hose (hoseHigh) — Submerged INSIDE Basin Water!
    if (it.hoseHigh.onBench) {
      const ptsHigh = sampleHosePoints(st, g, 'hoseHigh');
      const attHigh = !!(it.hoseHigh.attached && it.condenser.onBench && it.basin.onBench);
      drawUndulatingHose(
        c,
        ptsHigh,
        st.pumpRunningEffective && attHigh && it.hoseLow.attached,
        st.waterFlowPhase,
        {
          clampedStart: attHigh,
          skipStartCuff: attHigh,
          clampedEnd: false,
          isReturnSubmerged: attHigh,
          basinWaterY: g.basinWaterY
        }
      );
    }

    // 6. TRUE 2.5D SPLIT-PASS DISTILLATION FLASK AROUND INSERTED STOPPER & THERMOMETER + LAYERED CONDENSER!
    const stopperInsertedInFlask = !!(it.stopper.onBench && it.stopper.inserted && it.flask.onBench);
    if (it.flask.onBench) drawDistillationFlaskBack(c, st, g);
    if (stopperInsertedInFlask) drawStopperAndThermometer(c, st, g);
    if (it.flask.onBench) drawDistillationFlaskFront(c, st, g);
    if (it.condenser.onBench) drawGrahamCondenser(c, st, g);

    // 7. TRUE 2.5D SPLIT-PASS ERLENMEYER AROUND OUTLET ADAPTER!
    // Back lip & liquid -> Outlet glass stem inside neck -> Front glass wall & front mouth lip!
    if (it.erlenmeyer.onBench) drawErlenmeyerBack(c, st, g);
    if (it.outlet.onBench) drawOutletAdapter(c, st, g);
    if (it.erlenmeyer.onBench) drawErlenmeyerFront(c, st, g);

    // 8. Front Clamp Jaws (always rendered in 3D: closed snugly with cast shadows over outer glassware!)
    if (it.stand1.onBench) drawClampFrontJaw(c, g.s1JawX, g.s1JawY, false, !!(it.flask.onBench && it.flask.clamped), g.cAng);
    if (it.stand2.onBench) drawClampFrontJaw(c, g.s2JawX, g.s2JawY, true, !!(it.condenser.onBench && it.condenser.clamped), g.cAng);

    // 8b. Detached/Free Stopper & Thermometer (drawn above bench apparatus when pulled out)
    if (it.stopper.onBench && !stopperInsertedInFlask) drawStopperAndThermometer(c, st, g);

    // 9. Front Water Basin Rim, Boiling Chips Dish & Ethanol Bottle + Detached Cap
    if (it.basin.onBench) drawBasinFront(c, st, g);
    if (it.chips && it.chips.onBench && !it.chips.inFlask) {
      drawShadow(c, it.chips.x, it.chips.y + 8, 18, 4, 0.42);
      c.save();
      c.fillStyle = 'rgba(226, 240, 252, 0.30)'; c.strokeStyle = 'rgba(232, 246, 255, 0.85)'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(it.chips.x, it.chips.y, 16, 6, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      [[-6, -1], [-1, 1], [4, -1.5], [7, 1]].forEach(([ox, oy], idx) => {
        c.fillStyle = idx % 2 === 0 ? '#f8fafc' : '#cbd5e1';
        c.beginPath(); c.arc(it.chips.x + ox, it.chips.y + oy - 1, 2.7, 0, Math.PI * 2); c.fill();
      });
      c.fillStyle = '#fde68a'; c.font = '700 8px system-ui'; c.textAlign = 'center';
      c.fillText('Đá bọt', it.chips.x, it.chips.y - 10);
      c.restore();
    }
    if (it.bottle.onBench) drawEthanolBottle(c, st, g);

    drawSnapHints(c, st, g);
    c.restore();
  }

  // -------------------- MAGNIFIED CLOSE-UP RENDERER (COLORLESS & TUBE INSIDE NECK) --------------------

  function renderCloseup(cv, st) {
    if (!cv) return;
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    c.clearRect(0, 0, w, h);
    c.fillStyle = '#0d1b2e'; c.fillRect(0, 0, w, h);

    const cx = w * 0.5, topY = 18, botY = h - 12;
    const traceCloseupBody = () => {
      c.beginPath();
      c.moveTo(cx - 19, topY);
      c.lineTo(cx - 19, topY + 34);
      c.lineTo(cx - 66, botY - 8);
      c.quadraticCurveTo(cx - 66, botY, cx - 56, botY);
      c.lineTo(cx + 56, botY);
      c.quadraticCurveTo(cx + 66, botY, cx + 66, botY - 8);
      c.lineTo(cx + 19, topY + 34);
      c.lineTo(cx + 19, topY);
    };

    c.save();
    // 1. Back mouth rim (behind tube) + colorless distillate liquid
    c.strokeStyle = 'rgba(196, 228, 250, 0.72)'; c.lineWidth = 1.9;
    c.beginPath(); c.ellipse(cx, topY, 20.5, 4.0, 0, Math.PI, Math.PI * 2); c.stroke();

    c.save();
    traceCloseupBody(); c.closePath(); c.clip();
    const lm = getErlenmeyerLiquidMetrics(st.recvVol, true);
    const surfY = botY - lm.liqH;
    if (lm.hasLiquid) {
      if (lm.isPuddle) {
        const prx = Math.max(8, 56 * lm.puddleFrac);
        const pry = Math.max(2.0, lm.liqH * 1.15);
        const pg = c.createRadialGradient(cx, botY - 2.0, 1, cx, botY - 2.0, prx);
        pg.addColorStop(0, 'rgba(232, 248, 255, 0.56)');
        pg.addColorStop(0.75, 'rgba(186, 224, 250, 0.42)');
        pg.addColorStop(1, 'rgba(244, 251, 255, 0.74)');
        c.fillStyle = pg;
        c.strokeStyle = 'rgba(255, 255, 255, 0.88)';
        c.lineWidth = 1.25;
        c.beginPath(); c.ellipse(cx, botY - 2.2, prx, pry, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        st.ripples.forEach((rp) => {
          const rx = Math.min(prx * 0.92, rp.r * 0.75);
          c.strokeStyle = `rgba(248, 252, 255, ${rp.alpha * 0.85})`; c.lineWidth = 1.15;
          c.beginPath(); c.ellipse(cx, botY - 2.3, rx, Math.max(0.8, rx * 0.24), 0, 0, Math.PI * 2); c.stroke();
        });
      } else {
        const lg = c.createLinearGradient(0, surfY, 0, botY);
        lg.addColorStop(0, 'rgba(226, 244, 255, 0.42)');
        lg.addColorStop(1, 'rgba(164, 210, 246, 0.58)');
        c.fillStyle = lg; c.fillRect(cx - 72, surfY, 144, lm.liqH + 4);
        const surfW = lerp(22, 58, clamp((surfY - (topY + 34)) / Math.max(1, botY - (topY + 34)), 0.15, 1));
        c.strokeStyle = 'rgba(255, 255, 255, 0.96)'; c.lineWidth = 1.7;
        c.beginPath(); c.ellipse(cx, surfY, surfW, 4.2, 0, 0, Math.PI * 2); c.stroke();
        st.ripples.forEach((rp) => {
          c.strokeStyle = `rgba(248, 252, 255, ${rp.alpha})`; c.lineWidth = 1.2;
          c.beginPath(); c.ellipse(cx, surfY, Math.min(surfW * 0.9, rp.r * 0.88), rp.r * 0.22, 0, 0, Math.PI * 2); c.stroke();
        });
      }
    }
    c.restore();

    // 2. Magnified hollow glass delivery tip plunging DEEP INSIDE the Erlenmeyer neck!
    const tipY = topY + 38;
    drawHollowGlassTube(c, (p) => { p.moveTo(cx, 0); p.lineTo(cx, tipY); }, 8.6, 'rgba(232, 245, 255, 0.28)');

    // Realistic small colorless ethanol pendant / falling droplet(s) inside Erlenmeyer
    if (st.dropGrow > 0.04) {
      const r = 1.2 + clamp(st.dropGrow, 0, 1) * 2.05;
      drawColorlessDroplet(c, cx, tipY + r * 0.95, r, r * 1.24, true, tipY);
    }
    const fDrops = Array.isArray(st.fallingDrops) && st.fallingDrops.length
      ? st.fallingDrops
      : (st.dropPhase === 'falling' ? [{ u: st.dropFallY }] : []);
    const landY = Math.max(tipY + 14, surfY - 2.5);
    fDrops.forEach((d) => {
      const fy = lerp(tipY + 4.5, landY, clamp(d.u, 0, 1));
      drawColorlessDroplet(c, cx, fy, 2.35, 3.7, true);
    });

    // 3. Front glass wall & FRONT mouth lip crossing OVER the delivery tube!
    c.fillStyle = 'rgba(214, 238, 255, 0.12)';
    traceCloseupBody(); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(226, 244, 255, 0.84)'; c.lineWidth = 1.8;
    traceCloseupBody(); c.stroke();
    c.strokeStyle = 'rgba(255, 255, 255, 0.98)'; c.lineWidth = 2.4;
    c.beginPath(); c.ellipse(cx, topY, 20.5, 4.0, 0, 0, Math.PI); c.stroke();
    c.restore();
  }

  // -------------------- 2.5D MINIATURE WAREHOUSE ICONS (ALL 14 ITEMS) --------------------

  function drawMiniIcon(canvas, key, ethanolPct) {
    if (!canvas) return;
    const c = canvas.getContext('2d');
    const w = canvas.width || 92, h = canvas.height || 92;
    c.save();
    c.clearRect(0, 0, w, h);
    const s = w / 46;
    c.scale(s, s);

    if (key === 'stand1' || key === 'stand2') {
      const rx = key === 'stand2' ? 30 : 32;
      // Cast-iron base + hex collar
      c.fillStyle = '#334155'; c.strokeStyle = '#94a3b8'; c.lineWidth = 1;
      c.beginPath(); c.roundRect(8, 37.5, 29, 4.5, 1.5); c.fill(); c.stroke();
      c.fillStyle = '#cbd5e1'; c.fillRect(rx - 1.6, 6.5, 3.2, 31);
      const cy = key === 'stand2' ? 21 : 18;
      // Extension arm + bosshead + brass thumbscrew
      c.fillStyle = '#cbd5e1'; c.fillRect(18, cy - 1.2, rx - 18, 2.4);
      c.fillStyle = '#1e293b'; c.strokeStyle = '#4ade80'; c.lineWidth = 1;
      c.beginPath(); c.roundRect(rx - 4.2, cy - 4.8, 8.4, 9.6, 2); c.fill(); c.stroke();
      c.fillStyle = '#f59e0b';
      c.beginPath(); c.roundRect(rx + 4.2, cy - 2.3, 3.2, 4.6, 1); c.fill();

      if (key === 'stand1') {
        // Horizontal 2-prong flask clamp with terracotta silicone pad & brass wing-nut
        c.strokeStyle = '#94a3b8'; c.lineWidth = 2.0; c.lineCap = 'round';
        c.beginPath();
        c.moveTo(19, cy - 1.5); c.quadraticCurveTo(13, cy - 4.5, 7.5, cy - 0.8);
        c.moveTo(19, cy + 1.5); c.quadraticCurveTo(13, cy + 4.8, 7.5, cy + 0.8);
        c.stroke();
        c.strokeStyle = '#ea580c'; c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(17, cy + 1.0); c.quadraticCurveTo(13, cy + 3.4, 9.2, cy + 0.5);
        c.stroke();
        c.fillStyle = '#fbbf24';
        c.beginPath(); c.roundRect(16, cy + 4.0, 5.2, 2.2, 0.8); c.fill();
      } else {
        // Angled dual-finger swivel condenser clamp with twin parallel steel fingers & lower brass wing-nut
        c.save();
        c.translate(14.5, cy);
        c.rotate(0.405);
        c.lineCap = 'round';
        [-3.4, 3.4].forEach((ox) => {
          c.strokeStyle = '#cbd5e1'; c.lineWidth = 2.0;
          c.beginPath(); c.moveTo(ox, -6.5); c.quadraticCurveTo(ox + 3.2, 0, ox, 6.5); c.stroke();
          c.strokeStyle = '#ea580c'; c.lineWidth = 1.3;
          c.beginPath(); c.moveTo(ox, -5.5); c.quadraticCurveTo(ox + 2.0, 0, ox, 5.5); c.stroke();
        });
        c.fillStyle = '#fbbf24';
        c.beginPath(); c.roundRect(-3.4, 7.2, 6.8, 2.4, 0.8); c.fill();
        c.restore();
      }
    } else if (key === 'labjack') {
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 2.2; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(11, 34); c.lineTo(31, 16);
      c.moveTo(31, 34); c.lineTo(11, 16);
      c.stroke();
      c.strokeStyle = '#94a3b8'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(9, 25); c.lineTo(36, 25); c.stroke();
      c.fillStyle = '#2563eb'; c.strokeStyle = '#93c5fd'; c.lineWidth = 0.9;
      c.beginPath(); c.roundRect(8, 13, 26, 3.8, 1.2); c.fill(); c.stroke();
      c.beginPath(); c.roundRect(8, 33.5, 26, 3.8, 1.2); c.fill(); c.stroke();
      c.fillStyle = '#f59e0b'; c.strokeStyle = '#fde68a';
      c.beginPath(); c.roundRect(35, 20.5, 4.5, 9, 1.5); c.fill(); c.stroke();
    } else if (key === 'hotplate') {
      c.fillStyle = '#233042'; c.strokeStyle = '#94a3b8'; c.lineWidth = 1.1;
      c.beginPath(); c.roundRect(6, 21, 34, 16, 3); c.fill(); c.stroke();
      const rg = c.createRadialGradient(23, 20, 2, 23, 20, 14);
      rg.addColorStop(0, '#fb923c'); rg.addColorStop(1, '#dc2626');
      c.fillStyle = rg;
      c.beginPath(); c.ellipse(23, 20.5, 13, 3.2, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#09111d'; c.fillRect(9, 26, 11, 7);
      c.fillStyle = '#fb923c'; c.font = '700 5.5px monospace'; c.textAlign = 'center'; c.fillText('90°', 14.5, 31);
      c.fillStyle = '#ea580c'; c.beginPath(); c.roundRect(22, 26, 5.5, 7, 1.5); c.fill();
      c.fillStyle = '#0f172a'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1;
      c.beginPath(); c.arc(33.5, 29.5, 4, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#fb923c'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(33.5, 29.5); c.lineTo(36, 27); c.stroke();
    } else if (key === 'flask') {
      c.fillStyle = 'rgba(226, 242, 255, 0.30)';
      c.beginPath(); c.arc(20, 29, 10.5, 0.15, Math.PI - 0.15); c.closePath(); c.fill();
      c.strokeStyle = '#dff2ff'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(20, 29, 11, -Math.PI * 0.36, Math.PI * 1.36); c.stroke();
      c.fillStyle = 'rgba(205, 236, 255, 0.22)';
      c.fillRect(16.8, 8, 6.4, 11);
      c.strokeRect(16.8, 8, 6.4, 11);
      c.beginPath(); c.moveTo(23.2, 13); c.lineTo(38, 19.5); c.stroke();
      c.strokeStyle = '#ffffff'; c.lineWidth = 1.1;
      c.beginPath(); c.arc(20, 29, 8.2, Math.PI * 0.75, Math.PI * 1.18); c.stroke();
    } else if (key === 'stopper') {
      c.strokeStyle = '#dff2ff'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(23, 6); c.lineTo(23, 38); c.stroke();
      c.strokeStyle = '#ef4444'; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(23, 15); c.lineTo(23, 38); c.stroke();
      c.fillStyle = '#dc2626'; c.beginPath(); c.arc(23, 38.5, 2.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ea580c'; c.strokeStyle = '#fdba74'; c.lineWidth = 1;
      c.beginPath();
      c.moveTo(16, 20); c.lineTo(30, 20); c.lineTo(28, 28); c.lineTo(18, 28); c.closePath();
      c.fill(); c.stroke();
    } else if (key === 'condenser') {
      c.save(); c.translate(23, 23); c.rotate(0.45);
      // Back water layer
      c.fillStyle = 'rgba(14, 130, 206, 0.30)';
      traceCondenserJacketPath(c, 13, 16.5, 5.2, 1.5);
      c.fill();
      // Inner straight Liebig vapor tube (veiled inside jacket, crisp outside!)
      c.strokeStyle = 'rgba(226, 244, 255, 0.92)'; c.lineWidth = 2.1;
      c.beginPath(); c.moveTo(-21, 0); c.lineTo(-16.5, 0); c.moveTo(16.5, 0); c.lineTo(21, 0); c.stroke();
      c.strokeStyle = 'rgba(196, 234, 255, 0.72)'; c.lineWidth = 1.9;
      c.beginPath(); c.moveTo(-16.5, 0); c.lineTo(16.5, 0); c.stroke();
      // Front translucent water veil + outer borosilicate glass jacket
      c.fillStyle = 'rgba(56, 189, 248, 0.16)';
      traceCondenserJacketPath(c, 13, 16.5, 5.2, 1.5);
      c.fill();
      c.strokeStyle = '#e0f2fe'; c.lineWidth = 1.15;
      traceCondenserJacketPath(c, 13, 16.5, 5.2, 1.5);
      c.stroke();
      // Outer glass specular streak
      c.strokeStyle = 'rgba(255, 255, 255, 0.78)'; c.lineWidth = 0.85;
      c.beginPath(); c.moveTo(-11, -3.5); c.lineTo(11, -3.5); c.stroke();
      // Side water ports
      c.strokeStyle = '#bae6fd'; c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(-10.5, -5.2); c.lineTo(-10.5, -9.2);
      c.moveTo(10.5, 5.2); c.lineTo(10.5, 9.2);
      c.stroke();
      c.restore();
    } else if (key === 'chips') {
      c.fillStyle = 'rgba(226, 242, 255, 0.28)'; c.strokeStyle = '#e0f2fe'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(23, 29, 13, 5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      [[-5, 27], [0, 28], [5, 27], [-2, 24], [3, 25]].forEach(([ox, oy], idx) => {
        c.fillStyle = idx % 2 === 0 ? '#f8fafc' : '#cbd5e1';
        c.beginPath(); c.arc(23 + ox, oy, 2.5, 0, Math.PI * 2); c.fill();
      });
    } else if (key === 'outlet') {
      c.strokeStyle = '#dff2ff'; c.lineWidth = 3.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(11, 13); c.bezierCurveTo(28, 15, 31, 18, 31, 34); c.stroke();
      c.strokeStyle = '#091526'; c.lineWidth = 1.7;
      c.beginPath(); c.moveTo(11, 13); c.bezierCurveTo(28, 15, 31, 18, 31, 34); c.stroke();
      drawColorlessDroplet(c, 31, 39, 2.0, 2.5, false);
    } else if (key === 'erlenmeyer') {
      c.fillStyle = 'rgba(226, 242, 255, 0.28)';
      c.beginPath(); c.moveTo(13, 31); c.lineTo(33, 31); c.lineTo(36, 38); c.lineTo(10, 38); c.closePath(); c.fill();
      c.strokeStyle = '#e0f2fe'; c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(19, 10); c.lineTo(19, 18); c.lineTo(10, 37); c.lineTo(36, 37); c.lineTo(27, 18); c.lineTo(27, 10);
      c.stroke();
      c.beginPath(); c.ellipse(23, 10, 4.8, 1.4, 0, 0, Math.PI * 2); c.stroke();
    } else if (key === 'basin') {
      c.fillStyle = 'rgba(56, 189, 248, 0.36)';
      c.beginPath(); c.roundRect(8, 21, 30, 16, [1, 1, 4, 4]); c.fill();
      c.strokeStyle = '#bae6fd'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(23, 21, 14.5, 2.4, 0, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#e0f2fe'; c.lineWidth = 1.6;
      c.beginPath(); c.roundRect(7, 14, 32, 24, [2, 2, 5, 5]); c.stroke();
    } else if (key === 'pump') {
      c.fillStyle = '#d97706';
      c.save(); c.translate(16, 16); c.rotate(-2.2); c.fillRect(0, -2, 8, 4); c.restore();
      c.fillStyle = '#1e293b'; c.strokeStyle = '#38bdf8'; c.lineWidth = 1.3;
      c.beginPath(); c.roundRect(9, 16, 28, 20, 4.5); c.fill(); c.stroke();
      c.fillStyle = '#081322'; c.beginPath(); c.arc(27, 26, 6.2, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#38bdf8'; c.lineWidth = 1.3;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        c.beginPath(); c.moveTo(27, 26); c.lineTo(27 + Math.cos(a) * 5, 26 + Math.sin(a) * 5); c.stroke();
      }
      c.strokeStyle = '#94a3b8'; c.lineWidth = 1.2;
      [21, 25, 29].forEach((ly) => { c.beginPath(); c.moveTo(12, ly); c.lineTo(17, ly); c.stroke(); });
    } else if (key === 'hoseLow' || key === 'hoseHigh') {
      const flip = key === 'hoseHigh' ? -1 : 1;
      c.lineCap = 'round';
      c.strokeStyle = 'rgba(156, 224, 255, 0.72)'; c.lineWidth = 4.6;
      c.beginPath();
      c.moveTo(7, 23 + 6 * flip);
      c.bezierCurveTo(16, 9, 28, 37, 39, 23 - 6 * flip);
      c.stroke();
      c.strokeStyle = '#38bdf8'; c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(7, 23 + 6 * flip);
      c.bezierCurveTo(16, 9, 28, 37, 39, 23 - 6 * flip);
      c.stroke();
      c.fillStyle = '#cbd5e1';
      c.beginPath(); c.arc(7, 23 + 6 * flip, 2.6, 0, Math.PI * 2); c.arc(39, 23 - 6 * flip, 2.6, 0, Math.PI * 2); c.fill();
    } else if (key === 'bottle') {
      c.fillStyle = 'rgba(226, 242, 255, 0.34)';
      c.beginPath(); c.roundRect(13, 21, 20, 17, 3); c.fill();
      c.strokeStyle = '#e0f2fe'; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(19, 11); c.lineTo(19, 15); c.quadraticCurveTo(13, 17, 13, 21);
      c.lineTo(13, 36); c.quadraticCurveTo(13, 39, 16, 39);
      c.lineTo(30, 39); c.quadraticCurveTo(33, 39, 33, 36);
      c.lineTo(33, 21); c.quadraticCurveTo(33, 17, 27, 15); c.lineTo(27, 11); c.closePath();
      c.stroke();
      // High-contrast white/amber cap on mini icon too!
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#f59e0b'; c.lineWidth = 1;
      c.beginPath(); c.roundRect(17.2, 6.5, 11.6, 4.5, 1.5); c.fill(); c.stroke();
      c.fillStyle = '#f8fafc'; c.fillRect(15, 23, 16, 10);
      c.fillStyle = '#0369a1'; c.font = '800 6px system-ui'; c.textAlign = 'center';
      c.fillText(`${ethanolPct || 50}°`, 23, 30);
    }

    c.restore();
  }

  global.DistillRenderer = {
    WORLD_W, WORLD_H, FLOOR_Y, FLASK_R, HP_HEIGHT,
    getGeometry, sampleHosePoints, renderBench, renderCloseup, drawMiniIcon
  };
})(window);
