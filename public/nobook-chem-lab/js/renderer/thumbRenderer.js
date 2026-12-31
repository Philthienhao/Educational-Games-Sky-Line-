/* ==========================================================================
   ChemLab Studio 2.5D — Photorealistic HiDPI 2.5D Catalog Thumbnail Renderer
   Renders studio-lit 2.5D laboratory scenes (2x HiDPI, specular borosilicate
   glass, contact shadows, conical powders, 3-layer flames, and per-experiment
   dynamic reagents/colors) across all 112 KNTT GDPT 2018 simulations.
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  const TOPIC_GLOW = {
    gas: 'rgba(56, 189, 248, 0.20)',
    metal: 'rgba(245, 158, 11, 0.19)',
    acid_base: 'rgba(236, 72, 153, 0.18)',
    kinetics: 'rgba(45, 212, 191, 0.19)',
    organic: 'rgba(52, 211, 153, 0.20)',
    electro: 'rgba(129, 140, 248, 0.22)'
  };

  function getChem(id) {
    return (NS.CHEMICALS && id && NS.CHEMICALS[id]) ? NS.CHEMICALS[id] : null;
  }

  function pickExpBottle(exp, index, fallbackLabel, fallbackCol, fallbackSolid, fallbackAmber) {
    if (exp && Array.isArray(exp.reagents) && exp.reagents[index]) {
      const ch = getChem(exp.reagents[index]);
      if (ch && ch.state !== 'paper') {
        const lbl = String(ch.formula || ch.id).replace(/\s+(loãng|đặc|bão hòa|\(bột\)|\(r\))/i, '').slice(0, 8);
        return {
          label: lbl,
          col: ch.color || fallbackCol,
          isSolid: ch.state === 'solid',
          amber: ch.bottleStyle === 'amber' || ch.bottleStyle === 'dropper_amber',
          accent: ch.accent || '#38bdf8'
        };
      }
    }
    return {
      label: fallbackLabel,
      col: fallbackCol,
      isSolid: !!fallbackSolid,
      amber: !!fallbackAmber,
      accent: fallbackAmber ? '#f59e0b' : '#38bdf8'
    };
  }

  function drawShadow(c, x, y, rx, ry, a) {
    const g = c.createRadialGradient(x, y + 1.5, rx * 0.1, x, y + 1.5, rx);
    g.addColorStop(0, `rgba(0, 0, 0, ${a || 0.48})`);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(x, y + 1.5, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
  }

  function drawStudioStage(c, w, h, fy, exp) {
    // 1. Deep scientific studio background
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0f1e34');
    bg.addColorStop(0.72, '#0a1526');
    bg.addColorStop(1, '#060c17');
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // 2. Topic-keyed radial studio spotlight behind apparatus
    const glowCol = (exp && TOPIC_GLOW[exp.topic]) || 'rgba(56, 189, 248, 0.18)';
    const sp = c.createRadialGradient(w * 0.46, fy - 54, 8, w * 0.46, fy - 46, 138);
    sp.addColorStop(0, glowCol);
    sp.addColorStop(1, 'rgba(8, 15, 28, 0)');
    c.fillStyle = sp;
    c.fillRect(0, 0, w, fy);

    // 3. Subtle laboratory micro-grid
    c.strokeStyle = 'rgba(148, 185, 224, 0.035)';
    c.lineWidth = 0.8;
    for (let gx = 28; gx < w; gx += 28) {
      c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, fy); c.stroke();
    }
    for (let gy = 26; gy < fy; gy += 26) {
      c.beginPath(); c.moveTo(0, gy); c.lineTo(w, gy); c.stroke();
    }

    // 4. Reflective epoxy laboratory benchtop + crisp bevel highlight
    const tg = c.createLinearGradient(0, fy, 0, h);
    tg.addColorStop(0, '#1c2d44');
    tg.addColorStop(0.28, '#121e30');
    tg.addColorStop(1, '#09101b');
    c.fillStyle = tg;
    c.fillRect(0, fy, w, h - fy);

    const hl = c.createLinearGradient(0, 0, w, 0);
    hl.addColorStop(0, 'rgba(148, 197, 244, 0.10)');
    hl.addColorStop(0.5, 'rgba(204, 232, 255, 0.36)');
    hl.addColorStop(1, 'rgba(148, 197, 244, 0.10)');
    c.fillStyle = hl;
    c.fillRect(0, fy, w, 1.5);
  }

  function drawThumb(canvas, thumbType, exp) {
    if (!canvas) return;
    const W = 280, H = 175;
    const scale = 2; // Crisp 2x HiDPI rendering (560x350 internal pixels)
    if (canvas.width !== W * scale || canvas.height !== H * scale) {
      canvas.width = W * scale;
      canvas.height = H * scale;
    }
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    const fy = H - 22;
    drawStudioStage(ctx, W, H, fy, exp);

    const b0 = (lbl, col, sol, amb) => pickExpBottle(exp, 0, lbl, col, sol, amb);
    const b1 = (lbl, col, sol, amb) => pickExpBottle(exp, 1, lbl, col, sol, amb);

    switch (thumbType) {
      case 'o2_kmno4':
        drawMatchbox(ctx, 30, fy);
        drawLamp(ctx, 88, fy, true);
        drawStandTube(ctx, 54, fy, '#4c1d95', true);
        drawJar(ctx, 204, fy, 'O₂', true, false);
        break;

      case 'fe_o2_combustion':
        drawLamp(ctx, 54, fy, true);
        drawMatchbox(ctx, 106, fy);
        drawJar(ctx, 168, fy, 'O₂', true, true);
        drawBottleSpec(ctx, 234, fy, b0('Fe', '#6b7280', true, false));
        break;

      case 'cl2_combustion':
        drawLamp(ctx, 56, fy, true);
        drawJar(ctx, 150, fy, 'Cl₂', false, true, 'rgba(190,242,100,0.36)');
        drawBottleSpec(ctx, 228, fy, b0('Na', '#cbd5e1', true, true));
        break;

      case 'co2_prep_limewater':
        drawRackTubes(ctx, 74, fy, ['rgba(220,238,255,0.42)', 'rgba(244,248,252,0.90)'], true, false);
        drawJar(ctx, 152, fy, 'CO₂', false, false, 'rgba(226,232,240,0.16)');
        drawBottleSpec(ctx, 210, fy, b0('HCl', 'rgba(220,238,255,0.36)', false, false));
        drawBottleSpec(ctx, 250, fy, b1('CaCO₃', '#e5e7eb', true, false));
        break;

      case 'h2_metal_acid':
        drawRackTubes(ctx, 72, fy, ['rgba(224,240,252,0.42)', 'rgba(224,240,252,0.42)'], true, true);
        drawRackTubes(ctx, 162, fy, ['rgba(167,243,208,0.52)', 'rgba(224,240,252,0.36)'], true, false);
        drawBottleSpec(ctx, 238, fy, b0('HCl', 'rgba(220,238,255,0.38)', false, false));
        break;

      case 'metal_salt_displacement':
        drawRackTubes(ctx, 82, fy, ['rgba(34,152,232,0.74)', 'rgba(125,211,252,0.45)'], false, false, ['#c8713e', '#e2e8f0']);
        drawBottleSpec(ctx, 166, fy, b0('CuSO₄', 'rgba(34,152,232,0.72)', false, false));
        drawBottleSpec(ctx, 208, fy, b1('AgNO₃', 'rgba(232,240,248,0.34)', false, true));
        drawDropper(ctx, 248, fy - 34);
        break;

      case 'na_water_phenolphthalein':
        drawWaterBath(ctx, 102, fy, 'rgba(236,72,153,0.52)', true, false);
        drawBottleSpec(ctx, 202, fy, b0('Na', '#dbe2ea', true, true));
        drawBottleSpec(ctx, 244, fy, b1('PP', 'rgba(244,114,182,0.35)', false, true));
        break;

      case 'acid_base_indicators':
        drawWatchGlass(ctx, 62, fy - 2, '#ef4444');
        drawWatchGlass(ctx, 124, fy - 2, '#a855f7');
        drawWatchGlass(ctx, 186, fy - 2, '#2563eb');
        drawBottleSpec(ctx, 242, fy, b0('pH', 'rgba(129,140,248,0.68)', false, false));
        break;

      case 'neutralization_titration':
        drawRackTubes(ctx, 84, fy, ['rgba(236,72,153,0.76)', 'rgba(226,240,252,0.36)'], false, false);
        drawDropper(ctx, 146, fy - 40);
        drawBottleSpec(ctx, 194, fy, b0('NaOH', 'rgba(226,242,255,0.36)', false, false));
        drawBottleSpec(ctx, 238, fy, b1('HCl', 'rgba(226,242,255,0.36)', false, false));
        break;

      case 'salt_double_displacement':
        drawRackTubes(ctx, 82, fy, ['rgba(38,162,238,0.84)', 'rgba(248,250,252,0.92)'], false, false, ['#0284c7', '#f1f5f9']);
        drawBottleSpec(ctx, 166, fy, b0('CuSO₄', 'rgba(34,152,232,0.72)', false, false));
        drawBottleSpec(ctx, 208, fy, b1('BaCl₂', 'rgba(226,242,255,0.36)', false, false));
        drawDropper(ctx, 248, fy - 34);
        break;

      case 'water_electrolysis':
        drawElectrolysis(ctx, 140, fy);
        break;

      case 'oxide_acid_heating':
        drawWaterBath(ctx, 94, fy, 'rgba(125,211,252,0.32)', false, true);
        drawLamp(ctx, 186, fy, true);
        drawBottleSpec(ctx, 238, fy, b0('CuO', '#1e2126', true, false));
        break;

      case 'ph_meter':
        drawBottleSpec(ctx, 68, fy, b0('Chanh', 'rgba(250,240,175,0.58)', false, false));
        drawBottleSpec(ctx, 118, fy, { label: 'H₂O', col: 'rgba(186,230,253,0.38)', isSolid: false, amber: false, accent: '#38bdf8' });
        drawBottleSpec(ctx, 168, fy, b1('NaOH', 'rgba(190,242,210,0.46)', false, false));
        drawPHPen(ctx, 228, fy - 52);
        break;

      case 'water_phase':
        drawStandTube(ctx, 82, fy, '#bae6fd', false);
        drawLamp(ctx, 122, fy, true);
        drawBottleSpec(ctx, 214, fy, b0('Nước đá', '#bae6fd', true, false));
        break;

      case 'fe_s_magnet':
        drawStandTube(ctx, 66, fy, '#eab308', false);
        drawLamp(ctx, 104, fy, true);
        drawMagnetThumb(ctx, 182, fy - 38);
        drawBottleSpec(ctx, 240, fy, b0('Fe', '#6b7280', true, false));
        break;

      case 'scale_mass':
        drawScaleThumb(ctx, 104, fy);
        drawBottleSpec(ctx, 198, fy, b0('BaCl₂', 'rgba(220,238,255,0.36)', false, false));
        drawBottleSpec(ctx, 242, fy, b1('Na₂SO₄', 'rgba(220,238,255,0.36)', false, false));
        break;

      case 'conductivity':
        drawConductivityThumb(ctx, 116, fy - 52);
        drawBottleSpec(ctx, 116, fy, b0('NaCl', 'rgba(216,238,255,0.40)', false, false));
        drawBottleSpec(ctx, 214, fy, b1('Đường', '#fefce8', true, false));
        break;

      case 'halogen_displacement':
        drawRackTubes(ctx, 86, fy, ['rgba(217,119,6,0.78)', 'rgba(146,64,14,0.86)'], false, false);
        drawBottleSpec(ctx, 178, fy, b0('Cl₂', 'rgba(218,242,168,0.52)', false, true));
        drawBottleSpec(ctx, 228, fy, b1('NaI', 'rgba(226,240,252,0.36)', false, false));
        break;

      case 'halide_ppt':
        drawRackTubes(ctx, 74, fy, ['rgba(248,250,252,0.92)', 'rgba(254,240,138,0.92)'], false, false, ['#ffffff', '#fde047']);
        drawRackTubes(ctx, 162, fy, ['rgba(250,204,21,0.94)', 'rgba(226,240,252,0.36)'], false, false, ['#eab308', null]);
        drawBottleSpec(ctx, 238, fy, b0('AgNO₃', 'rgba(232,240,248,0.34)', false, true));
        break;

      case 'no2_equil':
        drawWaterBath(ctx, 84, fy, 'rgba(251,146,60,0.30)', false, true, 'rgba(154,52,18,0.88)');
        drawWaterBath(ctx, 200, fy, 'rgba(125,211,252,0.38)', false, true, 'rgba(217,119,6,0.36)');
        break;

      case 'carbon_snake':
        drawCarbonSnakeThumb(ctx, 96, fy);
        drawBottleSpec(ctx, 186, fy, b0('Đường', '#fefce8', true, false));
        drawBottleSpec(ctx, 234, fy, b1('H₂SO₄', 'rgba(238,242,248,0.44)', false, true));
        break;

      case 'ester_2layer':
        drawWaterBath(ctx, 94, fy, 'rgba(125,211,252,0.30)', false, true, 'rgba(254,249,195,0.65)');
        drawBottleSpec(ctx, 192, fy, b0('C₂H₅OH', 'rgba(226,242,255,0.36)', false, false));
        drawBottleSpec(ctx, 238, fy, b1('CH₃COOH', 'rgba(226,242,255,0.36)', false, false));
        break;

      case 'carotene_extract':
        drawRackTubes(ctx, 90, fy, ['rgba(249,115,22,0.88)', 'rgba(253,186,116,0.48)'], false, false);
        drawBottleSpec(ctx, 184, fy, b0('Cà rốt', 'rgba(249,115,22,0.82)', false, false));
        drawBottleSpec(ctx, 234, fy, b1('Hexane', 'rgba(226,242,255,0.34)', false, false));
        break;

      case 'organic_bromine':
        drawRackTubes(ctx, 86, fy, ['rgba(217,119,6,0.78)', 'rgba(248,250,252,0.92)'], false, false, [null, '#ffffff']);
        drawBottleSpec(ctx, 182, fy, b0('Br₂', 'rgba(217,119,6,0.72)', false, true));
        drawBottleSpec(ctx, 232, fy, b1('Phenol', 'rgba(244,238,244,0.38)', false, true));
        break;

      case 'ethylene_rig':
        drawEthyleneThumb(ctx, 140, fy);
        break;

      case 'acetylene_rig':
        drawAcetyleneThumb(ctx, 140, fy);
        break;

      case 'ethanol_distill':
        drawDistillThumb(ctx, 140, fy);
        break;

      case 'dish_burn':
        drawDishThumb(ctx, 98, fy);
        drawLamp(ctx, 180, fy, true);
        drawBottleSpec(ctx, 236, fy, b0('C₂H₅OH', 'rgba(226,242,255,0.36)', false, false));
        break;

      case 'silver_mirror':
        drawWaterBath(ctx, 96, fy, 'rgba(125,211,252,0.30)', false, true, 'linear-silver');
        drawBottleSpec(ctx, 194, fy, b0('AgNO₃', 'rgba(232,240,248,0.34)', false, true));
        drawBottleSpec(ctx, 238, fy, b1('Glucose', 'rgba(226,242,255,0.36)', false, false));
        break;

      case 'brick_red_cu2o':
        drawRackTubes(ctx, 86, fy, ['rgba(194,65,12,0.90)', 'rgba(34,152,232,0.76)'], false, false, ['#c2410c', null]);
        drawLamp(ctx, 174, fy, true);
        drawBottleSpec(ctx, 234, fy, b0('Glucose', 'rgba(226,242,255,0.36)', false, false));
        break;

      case 'starch_iodine':
        drawRackTubes(ctx, 88, fy, ['rgba(49,46,129,0.94)', 'rgba(240,244,248,0.54)'], false, false);
        drawBottleSpec(ctx, 184, fy, b0('Tinh bột', 'rgba(240,244,248,0.54)', false, false));
        drawBottleSpec(ctx, 234, fy, b1('I₂/KI', 'rgba(146,64,14,0.82)', false, true));
        break;

      case 'protein_biuret':
        drawRackTubes(ctx, 88, fy, ['rgba(147,51,234,0.88)', 'rgba(250,204,21,0.88)'], false, false);
        drawBottleSpec(ctx, 184, fy, b0('Protein', 'rgba(248,244,224,0.58)', false, false));
        drawBottleSpec(ctx, 234, fy, b1('CuSO₄', 'rgba(34,152,232,0.74)', false, false));
        break;

      case 'cu_complex':
        drawRackTubes(ctx, 88, fy, ['rgba(29,78,216,0.92)', 'rgba(101,163,13,0.85)'], false, false);
        drawBottleSpec(ctx, 184, fy, b0('NH₃', 'rgba(226,242,255,0.36)', false, false));
        drawBottleSpec(ctx, 234, fy, b1('CuSO₄', 'rgba(34,152,232,0.74)', false, false));
        break;

      case 'lemon_cell':
        drawLemonThumb(ctx, 140, fy);
        break;

      case 'corrosion_rust':
        drawRackTubes(ctx, 90, fy, ['rgba(194,104,44,0.68)', 'rgba(216,238,255,0.38)'], false, false, ['#9a3412', '#cbd5e1']);
        drawBottleSpec(ctx, 186, fy, b0('Fe', '#6b7280', true, false));
        drawBottleSpec(ctx, 234, fy, b1('Zn', '#9ca8b8', true, false));
        break;

      case 'flame_test':
        drawLamp(ctx, 76, fy, true, '#f43f5e');
        drawLamp(ctx, 140, fy, true, '#facc15');
        drawLamp(ctx, 204, fy, true, '#c084fc');
        break;

      default:
        drawRackTubes(ctx, 74, fy, ['rgba(56,189,248,0.62)', 'rgba(236,72,153,0.62)'], true, false);
        drawLamp(ctx, 148, fy, true);
        drawBottleSpec(ctx, 204, fy, b0('HCl', 'rgba(220,238,255,0.38)', false, false));
        drawDropper(ctx, 246, fy - 34);
        break;
    }

    ctx.restore();
  }

  // -------------------- PHOTOREALISTIC 2.5D SCENE PRIMITIVES --------------------

  function drawBottleSpec(c, x, y, spec) {
    drawShadow(c, x, y, 16, 3.5, 0.5);
    c.save();
    const bw = 26, bh = 42, hw = bw * 0.5, nhw = spec.isSolid ? 8.5 : 5.5;
    const topY = y - bh;
    const trace = () => {
      c.beginPath();
      c.moveTo(x - nhw, topY - 8);
      c.lineTo(x - nhw, topY - 2);
      c.quadraticCurveTo(x - hw, topY + 1, x - hw, topY + 6);
      c.lineTo(x - hw, y - 3.5);
      c.quadraticCurveTo(x - hw, y, x - hw + 3.5, y);
      c.lineTo(x + hw - 3.5, y);
      c.quadraticCurveTo(x + hw, y, x + hw, y - 3.5);
      c.lineTo(x + hw, topY + 6);
      c.quadraticCurveTo(x + hw, topY + 1, x + nhw, topY - 2);
      c.lineTo(x + nhw, topY - 8);
      c.closePath();
    };

    c.save();
    trace(); c.clip();
    if (spec.isSolid) {
      // Conical 2.5D powder/crystal mound at bottom of jar
      c.fillStyle = spec.col || '#cbd5e1';
      c.beginPath();
      c.moveTo(x - hw, y);
      c.quadraticCurveTo(x - 6, y - 16, x, y - 17);
      c.quadraticCurveTo(x + 6, y - 16, x + hw, y);
      c.closePath();
      c.fill();
      c.fillStyle = 'rgba(255,255,255,0.18)';
      c.beginPath(); c.moveTo(x - hw + 2, y); c.quadraticCurveTo(x - 5, y - 15, x, y - 16); c.lineTo(x - 2, y); c.closePath(); c.fill();
    } else {
      const ly = y - 26;
      c.fillStyle = spec.col || 'rgba(220,238,255,0.36)';
      c.fillRect(x - hw, ly, bw, 27);
      c.strokeStyle = 'rgba(240,250,255,0.76)'; c.lineWidth = 0.9;
      c.beginPath(); c.ellipse(x, ly, hw - 1, 2.0, 0, 0, Math.PI * 2); c.stroke();
    }
    c.restore();

    const gg = c.createLinearGradient(x - hw, 0, x + hw, 0);
    if (spec.amber) {
      gg.addColorStop(0, 'rgba(180,83,9,0.56)');
      gg.addColorStop(0.35, 'rgba(245,158,11,0.22)');
      gg.addColorStop(1, 'rgba(120,53,15,0.64)');
    } else {
      gg.addColorStop(0, 'rgba(205,234,255,0.26)');
      gg.addColorStop(0.38, 'rgba(255,255,255,0.06)');
      gg.addColorStop(1, 'rgba(186,224,250,0.24)');
    }
    c.fillStyle = gg;
    c.strokeStyle = spec.amber ? 'rgba(253,186,116,0.78)' : 'rgba(226,244,255,0.78)';
    c.lineWidth = 1.1;
    trace(); c.fill(); c.stroke();

    // Stopper / screw cap
    c.fillStyle = spec.amber ? '#78350f' : '#334155';
    c.strokeStyle = '#94a3b8'; c.lineWidth = 0.8;
    c.beginPath(); c.roundRect(x - nhw - 1, topY - 12, (nhw + 1) * 2, 4.8, 1.4); c.fill(); c.stroke();

    // Specular glass highlight
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(x - hw + 2.8, topY + 7); c.lineTo(x - hw + 2.8, y - 4); c.stroke();

    // Printed laboratory label with colored accent header
    const ly = spec.isSolid ? (topY + 6) : (y - 25);
    c.fillStyle = 'rgba(248,250,252,0.94)';
    c.beginPath(); c.roundRect(x - 10.5, ly, 21, 11.5, 1.6); c.fill();
    c.fillStyle = spec.accent || '#38bdf8';
    c.beginPath(); c.roundRect(x - 10.5, ly, 21, 2.0, [1.6, 1.6, 0, 0]); c.fill();
    c.fillStyle = '#0f172a';
    c.font = `800 ${String(spec.label).length > 5 ? 5.6 : 6.4}px system-ui, sans-serif`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(spec.label, x, ly + 7.0);
    c.restore();
  }

  function drawLamp(c, x, y, lit, flameCol) {
    drawShadow(c, x, y, 22, 4, 0.5);
    c.save();
    // Ethanol fuel inside lamp
    c.fillStyle = 'rgba(125, 211, 252, 0.28)';
    c.beginPath();
    c.moveTo(x - 17, y - 14); c.lineTo(x + 17, y - 14);
    c.lineTo(x + 15, y - 2); c.lineTo(x - 15, y - 2); c.closePath(); c.fill();

    // Faceted borosilicate lamp body
    const lg = c.createLinearGradient(x - 19, 0, x + 19, 0);
    lg.addColorStop(0, 'rgba(210,236,255,0.28)');
    lg.addColorStop(0.4, 'rgba(255,255,255,0.06)');
    lg.addColorStop(1, 'rgba(186,224,250,0.24)');
    c.fillStyle = lg; c.strokeStyle = 'rgba(226,244,255,0.75)'; c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(x - 7, y - 32); c.lineTo(x - 19, y - 13);
    c.quadraticCurveTo(x - 19, y, x - 10, y);
    c.lineTo(x + 10, y);
    c.quadraticCurveTo(x + 19, y, x + 19, y - 13);
    c.lineTo(x + 7, y - 32);
    c.closePath();
    c.fill(); c.stroke();

    // Brass wick holder + cotton wick
    c.fillStyle = '#d97706'; c.strokeStyle = '#fde68a'; c.lineWidth = 0.8;
    c.beginPath(); c.roundRect(x - 5.5, y - 36.5, 11, 5, 1.2); c.fill(); c.stroke();
    c.strokeStyle = '#fef3c7'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(x, y - 36.5); c.lineTo(x, y - 41); c.stroke();

    if (lit) {
      // Soft halo + 3-layer teardrop flame
      const halo = c.createRadialGradient(x, y - 49, 1, x, y - 49, 22);
      halo.addColorStop(0, flameCol || 'rgba(251, 191, 36, 0.55)');
      halo.addColorStop(1, 'rgba(251, 146, 60, 0)');
      c.fillStyle = halo; c.beginPath(); c.arc(x, y - 49, 22, 0, Math.PI * 2); c.fill();

      c.fillStyle = flameCol || 'rgba(249, 115, 22, 0.85)';
      c.beginPath();
      c.moveTo(x, y - 64);
      c.quadraticCurveTo(x + 8.5, y - 48, x, y - 39);
      c.quadraticCurveTo(x - 8.5, y - 48, x, y - 64);
      c.fill();

      c.fillStyle = '#ffffff';
      c.beginPath();
      c.moveTo(x, y - 55);
      c.quadraticCurveTo(x + 3.6, y - 46, x, y - 40.5);
      c.quadraticCurveTo(x - 3.6, y - 46, x, y - 55);
      c.fill();
    }
    c.restore();
  }

  function drawStandTube(c, x, y, solidColor, hasDelivery) {
    drawShadow(c, x + 6, y, 28, 4, 0.5);
    c.save();
    c.fillStyle = '#334155'; c.strokeStyle = '#94a3b8'; c.lineWidth = 0.9;
    c.beginPath(); c.roundRect(x - 16, y - 6, 48, 6, 2); c.fill(); c.stroke();
    const rg = c.createLinearGradient(x - 2, 0, x + 2, 0);
    rg.addColorStop(0, '#64748b'); rg.addColorStop(0.5, '#f1f5f9'); rg.addColorStop(1, '#334155');
    c.fillStyle = rg; c.fillRect(x - 2.2, y - 114, 4.4, 108);
    c.fillStyle = '#94a3b8'; c.fillRect(x + 2, y - 78, 34, 2.6);
    c.fillStyle = '#1e293b'; c.strokeStyle = '#38bdf8'; c.lineWidth = 0.9;
    c.beginPath(); c.roundRect(x - 5, y - 82, 10, 10, 2); c.fill(); c.stroke();

    // Tilted or vertical borosilicate test tube with solid mound
    const tx = x + 37;
    c.fillStyle = solidColor;
    c.beginPath(); c.roundRect(tx - 5.8, y - 54, 11.6, 13, [1, 1, 5.8, 5.8]); c.fill();
    c.fillStyle = 'rgba(212,238,255,0.20)'; c.strokeStyle = 'rgba(232,246,255,0.82)'; c.lineWidth = 1.25;
    c.beginPath(); c.roundRect(tx - 6.8, y - 94, 13.6, 54, [2, 2, 6.8, 6.8]); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 1.0;
    c.beginPath(); c.moveTo(tx - 4.2, y - 90); c.lineTo(tx - 4.2, y - 46); c.stroke();

    if (hasDelivery) {
      // Stopper + hollow bent glass gas-delivery tube into O2 jar
      c.fillStyle = '#334155'; c.fillRect(tx - 7.2, y - 97, 14.4, 5);
      c.strokeStyle = 'rgba(224,244,255,0.85)'; c.lineWidth = 2.6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(tx, y - 97); c.bezierCurveTo(tx + 8, y - 116, x + 124, y - 114, x + 144, y - 58); c.stroke();
      c.strokeStyle = '#091526'; c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(tx, y - 97); c.bezierCurveTo(tx + 8, y - 116, x + 124, y - 114, x + 144, y - 58); c.stroke();
    }
    c.restore();
  }

  function drawJar(c, x, y, label, hasWater, sparks, gasTint) {
    drawShadow(c, x, y, 25, 4.2, 0.5);
    c.save();
    if (gasTint) {
      c.fillStyle = gasTint;
      c.beginPath(); c.roundRect(x - 21, y - 74, 42, 72, 5); c.fill();
    }
    if (hasWater) {
      c.fillStyle = 'rgba(56, 189, 248, 0.34)';
      c.beginPath(); c.roundRect(x - 21, y - 14, 42, 13, [0, 0, 4, 4]); c.fill();
      c.strokeStyle = 'rgba(186, 230, 253, 0.72)'; c.lineWidth = 1;
      c.beginPath(); c.ellipse(x, y - 14, 20, 2.4, 0, 0, Math.PI * 2); c.stroke();
    }
    const jg = c.createLinearGradient(x - 22, 0, x + 22, 0);
    jg.addColorStop(0, 'rgba(210,238,255,0.22)');
    jg.addColorStop(0.4, 'rgba(255,255,255,0.05)');
    jg.addColorStop(1, 'rgba(186,226,252,0.20)');
    c.fillStyle = jg; c.strokeStyle = 'rgba(232,246,255,0.78)'; c.lineWidth = 1.35;
    c.beginPath(); c.roundRect(x - 22, y - 76, 44, 76, [6, 6, 5, 5]); c.fill(); c.stroke();
    c.fillStyle = 'rgba(226,242,255,0.68)'; c.fillRect(x - 24, y - 79, 48, 3);

    c.fillStyle = 'rgba(15, 23, 42, 0.76)';
    c.strokeStyle = 'rgba(125, 211, 252, 0.42)'; c.lineWidth = 0.8;
    c.beginPath(); c.roundRect(x - 13, y - 48, 26, 14, 3); c.fill(); c.stroke();
    c.fillStyle = '#e0f2fe'; c.font = '800 8.5px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(label, x, y - 40.5);

    if (sparks) {
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(x, y - 102); c.lineTo(x, y - 38); c.stroke();
      const sg = c.createRadialGradient(x, y - 38, 1, x, y - 38, 22);
      sg.addColorStop(0, '#ffffff');
      sg.addColorStop(0.4, 'rgba(253, 224, 71, 0.88)');
      sg.addColorStop(1, 'rgba(249, 115, 22, 0)');
      c.fillStyle = sg; c.beginPath(); c.arc(x, y - 38, 22, 0, Math.PI * 2); c.fill();
      // Radiating incandescent spark streaks
      c.strokeStyle = '#fef08a'; c.lineWidth = 1.1;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        c.beginPath();
        c.moveTo(x + Math.cos(a) * 3, y - 38 + Math.sin(a) * 3);
        c.lineTo(x + Math.cos(a) * 14, y - 38 + Math.sin(a) * 14);
        c.stroke();
      }
    }
    c.restore();
  }

  function drawMatchbox(c, x, y) {
    drawShadow(c, x, y, 18, 3, 0.45);
    c.save();
    c.fillStyle = '#f3e3c3'; c.strokeStyle = '#b48a5a'; c.lineWidth = 0.9;
    c.beginPath(); c.roundRect(x - 15, y - 15, 30, 11, 1.8); c.fill(); c.stroke();
    c.fillStyle = '#b91c1c'; c.fillRect(x - 11, y - 13, 22, 5);
    c.fillStyle = '#7c2d12'; c.fillRect(x - 15, y - 4.5, 30, 4.5);
    c.restore();
  }

  function drawRackTubes(c, x, y, colors, bubbles, vigorous, pptCols) {
    drawShadow(c, x, y, 40, 4.5, 0.52);
    c.save();
    // Oak base + side pillars + back bar
    c.fillStyle = '#7c4a24';
    c.beginPath(); c.roundRect(x - 36, y - 7, 72, 7, 2); c.fill();
    c.fillRect(x - 33, y - 47, 4.8, 41);
    c.fillRect(x + 28.2, y - 47, 4.8, 41);
    c.fillStyle = '#693d1d'; c.fillRect(x - 35, y - 47, 70, 4);

    [-15, 15].forEach((dx, idx) => {
      const tx = x + dx;
      const col = colors[idx] || 'rgba(220,240,255,0.36)';
      c.save();
      c.beginPath(); c.roundRect(tx - 6.5, y - 78, 13, 71, [2, 2, 6.5, 6.5]); c.clip();
      c.fillStyle = col;
      c.fillRect(tx - 7, y - 42, 14, 36);
      if (pptCols && pptCols[idx]) {
        c.fillStyle = pptCols[idx];
        c.fillRect(tx - 7, y - 15, 14, 9);
      }
      c.restore();

      // Meniscus + borosilicate tube wall + specular highlight
      c.strokeStyle = 'rgba(240,250,255,0.75)'; c.lineWidth = 0.9;
      c.beginPath(); c.ellipse(tx, y - 42, 5.8, 1.6, 0, 0, Math.PI * 2); c.stroke();

      c.fillStyle = 'rgba(214,238,255,0.12)';
      c.strokeStyle = 'rgba(232,246,255,0.80)'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(tx - 6.8, y - 78, 13.6, 71, [2, 2, 6.8, 6.8]); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(tx, y - 78, 7.8, 1.6, 0, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.48)'; c.lineWidth = 1.0;
      c.beginPath(); c.moveTo(tx - 4.2, y - 73); c.lineTo(tx - 4.2, y - 14); c.stroke();

      if (bubbles && (idx === 0 || vigorous)) {
        c.fillStyle = 'rgba(255,255,255,0.9)';
        for (let b = 0; b < (vigorous ? 6 : 4); b++) {
          c.beginPath(); c.arc(tx + (b % 2 === 0 ? -2.2 : 2.2), y - 14 - b * 4.8, 1.25, 0, Math.PI * 2); c.fill();
        }
      }
    });

    // Front bevelled oak rail
    const wg = c.createLinearGradient(0, y - 46, 0, y - 40);
    wg.addColorStop(0, '#d99b66'); wg.addColorStop(1, '#9a5f32');
    c.fillStyle = wg;
    c.beginPath(); c.roundRect(x - 36, y - 46, 72, 5.5, 1.5); c.fill();
    c.restore();
  }

  function drawCarbonSnakeThumb(c, x, y) {
    drawRackTubes(c, x, y, ['#18181b', 'rgba(238,242,248,0.42)'], false, false);
    // Dramatic porous black carbon column swelling out of the first tube + steam!
    const tx = x - 15;
    c.save();
    const cg = c.createLinearGradient(tx - 7, y - 104, tx + 7, y - 40);
    cg.addColorStop(0, '#3f3f46'); cg.addColorStop(0.5, '#18181b'); cg.addColorStop(1, '#09090b');
    c.fillStyle = cg;
    c.beginPath();
    c.moveTo(tx - 5.5, y - 40);
    c.quadraticCurveTo(tx - 8, y - 78, tx - 3, y - 102);
    c.quadraticCurveTo(tx + 2, y - 108, tx + 6, y - 98);
    c.quadraticCurveTo(tx + 8, y - 74, tx + 5.5, y - 40);
    c.closePath(); c.fill();
    c.restore();
  }

  function drawDropper(c, x, y) {
    c.save();
    const rg = c.createRadialGradient(x - 1.5, y - 29, 1, x, y - 28, 8);
    rg.addColorStop(0, '#fb7185'); rg.addColorStop(1, '#be123c');
    c.fillStyle = rg; c.beginPath(); c.ellipse(x, y - 28, 5.5, 9.5, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#334155'; c.fillRect(x - 4.5, y - 20, 9, 3);
    c.strokeStyle = 'rgba(232,246,255,0.82)'; c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(x - 2.6, y - 17); c.lineTo(x - 1, y + 24); c.lineTo(x + 1, y + 24); c.lineTo(x + 2.6, y - 17); c.stroke();
    c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(x, y + 28, 2.2, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawWaterBath(c, x, y, waterColor, hasNa, hasTube, tubeFill) {
    drawShadow(c, x, y, 54, 5, 0.5);
    c.save();
    c.fillStyle = waterColor;
    c.beginPath(); c.roundRect(x - 48, y - 38, 96, 36, [2, 2, 6, 6]); c.fill();
    c.strokeStyle = 'rgba(224,246,255,0.62)'; c.lineWidth = 1.1;
    c.beginPath(); c.ellipse(x, y - 38, 46, 3.2, 0, 0, Math.PI * 2); c.stroke();

    if (hasTube) {
      if (tubeFill === 'linear-silver') {
        const sg = c.createLinearGradient(x - 7, 0, x + 7, 0);
        sg.addColorStop(0, '#94a3b8'); sg.addColorStop(0.45, '#ffffff'); sg.addColorStop(1, '#64748b');
        c.fillStyle = sg;
      } else {
        c.fillStyle = tubeFill || 'rgba(46,162,235,0.68)';
      }
      c.beginPath(); c.roundRect(x - 6.2, y - 42, 12.4, 34, [1, 1, 6, 6]); c.fill();
      c.strokeStyle = 'rgba(232,246,255,0.85)'; c.lineWidth = 1.25;
      c.beginPath(); c.roundRect(x - 7, y - 86, 14, 78, [2, 2, 7, 7]); c.stroke();
    }
    if (hasNa) {
      const ng = c.createRadialGradient(x - 8, y - 39, 1, x - 8, y - 39, 12);
      ng.addColorStop(0, '#ffffff'); ng.addColorStop(0.5, 'rgba(251,191,36,0.75)'); ng.addColorStop(1, 'rgba(244,114,182,0)');
      c.fillStyle = ng; c.beginPath(); c.arc(x - 8, y - 39, 12, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.arc(x - 8, y - 39, 4.2, 0, Math.PI * 2); c.fill();
    }
    c.strokeStyle = 'rgba(225,242,255,0.78)'; c.lineWidth = 1.8;
    c.beginPath(); c.roundRect(x - 50, y - 52, 100, 52, [3, 3, 7, 7]); c.stroke();
    c.restore();
  }

  function drawWatchGlass(c, x, y, paperCol) {
    drawShadow(c, x, y + 1, 24, 3.2, 0.42);
    c.save();
    c.fillStyle = 'rgba(214,240,255,0.24)'; c.strokeStyle = 'rgba(232,246,255,0.80)'; c.lineWidth = 1.25;
    c.beginPath(); c.ellipse(x, y - 5, 24, 6.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = paperCol;
    c.beginPath(); c.roundRect(x - 13, y - 8, 26, 5.5, 1.2); c.fill();
    c.restore();
  }

  function drawElectrolysis(c, x, y) {
    drawShadow(c, x - 44, y, 42, 4.5, 0.5);
    drawShadow(c, x + 48, y, 38, 4.5, 0.5);
    c.save();
    c.fillStyle = '#334155'; c.beginPath(); c.roundRect(x - 84, y - 10, 76, 10, 2.5); c.fill();
    [-64, -28].forEach((dx, idx) => {
      const tx = x + dx, gasH = idx === 0 ? 34 : 17;
      c.fillStyle = 'rgba(56,189,248,0.38)'; c.fillRect(tx - 7, y - 90 + gasH, 14, 80 - gasH);
      c.strokeStyle = 'rgba(232,246,255,0.82)'; c.lineWidth = 1.3;
      c.beginPath(); c.roundRect(tx - 8, y - 94, 16, 84, [5, 5, 1, 1]); c.stroke();
      c.fillStyle = '#e0f2fe'; c.font = '700 6.5px system-ui'; c.textAlign = 'center';
      c.fillText(idx === 0 ? 'H₂' : 'O₂', tx, y - 98);
    });
    // DC Power supply + leads
    c.strokeStyle = '#ef4444'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x - 28, y - 5); c.quadraticCurveTo(x, y + 4, x + 22, y - 12); c.stroke();
    c.strokeStyle = '#38bdf8'; c.beginPath(); c.moveTo(x - 64, y - 5); c.quadraticCurveTo(x - 12, y + 8, x + 34, y - 12); c.stroke();

    const pg = c.createLinearGradient(x + 14, y - 56, x + 82, y);
    pg.addColorStop(0, '#334155'); pg.addColorStop(1, '#1e293b');
    c.fillStyle = pg; c.strokeStyle = '#64748b'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(x + 14, y - 56, 68, 56, 5); c.fill(); c.stroke();
    c.fillStyle = '#09111d'; c.fillRect(x + 21, y - 48, 54, 17);
    c.fillStyle = '#34d399'; c.font = '700 8.5px monospace'; c.textAlign = 'center'; c.fillText('DC 9.0V', x + 48, y - 36.5);
    c.fillStyle = '#10b981'; c.beginPath(); c.roundRect(x + 22, y - 24, 24, 13, 3); c.fill();
    c.restore();
  }

  function drawPHPen(c, x, y) {
    c.save();
    c.fillStyle = '#1e293b'; c.strokeStyle = '#38bdf8'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(x - 12, y - 30, 24, 54, 4); c.fill(); c.stroke();
    c.fillStyle = '#09111d'; c.fillRect(x - 9, y - 24, 18, 16);
    c.fillStyle = '#4ade80'; c.font = '800 8px monospace'; c.textAlign = 'center'; c.fillText('2.40', x, y - 13);
    c.fillStyle = '#cbd5e1'; c.fillRect(x - 2.2, y + 24, 4.4, 20);
    c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(x, y + 45, 3, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawMagnetThumb(c, x, y) {
    c.save();
    c.translate(x, y); c.rotate(-0.12);
    c.fillStyle = '#dc2626'; c.beginPath(); c.roundRect(-24, -8, 24, 16, [3, 0, 0, 3]); c.fill();
    c.fillStyle = '#2563eb'; c.beginPath(); c.roundRect(0, -8, 24, 16, [0, 3, 3, 0]); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(-24, -8, 48, 16, 3); c.stroke();
    c.fillStyle = '#fff'; c.font = '800 9px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('N', -12, 0.5); c.fillText('S', 12, 0.5);
    c.restore();
  }

  function drawScaleThumb(c, x, y) {
    drawShadow(c, x, y, 44, 4.5, 0.5);
    c.save();
    c.fillStyle = '#cbd5e1'; c.fillRect(x - 36, y - 27, 72, 4.5);
    c.fillStyle = '#1e293b'; c.strokeStyle = '#64748b'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(x - 40, y - 22, 80, 22, 4); c.fill(); c.stroke();
    c.fillStyle = '#09111d'; c.fillRect(x - 26, y - 17, 52, 12);
    c.fillStyle = '#4ade80'; c.font = '800 8.2px monospace'; c.textAlign = 'center'; c.fillText('100.0 g', x, y - 8);
    c.restore();
  }

  function drawConductivityThumb(c, x, y) {
    c.save();
    const g = c.createRadialGradient(x, y - 22, 2, x, y - 22, 24);
    g.addColorStop(0, '#fef08a'); g.addColorStop(0.5, 'rgba(250,204,21,0.55)'); g.addColorStop(1, 'rgba(250,204,21,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y - 22, 24, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fef08a'; c.beginPath(); c.arc(x, y - 22, 8.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#1e293b'; c.strokeStyle = '#64748b'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(x - 14, y - 12, 28, 18, 3); c.fill(); c.stroke();
    c.strokeStyle = '#e2e8f0'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x - 5, y + 6); c.lineTo(x - 5, y + 30); c.moveTo(x + 5, y + 6); c.lineTo(x + 5, y + 30); c.stroke();
    c.restore();
  }

  function drawDishThumb(c, x, y) {
    drawShadow(c, x, y, 30, 4, 0.48);
    c.save();
    const fg = c.createRadialGradient(x, y - 26, 2, x, y - 26, 20);
    fg.addColorStop(0, '#ffffff'); fg.addColorStop(0.5, 'rgba(96,165,250,0.82)'); fg.addColorStop(1, 'rgba(56,189,248,0)');
    c.fillStyle = fg;
    c.beginPath(); c.moveTo(x - 13, y - 9); c.quadraticCurveTo(x, y - 52, x + 13, y - 9); c.fill();
    c.fillStyle = '#f1f5f9'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.1;
    c.beginPath(); c.ellipse(x, y - 8, 28, 9, 0, 0, Math.PI); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(x, y - 8, 28, 3.2, 0, 0, Math.PI * 2); c.stroke();
    c.restore();
  }

  function drawLemonThumb(c, x, y) {
    drawShadow(c, x - 36, y, 32, 4.5, 0.5);
    drawShadow(c, x + 47, y, 36, 4.5, 0.5);
    c.save();
    const lg = c.createRadialGradient(x - 42, y - 26, 3, x - 36, y - 20, 30);
    lg.addColorStop(0, '#fef08a'); lg.addColorStop(0.55, '#eab308'); lg.addColorStop(1, '#a16207');
    c.fillStyle = lg;
    c.beginPath(); c.ellipse(x - 36, y - 20, 29, 19, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#cbd5e1'; c.fillRect(x - 48, y - 46, 5.5, 24);
    c.fillStyle = '#ea580c'; c.fillRect(x - 28, y - 46, 5.5, 24);
    c.strokeStyle = '#38bdf8'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(x - 45, y - 46); c.quadraticCurveTo(x - 10, y - 68, x + 28, y - 50); c.stroke();
    c.strokeStyle = '#f87171';
    c.beginPath(); c.moveTo(x - 25, y - 46); c.quadraticCurveTo(x + 4, y - 62, x + 52, y - 50); c.stroke();

    c.fillStyle = '#1e293b'; c.strokeStyle = '#64748b'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(x + 14, y - 50, 66, 50, 5); c.fill(); c.stroke();
    c.fillStyle = '#09111d'; c.fillRect(x + 20, y - 43, 54, 16);
    c.fillStyle = '#4ade80'; c.font = '800 8.2px monospace'; c.textAlign = 'center'; c.fillText('0.95 V', x + 47, y - 32);
    c.restore();
  }

  function drawEthyleneThumb(c, x, y) {
    c.save();
    const fx = x - 74;
    drawShadow(c, fx, y, 28, 4, 0.5);
    c.fillStyle = '#233042'; c.strokeStyle = '#64748b'; c.lineWidth = 1;
    c.beginPath(); c.roundRect(fx - 25, y - 14, 50, 14, 3); c.fill(); c.stroke();
    c.fillStyle = '#f97316'; c.beginPath(); c.ellipse(fx, y - 14, 18, 3, 0, 0, Math.PI * 2); c.fill();

    // Sleek round-bottom flask
    c.fillStyle = 'rgba(251,191,36,0.22)';
    c.beginPath(); c.arc(fx, y - 36, 19, 0.1, Math.PI - 0.1); c.fill();
    c.strokeStyle = 'rgba(226,244,255,0.82)'; c.lineWidth = 1.3;
    c.beginPath(); c.arc(fx, y - 36, 19.5, 0, Math.PI * 2); c.stroke();
    c.strokeRect(fx - 4.8, y - 72, 9.6, 18);
    c.strokeStyle = '#ef4444'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(fx - 1.5, y - 34); c.lineTo(fx - 1.5, y - 98); c.stroke();

    // NaOH gas scrubber bottle
    const wx = x - 8;
    drawShadow(c, wx, y, 20, 3.5, 0.48);
    c.fillStyle = 'rgba(125,211,252,0.28)'; c.fillRect(wx - 14, y - 28, 28, 26);
    c.strokeStyle = 'rgba(94,234,212,0.82)'; c.lineWidth = 1.3;
    c.beginPath(); c.roundRect(wx - 15, y - 54, 30, 54, 4); c.stroke();
    c.fillStyle = '#e0f2fe'; c.font = '800 7px system-ui'; c.textAlign = 'center'; c.fillText('NaOH', wx, y - 13);

    // Br2 orange & KMnO4 purple tubes
    [[x + 48, 'rgba(217,119,6,0.82)'], [x + 74, 'rgba(147,51,234,0.82)']].forEach(([bx, col]) => {
      c.fillStyle = col; c.beginPath(); c.roundRect(bx - 5.5, y - 40, 11, 36, [0, 0, 5.5, 5.5]); c.fill();
      c.strokeStyle = 'rgba(226,244,255,0.82)'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(bx - 6.5, y - 68, 13, 66, [2, 2, 6.5, 6.5]); c.stroke();
    });

    // Hollow glass gas lines
    c.strokeStyle = 'rgba(224,242,254,0.86)'; c.lineWidth = 1.9;
    c.beginPath(); c.moveTo(fx + 2, y - 72); c.lineTo(fx + 2, y - 86); c.lineTo(wx - 5, y - 86); c.lineTo(wx - 5, y - 12); c.stroke();
    c.beginPath(); c.moveTo(wx + 5, y - 44); c.lineTo(wx + 5, y - 80); c.lineTo(x + 48, y - 80); c.lineTo(x + 48, y - 14); c.stroke();

    drawLamp(c, x + 108, y, true, 'rgba(251,146,60,0.92)');
    c.restore();
  }

  function drawAcetyleneThumb(c, x, y) {
    c.save();
    const sx = x - 94, fx = x - 56, wx = x + 16, tx = x + 84;
    drawShadow(c, fx - 8, y, 44, 4.5, 0.48);
    drawShadow(c, wx, y, 22, 3.5, 0.46);
    drawShadow(c, tx, y, 12, 3, 0.42);

    // Tall metallic retort stand
    c.fillStyle = '#334155'; c.fillRect(sx - 8, y - 4, 72, 4);
    c.fillStyle = '#cbd5e1'; c.fillRect(sx - 1.5, y - 122, 3, 118);
    c.fillStyle = '#94a3b8'; c.fillRect(sx + 1, y - 98, fx - sx - 10, 2); c.fillRect(sx + 1, y - 62, fx - sx - 6, 2.2);
    c.fillStyle = '#1e293b'; c.fillRect(sx - 3.5, y - 101, 7, 7); c.fillRect(sx - 3.5, y - 65, 7, 7);

    // Scissor lab jack under flask
    c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(fx - 13, y - 5); c.lineTo(fx + 13, y - 13); c.moveTo(fx + 13, y - 5); c.lineTo(fx - 13, y - 13);
    c.moveTo(fx - 13, y - 13); c.lineTo(fx + 13, y - 21); c.moveTo(fx + 13, y - 13); c.lineTo(fx - 13, y - 21);
    c.stroke();
    c.fillStyle = '#64748b'; c.fillRect(fx - 16, y - 22.5, 32, 2.5); c.fillRect(fx - 15, y - 6, 30, 2.5);

    // Pear dropping funnel (H2O) + red stopcock
    c.fillStyle = 'rgba(125,211,252,0.34)'; c.strokeStyle = 'rgba(226,244,255,0.85)'; c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(fx - 3.5, y - 120); c.bezierCurveTo(fx - 12, y - 114, fx - 11, y - 100, fx - 2, y - 92);
    c.lineTo(fx + 2, y - 92); c.bezierCurveTo(fx + 11, y - 100, fx + 12, y - 114, fx + 3.5, y - 120); c.closePath();
    c.fill(); c.stroke();
    c.fillStyle = '#ef4444'; c.fillRect(fx - 6, y - 90, 12, 3.2);

    // Round-bottom Wurtz flask with CaC2 + falling H2O drops
    c.fillStyle = 'rgba(241,245,249,0.28)';
    c.beginPath(); c.arc(fx, y - 41, 18, 0.25, Math.PI - 0.25); c.fill();
    c.fillStyle = '#64748b';
    [-6, 0, 6].forEach((dx) => { c.beginPath(); c.arc(fx + dx, y - 27, 2.8, 0, Math.PI * 2); c.fill(); });
    c.fillStyle = '#7dd3fc';
    c.beginPath(); c.arc(fx, y - 50, 1.5, 0, Math.PI * 2); c.arc(fx, y - 38, 1.6, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(226,244,255,0.86)'; c.lineWidth = 1.3;
    c.beginPath(); c.arc(fx, y - 41, 18.5, 0, Math.PI * 2); c.stroke();
    c.strokeRect(fx - 4.8, y - 80, 9.6, 21);
    c.fillStyle = '#334155'; c.fillRect(fx - 5.5, y - 82, 11, 5);

    // NaOH gas washing bottle
    c.fillStyle = 'rgba(186,230,253,0.30)'; c.fillRect(wx - 15, y - 22, 30, 20);
    c.strokeStyle = 'rgba(226,244,255,0.85)'; c.lineWidth = 1.3;
    c.beginPath(); c.roundRect(wx - 16, y - 52, 32, 52, 4); c.stroke();
    c.fillStyle = '#1f2937'; c.fillRect(wx - 10, y - 56, 20, 7);
    c.fillStyle = '#e0f2fe'; c.font = '800 7px system-ui'; c.textAlign = 'center'; c.fillText('NaOH', wx, y - 9);

    // Right test tube (Br2 orange-amber)
    c.fillStyle = 'rgba(217,119,6,0.82)';
    c.beginPath(); c.roundRect(tx - 5.5, y - 34, 11, 32, [0, 0, 5.5, 5.5]); c.fill();
    c.strokeStyle = 'rgba(226,244,255,0.86)'; c.lineWidth = 1.25;
    c.beginPath(); c.roundRect(tx - 6.5, y - 58, 13, 56, [1.5, 1.5, 6.5, 6.5]); c.stroke();

    // Angled side-arm + rubber sleeves + bent delivery tubes
    c.strokeStyle = 'rgba(224,242,254,0.88)'; c.lineWidth = 1.9;
    c.beginPath(); c.moveTo(fx + 5, y - 72); c.lineTo(wx - 4, y - 66); c.lineTo(wx - 4, y - 8); c.stroke();
    c.beginPath(); c.moveTo(wx + 4, y - 46); c.lineTo(wx + 4, y - 68); c.lineTo(tx, y - 68); c.lineTo(tx, y - 10); c.stroke();
    // Black rubber connectors
    c.strokeStyle = '#111827'; c.lineWidth = 3.8;
    c.beginPath(); c.moveTo(fx + 28, y - 69); c.lineTo(fx + 40, y - 67.5); c.stroke();
    c.beginPath(); c.moveTo(wx + 18, y - 68); c.lineTo(wx + 36, y - 68); c.stroke();
    c.restore();
  }

  function drawDistillThumb(c, x, y) {
    c.save();
    // Lab Jack + Hotplate + Sleek Round-Bottom Flask on left
    const fx = x - 78;
    drawShadow(c, fx, y, 30, 4, 0.52);
    // Scissor Lab Jack under stove
    c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(fx - 16, y - 2); c.lineTo(fx + 16, y - 10); c.moveTo(fx + 16, y - 2); c.lineTo(fx - 16, y - 10); c.stroke();
    c.fillStyle = '#2563eb'; c.fillRect(fx - 20, y - 11.5, 40, 2.5); c.fillRect(fx - 20, y - 2.5, 40, 2.5);
    // Hotplate on Lab Jack
    c.fillStyle = '#243144'; c.strokeStyle = '#94a3b8'; c.lineWidth = 0.9;
    c.beginPath(); c.roundRect(fx - 22, y - 24, 44, 12.5, 2.5); c.fill(); c.stroke();
    c.fillStyle = '#f97316'; c.beginPath(); c.ellipse(fx, y - 24, 16, 2.6, 0, 0, Math.PI * 2); c.fill();

    // Sleek round-bottom flask
    c.fillStyle = 'rgba(138,204,240,0.42)';
    c.beginPath(); c.arc(fx, y - 45, 16.5, 0.15, Math.PI - 0.15); c.fill();
    c.strokeStyle = 'rgba(226,244,255,0.85)'; c.lineWidth = 1.3;
    c.beginPath(); c.arc(fx, y - 45, 17, 0, Math.PI * 2); c.stroke();
    c.strokeRect(fx - 4.2, y - 78, 8.4, 17);
    c.beginPath(); c.moveTo(fx + 4.2, y - 68); c.lineTo(x - 24, y - 56); c.stroke();
    c.strokeStyle = '#ef4444'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(fx, y - 42); c.lineTo(fx, y - 102); c.stroke();

    // Supply wavy hose (hoseLow) drawn BEHIND Erlenmeyer!
    const rx = x + 48;
    const bx = x + 98;
    c.strokeStyle = 'rgba(56, 189, 248, 0.85)'; c.lineWidth = 2.0; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(bx - 8, y - 14);
    c.bezierCurveTo(bx - 26, y - 34, rx + 12, y - 6, x + 22, y - 34);
    c.stroke();

    // Return wavy hose (hoseHigh) submerged INSIDE basin liquid!
    c.beginPath();
    c.moveTo(x - 16, y - 64);
    c.bezierCurveTo(x + 22, y - 52, bx - 12, y - 48, bx + 8, y - 10);
    c.stroke();

    // Angled Graham spiral condenser (colorless vapor & condensate!)
    c.save(); c.translate(x - 22, y - 58); c.rotate(0.39);
    c.fillStyle = 'rgba(56,189,248,0.24)'; c.strokeStyle = 'rgba(204,238,255,0.82)'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(0, -8.5, 66, 17, 5); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(244, 250, 255, 0.88)'; c.lineWidth = 1.5; c.beginPath();
    for (let i = 0; i <= 36; i++) {
      const u = i / 36, sx = 4 + u * 58, sy = Math.sin(u * Math.PI * 10) * 4.6;
      if (i === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
    }
    c.stroke();
    c.restore();

    // Curved glass outlet stem plunging INSIDE Erlenmeyer receiver + colorless distillate!
    drawShadow(c, rx, y, 20, 3.5, 0.48);
    c.fillStyle = 'rgba(226, 242, 255, 0.30)';
    c.beginPath(); c.moveTo(rx - 13, y - 3); c.lineTo(rx - 8, y - 16); c.lineTo(rx + 8, y - 16); c.lineTo(rx + 13, y - 3); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(244, 250, 255, 0.85)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(x + 38, y - 35); c.quadraticCurveTo(rx, y - 34, rx, y - 22); c.stroke();
    c.strokeStyle = 'rgba(226,244,255,0.88)'; c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(rx - 4.5, y - 30); c.lineTo(rx - 4.5, y - 23); c.lineTo(rx - 15, y - 2); c.lineTo(rx + 15, y - 2); c.lineTo(rx + 4.5, y - 23); c.lineTo(rx + 4.5, y - 30); c.stroke();
    c.strokeStyle = '#ffffff'; c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(rx, y - 30, 5.2, 1.3, 0, 0, Math.PI); c.stroke();

    // Glass Water Basin + Pump far right (front water drawn over submerged return hose!)
    drawShadow(c, bx, y, 24, 3.8, 0.48);
    c.fillStyle = '#1e293b'; c.fillRect(bx - 15, y - 14, 14, 11);
    c.fillStyle = 'rgba(56,189,248,0.28)'; c.fillRect(bx - 20, y - 26, 40, 24);
    c.strokeStyle = 'rgba(220,242,255,0.80)'; c.lineWidth = 1.35;
    c.beginPath(); c.roundRect(bx - 21, y - 34, 42, 34, 4); c.stroke();
    c.restore();
  }

  NS.ThumbRenderer = { drawThumb };
})(window);
