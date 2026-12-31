/* ==========================================================================
   ChemLab Studio 2.5D — Photorealistic 2.5D Warehouse Miniature Renderer
   Renders concrete, vivid HiDPI 2.5D illustrations for EVERY chemical bottle
   (solids with true morphologies, liquids with menisci, amber/clear glass,
   indicator booklets) and ALL 27 laboratory tools — zero plain-text swatches!
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  function isLight() {
    return !!(NS.Engine && NS.Engine.state && NS.Engine.state.theme === 'light');
  }
  function gStroke(darkCol) {
    return isLight() ? '#1e4472' : (darkCol || '#e0f2fe');
  }
  function gFill(darkCol) {
    return isLight() ? 'rgba(92, 148, 204, 0.28)' : (darkCol || 'rgba(214, 238, 255, 0.24)');
  }

  function prepCanvas(canvas, logicalW, logicalH) {
    if (!canvas) return null;
    const dpr = Math.min(global.devicePixelRatio || 1, 2);
    const w = logicalW || 46;
    const h = logicalH || 50;
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    const c = canvas.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    return { c, w, h };
  }

  function drawContactShadow(c, cx, cy, rx, ry) {
    const g = c.createRadialGradient(cx, cy, rx * 0.1, cx, cy, rx);
    g.addColorStop(0, 'rgba(0, 0, 0, 0.52)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
  }

  // =========================================================================
  // 1. CHEMICAL WAREHOUSE ILLUSTRATIONS (ALL REAGENTS IN NS.CHEMICALS)
  // =========================================================================

  function drawPaperBooklet(c, w, h, chem) {
    const isPH = chem.paperType === 'ph';
    drawContactShadow(c, w * 0.5, 44, 16, 3.2);

    c.save();
    c.translate(w * 0.5, 26);
    c.rotate(-0.08);

    // Fanned indicator paper strips emerging from top
    const stripCols = isPH
      ? ['#fde047', '#facc15', '#eab308', '#f59e0b']
      : ['#a78bfa', '#8b5cf6', '#9333ea', '#7c3aed'];
    for (let i = -1.5; i <= 1.5; i += 1) {
      c.save();
      c.rotate(i * 0.11);
      c.fillStyle = stripCols[Math.round(i + 1.5)] || '#a78bfa';
      c.strokeStyle = 'rgba(255,255,255,0.45)';
      c.lineWidth = 0.6;
      c.beginPath();
      c.roundRect(-3.4 + i * 1.6, -20, 6.8, 16, 1.2);
      c.fill(); c.stroke();
      c.restore();
    }

    // Booklet front cover
    const cg = c.createLinearGradient(-15, -7, 15, 15);
    cg.addColorStop(0, '#f8fafc');
    cg.addColorStop(1, '#cbd5e1');
    c.fillStyle = cg;
    c.strokeStyle = '#64748b';
    c.lineWidth = 1;
    c.beginPath();
    c.roundRect(-15, -7, 30, 21, 2.8);
    c.fill(); c.stroke();

    // Binding spine band
    c.fillStyle = isPH ? '#ca8a04' : '#6d28d9';
    c.beginPath();
    c.roundRect(-15, -7, 30, 5.2, [2.8, 2.8, 0, 0]);
    c.fill();

    // Printed color spectrum chart on cover
    if (isPH) {
      const pCols = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#0ea5e9', '#6366f1'];
      pCols.forEach((col, idx) => {
        c.fillStyle = col;
        c.fillRect(-12 + idx * 4.1, 0.5, 3.4, 4.5);
      });
      c.fillStyle = '#0f172a';
      c.font = '800 6.2px system-ui';
      c.textAlign = 'center';
      c.fillText('pH 1–14', 0, 10.5);
    } else {
      c.fillStyle = '#ef4444'; c.fillRect(-11, 0.5, 7, 4);
      c.fillStyle = '#8b5cf6'; c.fillRect(-3.5, 0.5, 7, 4);
      c.fillStyle = '#2563eb'; c.fillRect(4, 0.5, 7, 4);
      c.fillStyle = '#1e1b4b';
      c.font = '800 6px system-ui';
      c.textAlign = 'center';
      c.fillText('QUỲ TÍM', 0, 10.5);
    }
    c.restore();
  }

  function drawDropperBottle(c, w, h, chem) {
    const cx = w * 0.5;
    drawContactShadow(c, cx, 45, 13, 3);

    // Amber dropper bottle body
    const trace = () => {
      c.beginPath();
      c.moveTo(cx - 5, 17); c.lineTo(cx - 5, 21);
      c.quadraticCurveTo(cx - 12, 23, cx - 12, 28);
      c.lineTo(cx - 12, 41); c.quadraticCurveTo(cx - 12, 44, cx - 8.5, 44);
      c.lineTo(cx + 8.5, 44); c.quadraticCurveTo(cx + 12, 44, cx + 12, 41);
      c.lineTo(cx + 12, 28); c.quadraticCurveTo(cx + 12, 23, cx + 5, 21);
      c.lineTo(cx + 5, 17); c.closePath();
    };

    c.save();
    trace();
    c.save(); c.clip();
    // Liquid inside + internal glass pipette stem
    c.fillStyle = 'rgba(244, 114, 182, 0.28)';
    c.fillRect(cx - 12, 30, 24, 15);
    c.strokeStyle = 'rgba(255, 255, 255, 0.55)'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(cx, 18); c.lineTo(cx, 40); c.stroke();
    c.restore();

    const ag = c.createLinearGradient(cx - 12, 0, cx + 12, 0);
    ag.addColorStop(0, 'rgba(180, 83, 9, 0.62)');
    ag.addColorStop(0.38, 'rgba(245, 158, 11, 0.28)');
    ag.addColorStop(1, 'rgba(120, 53, 15, 0.68)');
    c.fillStyle = ag;
    c.strokeStyle = 'rgba(253, 186, 116, 0.78)';
    c.lineWidth = 1.15;
    trace(); c.fill(); c.stroke();

    // Screw collar + red rubber dropper bulb
    c.fillStyle = '#1e293b'; c.strokeStyle = '#94a3b8'; c.lineWidth = 0.9;
    c.beginPath(); c.roundRect(cx - 6.5, 13.5, 13, 4.5, 1.5); c.fill(); c.stroke();
    const rg = c.createRadialGradient(cx - 1.5, 8, 1, cx, 9.5, 6);
    rg.addColorStop(0, '#fb7185'); rg.addColorStop(1, '#be123c');
    c.fillStyle = rg;
    c.beginPath(); c.ellipse(cx, 9.2, 4.2, 5.6, 0, 0, Math.PI * 2); c.fill();

    // Label
    c.fillStyle = 'rgba(255, 255, 255, 0.92)';
    c.beginPath(); c.roundRect(cx - 9.5, 28, 19, 10, 1.8); c.fill();
    c.fillStyle = '#db2777'; c.fillRect(cx - 9.5, 28, 19, 2.2);
    c.fillStyle = '#0f172a'; c.font = '800 6.5px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('PP', cx, 34.2);
    c.restore();
  }

  function drawSolidMorphology(c, cx, botY, chem) {
    const form = chem.solidForm || 'powder';
    const col = chem.color || '#cbd5e1';
    const acc = chem.accent || '#94a3b8';

    if (form === 'alkali_chunk') {
      // Protective golden kerosene / mineral oil bath + submerged silvery alkali chunks!
      c.fillStyle = 'rgba(250, 204, 21, 0.28)';
      c.fillRect(cx - 14, botY - 16, 28, 16);
      c.strokeStyle = 'rgba(254, 240, 138, 0.65)'; c.lineWidth = 0.9;
      c.beginPath(); c.ellipse(cx, botY - 16, 12.5, 2.0, 0, 0, Math.PI * 2); c.stroke();
      [[-5, -5], [4, -4], [-1, -9]].forEach(([ox, oy], idx) => {
        c.fillStyle = idx === 1 ? '#cbd5e1' : '#e2e8f0';
        c.strokeStyle = '#64748b'; c.lineWidth = 0.7;
        c.beginPath();
        c.moveTo(cx + ox - 3.5, botY + oy);
        c.lineTo(cx + ox - 1.5, botY + oy - 4.2);
        c.lineTo(cx + ox + 3.8, botY + oy - 3.2);
        c.lineTo(cx + ox + 3.2, botY + oy + 1.2);
        c.closePath();
        c.fill(); c.stroke();
      });
      return;
    }

    if (form === 'ribbon') {
      // Coiled silvery metallic Mg ribbon strips
      c.strokeStyle = '#f1f5f9'; c.lineWidth = 2.3; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(cx - 9, botY - 2);
      c.bezierCurveTo(cx - 10, botY - 13, cx + 4, botY - 13, cx + 2, botY - 4);
      c.bezierCurveTo(cx, botY - 14, cx + 11, botY - 12, cx + 9, botY - 2);
      c.stroke();
      c.strokeStyle = '#64748b'; c.lineWidth = 0.7; c.stroke();
      return;
    }

    if (form === 'crystals') {
      // Shimmering faceted crystal prisms
      const pts = [[-8, -2, 4.5], [-3, -4, 5.5], [3, -3, 5.2], [8, -2, 4.2], [-5, -7, 4.2], [1, -8, 4.8], [5, -6, 3.8]];
      pts.forEach(([ox, oy, sz], i) => {
        c.fillStyle = i % 2 === 0 ? col : acc;
        c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 0.6;
        c.beginPath();
        c.moveTo(cx + ox - sz * 0.55, botY + oy);
        c.lineTo(cx + ox, botY + oy - sz);
        c.lineTo(cx + ox + sz * 0.55, botY + oy - sz * 0.15);
        c.lineTo(cx + ox + sz * 0.25, botY + oy + 1.5);
        c.closePath();
        c.fill(); c.stroke();
      });
      return;
    }

    if (form === 'chips' || form === 'granules') {
      // Angular marble chips / copper turnings / zinc & iron granules
      const offsets = [[-8, -2], [-3, -2.5], [3, -2], [8, -2.2], [-5.5, -6], [0, -6.8], [5.5, -5.8], [-1.5, -10]];
      offsets.forEach(([ox, oy], i) => {
        c.fillStyle = i % 3 === 0 ? acc : col;
        c.strokeStyle = 'rgba(15, 23, 42, 0.45)'; c.lineWidth = 0.65;
        c.beginPath();
        if (chem.id === 'Cu') {
          // Curved reddish-copper foil turnings
          c.arc(cx + ox, botY + oy - 1, 3.2, 0.2, Math.PI * 1.45);
          c.lineWidth = 2.0; c.strokeStyle = i % 2 === 0 ? '#ea580c' : '#c8713e';
          c.stroke();
        } else {
          c.moveTo(cx + ox - 3.4, botY + oy);
          c.lineTo(cx + ox - 1.2, botY + oy - 4.0);
          c.lineTo(cx + ox + 3.4, botY + oy - 2.6);
          c.lineTo(cx + ox + 2.6, botY + oy + 1.0);
          c.closePath();
          c.fill(); c.stroke();
        }
      });
      return;
    }

    if (form === 'cotton') {
      // Fluffy white cellulose cotton puffs
      [[-6, -4, 5], [0, -5, 5.8], [6, -4, 5], [-3, -9, 4.8], [3, -9, 4.8]].forEach(([ox, oy, r]) => {
        c.fillStyle = 'rgba(248, 250, 252, 0.95)';
        c.beginPath(); c.arc(cx + ox, botY + oy, r, 0, Math.PI * 2); c.fill();
      });
      return;
    }

    if (form === 'tablet') {
      // Effervescent orange Vitamin C tablets
      [[-4, -4, -0.2], [4, -6, 0.32]].forEach(([ox, oy, rot]) => {
        c.save(); c.translate(cx + ox, botY + oy); c.rotate(rot);
        c.fillStyle = '#fb923c'; c.strokeStyle = '#fed7aa'; c.lineWidth = 0.8;
        c.beginPath(); c.roundRect(-6.5, -2.5, 13, 5, 2.2); c.fill(); c.stroke();
        c.restore();
      });
      return;
    }

    if (form === 'nail') {
      // Metallic iron nails inside wide-mouth bottle icon
      [[-5, -4, -0.4], [2, -5, 0.35], [-1, -9, 0.12], [6, -7, -0.25]].forEach(([ox, oy, rot]) => {
        c.save(); c.translate(cx + ox, botY + oy); c.rotate(rot);
        c.fillStyle = '#cbd5e1'; c.strokeStyle = '#475569'; c.lineWidth = 0.5;
        c.fillRect(-1.1, -5.5, 2.2, 11); c.fillRect(-2.6, -6.5, 5.2, 1.8);
        c.restore();
      });
      return;
    }

    if (form === 'ice_cube') {
      // Translucent faceted sky-blue ice cubes
      [[-5.5, -5.5, -0.12], [4.5, -5, 0.18], [-0.5, -11, 0.06]].forEach(([ox, oy, rot]) => {
        c.save(); c.translate(cx + ox, botY + oy); c.rotate(rot);
        c.fillStyle = 'rgba(186, 230, 253, 0.78)';
        c.strokeStyle = '#ffffff'; c.lineWidth = 0.8;
        c.beginPath(); c.roundRect(-4.2, -4.2, 8.4, 8.4, 1.6); c.fill(); c.stroke();
        c.restore();
      });
      return;
    }

    // Default 'powder': Realistic conical granular powder mound + fine surface grains!
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(cx - 12.5, botY);
    c.quadraticCurveTo(cx - 6, botY - 13.5, cx, botY - 14.2);
    c.quadraticCurveTo(cx + 6, botY - 13.5, cx + 12.5, botY);
    c.closePath();
    c.fill();

    // Soft highlight slope on left of powder cone
    c.fillStyle = 'rgba(255, 255, 255, 0.16)';
    c.beginPath();
    c.moveTo(cx - 11, botY);
    c.quadraticCurveTo(cx - 5, botY - 12.5, cx, botY - 13.5);
    c.lineTo(cx - 2, botY);
    c.closePath();
    c.fill();

    // Individual fine powder grains dotted on slope
    const grains = [[-8, -2], [-5, -6], [-2, -10], [1, -11], [4, -8], [7, -4], [-3, -3], [3, -3]];
    c.fillStyle = acc;
    grains.forEach(([gx, gy]) => {
      c.beginPath(); c.arc(cx + gx, botY + gy, 0.85, 0, Math.PI * 2); c.fill();
    });
  }

  function shortLabel(formula) {
    const f = String(formula || '');
    if (f.length <= 8) return f;
    return f.replace(/\s+(loãng|đặc|bão hòa|\(bột\)|\(r\))/i, '').slice(0, 8);
  }

  function drawChemicalIcon(canvas, chem) {
    const ctxObj = prepCanvas(canvas, 46, 50);
    if (!ctxObj || !chem) return;
    const { c, w, h } = ctxObj;

    if (chem.state === 'paper' || chem.bottleStyle === 'booklet') {
      drawPaperBooklet(c, w, h, chem);
      return;
    }
    if (chem.bottleStyle === 'dropper_amber') {
      drawDropperBottle(c, w, h, chem);
      return;
    }

    const cx = w * 0.5;
    const isSolid = chem.state === 'solid';
    const isAmber = chem.bottleStyle === 'amber';
    drawContactShadow(c, cx, 45.5, 14.5, 3.2);

    // Wide-mouth jar for solids vs classic narrow-neck reagent bottle for liquids
    const neckHW = isSolid ? 8.8 : 5.6;
    const bodyHW = isSolid ? 13.5 : 13.0;
    const neckTop = 10.5;
    const shoulderTop = isSolid ? 15.5 : 17.5;
    const shoulderBot = isSolid ? 20.5 : 24.0;
    const botY = 44.5;

    const traceBottle = () => {
      c.beginPath();
      c.moveTo(cx - neckHW, neckTop);
      c.lineTo(cx - neckHW, shoulderTop);
      c.quadraticCurveTo(cx - bodyHW, shoulderTop + 2.2, cx - bodyHW, shoulderBot);
      c.lineTo(cx - bodyHW, botY - 3.5);
      c.quadraticCurveTo(cx - bodyHW, botY, cx - bodyHW + 3.8, botY);
      c.lineTo(cx + bodyHW - 3.8, botY);
      c.quadraticCurveTo(cx + bodyHW, botY, cx + bodyHW, botY - 3.5);
      c.lineTo(cx + bodyHW, shoulderBot);
      c.quadraticCurveTo(cx + bodyHW, shoulderTop + 2.2, cx + neckHW, shoulderTop);
      c.lineTo(cx + neckHW, neckTop);
      c.closePath();
    };

    // 1. Interior contents clipped to bottle silhouette
    c.save();
    traceBottle();
    c.clip();

    if (isSolid) {
      drawSolidMorphology(c, cx, botY - 0.8, chem);
    } else {
      // Liquid fill with 3D elliptical meniscus!
      const liqTop = 25.5;
      const light = isLight();
      c.fillStyle = chem.color || (light ? 'rgba(56, 148, 218, 0.42)' : 'rgba(226, 242, 255, 0.36)');
      c.fillRect(cx - bodyHW, liqTop, bodyHW * 2, botY - liqTop + 1);
      // Deeper bottom tint for clear/colored solutions
      const dg = c.createLinearGradient(0, liqTop, 0, botY);
      dg.addColorStop(0, 'rgba(255, 255, 255, 0.12)');
      dg.addColorStop(1, light ? 'rgba(15, 42, 78, 0.24)' : 'rgba(15, 23, 42, 0.22)');
      c.fillStyle = dg;
      c.fillRect(cx - bodyHW, liqTop, bodyHW * 2, botY - liqTop + 1);

      c.fillStyle = light ? 'rgba(148, 204, 242, 0.34)' : 'rgba(255, 255, 255, 0.22)';
      c.strokeStyle = light ? 'rgba(24, 72, 120, 0.68)' : 'rgba(240, 250, 255, 0.78)';
      c.lineWidth = 0.95;
      c.beginPath();
      c.ellipse(cx, liqTop, bodyHW - 1.2, 2.1, 0, 0, Math.PI * 2);
      c.fill(); c.stroke();
    }
    c.restore();

    // 2. Outer borosilicate / amber glass wall & specular highlight
    c.save();
    const light = isLight();
    const gg = c.createLinearGradient(cx - bodyHW, 0, cx + bodyHW, 0);
    if (isAmber) {
      gg.addColorStop(0, 'rgba(180, 83, 9, 0.56)');
      gg.addColorStop(0.35, 'rgba(245, 158, 11, 0.22)');
      gg.addColorStop(1, 'rgba(120, 53, 15, 0.62)');
    } else if (light) {
      gg.addColorStop(0, 'rgba(64, 116, 172, 0.30)');
      gg.addColorStop(0.36, 'rgba(255, 255, 255, 0.32)');
      gg.addColorStop(1, 'rgba(56, 108, 164, 0.30)');
    } else {
      gg.addColorStop(0, 'rgba(205, 234, 255, 0.28)');
      gg.addColorStop(0.36, 'rgba(255, 255, 255, 0.06)');
      gg.addColorStop(1, 'rgba(186, 224, 250, 0.26)');
    }
    c.fillStyle = gg;
    c.strokeStyle = isAmber ? (light ? '#78350f' : 'rgba(253, 186, 116, 0.80)') : (light ? '#1e4472' : 'rgba(226, 244, 255, 0.82)');
    c.lineWidth = light ? 1.3 : 1.15;
    traceBottle();
    c.fill(); c.stroke();

    // Left glass vertical highlight streak
    c.strokeStyle = light ? 'rgba(255, 255, 255, 0.78)' : 'rgba(255, 255, 255, 0.48)';
    c.lineWidth = 1.25; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx - bodyHW + 3.0, shoulderBot + 1);
    c.lineTo(cx - bodyHW + 3.0, botY - 4);
    c.stroke();

    // 3. Cap / Ground-glass Stopper
    if (isSolid) {
      // Ridged wide-mouth screw cap
      const capCol = isAmber ? '#78350f' : '#1e293b';
      c.fillStyle = capCol;
      c.strokeStyle = light ? '#0f172a' : '#94a3b8'; c.lineWidth = 0.9;
      c.beginPath(); c.roundRect(cx - neckHW - 1.2, 6.2, (neckHW + 1.2) * 2, 5.4, 1.6); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.22)'; c.lineWidth = 0.7;
      for (let rx = cx - neckHW + 1.5; rx <= cx + neckHW - 1.5; rx += 3) {
        c.beginPath(); c.moveTo(rx, 7); c.lineTo(rx, 10.8); c.stroke();
      }
    } else {
      // Ground-glass reagent stopper with flat octagonal head
      c.fillStyle = isAmber ? 'rgba(194, 106, 38, 0.85)' : (light ? 'rgba(174, 206, 236, 0.92)' : 'rgba(218, 238, 252, 0.78)');
      c.strokeStyle = isAmber ? (light ? '#78350f' : '#fed7aa') : (light ? '#1e4472' : '#f1f5f9');
      c.lineWidth = light ? 1.05 : 0.9;
      c.beginPath(); c.roundRect(cx - 4.2, 8.0, 8.4, 3.5, 1); c.fill(); c.stroke();
      c.beginPath(); c.roundRect(cx - 6.8, 5.2, 13.6, 3.2, 1.4); c.fill(); c.stroke();
    }

    // 4. Crisp laboratory label band (positioned high on solids so solid morphology below stays 100% visible!)
    const lblY = isSolid ? 19.2 : 28.0;
    const lblH = isSolid ? 9.6 : 11.2;
    const lblW = bodyHW * 2 - 4.4;
    c.fillStyle = 'rgba(248, 250, 252, 0.94)';
    c.beginPath(); c.roundRect(cx - lblW * 0.5, lblY, lblW, lblH, 1.8); c.fill();

    // Colored hazard/category header stripe on label
    c.fillStyle = chem.accent || '#38bdf8';
    c.beginPath(); c.roundRect(cx - lblW * 0.5, lblY, lblW, 2.1, [1.8, 1.8, 0, 0]); c.fill();

    const txt = shortLabel(chem.formula);
    c.fillStyle = '#0f172a';
    c.font = `800 ${txt.length > 6 ? 5.6 : 6.4}px system-ui, -apple-system, sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(txt, cx, lblY + lblH * 0.58);
    c.restore();
  }

  // =========================================================================
  // 2. LABORATORY TOOL ILLUSTRATIONS (ALL 27 TOOLS IN TOOLS_CATALOG)
  // =========================================================================

  function drawToolIcon(canvas, toolId) {
    const ctxObj = prepCanvas(canvas, 46, 50);
    if (!ctxObj) return;
    const { c, w, h } = ctxObj;
    const cx = w * 0.5;

    c.save();
    const light = isLight();
    const gs = gStroke('#e0f2fe');
    switch (toolId) {
      case 'test_tube': {
        drawContactShadow(c, cx, 45, 11, 2.6);
        c.translate(cx, 25); c.rotate(0.24);
        c.fillStyle = 'rgba(56, 189, 248, 0.52)';
        c.beginPath(); c.roundRect(-4.8, 2, 9.6, 15, [0, 0, 4.8, 4.8]); c.fill();
        c.strokeStyle = light ? '#0369a1' : '#bae6fd'; c.lineWidth = 0.9;
        c.beginPath(); c.ellipse(0, 2, 4.6, 1.3, 0, 0, Math.PI * 2); c.stroke();
        c.fillStyle = gFill('rgba(214, 238, 255, 0.20)');
        c.strokeStyle = gs; c.lineWidth = 1.35;
        c.beginPath(); c.roundRect(-5.5, -17, 11, 35, [1.5, 1.5, 5.5, 5.5]); c.fill(); c.stroke();
        c.beginPath(); c.ellipse(0, -17, 6.6, 1.6, 0, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = '#ffffff'; c.lineWidth = 1.0;
        c.beginPath(); c.moveTo(-3.4, -13); c.lineTo(-3.4, 12); c.stroke();
        break;
      }

      case 'beaker': {
        drawContactShadow(c, cx, 45, 14, 3);
        c.fillStyle = light ? 'rgba(56, 162, 232, 0.34)' : 'rgba(186, 230, 253, 0.24)';
        c.beginPath(); c.roundRect(11, 24, 24, 19, [0, 0, 4, 4]); c.fill();
        c.strokeStyle = light ? '#0369a1' : 'rgba(240, 250, 255, 0.85)'; c.lineWidth = 1.2;
        c.beginPath(); c.ellipse(cx, 24, 11.5, 2.0, 0, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = gs; c.lineWidth = 1.45;
        c.beginPath(); c.moveTo(9, 13); c.lineTo(11, 16); c.lineTo(11, 41); c.quadraticCurveTo(11, 44, 14, 44);
        c.lineTo(32, 44); c.quadraticCurveTo(35, 44, 35, 41); c.lineTo(35, 13); c.stroke();
        c.strokeStyle = light ? '#334155' : 'rgba(255,255,255,0.65)'; c.lineWidth = 0.85;
        [20, 27, 34].forEach((gy) => { c.beginPath(); c.moveTo(14, gy); c.lineTo(19, gy); c.stroke(); });
        break;
      }

      case 'stir_rod': {
        c.translate(cx, 25); c.rotate(0.42);
        c.fillStyle = light ? 'rgba(148, 194, 232, 0.72)' : 'rgba(224, 242, 254, 0.55)'; c.strokeStyle = gs; c.lineWidth = 1.15;
        c.beginPath(); c.roundRect(-2.0, -20, 4.0, 40, 2.0); c.fill(); c.stroke();
        c.strokeStyle = '#ffffff'; c.lineWidth = 0.9;
        c.beginPath(); c.moveTo(-0.6, -16); c.lineTo(-0.6, 16); c.stroke();
        break;
      }

      case 'delivery_tube': {
        // Tapered black rubber stopper + arched glass delivery tube
        c.fillStyle = '#334155'; c.strokeStyle = light ? '#0f172a' : '#94a3b8'; c.lineWidth = 0.9;
        c.beginPath(); c.moveTo(8, 22); c.lineTo(18, 22); c.lineTo(16.5, 31); c.lineTo(9.5, 31); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = light ? '#1e4472' : '#bae6fd'; c.lineWidth = 2.8; c.lineCap = 'round'; c.lineJoin = 'round';
        c.beginPath(); c.moveTo(13, 24); c.lineTo(13, 13); c.quadraticCurveTo(13, 9, 18, 9); c.lineTo(30, 9);
        c.quadraticCurveTo(35, 9, 35, 14); c.lineTo(35, 40); c.stroke();
        c.strokeStyle = light ? '#dbeafe' : '#ffffff'; c.lineWidth = 1.0; c.stroke();
        break;
      }

      case 'tube_rack': {
        drawContactShadow(c, cx, 44.5, 17, 3);
        // Back rail + base + posts
        c.fillStyle = '#92582a';
        c.fillRect(8, 39, 30, 4.5);
        c.fillRect(9.5, 22, 3.2, 18);
        c.fillRect(33.3, 22, 3.2, 18);
        // Two glass test tubes with blue & pink liquids
        [[18, 'rgba(56,189,248,0.68)'], [28, 'rgba(244,114,182,0.72)']].forEach(([tx, col]) => {
          c.fillStyle = col;
          c.beginPath(); c.roundRect(tx - 3.3, 25, 6.6, 14, [0, 0, 3.3, 3.3]); c.fill();
          c.strokeStyle = gs; c.lineWidth = 1.15;
          c.beginPath(); c.roundRect(tx - 3.8, 10, 7.6, 29.5, [1, 1, 3.8, 3.8]); c.stroke();
        });
        // Front oak shelf bar
        const wg = c.createLinearGradient(0, 22, 0, 26);
        wg.addColorStop(0, '#d99b66'); wg.addColorStop(1, '#a16232');
        c.fillStyle = wg;
        c.beginPath(); c.roundRect(7.5, 22, 31, 4.2, 1.2); c.fill();
        break;
      }

      case 'dropper': {
        c.translate(cx, 24); c.rotate(0.32);
        // Glass stem
        c.fillStyle = gFill('rgba(214,238,255,0.25)'); c.strokeStyle = gs; c.lineWidth = 1.25;
        c.beginPath();
        c.moveTo(-2.6, -6); c.lineTo(-1.1, 14); c.lineTo(1.1, 14); c.lineTo(2.6, -6); c.closePath();
        c.fill(); c.stroke();
        // Liquid inside tip + pendant cyan drop
        c.fillStyle = light ? '#0284c7' : '#38bdf8';
        c.beginPath(); c.moveTo(-1.6, 3); c.lineTo(-0.9, 13.5); c.lineTo(0.9, 13.5); c.lineTo(1.6, 3); c.closePath(); c.fill();
        c.beginPath(); c.arc(0, 17.8, 2.2, 0, Math.PI * 2); c.fill();
        // Red rubber bulb + collar
        c.fillStyle = '#334155'; c.fillRect(-3.8, -8.5, 7.6, 2.8);
        const bg = c.createRadialGradient(-1.5, -14, 1, 0, -13, 6);
        bg.addColorStop(0, '#fb7185'); bg.addColorStop(1, '#be123c');
        c.fillStyle = bg;
        c.beginPath(); c.ellipse(0, -13.5, 4.5, 6.2, 0, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'spatula': {
        c.translate(cx, 25); c.rotate(0.45);
        const sg = c.createLinearGradient(-2, -19, 2, 19);
        if (light) {
          sg.addColorStop(0, '#475569'); sg.addColorStop(0.5, '#64748b'); sg.addColorStop(1, '#334155');
        } else {
          sg.addColorStop(0, '#f8fafc'); sg.addColorStop(0.5, '#94a3b8'); sg.addColorStop(1, '#e2e8f0');
        }
        c.strokeStyle = sg; c.lineWidth = 2.4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(0, -18); c.lineTo(0, 13); c.stroke();
        // Flat micro-blade top + spoon bowl bottom with yellow/purple powder
        c.fillStyle = light ? '#94a3b8' : '#cbd5e1';
        c.beginPath(); c.roundRect(-2.6, -19, 5.2, 6, 1.2); c.fill();
        c.beginPath(); c.ellipse(0, 15, 4.4, 5.6, 0, 0, Math.PI * 2); c.fill();
        if (light) { c.strokeStyle = '#334155'; c.lineWidth = 0.8; c.stroke(); }
        c.fillStyle = '#eab308';
        c.beginPath(); c.arc(0, 15, 3.0, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'watch_glass': {
        drawContactShadow(c, cx, 36, 17, 3.2);
        c.fillStyle = gFill('rgba(205, 236, 255, 0.28)');
        c.strokeStyle = gs; c.lineWidth = 1.45;
        c.beginPath();
        c.ellipse(cx, 29, 17, 5.8, 0, 0, Math.PI * 2);
        c.fill(); c.stroke();
        c.beginPath();
        c.arc(cx, 19, 19, Math.PI * 0.18, Math.PI * 0.82);
        c.stroke();
        // Litmus strip + red droplet on watch glass
        c.fillStyle = '#8b5cf6';
        c.save(); c.translate(cx, 28.5); c.rotate(-0.12);
        c.fillRect(-9, -2, 18, 4);
        c.fillStyle = '#ef4444'; c.fillRect(-2, -2, 7, 4);
        c.restore();
        break;
      }

      case 'porcelain_dish': {
        drawContactShadow(c, cx, 42, 16, 3);
        // Blue alcohol flame rising from dish
        const fg = c.createRadialGradient(cx, 19, 1, cx, 20, 12);
        fg.addColorStop(0, '#ffffff'); fg.addColorStop(0.45, 'rgba(96, 165, 250, 0.88)'); fg.addColorStop(1, 'rgba(56, 189, 248, 0)');
        c.fillStyle = fg;
        c.beginPath(); c.moveTo(cx - 8, 28); c.quadraticCurveTo(cx, 6, cx + 8, 28); c.closePath(); c.fill();
        // Glazed white porcelain evaporating basin
        const pg = c.createLinearGradient(cx - 16, 26, cx + 16, 40);
        pg.addColorStop(0, '#ffffff'); pg.addColorStop(0.6, '#e2e8f0'); pg.addColorStop(1, '#94a3b8');
        c.fillStyle = pg; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.1;
        c.beginPath();
        c.moveTo(cx - 16, 26);
        c.quadraticCurveTo(cx - 14, 40, cx - 6, 40.5);
        c.lineTo(cx + 6, 40.5);
        c.quadraticCurveTo(cx + 14, 40, cx + 16, 26);
        c.closePath();
        c.fill(); c.stroke();
        c.strokeStyle = '#f8fafc'; c.lineWidth = 1.3;
        c.beginPath(); c.ellipse(cx, 26, 16, 3.2, 0, 0, Math.PI * 2); c.stroke();
        break;
      }

      case 'wooden_clamp': {
        c.translate(cx, 25); c.rotate(-0.30);
        // Long upper ergonomic beechwood arm
        c.fillStyle = '#d99b66'; c.strokeStyle = '#78350f'; c.lineWidth = 0.8;
        c.beginPath(); c.roundRect(-18, -4.4, 36, 3.6, 1.4); c.fill(); c.stroke();
        // Shorter angled lower thumb-lever arm
        c.fillStyle = '#b47642';
        c.beginPath();
        c.moveTo(-18, 0.8); c.lineTo(1, 0.8); c.lineTo(10, 3.2); c.lineTo(10, 6.2); c.lineTo(0, 4.2); c.lineTo(-18, 4.2);
        c.closePath(); c.fill(); c.stroke();
        // Coiled steel spring clip
        c.fillStyle = '#cbd5e1'; c.strokeStyle = '#334155'; c.lineWidth = 0.7;
        c.beginPath(); c.roundRect(-3, -5.0, 4.0, 10.2, 1.2); c.fill(); c.stroke();
        break;
      }

      case 'iron_stand': {
        drawContactShadow(c, cx, 45, 15, 2.8);
        c.fillStyle = '#334155'; c.strokeStyle = '#94a3b8'; c.lineWidth = 0.9;
        c.beginPath(); c.roundRect(10, 40, 26, 4.2, 1.5); c.fill(); c.stroke();
        c.fillStyle = '#cbd5e1'; c.fillRect(29, 7, 2.8, 33.5);
        c.fillStyle = '#94a3b8'; c.fillRect(16, 18, 14, 2.2);
        c.fillStyle = '#1e293b'; c.strokeStyle = '#38bdf8'; c.lineWidth = 0.9;
        c.beginPath(); c.roundRect(27, 15, 6.8, 8, 1.5); c.fill(); c.stroke();
        c.strokeStyle = '#0d9488'; c.lineWidth = 2.0;
        c.beginPath(); c.arc(15, 19, 4.4, -Math.PI * 0.7, Math.PI * 0.7, true); c.stroke();
        break;
      }

      case 'spirit_lamp': {
        drawContactShadow(c, cx, 45, 14, 2.8);
        // Slender translucent sapphire-blue alcohol flame
        const fg = c.createRadialGradient(cx, 16, 0.8, cx, 16, 8);
        if (light) {
          fg.addColorStop(0, 'rgba(240,249,255,0.96)'); fg.addColorStop(0.45, 'rgba(37,99,235,0.88)'); fg.addColorStop(0.85, 'rgba(29,78,216,0.68)'); fg.addColorStop(1, 'rgba(37,99,235,0)');
        } else {
          fg.addColorStop(0, 'rgba(224,245,255,0.92)'); fg.addColorStop(0.45, 'rgba(56,172,255,0.72)'); fg.addColorStop(0.85, 'rgba(37,99,235,0.45)'); fg.addColorStop(1, 'rgba(37,99,235,0)');
        }
        c.fillStyle = fg;
        c.beginPath(); c.moveTo(cx, 8); c.quadraticCurveTo(cx + 5, 16, cx, 23); c.quadraticCurveTo(cx - 5, 16, cx, 8); c.fill();
        // Wick + brass collar
        c.strokeStyle = light ? '#92400e' : '#fef3c7'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(cx, 18); c.lineTo(cx, 23); c.stroke();
        c.fillStyle = '#d97706'; c.fillRect(cx - 4.5, 22, 9, 3.8);
        // Faceted glass reservoir with ethanol
        c.fillStyle = light ? 'rgba(56, 152, 224, 0.42)' : 'rgba(125, 211, 252, 0.36)';
        c.beginPath(); c.moveTo(cx - 12, 34); c.lineTo(cx + 12, 34); c.lineTo(cx + 10, 43.5); c.lineTo(cx - 10, 43.5); c.closePath(); c.fill();
        c.strokeStyle = gs; c.lineWidth = 1.35;
        c.beginPath();
        c.moveTo(cx - 5, 25.8); c.lineTo(cx - 13, 33); c.lineTo(cx - 10, 44);
        c.lineTo(cx + 10, 44); c.lineTo(cx + 13, 33); c.lineTo(cx + 5, 25.8); c.closePath();
        c.stroke();
        break;
      }

      case 'matchbox': {
        drawContactShadow(c, cx, 42, 16, 3);
        // Wooden matchbox + red-brown striker side
        c.fillStyle = '#f3e3c3'; c.strokeStyle = '#b48a5a'; c.lineWidth = 1;
        c.beginPath(); c.roundRect(8, 22, 26, 15, 2); c.fill(); c.stroke();
        c.fillStyle = '#b91c1c'; c.fillRect(11, 25, 20, 6);
        c.fillStyle = '#7c2d12'; c.fillRect(8, 34, 26, 4);
        // Angled matchstick with red sulfur head + tiny flame spark
        c.save(); c.translate(27, 19); c.rotate(-0.45);
        c.fillStyle = '#fde68a'; c.fillRect(-10, -1.3, 20, 2.6);
        c.fillStyle = '#dc2626'; c.beginPath(); c.ellipse(10.5, 0, 3.0, 2.1, 0, 0, Math.PI * 2); c.fill();
        c.restore();
        break;
      }

      case 'water_bath':
      case 'ice_bath':
      case 'cold_trough': {
        drawContactShadow(c, cx, 44, 17, 3);
        const isIce = toolId === 'ice_bath';
        const isCold = toolId === 'cold_trough';
        const topY = isCold ? 22 : 17;
        c.fillStyle = isIce ? 'rgba(125, 211, 252, 0.42)' : (isCold ? 'rgba(56, 189, 248, 0.38)' : 'rgba(251, 146, 60, 0.28)');
        c.beginPath(); c.roundRect(8.5, topY + 7, 29, 43 - (topY + 7), [0, 0, 4, 4]); c.fill();
        if (isIce) {
          [[15, 27], [23, 28], [30, 27]].forEach(([ix, iy]) => {
            c.fillStyle = 'rgba(224,242,254,0.88)'; c.strokeStyle = '#fff'; c.lineWidth = 0.7;
            c.strokeRect(ix - 3, iy - 3, 6, 6); c.fillRect(ix - 3, iy - 3, 6, 6);
          });
        } else if (!isCold) {
          // Rising warm steam wisps
          c.strokeStyle = 'rgba(254, 215, 170, 0.75)'; c.lineWidth = 1.2; c.lineCap = 'round';
          [16, 23, 30].forEach((sx) => {
            c.beginPath(); c.moveTo(sx, 15); c.quadraticCurveTo(sx - 2, 11, sx + 1, 7); c.stroke();
          });
        }
        c.strokeStyle = gs; c.lineWidth = 1.5;
        c.beginPath(); c.roundRect(8, topY, 30, 43 - topY, [2, 2, 5, 5]); c.stroke();
        c.beginPath(); c.ellipse(cx, topY + 7, 14, 2.2, 0, 0, Math.PI * 2); c.stroke();
        break;
      }

      case 'o2_jar':
      case 'co2_jar': {
        drawContactShadow(c, cx, 45, 14, 3);
        const tint = toolId === 'co2_jar' ? gFill('rgba(226, 232, 240, 0.25)') : gFill('rgba(125, 211, 252, 0.22)');
        const lbl = toolId === 'co2_jar' ? 'CO₂' : 'O₂';
        c.fillStyle = tint;
        c.beginPath(); c.roundRect(11, 13, 24, 31, 4); c.fill();
        c.strokeStyle = gs; c.lineWidth = 1.4;
        c.beginPath(); c.roundRect(11, 13, 24, 31, 4); c.stroke();
        c.fillStyle = light ? '#94b8db' : 'rgba(226, 242, 255, 0.75)';
        c.fillRect(9, 10, 28, 3);
        c.fillStyle = 'rgba(15, 23, 42, 0.78)';
        c.beginPath(); c.roundRect(14, 23, 18, 11, 2.5); c.fill();
        c.fillStyle = '#7dd3fc';
        c.font = '800 7.2px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(lbl, cx, 28.8);
        break;
      }

      case 'cl2_jar': {
        drawContactShadow(c, cx, 45, 15, 3);
        // Conical Erlenmeyer flask containing yellow-green Cl2 with label at bottom!
        c.fillStyle = 'rgba(190, 242, 100, 0.44)';
        c.beginPath();
        c.moveTo(cx - 5.5, 12); c.lineTo(cx - 5.5, 20);
        c.lineTo(cx - 15, 40); c.quadraticCurveTo(cx - 16, 44, cx - 12, 44);
        c.lineTo(cx + 12, 44); c.quadraticCurveTo(cx + 16, 44, cx + 15, 40);
        c.lineTo(cx + 5.5, 20); c.lineTo(cx + 5.5, 12);
        c.fill();
        c.strokeStyle = gs; c.lineWidth = 1.35; c.stroke();
        // Cover plate
        c.fillStyle = light ? '#94b8db' : 'rgba(226, 242, 255, 0.8)';
        c.fillRect(cx - 8, 9.5, 16, 2.6);
        // Bottom Cl2 badge
        c.fillStyle = 'rgba(15, 23, 42, 0.82)';
        c.beginPath(); c.roundRect(cx - 8, 33.5, 16, 8.5, 2); c.fill();
        c.fillStyle = '#bef264';
        c.font = '800 6.8px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('Cl₂', cx, 38.0);
        break;
      }

      case 'iron_wire': {
        // Wooden handle + brass collar + helical 2.5D steel spring coil
        c.fillStyle = '#9a5f32'; c.beginPath(); c.roundRect(cx - 2.6, 5, 5.2, 10, 2); c.fill();
        c.fillStyle = '#eab308'; c.fillRect(cx - 2.2, 14.5, 4.4, 2.2);
        c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(cx, 16.5); c.lineTo(cx, 24); c.stroke();
        for (let i = 0; i < 4; i++) {
          c.strokeStyle = '#64748b'; c.lineWidth = 1.3;
          c.beginPath(); c.ellipse(cx, 26 + i * 3.1, 4.0, 1.6, 0, Math.PI, Math.PI * 2); c.stroke();
          c.strokeStyle = '#e2e8f0'; c.lineWidth = 1.5;
          c.beginPath(); c.ellipse(cx, 26 + i * 3.1, 4.0, 1.6, 0, 0, Math.PI); c.stroke();
        }
        const sg = c.createRadialGradient(cx, 38, 0.5, cx, 38, 7.5);
        sg.addColorStop(0, '#ffffff'); sg.addColorStop(0.5, '#fb923c'); sg.addColorStop(1, 'rgba(249,115,22,0)');
        c.fillStyle = sg; c.beginPath(); c.arc(cx, 38, 7.5, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'combustion_spoon': {
        // Stainless steel combustion spoon (muỗng inox đốt hóa chất)
        c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.7;
        c.beginPath(); c.ellipse(cx, 9.5, 2.8, 4.2, 0, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = '#e2e8f0'; c.lineWidth = 2.0;
        c.beginPath(); c.moveTo(cx, 13.5); c.lineTo(cx, 36); c.stroke();
        // Metallic hemispherical combustion cup
        c.fillStyle = '#94a3b8'; c.strokeStyle = '#f8fafc'; c.lineWidth = 1.0;
        c.beginPath(); c.arc(cx, 36.5, 5.2, 0, Math.PI); c.closePath(); c.fill(); c.stroke();
        // Silvery Na sample sitting in cup
        c.fillStyle = '#f1f5f9';
        c.beginPath(); c.arc(cx, 35.5, 2.6, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'pt_wire': {
        c.translate(cx, 25); c.rotate(0.32);
        // Glass handle rod + thin Pt wire loop + lilac-crimson flame halo
        c.fillStyle = gFill('rgba(186, 230, 253, 0.55)'); c.strokeStyle = gs; c.lineWidth = 1.15;
        c.beginPath(); c.roundRect(-2.2, -18, 4.4, 20, 1.5); c.fill(); c.stroke();
        c.strokeStyle = light ? '#334155' : '#f8fafc'; c.lineWidth = 1.25;
        c.beginPath(); c.moveTo(0, 2); c.lineTo(0, 12); c.stroke();
        c.beginPath(); c.arc(0, 15, 3.0, 0, Math.PI * 2); c.stroke();
        const fg = c.createRadialGradient(0, 15, 0.5, 0, 15, 8);
        fg.addColorStop(0, '#ffffff'); fg.addColorStop(0.5, 'rgba(232, 121, 249, 0.78)'); fg.addColorStop(1, 'rgba(244, 63, 94, 0)');
        c.fillStyle = fg; c.beginPath(); c.arc(0, 15, 8, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'glowing_splint': {
        c.translate(cx, 26); c.rotate(0.45);
        c.fillStyle = '#d99b66'; c.fillRect(-1.6, -18, 3.2, 33);
        c.fillStyle = '#1e293b'; c.fillRect(-1.6, 11, 3.2, 5);
        const eg = c.createRadialGradient(0, 16, 0.5, 0, 16, 6.5);
        eg.addColorStop(0, '#fef08a'); eg.addColorStop(0.5, '#ef4444'); eg.addColorStop(1, 'rgba(239,68,68,0)');
        c.fillStyle = eg; c.beginPath(); c.arc(0, 16, 6.5, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'forceps': {
        c.translate(cx, 25); c.rotate(0.35);
        c.strokeStyle = light ? '#334155' : '#e2e8f0'; c.lineWidth = 2.0; c.lineCap = 'round';
        c.beginPath();
        c.moveTo(0, -18); c.lineTo(-4.2, 17);
        c.moveTo(0, -18); c.lineTo(4.2, 17);
        c.stroke();
        c.fillStyle = light ? '#475569' : '#94a3b8'; c.beginPath(); c.arc(0, -18, 2.2, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'magnet': {
        drawContactShadow(c, cx, 42, 16, 3);
        c.translate(cx, 26); c.rotate(-0.22);
        c.fillStyle = '#dc2626'; c.beginPath(); c.roundRect(-16, -6.5, 16, 13, [2.5, 0, 0, 2.5]); c.fill();
        c.fillStyle = '#2563eb'; c.beginPath(); c.roundRect(0, -6.5, 16, 13, [0, 2.5, 2.5, 0]); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 0.9;
        c.beginPath(); c.roundRect(-16, -6.5, 32, 13, 2.5); c.stroke();
        c.fillStyle = '#ffffff'; c.font = '800 8px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('N', -8, 0.5); c.fillText('S', 8, 0.5);
        break;
      }

      case 'ph_meter': {
        c.fillStyle = '#1e293b'; c.strokeStyle = '#38bdf8'; c.lineWidth = 1.1;
        c.beginPath(); c.roundRect(cx - 7.5, 7, 15, 26, 3); c.fill(); c.stroke();
        c.fillStyle = '#09111d'; c.fillRect(cx - 5.5, 10, 11, 9);
        c.fillStyle = '#4ade80'; c.font = '800 6px monospace'; c.textAlign = 'center';
        c.fillText('7.0', cx, 16.2);
        c.fillStyle = '#cbd5e1'; c.fillRect(cx - 2, 33, 4, 8);
        c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(cx, 42, 2.4, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'scale': {
        drawContactShadow(c, cx, 43, 17, 3);
        c.fillStyle = '#cbd5e1'; c.fillRect(10, 22, 26, 3);
        c.fillStyle = '#94a3b8'; c.fillRect(20, 25, 6, 3);
        c.fillStyle = '#1e293b'; c.strokeStyle = '#64748b'; c.lineWidth = 1.1;
        c.beginPath(); c.roundRect(7, 28, 32, 13, 3); c.fill(); c.stroke();
        c.fillStyle = '#09111d'; c.fillRect(11, 31, 24, 7);
        c.fillStyle = '#34d399'; c.font = '800 6.2px monospace'; c.textAlign = 'center';
        c.fillText('100.0g', cx, 36.2);
        break;
      }

      case 'conductivity': {
        // Glowing yellow bulb + cap + two parallel electrodes
        const lg = c.createRadialGradient(cx, 14, 1, cx, 14, 11);
        lg.addColorStop(0, '#fef08a'); lg.addColorStop(0.55, 'rgba(250, 204, 21, 0.65)'); lg.addColorStop(1, 'rgba(250, 204, 21, 0)');
        c.fillStyle = lg; c.beginPath(); c.arc(cx, 14, 11, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fef08a'; c.strokeStyle = '#facc15'; c.lineWidth = 1;
        c.beginPath(); c.arc(cx, 14, 5.2, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#334155'; c.beginPath(); c.roundRect(cx - 8, 20, 16, 8, 2); c.fill();
        c.strokeStyle = '#cbd5e1'; c.lineWidth = 2.0;
        c.beginPath(); c.moveTo(cx - 4, 28); c.lineTo(cx - 4, 42); c.moveTo(cx + 4, 28); c.lineTo(cx + 4, 42); c.stroke();
        break;
      }

      case 'lemon_cell': {
        drawContactShadow(c, cx, 44, 16, 3);
        // Yellow lemon + Zn & Cu electrodes + wire arch
        c.fillStyle = '#eab308'; c.strokeStyle = '#fde047'; c.lineWidth = 1;
        c.beginPath(); c.ellipse(cx, 33, 13, 9, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#cbd5e1'; c.fillRect(cx - 7, 17, 3.2, 12);
        c.fillStyle = '#ea580c'; c.fillRect(cx + 3.8, 17, 3.2, 12);
        c.strokeStyle = '#38bdf8'; c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(cx - 5.4, 17); c.quadraticCurveTo(cx, 7, cx + 5.4, 17); c.stroke();
        c.fillStyle = '#0f172a'; c.strokeStyle = '#4ade80'; c.lineWidth = 0.9;
        c.beginPath(); c.roundRect(cx - 7, 8, 14, 7, 2); c.fill(); c.stroke();
        c.fillStyle = '#4ade80'; c.font = '800 5.4px monospace'; c.textAlign = 'center';
        c.fillText('0.95V', cx, 13);
        break;
      }

      case 'electrolysis': {
        drawContactShadow(c, cx, 44, 16, 3);
        c.fillStyle = '#334155'; c.fillRect(9, 39, 18, 4);
        // Dual inverted gas tubes (H2 & O2)
        [[13.5, 16], [22.5, 11]].forEach(([tx, liqH]) => {
          c.fillStyle = 'rgba(56, 189, 248, 0.45)';
          c.fillRect(tx - 3, 39 - liqH, 6, liqH);
          c.strokeStyle = gs; c.lineWidth = 1.15;
          c.beginPath(); c.roundRect(tx - 3.3, 12, 6.6, 27, [3, 3, 0, 0]); c.stroke();
        });
        // Mini DC box
        c.fillStyle = '#1e293b'; c.strokeStyle = '#34d399'; c.lineWidth = 1;
        c.beginPath(); c.roundRect(29, 25, 11, 18, 2); c.fill(); c.stroke();
        c.fillStyle = '#34d399'; c.font = '800 5px monospace'; c.textAlign = 'center';
        c.fillText('9V', 34.5, 34);
        break;
      }

      case 'ethylene_rig': {
        // Round-bottom flask on heater -> delivery tube -> Br2 test tube
        c.fillStyle = '#ea580c'; c.fillRect(8, 39, 13, 4);
        c.fillStyle = gFill('rgba(186, 230, 253, 0.32)'); c.strokeStyle = gs; c.lineWidth = 1.25;
        c.beginPath(); c.arc(14.5, 31, 6.8, 0, Math.PI * 2); c.fill(); c.stroke();
        c.strokeRect(12.5, 19, 4, 5.5);
        c.fillStyle = 'rgba(217, 119, 6, 0.78)';
        c.fillRect(30.5, 26, 6, 15);
        c.strokeStyle = gs; c.beginPath(); c.roundRect(30, 18, 7, 24, [1, 1, 3.5, 3.5]); c.stroke();
        c.strokeStyle = light ? '#1e4472' : '#bae6fd'; c.lineWidth = 1.45;
        c.beginPath(); c.moveTo(14.5, 19); c.lineTo(14.5, 12); c.lineTo(33.5, 12); c.lineTo(33.5, 32); c.stroke();
        break;
      }

      case 'acetylene_rig': {
        // Dropping funnel + Wurtz flask on jack -> NaOH wash bottle -> Br2 test tube
        c.fillStyle = '#64748b'; c.fillRect(6, 7, 1.8, 36); c.fillRect(5, 42, 16, 2);
        // Scissor jack
        c.strokeStyle = '#94a3b8'; c.lineWidth = 1.1;
        c.beginPath(); c.moveTo(11, 41); c.lineTo(19, 37); c.moveTo(19, 41); c.lineTo(11, 37); c.stroke();
        // Dropping funnel & red valve
        c.fillStyle = gFill('rgba(186, 230, 253, 0.38)'); c.strokeStyle = gs; c.lineWidth = 1.1;
        c.beginPath(); c.moveTo(13, 8); c.quadraticCurveTo(10, 12, 14, 17); c.lineTo(16, 17); c.quadraticCurveTo(20, 12, 17, 8); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#dc2626'; c.fillRect(12.2, 17, 5.6, 2.2);
        // Round-bottom flask + CaC2
        c.fillStyle = gFill('rgba(186, 230, 253, 0.28)'); c.strokeStyle = gs; c.lineWidth = 1.2;
        c.beginPath(); c.arc(15, 31, 6.2, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#475569'; c.beginPath(); c.arc(15, 34.5, 2.4, 0, Math.PI * 2); c.fill();
        // NaOH wash bottle
        c.fillStyle = gFill('rgba(186, 230, 253, 0.32)'); c.strokeStyle = gs;
        c.beginPath(); c.roundRect(24, 24, 10, 19, 2); c.fill(); c.stroke();
        c.fillStyle = '#1e293b'; c.fillRect(26, 21.5, 6, 3);
        // Right Br2 tube
        c.fillStyle = 'rgba(217, 119, 6, 0.80)'; c.fillRect(38.5, 29, 4.5, 13);
        c.strokeStyle = gs; c.beginPath(); c.roundRect(38, 22, 5.5, 21, [1, 1, 2.8, 2.8]); c.stroke();
        // Side-arm & glass tubes
        c.strokeStyle = light ? '#1e4472' : '#bae6fd'; c.lineWidth = 1.25;
        c.beginPath(); c.moveTo(17, 22); c.lineTo(27.5, 23); c.lineTo(27.5, 39); c.stroke();
        c.beginPath(); c.moveTo(30.5, 25); c.lineTo(30.5, 17); c.lineTo(40.7, 17); c.lineTo(40.7, 37); c.stroke();
        break;
      }

      case 'burette': {
        drawContactShadow(c, cx, 45, 12, 2.5);
        c.fillStyle = '#334155'; c.fillRect(12, 41, 22, 3.5);
        c.fillStyle = '#94a3b8'; c.fillRect(14, 7, 2.4, 34);
        c.fillRect(16, 19, 10, 2.2);
        c.fillStyle = gFill('rgba(186,230,253,0.34)'); c.strokeStyle = gs; c.lineWidth = 1.25;
        c.fillRect(24, 14, 6, 20); c.strokeRect(24, 7, 6, 27);
        c.beginPath(); c.moveTo(27, 34); c.lineTo(27, 40); c.stroke();
        // Teflon stopcock
        c.fillStyle = '#0284c7'; c.fillRect(22, 34, 10, 2.8);
        c.fillStyle = light ? '#1e293b' : '#f8fafc';
        for (let t = 0; t < 5; t++) c.fillRect(24.5, 11 + t * 4.5, 3, 0.8);
        break;
      }

      case 'pipette': {
        c.translate(cx, 25); c.rotate(0.35);
        c.fillStyle = gFill('rgba(186,230,253,0.34)'); c.strokeStyle = gs; c.lineWidth = 1.25;
        c.beginPath(); c.moveTo(-1.5, -14); c.lineTo(-1.5, -5); c.ellipse(0, 1, 4.2, 7.5, 0, Math.PI * 1.3, Math.PI * 0.7, true);
        c.lineTo(-1.5, 18); c.lineTo(1.5, 18); c.lineTo(1.5, 7); c.stroke();
        c.fillStyle = '#ef4444'; c.beginPath(); c.ellipse(0, -16, 4.2, 4.8, 0, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'sep_funnel': {
        drawContactShadow(c, cx, 45, 12, 2.6);
        // Pear-shaped separatory funnel with 2 layers (orange top, pale bottom)
        c.save();
        c.beginPath();
        c.moveTo(cx - 3.5, 8); c.lineTo(cx + 3.5, 8); c.lineTo(cx + 4, 13);
        c.quadraticCurveTo(cx + 13, 18, cx + 2, 33); c.lineTo(cx - 2, 33);
        c.quadraticCurveTo(cx - 13, 18, cx - 4, 13); c.closePath();
        c.clip();
        c.fillStyle = 'rgba(249, 115, 22, 0.84)'; c.fillRect(8, 14, 30, 9);
        c.fillStyle = gFill('rgba(224, 242, 254, 0.45)'); c.fillRect(8, 23, 30, 12);
        c.restore();
        c.strokeStyle = gs; c.lineWidth = 1.35;
        c.beginPath();
        c.moveTo(cx - 3.5, 8); c.lineTo(cx + 3.5, 8); c.lineTo(cx + 4, 13);
        c.quadraticCurveTo(cx + 13, 18, cx + 2, 33); c.lineTo(cx + 1.5, 43);
        c.moveTo(cx - 1.5, 43); c.lineTo(cx - 2, 33);
        c.quadraticCurveTo(cx - 13, 18, cx - 4, 13); c.closePath(); c.stroke();
        c.fillStyle = '#0284c7'; c.fillRect(cx - 6, 34, 12, 3);
        break;
      }

      case 'erlenmeyer':
      case 'erlenmeyer_x': {
        drawContactShadow(c, cx, 44, 15, 3);
        if (toolId === 'erlenmeyer_x') {
          c.fillStyle = '#f8fafc'; c.fillRect(9, 39, 28, 5);
          c.strokeStyle = '#0f172a'; c.lineWidth = 1.4;
          c.beginPath(); c.moveTo(19, 40); c.lineTo(27, 43.5); c.moveTo(27, 40); c.lineTo(19, 43.5); c.stroke();
        }
        c.fillStyle = toolId === 'erlenmeyer_x' ? 'rgba(250, 232, 138, 0.45)' : gFill('rgba(186, 230, 253, 0.30)');
        c.beginPath();
        c.moveTo(cx - 5, 11); c.lineTo(cx - 5, 19); c.lineTo(cx - 14, 39);
        c.quadraticCurveTo(cx - 15, 42, cx - 11, 42); c.lineTo(cx + 11, 42);
        c.quadraticCurveTo(cx + 15, 42, cx + 14, 39); c.lineTo(cx + 5, 19); c.lineTo(cx + 5, 11); c.closePath();
        c.fill(); c.strokeStyle = gs; c.lineWidth = 1.4; c.stroke();
        break;
      }

      case 'tripod': {
        drawContactShadow(c, cx, 44, 16, 3);
        c.strokeStyle = light ? '#334155' : '#94a3b8'; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(13, 21); c.lineTo(9, 43); c.moveTo(33, 21); c.lineTo(37, 43); c.moveTo(cx, 22); c.lineTo(cx, 42); c.stroke();
        c.fillStyle = '#475569'; c.strokeStyle = light ? '#1e293b' : '#cbd5e1'; c.lineWidth = 1.2;
        c.beginPath(); c.ellipse(cx, 20, 14, 4.2, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#f8fafc'; c.beginPath(); c.ellipse(cx, 20, 6, 2.0, 0, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'grad_cylinder': {
        drawContactShadow(c, cx, 45, 11, 2.5);
        c.fillStyle = 'rgba(56,162,232,0.38)'; c.fillRect(cx - 4.5, 22, 9, 20);
        c.strokeStyle = gs; c.lineWidth = 1.35;
        c.strokeRect(cx - 5, 9, 10, 33);
        c.fillStyle = light ? '#64748b' : 'rgba(203,213,225,0.55)'; c.fillRect(cx - 10, 41.5, 20, 3);
        for (let t = 0; t < 6; t++) { c.beginPath(); c.moveTo(cx - 4.5, 13 + t * 4.5); c.lineTo(cx, 13 + t * 4.5); c.stroke(); }
        break;
      }

      case 'calorimeter': {
        drawContactShadow(c, cx, 44, 14, 3);
        c.fillStyle = '#f1f5f9'; c.strokeStyle = '#94a3b8'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(12, 20); c.lineTo(15, 43); c.lineTo(31, 43); c.lineTo(34, 20); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#cbd5e1'; c.fillRect(11, 18, 24, 3.5);
        c.strokeStyle = '#ef4444'; c.lineWidth = 2.0;
        c.beginPath(); c.moveTo(cx, 7); c.lineTo(cx, 26); c.stroke();
        break;
      }

      case 'stopwatch': {
        drawContactShadow(c, cx, 44, 13, 2.8);
        c.fillStyle = '#1e293b'; c.strokeStyle = '#38bdf8'; c.lineWidth = 1.4;
        c.beginPath(); c.arc(cx, 27, 14, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#64748b'; c.fillRect(cx - 3, 9, 6, 4);
        c.fillStyle = '#07111e'; c.fillRect(cx - 10, 22, 20, 9);
        c.fillStyle = '#34d399'; c.font = '800 6px monospace'; c.textAlign = 'center';
        c.fillText('00.0s', cx, 28.5);
        break;
      }

      case 'butane_lighter': {
        c.translate(cx, 26); c.rotate(-0.35);
        c.fillStyle = '#ef4444'; c.beginPath(); c.roundRect(-14, -4, 18, 9, 2.5); c.fill();
        c.fillStyle = '#cbd5e1'; c.fillRect(4, -2, 13, 4);
        c.fillStyle = '#60a5fa'; c.beginPath(); c.ellipse(20, 0, 4.5, 2.2, 0, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'uv_lamp': {
        c.fillStyle = '#334155'; c.beginPath(); c.roundRect(10, 10, 26, 11, 3); c.fill();
        c.fillStyle = '#a855f7'; c.fillRect(13, 18, 20, 4);
        const uvg = c.createLinearGradient(0, 22, 0, 43);
        uvg.addColorStop(0, 'rgba(168,85,247,0.58)'); uvg.addColorStop(1, 'rgba(168,85,247,0)');
        c.fillStyle = uvg; c.beginPath(); c.moveTo(13, 22); c.lineTo(33, 22); c.lineTo(39, 43); c.lineTo(7, 43); c.closePath(); c.fill();
        break;
      }

      case 'thermometer': {
        c.translate(cx, 25); c.rotate(0.28);
        c.fillStyle = 'rgba(241,245,249,0.9)'; c.strokeStyle = '#94a3b8'; c.lineWidth = 1;
        c.beginPath(); c.roundRect(-2.5, -18, 5, 32, 2.5); c.fill(); c.stroke();
        c.fillStyle = '#ef4444'; c.fillRect(-1.0, -4, 2, 18);
        c.beginPath(); c.arc(0, 15.5, 3.8, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'filter_paper': {
        drawContactShadow(c, cx, 36, 16, 3);
        c.fillStyle = '#f8fafc'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.2;
        c.beginPath(); c.ellipse(cx, 31, 16, 7, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = 'rgba(250, 204, 21, 0.35)'; c.beginPath(); c.ellipse(cx - 2, 31, 5, 2.4, 0, 0, Math.PI * 2); c.fill();
        break;
      }

      case 'cobalt_glass': {
        c.fillStyle = 'rgba(37, 99, 235, 0.72)'; c.strokeStyle = '#93c5fd'; c.lineWidth = 1.4;
        c.beginPath(); c.roundRect(10, 12, 26, 26, 3); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.45)'; c.beginPath(); c.moveTo(13, 16); c.lineTo(22, 16); c.stroke();
        break;
      }

      case 'glass_funnel': {
        drawContactShadow(c, cx, 44, 9, 2.2);
        c.fillStyle = gFill('rgba(186, 230, 253, 0.34)');
        c.strokeStyle = gs; c.lineWidth = 1.3;
        c.beginPath();
        c.moveTo(cx - 12, 11); c.lineTo(cx - 2.2, 27); c.lineTo(cx - 2.2, 41);
        c.lineTo(cx + 2.2, 43); c.lineTo(cx + 2.2, 27); c.lineTo(cx + 12, 11);
        c.closePath(); c.fill(); c.stroke();
        c.beginPath(); c.ellipse(cx, 11, 12, 2.8, 0, 0, Math.PI * 2); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.72)'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(cx - 9, 14); c.lineTo(cx - 3, 25); c.stroke();
        break;
      }

      case 'wash_bottle': {
        drawContactShadow(c, cx, 44, 12, 2.6);
        c.fillStyle = gFill('rgba(224,242,254,0.45)'); c.strokeStyle = gs; c.lineWidth = 1.25;
        c.beginPath(); c.roundRect(14, 19, 18, 24, 4); c.fill(); c.stroke();
        c.fillStyle = '#0284c7'; c.fillRect(17, 15, 12, 4.5);
        c.strokeStyle = light ? '#1e4472' : '#bae6fd'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(23, 15); c.lineTo(23, 9); c.quadraticCurveTo(23, 7, 32, 11); c.stroke();
        break;
      }

      case 'ph_chart': {
        const cols = ['#dc2626', '#ea580c', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#14b8a6', '#3b82f6', '#4f46e5', '#7e22ce'];
        c.fillStyle = '#f8fafc'; c.beginPath(); c.roundRect(7, 13, 32, 24, 3); c.fill();
        cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(9 + i * 2.8, 17, 2.5, 14); });
        break;
      }

      default: {
        c.strokeStyle = '#38bdf8'; c.lineWidth = 1.5;
        c.beginPath(); c.arc(cx, 25, 10, 0, Math.PI * 2); c.stroke();
      }
    }
    c.restore();
  }

  NS.WarehouseIcons = {
    drawChemicalIcon,
    drawToolIcon
  };
})(window);
