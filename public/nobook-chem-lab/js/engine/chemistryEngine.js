/* ==========================================================================
   ChemLab Studio 2.5D — Comprehensive Physics & KNTT Reaction Engine
   Supports all 100+ GDPT 2018 (Grades 8–12) experiments, instruments & Sandbox
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});

  const TUBE_W = 24;
  const TUBE_H = 148;
  const BEAKER_W = 76;
  const BEAKER_H = 98;
  const FULL_DRAW_TUBE_VOL = 19.8; // 0.84 * 19.8 / 100 = 16.6% = exact 1/6 tube height
  const RACK_SLOTS = 2;
  const RACK_SPACING = 68;
  const RACK_PAD_X = 32;
  const IRON_ARM_LEN = 152;
  const IRON_ARM_MIN = 72;
  const IRON_ARM_MAX = 225;
  const CLAMP_TILT = 0.42;
  const BOTTLE_READY_TILT = 0.58; // ~33° poised tilt near mouth (no pour until bottom lifted)
  const BOTTLE_POUR_START = 0.84; // ~48° pouring threshold when lifting bottom
  const BOTTLE_MAX_TILT = 1.92;   // ~110° full pour
  const BEAKER_READY_TILT = 0.48; // ~27.5° poised tilt near mouth (no pour until bottom lifted)
  const BEAKER_POUR_START = 0.74; // ~42.5° pouring threshold when lifting bottom
  const BEAKER_MAX_TILT = 1.72;   // ~98.5° full pour

  let uidCounter = 1;
  function nextUid(prefix) { uidCounter += 1; return `${prefix}_${uidCounter}`; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function lerp(a, b, t) { return a + (b - a) * clamp(t, 0, 1); }
  function dist(x1, y1, x2, y2) { return Math.hypot(x2 - x1, y2 - y1); }
  function sfx(method) {
    if (NS.Sound && typeof NS.Sound[method] === 'function') {
      NS.Sound[method].apply(NS.Sound, Array.prototype.slice.call(arguments, 1));
    }
  }

  const state = {
    experimentId: 'k8_b1_ph_meter',
    mode: 'guide',
    speed: 1,
    time: 0,
    theme: 'dark', // 'dark' (Studio) | 'light' (Classroom Daylight)
    showGrid: true,
    benchDims: { width: 920, height: 560 },
    worldFloorY: null,
    worldBaseW: 920,
    worldBaseH: 560,
    camera: { zoom: 1, panX: 0, panY: 0 },
    vessels: [],
    racks: [],
    bottles: [],
    tools: [],
    ironStands: [],
    spiritLamps: [],
    matchboxes: [],
    matchsticks: [],
    waterBaths: [],
    gasJars: [],
    ironWires: [],
    ptWires: [],
    splints: [],
    electrolysisUnits: [],
    lemonCells: [],
    ethyleneRigs: [],
    acetyleneRigs: [],
    dishes: [],
    deliveryTubes: [],
    instruments: [], // ph_meter, scale, conductivity, magnet
    paperStrips: [],
    // 10 New KNTT 2.5D Apparatus Collections
    burettes: [],
    sepFunnels: [],
    tripods: [],
    calorimeters: [],
    stopwatches: [],
    butaneLighters: [],
    uvLamps: [],
    accessories: [], // filter_paper, cobalt_glass, wash_bottle, ph_chart, thermometer
    pourUI: null, // { bottleUid, beakerUid, volumeMl, side }
    activeBottlePour: null, // { bottleUid, beakerUid, targetMl, pouredMl, side }
    fallingDrops: [],
    fallingSolids: [],
    sparks: [],
    smoke: [],
    puddles: [],
    shards: [],
    reactionLog: [],
    achievedGoals: {},
    notesByExp: {},
    hoverTarget: null,
    dragTarget: null
  };

  function getVisibleWorldBounds() {
    const w = state.benchDims.width || 920;
    const h = state.benchDims.height || 560;
    const cam = state.camera || { zoom: 1, panX: 0, panY: 0 };
    const z = Math.max(0.4, cam.zoom || 1);
    return {
      minX: Math.min(0, -cam.panX / z),
      maxX: Math.max(w, (w - cam.panX) / z),
      minY: Math.min(0, -cam.panY / z),
      maxY: Math.max(h, (h - cam.panY) / z)
    };
  }

  function getFloorY() {
    if (typeof state.worldFloorY === 'number' && state.worldFloorY > 0) return state.worldFloorY;
    return Math.max(360, (state.benchDims.height || 560) - 66);
  }

  function logReaction(goalId, textVi, textEn, eq) {
    if (goalId) state.achievedGoals[goalId] = true;
    if (goalId && state.reactionLog.some((r) => r.goalId === goalId)) return;
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    state.reactionLog.unshift({
      uid: nextUid('log'), goalId: goalId || null, time: stamp,
      text: { vi: textVi, en: textEn }, equation: eq || ''
    });
    if (state.reactionLog.length > 50) state.reactionLog.length = 50;
  }

  // =========================================================================
  // ENTITY FACTORIES
  // =========================================================================

  function createTestTube(x, y, opts) {
    const o = opts || {};
    const v = {
      uid: nextUid('tube'), kind: 'tube', x, y,
      bounds: { w: TUBE_W, h: TUBE_H },
      inRack: false, rackUid: null, slotIndex: -1, inWaterBathUid: null,
      inBeakerUid: null, beakerSlot: -1,
      clampedBy: null, heldX: x, heldY: y - TUBE_H * (2 / 3), tilt: 0,
      pourTilt: 0, pourTargetUid: null, pourSide: 1, pouringStream: null,
      ironStandUid: null, ironDetachLockX: null,
      tubeLabel: o.tubeLabel || null,
      temp: o.tubeTemp !== undefined ? o.tubeTemp : 25,
      preheatLevel: 0, lastFlameSide: 0, thermalStress: 0, cracked: false, crackLines: [],
      liquidVol: o.liquidVol || 0,
      reagents: Object.assign({}, o.reagents || {}),
      liquidRGBA: o.liquidRGBA ? o.liquidRGBA.slice() : [226, 240, 252, 0.24],
      hasPhenolphthalein: !!o.hasPhenolphthalein,
      pinkIntensity: 0,
      milkiness: 0,
      co2Dose: 0,
      h2o2Vapor: 0,
      precipitate: null,
      solids: [],
      bubbles: [],
      surfaceFoam: [],
      stirEnergy: 0, stirPhase: 0, dissolvedNaCl: 0,
      o2Stream: 0, co2Stream: 0, h2Stream: 0, nh3Stream: 0, ethyleneStream: 0,
      // Advanced KNTT visual states
      gasNO2: !!o.gasNO2,
      no2Depth: o.gasNO2 ? 0.55 : 0, // 0.12 pale (0C) .. 0.96 deep brown (72C)
      silverMirror: 0, // 0..1 gleaming metallic Ag inner coat
      esterHeatTime: 0,
      esterSep: 0, // 0..1 colorless 2-layer separation (at ~30s)
      upperLayer: null, // { color, thickness, isColorlessEster }
      carbonFoam: 0, // 0..1 rising porous black carbon column
      starchHydrolyzed: false,
      starchHydroTime: 0,
      starchBlueAlpha: 1.0,
      celluloseHydrolyzed: false,
      celluloseHydroTime: 0,
      bromoHydrolyzed: false,
      nitroLayer: 0,
      bottomLayer: null, // { color, ratio } e.g. dense Bromoethane or Nitrobenzene
      ag2oPrecip: false,
      cuohStage: 0,
      shakenInHotBath: false,
      cottonPlug: !!o.cottonPlug,
      naohCotton: !!o.naohCotton,
      boilingChips: !!o.boilingChips,
      airCondenser: !!o.airCondenser,
      stoppered: !!o.stoppered,
      isOilCovered: !!o.isOilCovered,
      darkBackdrop: !!o.darkBackdrop,
      whiteBackdrop: !!o.whiteBackdrop,
      feMixed: !!o.feMixed,
      rustProgress: 0,
      feSIgnited: false,
      feSProgress: 0,
      feSGlow: 0,
      feSCooling: 0,
      feSReacted: false,
      glowFlash: 0,
      magnetPull: 0,
      magnetTarget: null,
      feMagOffsetX: 0,
      feMagOffsetY: 0,
      thiosulfateCloud: 0,
      exothermicLogged: false,
      naohAddedForNeutral: false,
      nahco3Added: false,
      sampleLabel: o.sampleLabel || o.tubeLabel || null,
      sampleId: o.sampleId || null
    };
    if (o.tubeSolid) {
      const count = o.tubeSolidAmt || 2;
      for (let i = 0; i < count; i++) addSolidToVessel(v, o.tubeSolid, 1.0);
    }
    if (o.tubeSolids && Array.isArray(o.tubeSolids)) {
      o.tubeSolids.forEach((cid) => { addSolidToVessel(v, cid, 1.0); addSolidToVessel(v, cid, 1.0); });
    }
    if (o.solids && Array.isArray(o.solids)) {
      o.solids.forEach((cid) => { addSolidToVessel(v, cid, 1.0); addSolidToVessel(v, cid, 1.0); });
    }
    if (o.reagents && Object.keys(o.reagents).length && !o.skipInitEval) {
      evaluateInstantLiquidReactions(v);
    }
    return v;
  }

  function createBeaker(x, y, opts) {
    const o = opts || {};
    const kind = o.kind || 'beaker';
    const maxMl = o.maxMl || (kind === 'erlenmeyer' || kind === 'grad_cylinder' ? 100 : 250);
    const w = kind === 'grad_cylinder' ? 38 : (kind === 'erlenmeyer' ? 84 : (maxMl <= 100 ? 64 : BEAKER_W));
    const h = kind === 'grad_cylinder' ? 142 : (kind === 'erlenmeyer' ? 114 : (maxMl <= 100 ? 82 : BEAKER_H));
    const bk = {
      uid: nextUid(kind), kind, x, y,
      bounds: { w, h }, maxMl,
      label: o.label || null,
      sampleId: o.sampleId || null,
      hasXMark: !!o.hasXMark,
      hasWhitePaper: !!o.hasWhitePaper || !!o.hasXMark,
      hasTray: !!o.hasTray,
      hasTyndallBeam: !!o.hasTyndallBeam,
      stoppered: !!o.stoppered,
      pourTilt: 0, pourTargetTilt: 0, pourReady: false, isLiftingBottom: false,
      pourTargetUid: null, pourTargetAcetyleneUid: null, pourViaFunnelUid: null, pourSide: 1, pouringStream: null,
      temp: o.temp !== undefined ? o.temp : 25,
      cracked: false,
      liquidVol: o.liquidVol || 0, // 0..100 corresponds to 0..maxMl
      reagents: Object.assign({}, o.reagents || {}),
      liquidRGBA: o.liquidRGBA ? o.liquidRGBA.slice() : [226, 240, 252, 0.24],
      hasPhenolphthalein: !!o.hasPhenolphthalein,
      pinkIntensity: 0,
      pinkFlash: 0,
      milkiness: 0,
      co2Dose: 0,
      h2o2Vapor: 0,
      precipitate: null,
      solids: [],
      bubbles: [],
      surfaceFoam: [],
      stirEnergy: 0, stirPhase: 0, dissolvedNaCl: 0,
      o2Stream: 0, co2Stream: 0, h2Stream: 0, nh3Stream: 0, ethyleneStream: 0,
      upperLayer: null,
      bottomLayer: null,
      carbonFoam: 0,
      feSIgnited: false, feSProgress: 0, feSGlow: 0, feSCooling: 0, feSReacted: false,
      glowFlash: 0, magnetPull: 0, magnetTarget: null, feMagOffsetX: 0, feMagOffsetY: 0,
      thiosulfateCloud: 0, xObscuredLogged: false,
      exothermicLogged: false,
      titrationVolMl: 0,
      titrationMode: o.titrationMode || null, // 'acid_base' | 'kmno4'
      titrationAnalyteMl: o.titrationAnalyteMl || 0,
      swirlTimer: 0,
      watchGlassLid: !!o.watchGlassLid,
      condensation: 0
    };
    if (o.solids && Array.isArray(o.solids)) {
      o.solids.forEach((cid) => addSolidToVessel(bk, cid, 1.0));
    }
    if (o.reagents && Object.keys(o.reagents).length && !o.skipInitEval) {
      evaluateInstantLiquidReactions(bk);
    }
    return bk;
  }

  function createDeliveryTube(x, y, opts) {
    const o = opts || {};
    return {
      uid: nextUid('dtube'),
      x, y,
      outletX: o.outletX !== undefined ? o.outletX : x + 135,
      outletY: o.outletY !== undefined ? o.outletY : y + 72,
      sourceVesselUid: o.sourceVesselUid || null,
      targetVesselUid: o.targetVesselUid || null,
      targetOffsetX: o.targetOffsetX !== undefined ? o.targetOffsetX : 0,
      targetOffsetY: o.targetOffsetY !== undefined ? o.targetOffsetY : null,
      lastDetachedSourceUid: null,
      flowRate: 0,
      bubblePhase: 0
    };
  }

  function createWatchGlass(x, y) {
    return {
      uid: nextUid('wg'), kind: 'watch_glass', x, y, bounds: { w: 94, h: 24 },
      liquidVol: 0, reagents: {}, liquidRGBA: [226, 240, 252, 0.3], solids: [], bubbles: [], surfaceFoam: []
    };
  }

  function createTubeRack(x, y, slotsCount) {
    const count = slotsCount || RACK_SLOTS;
    const totalW = (count - 1) * RACK_SPACING + RACK_PAD_X * 2;
    const rack = { uid: nextUid('rack'), x, y, slotsCount: count, spacing: RACK_SPACING, padX: RACK_PAD_X, w: totalW, h: 92, slots: [] };
    syncRackSlots(rack);
    return rack;
  }

  function syncRackSlots(rack) {
    const startX = rack.x - ((rack.slotsCount - 1) * rack.spacing) / 2;
    const bottomY = rack.y - 10;
    rack.slots = [];
    for (let i = 0; i < rack.slotsCount; i++) rack.slots.push({ index: i, x: startX + i * rack.spacing, bottomY });
  }

  function createBottle(chemId, x, y, opts) {
    const o = opts || {};
    const chem = (NS.CHEMICALS && NS.CHEMICALS[chemId]) || { id: chemId, formula: chemId, state: 'liquid', color: '#cbd5e1', bottleStyle: 'clear' };
    const isBooklet = chem.state === 'paper';
    const w = isBooklet ? 52 : (chem.state === 'solid' ? 54 : 50);
    const h = isBooklet ? 74 : (chem.state === 'solid' ? 92 : 104);
    const mouthY = y - h + (isBooklet ? 0 : 12);
    const isOpen = isBooklet || !!o.isOpen;
    return {
      uid: nextUid('bot'), chemId, state: chem.state, x, y, w, h, isOpen,
      capX: isOpen && !isBooklet ? x + 38 : x,
      capY: isOpen && !isBooklet ? y - 6 : mouthY + 2,
      fillLevel: 0.72,
      pourTilt: 0,
      pourTargetTilt: 0,
      pourReady: false,
      isLiftingBottom: false,
      pourSide: 1,
      pourTargetBeakerUid: null,
      pourTargetWashUid: null,
      pouringStream: null
    };
  }

  function createTool(type, x, y) {
    const base = { uid: nextUid(type), type, x, y, angle: 0 };
    if (type === 'dropper') return Object.assign(base, { chemId: null, lastChemId: null, fillLevel: 0, targetFillLevel: 0, bulbSqueeze: 0, insideTargetUid: null, insideTargetKind: null });
    if (type === 'pipette') return Object.assign(base, { chemId: null, fillLevel: 0, targetFillLevel: 0, volumeMl: 0, maxMl: 10.0, bulbSqueeze: 0 });
    if (type === 'spatula') return Object.assign(base, { chemId: null, hasSolid: false, solidAmount: 0, scoopGrams: 1.0, verticalBlend: 0, nearMouth: false, tiltAnim: 0, cooldown: 0, insideTargetUid: null, insideTargetKind: null });
    if (type === 'wooden_clamp') return Object.assign(base, { clampedVesselUid: null });
    if (type === 'forceps') return Object.assign(base, { chemId: null, hasSolid: false, blotted: false, washed: false, dried: false, squeeze: 0, cooldown: 0 });
    if (type === 'stir_rod') return Object.assign(base, { angle: 0.14, lastX: x, lastY: y, insideVesselUid: null });
    return base;
  }

  function createIronStand(x, y, opts) {
    const o = opts || {};
    const rodH = 290;
    const clampY = clamp(o.clampY || (y - 170), y - rodH + 26, y - 70);
    const armLength = clamp(o.armLength !== undefined ? o.armLength : IRON_ARM_LEN, IRON_ARM_MIN, IRON_ARM_MAX);
    const clampAngle = clamp(o.clampAngle !== undefined ? o.clampAngle : 0, -0.58, 0.78);
    return { uid: nextUid('stand'), x, y, baseW: 118, baseH: 18, rodH, armLength, clampY, clampAngle, clampedVesselUid: null };
  }

  function createSpiritLamp(x, y, opts) {
    const o = opts || {};
    return {
      uid: nextUid('lamp'), x, y, w: 76, h: 72,
      isOpen: !!o.isOpen, isLit: !!o.isLit,
      capX: o.isOpen ? x + 64 : x, capY: o.isOpen ? y : y - 72,
      flamePhase: Math.random() * 10,
      flameColor: null, // 'Li' crimson | 'Na' yellow | 'K' lilac | 'Na+K'
      ptHitY: null,
      flameDeflect: null // { amount, hitX, hitY, tubeW }
    };
  }

  function createMatchbox(x, y) {
    const mb = { uid: nextUid('mbox'), x, y, w: 76, h: 38 };
    spawnRestingMatchstick(mb);
    return mb;
  }

  function spawnRestingMatchstick(mb) {
    const stick = {
      uid: nextUid('match'), boxUid: mb.uid, restingOnBox: true,
      x: mb.x + 2, y: mb.y - 7, angle: 0,
      isLit: false, isCharred: false, burnTime: 0, strikeDist: 0,
      flickCount: 0, lastFlickDir: 0, lastX: mb.x + 2, lastY: mb.y - 7
    };
    state.matchsticks.push(stick);
    return stick;
  }

  function createWaterBath(x, y, opts) {
    const o = opts || {};
    const mode = o.mode === 'cold' ? 'cold' : (o.mode === 'ice' ? 'ice' : 'hot');
    const defaultTemp = mode === 'hot' ? 72 : (mode === 'ice' ? 0 : 25);
    return {
      uid: nextUid('wb'), mode, x, y, w: 196, h: 96,
      temp: o.temp !== undefined ? o.temp : defaultTemp,
      hasPhenolphthalein: false, alkalinity: 0, pinkIntensity: 0,
      naPieces: [], bubbles: [], steam: []
    };
  }

  function createGasJar(x, y, opts) {
    const o = opts || {};
    const gasType = o.gasType || 'O2';
    const shape = o.shape || (gasType === 'Cl2' ? 'erlenmeyer' : 'jar');
    const isErlen = shape === 'erlenmeyer';
    const w = o.w || (isErlen ? 112 : 92);
    const h = o.h || (isErlen ? 158 : 148);
    const neckW = isErlen ? 38 : 56;
    const neckH = isErlen ? 36 : 16;
    return {
      uid: nextUid('jar'), gasType, shape, x, y, w, h, neckW, neckH,
      isOpen: !!o.isOpen, lidX: o.isOpen ? x + w * 0.65 : x, lidY: o.isOpen ? y - 8 : y - h,
      hasWaterCushion: o.hasWaterCushion !== undefined ? o.hasWaterCushion : (gasType === 'O2' && !o.hasSandCushion),
      hasSandCushion: !!o.hasSandCushion,
      hasLitmusWater: !!o.hasLitmusWater,
      litmusWaterAcid: 0,
      naohCotton: !!o.naohCotton,
      inverted: !!o.inverted,
      inWaterTrough: !!o.inWaterTrough,
      waterLevel: o.inWaterTrough ? 0.85 : 0, // drops as O2 displaces water!
      condensation: 0,
      co2Accum: gasType === 'CO2' && !o.emptyInitially ? 1.0 : 0,
      emptyInitially: !!o.emptyInitially,
      shaken: false,
      label: o.label || null,
      openTime: 0,
      cl2Warned: false,
      gasRemaining: o.emptyInitially ? 0 : 1.0,
      liquidVol: o.hasWaterCushion !== false && !o.hasSandCushion && gasType === 'O2' ? 14 : 0,
      hasLimewater: false, milkiness: 0, fe3o4Beads: [],
      smokeColor: null, smokeDensity: 0, whitePowder: 0
    };
  }

  function getJarInnerHalfWidthAtY(jar, y) {
    const top = jar.y - jar.h;
    if (jar.shape === 'erlenmeyer') {
      const neckW = jar.neckW || 38;
      const neckH = jar.neckH || 36;
      const shoulderY = top + neckH;
      const baseCornerY = jar.y - 10;
      const neckHW = neckW * 0.5 - 3.5;
      const baseHW = jar.w * 0.5 - 6;
      if (y <= shoulderY) return neckHW;
      if (y >= baseCornerY) return Math.max(neckHW, baseHW - (y - baseCornerY) * 0.45);
      const t = clamp((y - shoulderY) / Math.max(1, baseCornerY - shoulderY), 0, 1);
      return lerp(neckHW, baseHW, t);
    }
    return jar.w * 0.5 - 5;
  }

  function createIronWire(x, y, opts) {
    const o = opts || {};
    const style = o.style || 'coil';
    return {
      uid: nextUid('wire'), x, y, len: o.len || 138,
      style, // 'coil' (coiled iron wire) | 'spoon' (stainless steel combustion spoon)
      metal: o.metal !== undefined ? o.metal : (style === 'spoon' ? null : 'Fe'),
      glowTemp: 0, burningInO2: false,
      burnRemaining: o.burnRemaining !== undefined ? o.burnRemaining : (style === 'spoon' && o.metal === null ? 0 : 1.0)
    };
  }

  function getWireActiveTip(iw) {
    if (iw.style === 'spoon') {
      return { x: iw.x, y: iw.y + iw.len - 4 };
    }
    const maxCoil = 46;
    const coilLen = Math.max(4, maxCoil * clamp(iw.burnRemaining !== undefined ? iw.burnRemaining : 1, 0, 1));
    return { x: iw.x, y: iw.y + (iw.len - maxCoil) + coilLen };
  }

  function createPtWire(x, y) {
    return { uid: nextUid('ptw'), x, y, len: 124, dippedIon: null, contaminatedBy: null, cleanTimer: 0 };
  }

  function createSplint(x, y) {
    return { uid: nextUid('splint'), x, y, len: 126, state: 'unlit', glowLife: 0, reignited: false, lastX: x, flickAccum: 0 };
  }

  function createElectrolysisUnit(x, y, opts) {
    const o = opts || {};
    const mode = o.mode || 'H2O';
    const style = o.style || (mode === 'H2O' ? 'hofmann' : 'beaker_cell');
    return {
      uid: nextUid('elec'), mode, style, x, y, w: 295, h: 220,
      isOn: !!o.isOn, voltage: o.voltage || (style === 'beaker_cell' ? 6 : 9),
      hasElectrolyte: o.hasElectrolyte !== undefined ? o.hasElectrolyte : true,
      diaphragm: o.diaphragm !== undefined ? !!o.diaphragm : false,
      h2ValveOpen: false, o2ValveOpen: false,
      h2Vol: o.h2Vol || 0, o2Vol: o.o2Vol || 0, cl2Vol: o.cl2Vol || 0,
      copperPlate: o.copperPlate || 0, cuso4Fade: 0,
      solutionPH: mode === 'CuSO4' ? 5.0 : 7.0,
      cathodePink: 0,
      javelStrength: 0,
      petalBleach: 0,
      hasPetal: mode === 'NaCl',
      cathodeBubbles: [], anodeBubbles: []
    };
  }

  function createLemonCell(x, y, opts) {
    const o = opts || {};
    const pair = o.pair || 'Zn-Cu';
    const mode = o.mode || 'lemon'; // 'lemon' | 'daniell'
    return {
      uid: nextUid('lemon'), x, y, pair, mode,
      connected: !!o.connected,
      saltBridgeIn: o.saltBridgeIn !== undefined ? !!o.saltBridgeIn : true,
      reversed: false,
      seriesCount: o.seriesCount || 1,
      voltage: o.connected ? (mode === 'daniell' ? 1.10 : pairVoltage(pair)) : 0,
      bubbles: []
    };
  }

  function pairVoltage(pair) {
    if (pair === 'Al-Cu') return 1.12;
    if (pair === 'Fe-Cu') return 0.58;
    return 0.95;
  }

  function createDish(x, y, opts) {
    const o = opts || {};
    return {
      uid: nextUid('dish'), x, y, w: 88, h: 28,
      liquidVol: o.liquidVol || 0,
      reagents: Object.assign({}, o.reagents || {}),
      fuelType: o.fuelType || null,
      isBurning: false, burnTimer: 0,
      hasHeatPad: o.hasHeatPad !== undefined ? !!o.hasHeatPad : true,
      temp: 25,
      stirEnergy: 0,
      sapoHeatTime: 0,
      sapoEmulsion: 0,
      waterEvap: 0,
      soapSeparated: false,
      nitroCotton: false,
      plainCotton: false,
      flashBurnTimer: 0,
      flareWarnTimer: 0
    };
  }

  function createInstrument(type, x, y, opts) {
    const o = opts || {};
    if (type === 'ph_meter') return { uid: nextUid('phm'), type, x, y, readingPH: null, readingTemp: 25, dirty: false, lastSampleUid: null, drift: 0, measuredSamples: {}, stockWarned: false };
    if (type === 'scale') return { uid: nextUid('scl'), type, x, y, w: 136, h: 48, rawGrams: 0, tareOffset: 0, grams: 0, m1: null, m2: null };
    if (type === 'conductivity') return { uid: nextUid('cond'), type, x, y, isLit: false, brightness: 0, isWet: false, stockWarned: false };
    if (type === 'magnet') return { uid: nextUid('mag'), type, x, y };
    return { uid: nextUid('inst'), type, x, y };
  }

  function createPaperStrip(paperType, x, y, opts) {
    const o = opts || {};
    return {
      uid: nextUid('paper'), paperType, x, y, w: 44, h: 13, angle: 0,
      baseColor: paperType === 'ph' ? '#e5c158' : '#8c74b8',
      isWet: !!o.isWet,
      bleached: 0, acidTint: 0, spots: []
    };
  }

  // -------------------- 10 NEW KNTT 2.5D APPARATUS FACTORIES --------------------

  function createBurette(x, y, opts) {
    const o = opts || {};
    const titrant = o.titrant || 'NaOH_01';
    const isKMnO4 = titrant === 'KMnO4_002' || titrant === 'KMnO4_aq';
    return {
      uid: nextUid('bur'), x, y, w: 120, h: 310,
      titrant,
      isKMnO4,
      color: isKMnO4 ? 'rgba(147, 51, 234, 0.88)' : 'rgba(224, 242, 254, 0.42)',
      maxMl: 25.0,
      readingMl: o.readingMl !== undefined ? o.readingMl : 0.0, // 0.00 top -> 25.00 bottom
      valveState: 'closed', // 'closed' | 'drop' | 'stream'
      dropAccum: 0,
      trueEquivMl: o.trueEquivMl !== undefined ? o.trueEquivMl : (isKMnO4 ? 10.0 : 10.0),
      trials: [],
      showLoupe: true
    };
  }

  function createSepFunnel(x, y, opts) {
    const o = opts || {};
    return {
      uid: nextUid('sepf'), x, y, w: 120, h: 280,
      lowerVol: o.lowerVol !== undefined ? o.lowerVol : 0, // aqueous layer (carrot juice)
      upperVol: o.upperVol !== undefined ? o.upperVol : 0, // organic layer (hexane)
      lowerRGBA: [249, 115, 22, 0.78],
      upperRGBA: [238, 246, 254, 0.34],
      stoppered: o.stoppered !== undefined ? !!o.stoppered : ((o.lowerVol || 0) > 0 || (o.upperVol || 0) > 0),
      valveOpen: false,
      shaken: false,
      vented: false,
      extracted: false,
      emulsion: 0,
      shakeAnim: 0,
      streamColor: null
    };
  }

  function createTripod(x, y, opts) {
    const o = opts || {};
    return { uid: nextUid('tripod'), x, y, w: 102, h: 96, gauzeGlow: 0 };
  }

  function createCalorimeter(x, y, opts) {
    const o = opts || {};
    return {
      uid: nextUid('calo'), x, y, w: 90, h: 108,
      liquidVol: o.liquidVol || 0,
      reagents: Object.assign({}, o.reagents || {}),
      solids: [],
      liquidRGBA: [226, 240, 252, 0.32],
      temp: o.temp !== undefined ? o.temp : 25.0,
      targetTemp: o.temp !== undefined ? o.temp : 25.0,
      initTemp: 25.0,
      peakTemp: 25.0,
      stirEnergy: 0,
      exothermicLogged: false,
      endothermicLogged: false
    };
  }

  function createStopwatch(x, y) {
    return { uid: nextUid('sw'), x, y, w: 104, h: 74, running: false, elapsed: 0, laps: [] };
  }

  function createButaneLighter(x, y) {
    return { uid: nextUid('blight'), x, y, w: 92, h: 36, isLit: false, flamePhase: 0, gasLevel: 0.85 };
  }

  function createUVLamp(x, y, opts) {
    const o = opts || {};
    return { uid: nextUid('uv'), x, y, w: 112, h: 48, uvOn: !!o.uvOn };
  }

  function createAccessory(type, x, y, opts) {
    const o = opts || {};
    const dims = {
      filter_paper: { w: 78, h: 24 },
      cobalt_glass: { w: 54, h: 66 },
      wash_bottle: { w: 52, h: 108 },
      ph_chart: { w: 158, h: 52 },
      thermometer: { w: 22, h: 132 },
      glass_funnel: { w: 46, h: 66 }
    }[type] || { w: 56, h: 56 };
    return Object.assign({}, o, {
      uid: nextUid(type), type, x, y, w: dims.w, h: dims.h,
      readingTemp: o.readingTemp !== undefined ? o.readingTemp : 25.0,
      oilSpots: o.oilSpots || 0,
      seatedOnRigUid: null, pourFlowAlpha: 0
    });
  }

  function createEthyleneRig(x, y, opts) {
    const o = opts || {};
    const initEth = o.ethanolInit !== undefined ? o.ethanolInit : 12.0;
    return {
      uid: nextUid('ethrig'),
      x, y, w: 470, h: 255,
      showKMnO4: !!o.showKMnO4,
      heaterOn: !!o.heaterOn,
      targetTemp: o.targetTemp !== undefined ? o.targetTemp : 170,
      temp: o.temp !== undefined ? o.temp : 25.0,
      gasFlowPct: o.gasFlowPct !== undefined ? o.gasFlowPct : 65,
      gasFlowOn: o.gasFlowOn !== undefined ? o.gasFlowOn : true,
      naohWash: o.naohWash !== undefined ? o.naohWash : true,
      destination: o.destination || 'br2', // 'br2' | 'kmno4' | 'burn'
      nozzleAttached: !!o.nozzleAttached,
      nozzleLit: false,
      flamePhase: 0,
      ethanolInit: initEth,
      ethanolLeft: initEth,
      gasGenerated: 0,
      airPurged: 0, // 0..100 %
      br2Remaining: 1.0, // 1.0 -> 0.0
      br2Reacted: 0,
      kmno4Remaining: 1.0, // 1.0 -> 0.0
      mno2Amount: 0,
      carbonDarkness: 0,
      flaskBubbles: [],
      washBubbles: [],
      testBubbles: [],
      snapshots: []
    };
  }

  function createAcetyleneRig(x, y, opts) {
    const o = opts || {};
    const standX = x - 196;
    const standY = y;
    const armLen = 82;
    const jackH = o.jackH !== undefined ? clamp(o.jackH, 24, 88) : 48;
    const jackY = y - 7;
    const jackTopY = jackY - jackH; // y - 55
    const flaskX = standX + armLen; // x - 114
    const flaskY = jackTopY; // bottom of spherical bulb rests flush on jack pad
    const washX = x + 28;
    const washY = y;
    const naohLvl = o.naohLevel !== undefined ? clamp(o.naohLevel, 0, 0.85) : (o.naohWash === false ? 0 : 0.0);
    return {
      uid: nextUid('acrig'),
      x, y, w: 520, h: 335,
      // 1. Tall Retort Stand + 2 Independently Adjustable Iron Clamps (up/down + short/long)
      standX, standY, rodH: 318,
      upperClampY: flaskY - 201, // y - 256
      upperArmLen: armLen,
      lowerClampY: flaskY - 110, // y - 165
      lowerArmLen: armLen,
      // 2. Adjustable Scissor Lab Jack (nâng lên hạ xuống + di chuyển ngang)
      jackX: flaskX, jackY, jackH, jackKnobAngle: 0,
      // 3. Detachable Round-Bottom Side-Arm Flask (Wurtz flask)
      flaskX, flaskY, flaskR: 46,
      flaskOnLowerClamp: true,
      flaskOnJack: true,
      cac2Left: o.cac2Left !== undefined ? clamp(o.cac2Left, 0, 1) : 1.0,
      flaskLiquid: o.flaskLiquid !== undefined ? clamp(o.flaskLiquid, 0, 0.65) : 0.05,
      milkiness: o.milkiness !== undefined ? clamp(o.milkiness, 0, 0.88) : 0.0,
      reactionActivity: 0,
      gasGenerated: 0,
      // 4. Detachable Pear-Shaped Separatory / Dropping Funnel (Phễu chiết H2O)
      sepX: flaskX,
      sepY: flaskY - 179, // stopcock center (y - 234)
      sepOnUpperClamp: true,
      sepInFlask: true,
      waterLevel: o.waterLevel !== undefined ? clamp(o.waterLevel, 0, 1) : 0.18,
      topStopperOpen: !!o.topStopperOpen,
      topStopperX: o.topStopperOpen ? (flaskX + 34) : flaskX,
      topStopperY: o.topStopperOpen ? (flaskY - 179 - 82) : (flaskY - 179 - 77),
      valveMode: o.valveMode !== undefined ? clamp(o.valveMode, 0, 2) : 0, // 0 closed, 1 slow, 2 fast
      dropTimer: 0,
      fallingDrops: [],
      // 5. Detachable Wide Cylindrical NaOH Gas Washing Bottle + Removable 2-Hole Stopper
      washX, washY, washW: 78, washH: 124,
      naohLevel: naohLvl,
      naohWash: naohLvl > 0.08,
      washStopperSeated: o.washStopperSeated !== undefined ? !!o.washStopperSeated : true,
      washStopperX: washX,
      washStopperY: washY - 124,
      // 6. Interactive Gas Delivery Tubing Assembly (Sleeve #1, Sleeve #2, Draggable Right Leg)
      sleeve1Connected: true,
      sleeve1X: flaskX + 86,
      sleeve1Y: flaskY - 119,
      sleeve2Connected: true,
      sleeve2X: washX + 57,
      sleeve2Y: washY - 182,
      outletX: o.outletX !== undefined ? o.outletX : (x + 178),
      outletY: o.outletY !== undefined ? o.outletY : (y - 8),
      targetVesselUid: o.targetVesselUid || null,
      targetOffsetY: o.targetOffsetY !== undefined ? o.targetOffsetY : -8,
      // Gas flow state (live visual feedback)
      gasToWash: false,
      gasToOutlet: false,
      showLabels: o.showLabels !== undefined ? !!o.showLabels : true,
      flaskBubbles: [],
      washBubbles: []
    };
  }

  // =========================================================================
  // LIQUID / SOLID HELPERS & COMPLETE REACTION MATRIX
  // =========================================================================

  function isLiquidContainer(v) {
    return v && (v.kind === 'tube' || v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder');
  }

  function getTubeLiquidHeight(v) {
    const frac = v.kind === 'beaker' || v.kind === 'erlenmeyer' ? 0.80 : (v.kind === 'grad_cylinder' ? 0.86 : 0.84);
    return v.bounds.h * frac * clamp(v.liquidVol / 100, 0, 1);
  }
  function getTubeSurfaceY(v) { return v.y - getTubeLiquidHeight(v); }

  function getTubeAngle(v) {
    if (v.kind === 'tube') {
      if (v.clampedBy) return v.tilt || 0;
      if (v.ironStandUid) {
        const st = state.ironStands.find((s) => s.uid === v.ironStandUid);
        if (st) return st.clampAngle || 0;
      }
      if (v.inBeakerUid) return v.beakerSlot === 0 ? -0.11 : 0.11;
      return v.pourTilt || 0;
    }
    return v.pourTilt || 0;
  }

  function getVesselPivot(v) {
    if (v.kind !== 'tube') {
      if (Math.abs(v.pourTilt || 0) > 0.01) return { px: v.x, py: v.y - v.bounds.h * 0.78, dTop: v.bounds.h * 0.22, dBot: v.bounds.h * 0.78 };
      return { px: v.x, py: v.y - v.bounds.h * 0.5, dTop: v.bounds.h * 0.5, dBot: v.bounds.h * 0.5 };
    }
    if (v.clampedBy) return { px: v.heldX, py: v.heldY, dTop: v.bounds.h / 3, dBot: v.bounds.h * (2 / 3) };
    if (v.ironStandUid) {
      const st = state.ironStands.find((s) => s.uid === v.ironStandUid);
      if (st) return { px: st.x + st.armLength, py: st.clampY, dTop: v.bounds.h / 3, dBot: v.bounds.h * (2 / 3) };
    }
    if (v.inBeakerUid) return { px: v.x, py: v.y, dTop: v.bounds.h, dBot: 0 };
    if (Math.abs(v.pourTilt || 0) > 0.01) return { px: v.x, py: v.y - v.bounds.h * 0.72, dTop: v.bounds.h * 0.28, dBot: v.bounds.h * 0.72 };
    return { px: v.x, py: v.y, dTop: v.bounds.h, dBot: 0 };
  }

  function getBottlePourGeom(b) {
    const tilt = b.pourTilt || 0;
    const side = b.pourSide || (tilt >= 0 ? 1 : -1);
    const pivX = b.x;
    const pivY = b.y - b.h + 22;
    const cos = Math.cos(tilt), sin = Math.sin(tilt);
    const toWorld = (lx, ly) => ({ x: pivX + lx * cos - ly * sin, y: pivY + lx * sin + ly * cos });
    const toLocal = (wx, wy) => {
      const dx = wx - pivX, dy = wy - pivY;
      return { lx: dx * cos + dy * sin, ly: -dx * sin + dy * cos };
    };
    const lip = toWorld(side * 9.5, -9);
    const bot = toWorld(0, b.h - 22);
    const mouth = toWorld(0, -8);
    return { pivX, pivY, tilt, side, cos, sin, lipX: lip.x, lipY: lip.y, botX: bot.x, botY: bot.y, mouthX: mouth.x, mouthY: mouth.y, toWorld, toLocal };
  }

  function getBeakerPourGeom(v) {
    const w = v.bounds.w, h = v.bounds.h, hw = w * 0.5;
    const tilt = v.pourTilt || 0;
    const side = v.pourSide || (tilt >= 0 ? 1 : -1);
    const isErlen = v.kind === 'erlenmeyer';
    const pivX = isErlen ? (v.x + side * 12) : (v.x + side * (hw - 7));
    const pivY = v.y - h + (isErlen ? 8 : 9);
    const cos = Math.cos(tilt), sin = Math.sin(tilt);
    const toWorld = (lx, ly) => ({ x: pivX + lx * cos - ly * sin, y: pivY + lx * sin + ly * cos });
    const toLocal = (wx, wy) => {
      const dx = wx - pivX, dy = wy - pivY;
      return { lx: dx * cos + dy * sin, ly: -dx * sin + dy * cos };
    };
    const lip = toWorld(side * (isErlen ? 4.5 : 7.5), -5.5);
    const localBotX = v.x - pivX;
    const localBotY = v.y - pivY;
    const bot = toWorld(localBotX, localBotY);
    return { pivX, pivY, tilt, side, cos, sin, lipX: lip.x, lipY: lip.y, botX: bot.x, botY: bot.y, localBotX, localBotY, toWorld, toLocal };
  }

  function getVesselMouthPos(v) {
    if (v.kind !== 'tube') {
      const ang = v.pourTilt || 0;
      if (Math.abs(ang) > 0.005) {
        const g = getBeakerPourGeom(v);
        return { x: g.lipX, y: g.lipY, angle: ang };
      }
      return { x: v.x, y: v.y - v.bounds.h, angle: 0 };
    }
    const ang = getTubeAngle(v);
    const { px, py, dTop } = getVesselPivot(v);
    return { x: px + Math.sin(ang) * dTop, y: py - Math.cos(ang) * dTop, angle: ang };
  }

  function getVesselBottomPos(v) {
    if (v.kind !== 'tube') return { x: v.x, y: v.y };
    const ang = getTubeAngle(v);
    const { px, py, dBot } = getVesselPivot(v);
    return { x: px - Math.sin(ang) * dBot, y: py + Math.cos(ang) * dBot };
  }

  function parseColorRGBA(str) {
    if (!str) return [226, 240, 252, 0.34];
    const m = /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i.exec(str);
    if (m) return [parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]), m[4] !== undefined ? parseFloat(m[4]) : 1];
    if (str.startsWith('#') && str.length === 7) return [parseInt(str.slice(1, 3), 16), parseInt(str.slice(3, 5), 16), parseInt(str.slice(5, 7), 16), 0.9];
    return [226, 240, 252, 0.34];
  }

  function sumStrongAcid(r) {
    return (r.HCl || 0) + (r.HCl_05 || 0) * 0.75 + (r.HCl_01 || 0) * 0.45 + (r.HCl_conc || 0) * 2.2
      + (r.H2SO4 || 0) * 1.4 + (r.H2SO4_10 || 0) * 1.2 + (r.H2SO4_20 || 0) * 1.5 + (r.H2SO4_70 || 0) * 2.0 + (r.H2SO4_conc || 0) * 2.5
      + (r.HNO3 || 0) + (r.HNO3_conc || 0) * 2.0;
  }
  function sumStrongBase(r) {
    return (r.NaOH || 0) + (r.NaOH_01 || 0) * 0.45 + (r.NaOH_30 || 0) * 1.8 + (r.NaOH_40 || 0) * 2.2
      + (r.CaOH2 || 0) * 0.9 + (r.BaOH2 || 0) * 1.0;
  }
  function sumNaOH(r) {
    return (r.NaOH || 0) + (r.NaOH_01 || 0) + (r.NaOH_30 || 0) * 1.6 + (r.NaOH_40 || 0) * 2.0;
  }
  function sumH2SO4Dilute(r) {
    return (r.H2SO4 || 0) + (r.H2SO4_10 || 0) + (r.H2SO4_20 || 0);
  }
  function sumEthanol(r) {
    return (r.Ethanol || 0) + (r.Ethanol_90 || 0) + (r.Ethanol_abs || 0);
  }

  function universalPHColor(pH) {
    // Smooth 14-point universal indicator gradient (pH 1..14)
    const stops = [
      [1, 220, 38, 38], [2, 234, 65, 36], [3, 249, 115, 22], [4, 245, 158, 11],
      [5, 234, 179, 8], [6, 163, 204, 24], [7, 74, 175, 48], [8, 20, 184, 166],
      [9, 13, 148, 136], [10, 37, 99, 235], [11, 59, 68, 212], [12, 79, 50, 198],
      [13, 109, 40, 217], [14, 88, 28, 135]
    ];
    const p = clamp(pH, 1, 14);
    for (let i = 0; i < stops.length - 1; i++) {
      if (p >= stops[i][0] && p <= stops[i + 1][0]) {
        const t = (p - stops[i][0]) / (stops[i + 1][0] - stops[i][0]);
        const rr = Math.round(lerp(stops[i][1], stops[i + 1][1], t));
        const gg = Math.round(lerp(stops[i][2], stops[i + 1][2], t));
        const bb = Math.round(lerp(stops[i][3], stops[i + 1][3], t));
        return `rgb(${rr},${gg},${bb})`;
      }
    }
    return '#4aaf30';
  }

  function anthocyaninColor(pH) {
    // Continuous natural indicator color: pH 2 crimson -> 4 magenta -> 7 cobalt blue -> 9 teal -> 12 yellow-green
    const stops = [
      [2.0, 225, 29, 72], [3.5, 192, 38, 211], [6.5, 59, 130, 246],
      [8.5, 13, 148, 136], [10.0, 16, 185, 129], [12.0, 132, 204, 22]
    ];
    const p = clamp(pH, 2.0, 12.0);
    for (let i = 0; i < stops.length - 1; i++) {
      if (p >= stops[i][0] && p <= stops[i + 1][0]) {
        const t = (p - stops[i][0]) / (stops[i + 1][0] - stops[i][0]);
        return [lerp(stops[i][1], stops[i + 1][1], t), lerp(stops[i][2], stops[i + 1][2], t), lerp(stops[i][3], stops[i + 1][3], t), 0.78];
      }
    }
    return [59, 130, 246, 0.74];
  }

  function estimateTubePH(v) {
    const r = v.reagents;
    const strongAcid = sumStrongAcid(r);
    const weakAcid = (r.CH3COOH || 0) + (r.LemonJuice || 0) + (r.SodaWater || 0) * 0.5;
    const strongBase = sumStrongBase(r);
    const weakBase = (r.NH3 || 0) + (r.Methylamine || 0) + (r.Na2CO3_aq || 0) * 0.7 + (r.BakingSoda_aq || 0) * 0.5 + (r.DishSoap || 0) * 0.6 + (r.CH3COONa_aq || 0) * 0.35 + (v.nahco3Added ? 1.2 : 0);
    // Check single pure sample first when no strong reagent added
    const activeKeys = Object.keys(r).filter((k) => r[k] > 0.25 && k !== 'RedCabbage' && k !== 'Phenolphthalein' && k !== 'MethylOrange');
    if (activeKeys.length === 1) {
      const c = NS.CHEMICALS && NS.CHEMICALS[activeKeys[0]];
      if (c && c.pH !== undefined) return c.pH;
    }
    if (strongBase > strongAcid + 0.35) return 13.0;
    if (strongAcid > strongBase + (v.nahco3Added ? 1.5 : 0.35)) return 1.2;
    if (strongBase > 0.2 && strongAcid > 0.2 && Math.abs(strongBase - strongAcid) <= 0.35) return 7.0;
    if (weakBase > weakAcid + 0.2) {
      if ((r.DishSoap || 0) > 0.4) return 9.6;
      if ((r.BakingSoda_aq || 0) > 0.4) return 8.4;
      return 9.6;
    }
    if (weakAcid > weakBase + 0.2) {
      if ((r.LemonJuice || 0) > 0.4) return 2.4;
      if ((r.SodaWater || 0) > 0.4) return 3.5;
      return 2.7;
    }
    for (const cid of activeKeys) {
      if (NS.CHEMICALS && NS.CHEMICALS[cid] && NS.CHEMICALS[cid].pH !== undefined) return NS.CHEMICALS[cid].pH;
    }
    return 7.0;
  }

  function addSolidToVessel(v, chemId, mass) {
    const chem = NS.CHEMICALS && NS.CHEMICALS[chemId];
    if (!chem) return;
    if (chemId === 'BoilingChips') {
      v.boilingChips = true;
      logReaction('boiling_chips_added', 'Đã thả đá bọt vào dụng cụ giúp chất lỏng sôi êm, tránh sôi giật cục!', 'Added boiling chips to promote smooth, bump-free boiling!', 'Đá bọt: chống sôi giật');
    }
    if (chemId === 'NaOH_cotton') {
      v.naohCotton = true;
      logReaction('naoh_cotton_placed', 'Đã đặt nút bông tẩm dung dịch NaOH ở miệng ống hấp thụ khí độc (Cl₂ / SO₂)!', 'Placed NaOH-soaked cotton plug at the mouth to absorb toxic gas!', 'Bông tẩm NaOH: hấp thụ khí độc');
      return;
    }
    const isTube = v.kind === 'tube';
    const isLarge = v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder';
    const spreadX = isTube ? (Math.random() - 0.5) * (v.bounds.w - 11) : (isLarge ? (Math.random() - 0.5) * (v.bounds.w - 22) : (Math.random() - 0.5) * 32);
    const baseR = chem.solidForm === 'powder' ? 2.6 : (chem.solidForm === 'ribbon' ? 4.4 : ((chem.solidForm === 'nail' || chem.solidForm === 'nail_cu' || chem.solidForm === 'nail_zn') ? 4.8 : (chem.solidForm === 'tablet' && isLarge ? 7.2 : 3.6)));
    const yPos = (isTube || isLarge) ? (v.y - 5 - Math.random() * 5 - Math.min(isLarge ? 10 : 18, v.solids.length * (isLarge ? 0.6 : 1.4))) : (v.y - 5);
    v.solids.push({
      uid: nextUid('sol'), chemId, form: chem.solidForm || 'granules',
      color: chem.color || '#94a3b8', coatingColor: null, coatingProgress: 0,
      mass: mass || 1.0, maxMass: mass || 1.0, radius: baseR, rx: spreadX, y: yPos,
      seed: Math.random() * 1000,
      dissolveProgress: 0
    });

    // If NaHCO3 solid is added to acidic solution -> marks neutralization progress!
    if (chemId === 'NaHCO3' && sumStrongAcid(v.reagents) > 0.3) {
      v.nahco3Added = true;
      // Reduce excess acid as NaHCO3 neutralizes it!
      ['HCl', 'HCl_05', 'HCl_01', 'H2SO4', 'H2SO4_10', 'H2SO4_20', 'H2SO4_70', 'H2SO4_conc'].forEach((ak) => {
        if (v.reagents[ak]) v.reagents[ak] = Math.max(0, v.reagents[ak] - 1.6);
      });
      logReaction('acid_neutralized_nahco3', 'Rắc bột NaHCO₃ sủi bọt khí CO₂ trung hòa hoàn toàn acid dư trước khi thử Cu(OH)₂!', 'NaHCO₃ fizzes CO₂ while neutralizing excess acid prior to the Cu(OH)₂ test!', 'NaHCO₃ + H⁺ → Na⁺ + H₂O + CO₂↑');
    }
  }

  function addLiquidToVessel(v, chemId, vol, units) {
    if (v.cracked) return;
    const addV = vol || 4.95;
    const addU = units !== undefined ? units : 3.6;

    if (chemId === 'Phenolphthalein') {
      v.hasPhenolphthalein = true;
      v.liquidVol = clamp(v.liquidVol + addV * 0.45, 0, 96);
      evaluateInstantLiquidReactions(v, chemId);
      return;
    }
    if (chemId === 'MethylOrange') {
      v.reagents.MethylOrange = (v.reagents.MethylOrange || 0) + 1.0;
      v.liquidVol = clamp(v.liquidVol + addV * 0.4, 0, 96);
      evaluateInstantLiquidReactions(v, chemId);
      return;
    }

    const prevVol = v.liquidVol;
    v.liquidVol = clamp(v.liquidVol + addV, 0, 96);
    v.reagents[chemId] = (v.reagents[chemId] || 0) + addU;

    // Phenol_aq starts visibly milky/turbid! (#072)
    if (chemId === 'Phenol_aq' && sumNaOH(v.reagents) < 0.4 && (v.reagents.Na2CO3_aq || 0) < 0.4) {
      v.milkiness = Math.max(v.milkiness, 0.44);
    }

    const chem = NS.CHEMICALS && NS.CHEMICALS[chemId];
    const col = parseColorRGBA(chem ? chem.color : 'rgba(226,240,252,0.34)');
    const mixW = clamp(addV / Math.max(addV, prevVol + addV), 0.14, 1);
    for (let i = 0; i < 4; i++) v.liquidRGBA[i] = lerp(v.liquidRGBA[i], col[i], mixW);

    evaluateInstantLiquidReactions(v, chemId);
  }

  function evaluateInstantLiquidReactions(v, lastAddedChemId) {
    if (!isLiquidContainer(v)) return;
    const r = v.reagents;

    const naohAmt = sumNaOH(r);
    const h2so4Dil = sumH2SO4Dilute(r);
    const baseAmt = naohAmt + (r.CaOH2 || 0) * 0.85 + (r.BaOH2 || 0) * 0.9 + (r.Methylamine || 0) * 0.7 + (r.NH3 || 0) * 0.5;
    const acidAmt = (r.HCl || 0) + (r.HCl_05 || 0) * 0.75 + (r.HCl_01 || 0) * 0.45 + (r.HCl_conc || 0) * 1.6 + h2so4Dil * 1.2 + (r.H2SO4_70 || 0) * 1.6 + (r.H2SO4_conc || 0) * 2.0 + (r.HNO3 || 0) + (r.CH3COOH || 0) * 0.7;

    // 1. Neutralization & Exothermic Enthalpy check (proportional ΔT!)
    if (naohAmt >= 0.8 && ((r.HCl || 0) >= 0.8 || (r.HCl_01 || 0) >= 0.8 || (r.HCl_05 || 0) >= 0.8)) {
      const limiting = Math.min(naohAmt, (r.HCl || 0) + (r.HCl_01 || 0) * 0.5 + (r.HCl_05 || 0) * 0.75);
      const targetT = clamp(25.0 + limiting * 1.65, 26.2, 34.5);
      v.temp = Math.max(v.temp, lerp(v.temp, targetT, 0.55));
      if (!v.exothermicLogged && v.temp >= 27.0) {
        v.exothermicLogged = true;
        logReaction('neutral_exothermic', `Phản ứng trung hòa HCl + NaOH tỏa nhiệt (ΔrH° = −57,3 kJ/mol) làm nhiệt độ tăng lên ~${v.temp.toFixed(1)}°C.`, `Neutralization HCl + NaOH releases heat (ΔrH° = −57.3 kJ/mol), warming solution to ~${v.temp.toFixed(1)}°C.`, 'HCl + NaOH → NaCl + H₂O (ΔrH° = −57,3 kJ/mol)');
      }
    }

    // Phenolphthalein color (smooth per-drop neutralization & lower 25°C CH3COONa pink!)
    if (v.hasPhenolphthalein) {
      if (baseAmt > 0.25) {
        if (acidAmt <= 0.05) {
          v.pinkIntensity = clamp(baseAmt / 2.2, 0.45, 1.0);
          logReaction('naoh_pp_pink', 'Dung dịch kiềm làm chỉ thị Phenolphthalein chuyển màu hồng cánh sen rực rỡ.', 'Alkaline solution turns Phenolphthalein vivid magenta-pink.', 'OH⁻ + Phenolphthalein → Màu hồng cánh sen');
        } else {
          const ratio = acidAmt / Math.max(0.5, baseAmt);
          v.pinkIntensity = clamp(1 - ratio, 0, 1);
          if (ratio >= 0.96) {
            v.pinkIntensity = 0;
            logReaction('naoh_hcl_neutral', 'Phản ứng trung hòa đạt điểm tương đương: màu hồng nhạt dần từng giọt rồi biến mất hoàn toàn!', 'Neutralization reached equivalence: pink faded drop-by-drop to colorless!', 'NaOH + HCl → NaCl + H₂O');
            if (ratio > 1.25) {
              logReaction('naoh_hcl_excess', 'Lưu ý: Đã nhỏ dư acid HCl (pH < 7) — thử lại bằng quỳ tím sẽ hóa đỏ.', 'Note: Excess HCl added (pH < 7) — litmus paper now turns red.', 'Dư H⁺ → pH < 7');
            }
          }
        }
      } else if ((r.CH3COONa_aq || 0) > 0.3) {
        if ((r.CH3COOH || 0) > 0.4) {
          v.pinkIntensity = 0;
          logReaction('ch3coona_equil_conc', 'Thêm CH₃COOH làm cân bằng thủy phân chuyển nghịch, màu hồng biến mất hoàn toàn.', 'Adding CH₃COOH drives hydrolysis backward, fading the pink color.', 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻');
        } else {
          // Realistic 25°C CH3COONa 0.5M (pH ~8.9): very faint pink (~0.12), clear at 0°C (~0.02), vivid at 72°C (~0.76)
          const extraSalt = (v.dissolvedCH3COONa || 0) * 0.45;
          const baseP = v.temp <= 25 ? lerp(0.02, 0.12, clamp(v.temp / 25, 0, 1)) : lerp(0.12, 0.76, clamp((v.temp - 25) / 47, 0, 1));
          v.pinkIntensity = clamp(baseP + extraSalt, 0.02, 0.94);
        }
      } else {
        v.pinkIntensity = 0;
      }
    }

    // Methyl Orange indicator
    if ((r.MethylOrange || 0) > 0.2 && v.liquidVol > 3) {
      const pH = estimateTubePH(v);
      if (pH < 3.1) v.liquidRGBA = [220, 38, 38, 0.78];
      else if (pH < 4.4) v.liquidRGBA = [249, 115, 22, 0.74];
      else v.liquidRGBA = [250, 204, 21, 0.72];
    }

    // 2. Natural Indicator (Continuous anthocyanin pH 2–12 color scale! #052)
    if ((r.RedCabbage || 0) > 0.25 && v.liquidVol > 4) {
      const pH = estimateTubePH(v);
      v.liquidRGBA = anthocyaninColor(pH);
      if (pH < 5.5) {
        logReaction('natural_ind_color', `Chỉ thị tự nhiên (pH ≈ ${pH.toFixed(1)}) chuyển màu đỏ hồng / hồng tím trong môi trường acid.`, `Natural indicator (pH ~${pH.toFixed(1)}) turns crimson/magenta in acid.`, `Anthocyanin (pH ${pH.toFixed(1)}) → Hồng tím`);
      } else if (pH > 7.8) {
        logReaction('natural_ind_color', `Chỉ thị tự nhiên (pH ≈ ${pH.toFixed(1)}) chuyển xanh cổ vịt / xanh lục vàng trong môi trường base.`, `Natural indicator (pH ~${pH.toFixed(1)}) turns teal/emerald in base.`, `Anthocyanin (pH ${pH.toFixed(1)}) → Xanh ngọc/lục`);
      } else {
        logReaction('natural_ind_neutral', `Chỉ thị hoa đậu biếc giữ màu xanh lam cobalt trong môi trường trung tính (pH ≈ ${pH.toFixed(1)}).`, `Butterfly pea stays cobalt blue in neutral solution (pH ~${pH.toFixed(1)}).`, `Anthocyanin (pH 7) → Xanh lam`);
      }
    }

    // 3. Carbonates + Acid (aqueous Na2CO3 + HNO3 / HCl / CH3COOH with reverse-order delay! #036)
    if ((r.Na2CO3_aq || 0) >= 0.7 && acidAmt >= 0.5) {
      const addingAcidToExcessCarbonate = (lastAddedChemId === 'HNO3' || lastAddedChemId === 'HCl' || lastAddedChemId === 'CH3COOH')
        && (r.Na2CO3_aq > acidAmt * 1.15) && !v.hco3StageDone;
      if (addingAcidToExcessCarbonate) {
        // Stage 1: H+ + CO3(2-) -> HCO3- (no bubbles yet!)
        v.hco3StageDone = true;
        logReaction('carbonate_reverse_delay', 'Nhỏ từ từ acid vào dư Na₂CO₃: giai đoạn đầu tạo NaHCO₃ nên CHƯA sủi bọt khí; nhỏ tiếp vượt tỉ lệ 1:1 mới sủi bọt CO₂!', 'Adding acid slowly into excess Na₂CO₃ forms NaHCO₃ first (no bubbles yet) until 1:1 ratio is passed!', 'H⁺ + CO₃²⁻ → HCO₃⁻ (chưa có khí)');
      } else {
        const react = Math.min(r.Na2CO3_aq, acidAmt);
        r.Na2CO3_aq = Math.max(0, r.Na2CO3_aq - react * 0.55);
        v.co2Stream = 1.0;
        for (let k = 0; k < 8; k++) {
          v.bubbles.push({ rx: (Math.random() - 0.5) * 14, y: v.y - 8 - Math.random() * 14, r: 1.1 + Math.random() * 1.2, vy: -(38 + Math.random() * 26), age: 0, phase: Math.random() * 6 });
        }
        logReaction('carbonate_acid_aq', 'Dung dịch Na₂CO₃ tác dụng với acid giải phóng nhiều bọt khí CO₂ không màu.', 'Aqueous Na₂CO₃ reacts with acid evolving vigorous colorless CO₂ bubbles.', 'Na₂CO₃ + 2H⁺ → 2Na⁺ + H₂O + CO₂↑');
      }
    }

    // 4. CuSO4 + NaOH / Methylamine / NH3 -> Cu(OH)2↓ & 2-step Complexes! (#089, #090, #108)
    if ((r.CuSO4 || 0) >= 0.6 && (naohAmt >= 0.6 || (r.Methylamine || 0) >= 0.6 || (r.NH3 || 0) >= 0.6)) {
      if ((r.NH3 || 0) >= 2.2 || (r.Methylamine || 0) >= 2.4) {
        v.precipitate = null;
        v.liquidRGBA = [24, 58, 212, 0.86];
        if ((r.NH3 || 0) >= 2.2) {
          v.hasSchweizerInSitu = true;
          logReaction('cu_nh3_complex', 'Kết tủa Cu(OH)₂ tan hoàn toàn trong NH₃ dư tạo phức chất [Cu(NH₃)₄(H₂O)₂]²⁺ màu xanh lam thẫm (nước Schweizer)!', 'Cu(OH)₂ dissolves completely in excess NH₃ to form deep royal-blue [Cu(NH₃)₄]²⁺ (Schweizer reagent)!', 'Cu(OH)₂ + 4NH₃ → [Cu(NH₃)₄](OH)₂');
        } else {
          logReaction('cu_amine_complex', 'Kết tủa Cu(OH)₂ tan trong methylamine dư tạo dung dịch phức [Cu(CH₃NH₂)₄](OH)₂ màu xanh lam thẫm!', 'Cu(OH)₂ dissolves in excess methylamine yielding a deep royal-blue complex!', 'Cu(OH)₂ + 4CH₃NH₂ → [Cu(CH₃NH₂)₄](OH)₂');
        }
      } else if (!v.precipitate || v.precipitate.type === 'CuOH2') {
        // Check if excess strong acid prevented Cu(OH)2 precipitation (#085, #087)
        if (sumStrongAcid(r) > naohAmt + 0.6) {
          v.precipitate = null;
          v.liquidRGBA = [88, 178, 238, 0.52];
          logReaction('acid_dissolves_cuoh2_warn', '⚠️ Chưa trung hòa hết acid (hoặc thiếu dư NaOH): Cu(OH)₂ bị hòa tan trong H⁺, cần thêm NaHCO₃ đến ngừng sủi khí rồi dư NaOH!', '⚠️ Excess acid still present: Cu(OH)₂ dissolves in H⁺! Neutralize with NaHCO₃ until fizz stops, then add excess NaOH.', 'Cu(OH)₂ + 2H⁺ → Cu²⁺ + 2H₂O');
        } else {
          v.precipitate = {
            type: 'CuOH2', color: '#1da1e8',
            amount: clamp((v.precipitate ? v.precipitate.amount : 0) + 0.52, 0, 1),
            cloud: 1, swirl: 1.0, createdAt: (v.precipitate && v.precipitate.createdAt) || state.time,
            gelatinous: true
          };
          logReaction('ppt_cuoh2', 'Xuất hiện kết tủa keo màu xanh lam Copper(II) hydroxide Cu(OH)₂.', 'Gelatinous sky-blue Cu(OH)₂ precipitate formed.', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄');
        }
      }
    }

    // 5. Polyalcohol / Glucose / Fructose / Saccharose / Glycerol + Cu(OH)2 -> Smooth dissolve to sapphire blue! (#071, #082, #084)
    if (v.precipitate && v.precipitate.type === 'CuOH2' && ((r.Glycerol || 0) >= 0.7 || (r.Glucose || 0) >= 0.7 || (r.Fructose || 0) >= 0.7 || (r.Saccharose || 0) >= 0.7)) {
      v.cuohDissolving = true;
    }

    // 6. Biuret Test: EggWhite + Cu(OH)2 (alkaline NaOH + CuSO4) -> Vivid Purple (#9333ea)! (#092)
    if ((r.EggWhite || 0) >= 0.8 && (r.CuSO4 || 0) >= 0.4 && naohAmt >= 0.8) {
      v.precipitate = null;
      v.biuretTarget = true;
      v.liquidRGBA = [147, 51, 234, 0.84];
      logReaction('biuret_purple', 'Phản ứng màu Biuret: Lòng trắng trứng (≥ 2 liên kết peptide) hòa tan Cu(OH)₂ trong kiềm tạo dung dịch phức màu tím đặc trưng!', 'Biuret reaction: Egg white protein with alkaline Cu(OH)₂ yields a vivid violet-purple complex!', 'Protein + Cu(OH)₂ (OH⁻) → Phức màu tím Biuret');
    }

    // 7. CuSO4 + HCl_conc -> Smooth [CuCl4]2- interpolation & REVERSIBLE dilution with H2O! (#108)
    if ((r.CuSO4 || 0) >= 0.6 && (r.HCl_conc || 0) >= 0.6) {
      const clRatio = (r.HCl_conc || 0) / Math.max(0.8, (r.CuSO4 || 0) + (r.H2O || 0) * 0.9);
      if (clRatio < 0.55) {
        // Diluted back with water -> Le Chatelier shift back to sky blue!
        v.liquidRGBA = [34, 152, 232, 0.72];
        if (lastAddedChemId === 'H2O' && v.hadCuCl4) {
          logReaction('cu_cl_reverse', 'Pha loãng bằng nước cất H₂O: cân bằng chuyển dịch ngược về phức [Cu(H₂O)₆]²⁺ màu xanh lam ban đầu (nguyên lí Le Chatelier)!', 'Diluting with distilled water reverses equilibrium back to sky-blue [Cu(H₂O)₆]²⁺ (Le Chatelier)!', '[CuCl₄]²⁻ + 6H₂O ⇌ [Cu(H₂O)₆]²⁺ (xanh lam) + 4Cl⁻');
        }
      } else if (clRatio < 1.25) {
        // Intermediate sea-green / teal (#0d9488 -> #10b981)
        const t = (clRatio - 0.55) / 0.70;
        v.liquidRGBA = [lerp(24, 16, t), lerp(150, 185, t), lerp(215, 129, t), 0.76];
        v.hadCuCl4 = true;
      } else {
        // Excess conc. HCl -> yellow-green / lime-chartreuse (#a3b82b)!
        const t = clamp((clRatio - 1.25) / 1.1, 0, 1);
        v.liquidRGBA = [lerp(16, 163, t), lerp(185, 184, t), lerp(129, 43, t), 0.80];
        v.hadCuCl4 = true;
        logReaction('cu_cl_complex', 'Thêm dư HCl đặc: dung dịch chuyển mượt xanh lam → xanh lục biển → xanh lục ánh vàng [CuCl₄]²⁻ (pha loãng nước cất sẽ hồi xanh lam)!', 'Excess conc. HCl shifts sky-blue → teal → chartreuse yellow-green [CuCl₄]²⁻ (reversible with H₂O)!', '[Cu(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CuCl₄]²⁻ (xanh lục vàng) + 6H₂O');
      }
    }

    // 8. FeCl3 + NaOH / Methylamine -> Rust-brown Fe(OH)3↓; FeSO4 + NaOH -> Pale green-white Fe(OH)2↓ oxidizing to brown (#107)
    if ((r.FeCl3 || 0) >= 0.8 && (naohAmt >= 0.8 || (r.Methylamine || 0) >= 0.8)) {
      v.precipitate = {
        type: 'FeOH3', color: '#9a3412',
        amount: clamp((v.precipitate ? v.precipitate.amount : 0) + 0.55, 0, 1),
        cloud: 1, swirl: 1.0, createdAt: (v.precipitate && v.precipitate.createdAt) || state.time,
        gelatinous: true
      };
      logReaction('ppt_feoh3', 'Xuất hiện kết tủa keo màu nâu đỏ gỉ sắt Iron(III) hydroxide Fe(OH)₃.', 'Rust-brown gelatinous Iron(III) hydroxide Fe(OH)₃ precipitate formed.', 'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ (nâu đỏ)');
    }
    if ((r.FeSO4 || 0) >= 0.8 && naohAmt >= 0.8 && !(r.H2SO4 || 0) && !(r.H2SO4_10 || 0)) {
      v.precipitate = {
        type: 'FeOH2', color: '#bbf7d0',
        amount: clamp((v.precipitate ? v.precipitate.amount : 0) + 0.55, 0, 1),
        cloud: 1, swirl: 1.0, createdAt: (v.precipitate && v.precipitate.createdAt) || state.time,
        gelatinous: true, oxidize: 0
      };
      logReaction('ppt_feoh2', 'Ion Fe²⁺ tạo kết tủa trắng xanh Fe(OH)₂ và hóa nâu đỏ dần ngoài không khí do bị O₂ oxi hóa thành Fe(OH)₃!', 'Fe²⁺ forms pale green-white Fe(OH)₂ that gradually oxidizes in air to rust-brown Fe(OH)₃!', '4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓');
    }

    // 9. BaCl2 / Ba(OH)2 + SO4(2-) -> White BaSO4↓ insoluble in HCl/HNO3! (#059, #105)
    const hasSO4 = (r.Na2SO4 || 0) >= 0.6 || h2so4Dil >= 0.6 || (r.CuSO4 || 0) >= 0.6;
    if (((r.BaCl2 || 0) >= 0.6 || (r.BaOH2 || 0) >= 0.6) && hasSO4) {
      v.precipitate = {
        type: 'BaSO4', color: '#f8fafc',
        amount: clamp((v.precipitate ? v.precipitate.amount : 0) + 0.62, 0, 1),
        cloud: 1, swirl: 1.0, createdAt: (v.precipitate && v.precipitate.createdAt) || state.time,
        fine: true
      };
      v.milkiness = Math.max(v.milkiness, 0.82);
      logReaction('ppt_baso4', 'Xuất hiện ngay kết tủa trắng mịn Barium sulfate (BaSO₄) không tan trong acid mạnh HCl / HNO₃.', 'Instant fine white BaSO₄ precipitate insoluble in strong acid.', 'Ba²⁺ + SO₄²⁻ → BaSO₄↓ (trắng, không tan trong acid)');
    }
    if ((r.BaCl2 || 0) >= 0.6 && (r.Na2CO3_aq || 0) >= 0.6 && !hasSO4) {
      v.precipitate = { type: 'BaCO3', color: '#f8fafc', amount: 0.58, cloud: 1 };
      v.milkiness = Math.max(v.milkiness, 0.72);
    }
    if (v.precipitate && v.precipitate.type === 'BaCO3' && ((r.HCl || 0) >= 0.6 || (r.HNO3 || 0) >= 0.6)) {
      v.precipitate = null; v.milkiness = 0.04;
      for (let k = 0; k < 8; k++) v.bubbles.push({ rx: (Math.random() - 0.5) * 12, y: v.y - 10, r: 1.3, vy: -42, age: 0, phase: k });
      logReaction('ppt_baco3_dissolve', 'Kết tủa trắng BaCO₃ tan hoàn toàn trong HCl sủi bọt khí CO₂ (khác với BaSO₄ không tan)!', 'White BaCO₃ dissolves in HCl evolving CO₂ (unlike insoluble BaSO₄)!', 'BaCO₃↓ + 2HCl → BaCl₂ + H₂O + CO₂↑');
    }

    // 10. CaCl2 + SO4 (Ksp = 4.9e-5 -> needs >=3 additions before faint turbidity!) & CaCl2 + Na2CO3 -> CaCO3↓ (#104, #105)
    const so4ForCa = (r.CuSO4 || 0) + (r.Na2SO4 || 0);
    if ((r.CaCl2 || 0) >= 1.0 && so4ForCa >= 6.5) {
      v.milkiness = Math.max(v.milkiness, 0.34);
      logReaction('ppt_caso4', 'Sau nhiều giọt (nồng độ đủ lớn), ống CaCl₂ mới vẩn đục trắng mờ nhẹ vì CaSO₄ ít tan hơn nhiều so với BaSO₄!', 'Only after multiple additions does CaCl₂ turn faintly turbid, confirming CaSO₄ is far more soluble than BaSO₄!', 'Ca²⁺ + SO₄²⁻ → CaSO₄↓ (vẩn đục nhẹ)');
    }
    if ((r.CaCl2 || 0) >= 0.8 && (r.Na2CO3_aq || 0) >= 0.8) {
      v.precipitate = { type: 'CaCO3', color: '#f8fafc', amount: 0.55, cloud: 1 };
      v.milkiness = Math.max(v.milkiness, 0.72);
    }
    if (v.precipitate && v.precipitate.type === 'CaCO3' && ((r.HCl || 0) >= 0.6 || (r.HNO3 || 0) >= 0.6)) {
      v.precipitate = null;
      v.milkiness = 0.05;
      for (let k = 0; k < 8; k++) v.bubbles.push({ rx: (Math.random() - 0.5) * 12, y: v.y - 10, r: 1.4, vy: -42, age: 0, phase: k });
      logReaction('ppt_caco3_dissolve', 'Kết tủa trắng CaCO₃ tan hoàn toàn trong HCl kèm sủi bọt khí CO₂!', 'White CaCO₃ precipitate dissolves completely in HCl releasing CO₂!', 'CaCO₃↓ + 2HCl → CaCl₂ + H₂O + CO₂↑');
    }

    // 11. Tollens 2-step preparation (AgNO3 + small NH3 -> Ag2O↓ grey-brown; excess NH3 -> clear [Ag(NH3)2]OH!) (#030, #075, #083)
    if ((r.AgNO3 || 0) >= 0.6 && (r.NH3 || 0) >= 0.5 && !(r.NaCl || 0) && !(r.NaBr || 0) && !(r.NaI || 0) && !(r.KI || 0)) {
      if ((r.NH3 || 0) < 2.2) {
        v.ag2oPrecip = true;
        v.precipitate = { type: 'Ag2O', color: '#78716c', amount: 0.42, cloud: 0.78 };
        v.milkiness = 0.35;
        logReaction('tollens_step1_ag2o', 'Bước 1 pha Tollens: Nhỏ ít NH₃ vào AgNO₃ xuất hiện vẩn kết tủa nâu xám Ag₂O↓ (nhỏ tiếp NH₃ dư đến khi tan trong suốt!).', 'Tollens Step 1: Small NH₃ forms grey-brown Ag₂O↓ precipitate (add excess NH₃ until clear!).', '2AgNO₃ + 2NH₃ + H₂O → Ag₂O↓ + 2NH₄NO₃');
      } else if (v.ag2oPrecip || (v.precipitate && v.precipitate.type === 'Ag2O')) {
        v.ag2oPrecip = false;
        v.precipitate = null;
        v.milkiness = 0;
        v.tollensReady = true;
        v.liquidRGBA = [232, 242, 252, 0.30];
        logReaction('tollens_step2_clear', 'Bước 2 pha Tollens: Kết tủa Ag₂O tan hoàn toàn trong NH₃ dư tạo thuốc thử Tollens [Ag(NH₃)₂]OH trong suốt!', 'Tollens Step 2: Ag₂O dissolves cleanly in excess NH₃ forming clear [Ag(NH₃)₂]OH!', 'Ag₂O + 4NH₃ + H₂O → 2[Ag(NH₃)₂]OH');
      } else {
        v.tollensReady = true;
      }
    }

    // 12. Halide Ions + AgNO3: NaF (clear), AgCl (white #f8fafc), AgBr (pale cream #f6edb4), AgI (deep yellow #e8c426) + Bromoethane HNO3 gate! (#048, #069)
    if ((r.AgNO3 || 0) >= 0.6) {
      if ((r.NaCl || 0) >= 0.6 || (r.HCl || 0) >= 0.6) {
        v.precipitate = { type: 'AgCl', color: '#f8fafc', amount: 0.6, cloud: 1 };
        v.milkiness = Math.max(v.milkiness, 0.84);
        logReaction('ppt_agcl', 'Xuất hiện kết tủa trắng vón cục như sữa chua Silver chloride (AgCl) không tan trong HNO₃ loãng.', 'Curdy white AgCl precipitate formed (insoluble in dilute HNO₃).', 'Ag⁺ + Cl⁻ → AgCl↓ (trắng)');
      } else if ((r.NaBr || 0) >= 0.6) {
        v.precipitate = { type: 'AgBr', color: '#f6edb4', amount: 0.6, cloud: 1 };
        logReaction('ppt_agbr', 'Xuất hiện kết tủa màu vàng kem nhạt Silver bromide (AgBr) không tan trong HNO₃ loãng.', 'Pale cream-yellow AgBr precipitate formed (insoluble in dilute HNO₃).', 'Ag⁺ + Br⁻ → AgBr↓ (vàng nhạt)');
      } else if (v.bromoHydrolyzed) {
        // CRITICAL #069: Must acidify with HNO3 (pH < 7) before AgNO3, else brown-black Ag2O↓ forms!
        const hasEnoughHNO3 = (r.HNO3 || 0) >= Math.max(0.6, naohAmt * 0.65);
        if (!hasEnoughHNO3 && naohAmt > 0.3) {
          v.precipitate = { type: 'Ag2O_err', color: '#44403c', amount: 0.62, cloud: 0.9 };
          v.liquidRGBA = [96, 84, 72, 0.68];
          logReaction('bromo_ag2o_warn', '⚠️ Chưa acid hóa bằng HNO₃ dư trước khi nhỏ AgNO₃: NaOH dư phản ứng tạo kết tủa nâu đen Ag₂O↓ che mất màu AgBr! Hãy thêm HNO₃ loãng.', '⚠️ Forgot HNO₃ acidification: excess NaOH forms dark-brown Ag₂O↓ masking AgBr! Acidify with HNO₃ first.', '2Ag⁺ + 2OH⁻ → Ag₂O↓ (nâu đen) + H₂O');
        } else {
          v.precipitate = { type: 'AgBr', color: '#f6edb4', amount: 0.6, cloud: 1 };
          v.liquidRGBA = [242, 240, 214, 0.45];
          logReaction('ppt_agbr', 'Sau khi đã acid hóa bằng HNO₃ loãng, nhỏ AgNO₃ thu được kết tủa vàng nhạt AgBr chuẩn xác!', 'After acidifying with dilute HNO₃, AgNO₃ cleanly precipitates pale-yellow AgBr!', 'Ag⁺ + Br⁻ —HNO₃→ AgBr↓ (vàng nhạt)');
        }
      } else if ((r.NaI || 0) >= 0.6 || (r.KI || 0) >= 0.6) {
        v.precipitate = { type: 'AgI', color: '#e8c426', amount: 0.62, cloud: 1 };
        logReaction('ppt_agi', 'Xuất hiện kết tủa màu vàng tươi đậm Silver iodide (AgI) không tan trong HNO₃ loãng.', 'Deep bright-yellow AgI precipitate formed (insoluble in dilute HNO₃).', 'Ag⁺ + I⁻ → AgI↓ (vàng đậm)');
      } else if ((r.NaF || 0) >= 0.6) {
        logReaction('halide_naf_clear', 'Ống chứa NaF giữ nguyên trong suốt không tạo kết tủa vì AgF tan tốt trong nước.', 'NaF tube remains completely clear because AgF is water-soluble.', 'NaF + AgNO₃ → Không kết tủa (AgF tan)');
      }
    }

    // 13. Halogen Displacement (Cl2 + NaBr -> Br2; Cl2/Br2 + KI/NaI -> I2; Br2 + NaCl -> no reaction!) (#035, #045)
    if ((r.Cl2_aq || 0) >= 0.4 && (r.NaBr || 0) >= 0.6) {
      const intensity = clamp((r.Cl2_aq || 0) / 2.2, 0.35, 1.0);
      v.liquidRGBA = [lerp(245, 229, intensity), lerp(188, 138, intensity), lerp(96, 12, intensity), lerp(0.45, 0.78, intensity)];
      logReaction('halogen_br2', 'Nước Chlorine đẩy Br₂ ra khỏi dd NaBr làm dung dịch chuyển từ không màu → vàng nhạt → vàng cam hổ phách.', 'Chlorine water displaces amber-orange Br₂ from NaBr.', 'Cl₂ + 2NaBr → 2NaCl + Br₂');
    }
    if (((r.Cl2_aq || 0) >= 0.4 || (r.Br2_aq || 0) >= 0.4) && ((r.NaI || 0) >= 0.6 || (r.KI || 0) >= 0.6)) {
      const oxAmt = (r.Cl2_aq || 0) + (r.Br2_aq || 0);
      const intensity = clamp(oxAmt / 2.2, 0.4, 1.0);
      v.liquidRGBA = [lerp(185, 143, intensity), lerp(110, 56, intensity), lerp(36, 14, intensity), lerp(0.55, 0.84, intensity)];
      r.I2_free = Math.max(r.I2_free || 0, oxAmt);
      logReaction('halogen_i2', 'Halogen mạnh đẩy I₂ ra khỏi dung dịch muối iodide (KI/NaI) làm dung dịch chuyển màu vàng nâu sẫm (xanh tím đậm với hồ tinh bột).', 'Stronger halogen displaces dark amber-brown I₂ from iodide (deep blue-violet with starch).', 'Cl₂ + 2KI → 2KCl + I₂');
    }
    if ((r.Br2_aq || 0) >= 0.5 && (r.NaCl || 0) >= 0.6 && !(r.NaI || 0) && !(r.KI || 0) && !(r.Phenol_aq || 0) && !(r.Aniline || 0)) {
      logReaction('halogen_br2_nacl_no_rxn', 'Ống đối chứng Br₂ + NaCl không xảy ra phản ứng (vẫn giữ màu vàng cam của Br₂) chứng tỏ tính oxi hóa Br₂ < Cl₂.', 'Control Br₂ + NaCl shows no reaction, confirming Br₂ is a weaker oxidizer than Cl₂.', 'Br₂ + NaCl → Không phản ứng (Br₂ < Cl₂)');
    }

    // 14. Starch + I2 (reversible thermochromism handled continuously in updateTubeThermalAndKinetics!) (#031, #032, #086)
    if ((r.Starch || 0) >= 0.6 && ((r.I2_aq || 0) >= 0.4 || (r.I2_free || 0) >= 0.4)) {
      if (!v.starchHydrolyzed) {
        if (v.temp < 48) {
          v.starchBlueAlpha = 1.0;
          v.liquidRGBA = [38, 32, 132, 0.90];
          logReaction('starch_i2', 'Hồ tinh bột gặp I₂ chuyển ngay sang màu xanh tím chàm đặc trưng (đun nóng sẽ phai màu, làm lạnh hồi màu lại)!', 'Starch solution turns deep indigo blue-violet with I₂ (reversibly fades when heated, returns when cooled)!', 'Hồ tinh bột + I₂ ⇌ Phức xanh tím đậm');
        } else {
          v.starchBlueAlpha = 0.1;
          v.liquidRGBA = [238, 224, 178, 0.40];
          logReaction('starch_i2_hot_note', '⚠️ Lưu ý: Dung dịch tinh bột đang nóng nên phức xanh tím bị phân hủy — cần làm nguội ống nghiệm trước khi thử I₂!', '⚠️ Solution is hot so amylose–I₂ complex cannot form — cool the tube before testing with I₂!', 'Cần làm nguội trước khi nhỏ I₂');
        }
      } else {
        v.liquidRGBA = [212, 178, 108, 0.42]; // pale iodine amber, no blue!
        logReaction('starch_hydro_i2_negative', 'Tinh bột đã thủy phân hết thành glucose: nhỏ I₂ sau khi làm nguội chỉ có màu vàng nâu nhạt, KHÔNG hóa xanh tím!', 'Hydrolyzed starch cooled and tested with I₂ stays pale amber — NO blue-violet color!', 'Hết tinh bột → I₂ không hóa xanh tím');
      }
    }

    // 15. Phenol / Aniline + Br2_aq -> White precipitate + stoichiometric Br2 excess tint! (#073, #091)
    if ((r.Br2_aq || 0) >= 0.5 && ((r.Phenol_aq || 0) >= 0.5 || (r.Aniline || 0) >= 0.5)) {
      const aromAmt = (r.Phenol_aq || 0) + (r.Aniline || 0);
      const excessBr2 = (r.Br2_aq || 0) > aromAmt * 1.65;
      v.liquidRGBA = excessBr2 ? [242, 206, 132, 0.52] : [232, 242, 250, 0.42];
      v.precipitate = { type: 'Tribromo', color: '#f8fafc', amount: 0.65, cloud: 1 };
      v.milkiness = 0.75;
      if ((r.Phenol_aq || 0) >= 0.5) {
        logReaction('phenol_br2_white', excessBr2 ? 'Nước Br₂ dư tạo kết tủa trắng 2,4,6-tribromophenol và phần dịch còn ánh vàng cam nhạt của Br₂ dư.' : 'Nước Br₂ mất màu ngay lập tức và xuất hiện kết tủa trắng bông mịn 2,4,6-tribromophenol!', 'Bromine water reacts instantly yielding flocculent white 2,4,6-tribromophenol precipitate!', 'C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ (trắng) + 3HBr');
      } else {
        logReaction('aniline_br2_white', excessBr2 ? 'Nước Br₂ dư tạo kết tủa trắng 2,4,6-tribromoaniline, phần dịch còn ánh vàng cam nhẹ.' : 'Nước Br₂ mất màu ngay lập tức và xuất hiện kết tủa trắng mịn 2,4,6-tribromoaniline!', 'Bromine water reacts instantly forming white 2,4,6-tribromoaniline precipitate!', 'C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ (trắng) + 3HBr');
      }
    }

    // 16. Phenol + NaOH / Na2CO3 -> clarifies completely without CO2 fizz (#072)
    if ((r.Phenol_aq || 0) >= 0.6 && (naohAmt >= 0.6 || (r.Na2CO3_aq || 0) >= 0.6)) {
      v.liquidRGBA = [232, 244, 254, 0.30];
      v.milkiness = 0;
      const isCarb = (r.Na2CO3_aq || 0) >= 0.6 && naohAmt < 0.4;
      logReaction('phenol_base', isCarb ? 'Phenol đục tan dần trong Na₂CO₃ tạo dung dịch trong suốt và KHÔNG sủi bọt khí CO₂ (tạo NaHCO₃)!' : 'Nhũ tương phenol trắng đục tan nhanh trong dd NaOH tạo dung dịch natri phenolate trong suốt.', 'Turbid phenol clarifies in NaOH/Na₂CO₃ without evolving CO₂.', isCarb ? 'C₆H₅OH + Na₂CO₃ ⇌ C₆H₅ONa + NaHCO₃ (không sủi CO₂)' : 'C₆H₅OH + NaOH → C₆H₅ONa + H₂O');
    }

    // 17. Glucose + Br2_aq -> decolorizes; Fructose + Br2_aq -> DOES NOT decolorize! (#083)
    if ((r.Glucose || 0) >= 0.6 && (r.Br2_aq || 0) >= 0.5) {
      v.liquidRGBA = [232, 242, 252, 0.34];
      r.Br2_aq = 0;
      logReaction('glucose_br2', 'Glucose làm mất màu vàng cam của nước Bromine ngay ở nhiệt độ thường (tạo gluconic acid).', 'Glucose decolorizes orange bromine water at room temperature.', 'C₅H₁₁O₅CHO + Br₂ + H₂O → C₅H₁₁O₅COOH + 2HBr');
    } else if ((r.Fructose || 0) >= 0.6 && (r.Br2_aq || 0) >= 0.5) {
      logReaction('fructose_br2_no_rxn', 'Đối chứng: Fructose KHÔNG làm mất màu nước Bromine (giúp phân biệt Glucose và Fructose)!', 'Control: Fructose does NOT decolorize bromine water (distinguishes Glucose from Fructose)!', 'Fructose + Br₂(aq) → Không mất màu');
    }

    // 18. Acetone + I2_aq + NaOH -> 2-step Iodoform (I2 + NaOH fades to pale straw first, then Acetone -> bright yellow CHI3↓!) (#077)
    if ((r.I2_aq || 0) >= 0.5 && naohAmt >= 0.5) {
      if ((r.Acetone || 0) >= 0.5) {
        v.liquidRGBA = [244, 240, 192, 0.46];
        v.precipitate = { type: 'CHI3', color: '#facc15', amount: 0.64, cloud: 1 };
        logReaction('iodoform_yellow', 'Xuất hiện kết tủa tinh thể màu vàng tươi chanh Iodoform (CHI₃) đặc trưng của Acetone!', 'Bright lemon-yellow crystalline iodoform (CHI₃) precipitated!', 'CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ (vàng tươi) + CH₃COONa + 3NaI + 3H₂O');
      } else {
        v.liquidRGBA = [248, 240, 186, 0.42];
        logReaction('iodoform_hypoiodite', 'I₂/KI gặp NaOH nhạt màu nâu đỏ sang vàng rơm nhạt (tạo NaI + NaIO) — sẵn sàng thêm Acetone!', 'Red-brown I₂/KI fades to pale straw-yellow NaIO in NaOH — ready for Acetone!', 'I₂ + 2NaOH → NaI + NaIO + H₂O');
      }
    }

    // 19. Protein (EggWhite) + HCl -> white curds; + HNO3_conc -> white then bright yellow! (#093)
    if ((r.EggWhite || 0) >= 0.7 && ((r.HCl || 0) >= 0.5 || (r.HCl_05 || 0) >= 0.5)) {
      v.precipitate = { type: 'ProteinCoag', color: '#f8fafc', amount: 0.72, cloud: 1 };
      v.milkiness = 0.85;
      logReaction('protein_coagulate', 'Lòng trắng trứng (protein) bị đông tụ ngay thành mảng sợi trắng đục không tan lại khi gặp acid HCl.', 'Egg white protein coagulates irreversibly into white curds with HCl.', 'Protein + HCl → Đông tụ trắng đục');
    }
    if ((r.EggWhite || 0) >= 0.7 && (r.HNO3_conc || 0) >= 0.5) {
      v.xanthoProgress = Math.max(v.xanthoProgress || 0, 0.25);
      v.precipitate = { type: 'ProteinYellow', color: '#fef08a', amount: 0.72, cloud: 1 };
      v.liquidRGBA = [250, 224, 96, 0.74];
      logReaction('protein_hno3_yellow', 'Lòng trắng trứng gặp HNO₃ đặc đông tụ trắng rồi chuyển dần sang kết tủa màu vàng tươi (phản ứng xanthoproteic)!', 'Protein coagulates and turns bright yellow with conc. HNO₃ (xanthoproteic reaction)!', 'Protein + HNO₃ đặc → Kết tủa vàng tươi');
    }

    // 20. Redox Titration: FeSO4 + H2SO4_10/H2SO4 + KMnO4_002/KMnO4_aq (#106)
    const kmno4Amt = (r.KMnO4_aq || 0) + (r.KMnO4_002 || 0);
    if ((r.FeSO4 || 0) >= 0.6 && h2so4Dil >= 0.6 && kmno4Amt >= 0.25) {
      const ratio = kmno4Amt / Math.max(0.8, r.FeSO4 * 0.65);
      if (ratio < 0.96) {
        v.liquidRGBA = [242, 240, 218, 0.36]; // faint pale-yellow Fe3+
        v.pinkFlash = 0.85;
      } else {
        v.liquidRGBA = [244, 152, 206, 0.52]; // faint persistent pink endpoint!
        logReaction('fe2_kmno4_titration', 'Chuẩn độ KMnO₄ đạt điểm tương đương: sau khi mất màu liên tiếp, dư 1 giọt chuyển hồng nhạt bền ~20 giây!', 'KMnO₄ redox titration reached equivalence: faint persistent pink endpoint achieved!', '10FeSO₄ + 2KMnO₄ + 8H₂SO₄ → 5Fe₂(SO₄)₃ + K₂SO₄ + 2MnSO₄ + 8H₂O');
      }
    }

    // 21. Two-layer immiscible systems!
    // 21a. β-Carotene Extraction: CarrotJuice + Hexane -> Orange upper organic layer!
    if ((r.CarrotJuice || 0) >= 0.6 && (r.Hexane || 0) >= 0.6) {
      v.upperLayer = { color: 'rgba(249, 115, 22, 0.86)', ratio: 0.42, isColorlessEster: false };
      v.liquidRGBA = [248, 198, 156, 0.36];
      logReaction('carotene_extract', 'Tách 2 lớp rõ rệt: lớp Hexane nổi trên hòa tan β-carotene chuyển màu vàng cam rực rỡ!', 'Clean 2-layer separation: bright orange β-carotene extracted into upper hexane layer!', 'Chiết lỏng–lỏng β-carotene bằng Hexane');
    }
    // 21b. Hexane + Br2_aq -> Hexane extracts orange Br2 into upper organic layer! (#062)
    if ((r.Hexane || 0) >= 0.5 && (r.Br2_aq || 0) >= 0.5 && !v.hexaneBrominated) {
      v.upperLayer = { color: 'rgba(217, 119, 6, 0.86)', ratio: 0.38, isColorlessEster: false };
      v.liquidRGBA = [242, 214, 152, 0.34]; // pale lower water layer
    }
    // 21c. Hexane / Benzene / Toluene + KMnO4_aq -> colorless organic upper layer over purple KMnO4! (#063, #068)
    if (((r.Hexane || 0) >= 0.5 || (r.Benzene || 0) >= 0.5 || (r.Toluene || 0) >= 0.5) && (r.KMnO4_aq || 0) >= 0.5) {
      if (!v.upperLayer) {
        v.upperLayer = { color: 'rgba(242, 248, 255, 0.40)', ratio: 0.34, isColorlessEster: true };
      }
    }
    // 21d. EthylAcetate + H2SO4_20 / H2SO4 / NaOH_30 / NaOH -> colorless 2-layer! (#080)
    if ((r.EthylAcetate || 0) >= 0.6 && (h2so4Dil >= 0.6 || naohAmt >= 0.6 || (r.H2O || 0) >= 0.6)) {
      if (!v.upperLayer) {
        v.upperLayer = { color: 'rgba(244, 249, 255, 0.42)', ratio: 0.34, isColorlessEster: true };
      }
    }
    // 21e. Bromoethane (d = 1.46 g/mL) sinks below aqueous NaOH layer before hydrolysis! (#069)
    if ((r.Bromoethane || 0) >= 0.5 && (naohAmt >= 0.4 || (r.H2O || 0) >= 0.4) && !v.bromoHydrolyzed) {
      v.bottomLayer = { color: 'rgba(210, 228, 248, 0.62)', ratio: 0.24 };
    }
    // 21f. Esterification salting-out: Adding NaCl_sat after ester heated & cooled snaps sharp 2-layer! (#029, #079)
    if ((r.NaCl_sat || 0) >= 0.5 && (v.esterReady || (v.esterHeatTime || 0) >= 12)) {
      v.esterSep = 1.0;
      v.upperLayer = { color: 'rgba(244, 249, 255, 0.46)', ratio: 0.34, isColorlessEster: true };
      logReaction('ester_2layer', 'Thêm dd NaCl bão hòa (làm giảm độ tan của ester): tách 2 lớp trong suốt KHÔNG MÀU cực sắc nét, lớp trên là Ethyl acetate thơm dịu!', 'Adding saturated NaCl salts out crystal-clear colorless Ethyl acetate as a sharp upper layer!', 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (tách lớp nhờ NaCl bh)');
    }
  }

  function applyDropToPaperStrip(strip, chemId, wx, wy) {
    if (chemId === 'H2O' || chemId === 'TapWater') {
      strip.isWet = true;
      strip.spots.push({
        rx: clamp(wx - strip.x, -strip.w * 0.36, strip.w * 0.36),
        ry: clamp(wy - strip.y, -strip.h * 0.25, strip.h * 0.25),
        r: 2.4, targetR: 15, color: 'rgba(90, 120, 165, 0.28)'
      });
      logReaction('paper_wetted', 'Đã thấm ẩm mẩu giấy chỉ thị bằng nước cất (sẵn sàng thử khí Cl₂ ẩm / NH₃ / HBr).', 'Moistened indicator paper strip with distilled water.', 'Giấy chỉ thị ẩm (H₂O)');
      return;
    }
    let color = null;
    const chem = NS.CHEMICALS && NS.CHEMICALS[chemId];
    const pH = (chem && chem.pH !== undefined) ? chem.pH : 7.0;
    strip.isWet = true;
    if (strip.paperType === 'litmus') {
      if (chemId === 'HCl' || chemId === 'HCl_05' || chemId === 'HCl_01' || chemId === 'H2SO4' || chemId === 'H2SO4_10' || chemId === 'H2SO4_20' || chemId === 'H2SO4_70' || chemId === 'H2SO4_conc' || chemId === 'HNO3' || chemId === 'HNO3_conc' || chemId === 'HCl_conc') {
        color = '#c92a38';
        logReaction('ind_strong_acid', 'Acid mạnh làm giấy quỳ tím chuyển sang màu đỏ đậm tươi.', 'Strong acid turned purple litmus deep crimson.', `${chem ? chem.formula : chemId} → Quỳ đỏ đậm`);
      } else if (chemId === 'Phenol_aq' || chemId === 'Aniline') {
        color = '#8c74b8'; // Phenol & Aniline do NOT change litmus! (#072, #091)
        logReaction('ind_no_change', `${chem ? chem.formula : chemId} có tính acid/base rất yếu nên KHÔNG làm đổi màu giấy quỳ tím!`, `${chem ? chem.formula : chemId} is too weak to change purple litmus!`, `${chem ? chem.formula : chemId} → Quỳ tím không đổi màu`);
      } else if (chemId === 'CH3COOH' || chemId === 'LemonJuice' || chemId === 'SodaWater' || pH < 5.5) {
        color = '#e6727f';
        logReaction('ind_weak_acid', 'Acid yếu làm giấy quỳ tím chuyển sang màu đỏ hồng dịu.', 'Weak acid turned purple litmus soft rose-red.', `${chem ? chem.formula : chemId} → Quỳ đỏ hồng dịu`);
      } else if (pH > 8.0) {
        color = '#3b82f6';
        logReaction('ind_base', 'Dung dịch base làm giấy quỳ tím chuyển sang màu xanh lam đặc trưng.', 'Alkaline solution turned purple litmus blue.', `${chem ? chem.formula : chemId} → Quỳ xanh lam`);
      } else {
        color = '#7b63a8';
      }
    } else {
      // Continuous 14-step universal pH indicator mapping (#014)!
      color = universalPHColor(pH);
      if (pH <= 2.2) logReaction('ind_strong_acid', `Giấy pH chuyển đỏ tươi (pH ≈ ${pH.toFixed(1)}).`, `Universal pH paper turned crimson red (pH ~${pH.toFixed(1)}).`, `pH ≈ ${pH.toFixed(1)}`);
      else if (pH <= 5.5) logReaction('ind_weak_acid', `Giấy pH chuyển cam–vàng (pH ≈ ${pH.toFixed(1)}) — đối chiếu bảng thang màu 1–14.`, `Universal pH paper turned orange-yellow (pH ~${pH.toFixed(1)}).`, `pH ≈ ${pH.toFixed(1)}`);
      else if (pH <= 7.6) logReaction('ind_neutral', `Giấy pH chuyển xanh lá (pH ≈ ${pH.toFixed(1)}, trung tính).`, `Universal pH paper turned green (pH ~${pH.toFixed(1)}, neutral).`, `pH ≈ ${pH.toFixed(1)}`);
      else logReaction('ind_base', `Giấy pH chuyển xanh ngọc/lam/tím (pH ≈ ${pH.toFixed(1)}) — môi trường base.`, `Universal pH paper turned teal/blue/violet (pH ~${pH.toFixed(1)}).`, `pH ≈ ${pH.toFixed(1)}`);
    }
    if (!color) return;
    strip.spots.push({
      rx: clamp(wx - strip.x, -strip.w * 0.36, strip.w * 0.36),
      ry: clamp(wy - strip.y, -strip.h * 0.25, strip.h * 0.25),
      r: 2.2, targetR: 13 + Math.random() * 4, color
    });
  }

  // =========================================================================
  // LOAD / RESET / SNAPSHOT
  // =========================================================================

  function clearBench() {
    state.vessels = []; state.racks = []; state.bottles = []; state.tools = [];
    state.ironStands = []; state.spiritLamps = []; state.matchboxes = []; state.matchsticks = [];
    state.waterBaths = []; state.gasJars = []; state.ironWires = []; state.ptWires = [];
    state.splints = []; state.electrolysisUnits = []; state.lemonCells = []; state.ethyleneRigs = []; state.acetyleneRigs = []; state.dishes = [];
    state.deliveryTubes = [];
    state.instruments = []; state.paperStrips = []; state.fallingDrops = []; state.fallingSolids = [];
    state.burettes = []; state.sepFunnels = []; state.tripods = []; state.calorimeters = [];
    state.stopwatches = []; state.butaneLighters = []; state.uvLamps = []; state.accessories = [];
    state.sparks = []; state.smoke = []; state.puddles = []; state.shards = [];
    state.pourUI = null; state.activeBottlePour = null;
    state.reactionLog = []; state.achievedGoals = {};
  }

  function loadExperiment(expId, customSnapshot) {
    clearBench();
    state.experimentId = expId || 'sandbox';
    state.worldBaseW = state.benchDims.width || 920;
    state.worldBaseH = state.benchDims.height || 560;
    state.worldFloorY = Math.max(360, state.worldBaseH - 66);
    state.camera = { zoom: 1, panX: 0, panY: 0 };
    if (customSnapshot) { applyPreset(customSnapshot); return; }
    const exp = (NS.EXPERIMENT_MAP && NS.EXPERIMENT_MAP[expId]) || NS.EXPERIMENTS[0];
    if (exp && exp.preset) applyPreset(exp.preset);
  }

  function applyPreset(p) {
    const floorY = getFloorY();
    const benchW = state.benchDims.width || 920;
    let maxX = 680;
    const scan = (arr) => (arr || []).forEach((it) => { if (it && typeof it.x === 'number' && it.x > maxX) maxX = it.x; });
    scan(p.racks); scan(p.beakers); scan(p.ironStands); scan(p.waterBaths); scan(p.watchGlasses);
    scan(p.gasJars); scan(p.spiritLamps); scan(p.matchboxes); scan(p.ironWires); scan(p.combustionSpoons);
    scan(p.ptWires); scan(p.splints); scan(p.electrolysisUnits); scan(p.lemonCells); scan(p.ethyleneRigs); scan(p.acetyleneRigs);
    scan(p.dishes); scan(p.instruments); scan(p.bottles); scan(p.tools);
    scan(p.burettes); scan(p.sepFunnels); scan(p.tripods); scan(p.calorimeters);
    scan(p.stopwatches); scan(p.butaneLighters); scan(p.uvLamps); scan(p.accessories);
    const isAcetylenePreset = (p.acetyleneRigs || []).length > 0;
    const scaleX = isAcetylenePreset ? 1 : Math.min(1, (benchW - 44) / Math.max(660, maxX + 44));
    const sx = (x) => isAcetylenePreset ? x : clamp(x * scaleX, 42, benchW - 42);
    const sy = (y) => (y >= 445 ? floorY : clamp(y, 110, floorY - 30));

    const createdRacks = [];
    const createdRackTubes = [];
    (p.racks || []).forEach((rk, rkIdx) => {
      const rack = createTubeRack(sx(rk.x), sy(rk.y), rk.slots || RACK_SLOTS);
      state.racks.push(rack);
      createdRacks.push(rack);
      createdRackTubes[rkIdx] = [];
      (rk.tubes || []).forEach((hasTube, idx) => {
        if (!hasTube || !rack.slots[idx]) return;
        const sl = rack.slots[idx];
        const tp = (rk.tubePresets && rk.tubePresets[idx]) || {};
        const t = createTestTube(sl.x, sl.bottomY, tp);
        t.inRack = true; t.rackUid = rack.uid; t.slotIndex = idx;
        state.vessels.push(t);
        createdRackTubes[rkIdx][idx] = t;
      });
    });

    (p.beakers || []).forEach((bk) => {
      const beaker = createBeaker(sx(bk.x), sy(bk.y), bk);
      state.vessels.push(beaker);
      (bk.tubes || []).forEach((hasTube, idx) => {
        if (!hasTube || idx > 1) return;
        const tp = (bk.tubePresets && bk.tubePresets[idx]) || {};
        const t = createTestTube(beaker.x + (idx === 0 ? -15 : 15), beaker.y - 6, tp);
        t.inBeakerUid = beaker.uid; t.beakerSlot = idx;
        state.vessels.push(t);
      });
    });

    (p.freeTubes || []).forEach((ft) => {
      state.vessels.push(createTestTube(sx(ft.x), sy(ft.y), ft));
    });

    const createdStandTubes = [];
    (p.ironStands || []).forEach((st, stIdx) => {
      const stand = createIronStand(sx(st.x), sy(st.y), {
        clampY: st.clampY ? sy(st.clampY) : undefined,
        armLength: st.armLength,
        clampAngle: st.clampAngle
      });
      state.ironStands.push(stand);
      if (st.hasTube) {
        const jawX = stand.x + stand.armLength;
        const t = createTestTube(jawX, stand.clampY + TUBE_H * (2 / 3), st);
        t.ironStandUid = stand.uid; stand.clampedVesselUid = t.uid;
        state.vessels.push(t);
        createdStandTubes[stIdx] = t;
      }
    });

    (p.waterBaths || []).forEach((wb) => state.waterBaths.push(createWaterBath(sx(wb.x), sy(wb.y), wb)));
    (p.watchGlasses || []).forEach((wg) => state.vessels.push(createWatchGlass(sx(wg.x), sy(wg.y))));
    const createdJars = [];
    (p.gasJars || []).forEach((gj) => { const j = createGasJar(sx(gj.x), sy(gj.y), gj); state.gasJars.push(j); createdJars.push(j); });

    (p.deliveryTubes || []).forEach((dtCfg) => {
      const srcTube = (dtCfg.connectStandIdx !== undefined) ? createdStandTubes[dtCfg.connectStandIdx] : null;
      const dstTube = (dtCfg.connectRackIdx !== undefined && createdRackTubes[dtCfg.connectRackIdx])
        ? createdRackTubes[dtCfg.connectRackIdx][dtCfg.connectRackSlot || 0]
        : null;
      const dstJar = (dtCfg.connectJarIdx !== undefined) ? createdJars[dtCfg.connectJarIdx] : null;
      const srcMouth = srcTube ? getVesselMouthPos(srcTube) : { x: sx(dtCfg.x || 260), y: sy(dtCfg.y || 240) };
      const dstX = dstTube ? dstTube.x : (dstJar ? dstJar.x : (srcMouth.x + 125));
      const dstY = dstTube ? (dstTube.y - 24) : (dstJar ? (dstJar.y - 18) : (srcMouth.y + 95));
      state.deliveryTubes.push(createDeliveryTube(srcMouth.x, srcMouth.y, {
        sourceVesselUid: srcTube ? srcTube.uid : null,
        targetVesselUid: dstTube ? dstTube.uid : null,
        outletX: dstX,
        outletY: dstY,
        targetOffsetX: dstTube ? (dstX - dstTube.x) : 0,
        targetOffsetY: dstTube ? (dstY - dstTube.y) : null
      }));
    });
    (p.spiritLamps || []).forEach((sl) => state.spiritLamps.push(createSpiritLamp(sx(sl.x), sy(sl.y), sl)));
    (p.matchboxes || []).forEach((mb) => state.matchboxes.push(createMatchbox(sx(mb.x), sy(mb.y))));
    (p.ironWires || []).forEach((iw) => state.ironWires.push(createIronWire(sx(iw.x), sy(iw.y), iw)));
    (p.combustionSpoons || []).forEach((cs) => state.ironWires.push(createIronWire(sx(cs.x), sy(cs.y), Object.assign({ style: 'spoon' }, cs))));
    (p.ptWires || []).forEach((pw) => state.ptWires.push(createPtWire(sx(pw.x), sy(pw.y))));
    (p.splints || []).forEach((sp) => state.splints.push(createSplint(sx(sp.x), sy(sp.y))));
    (p.electrolysisUnits || []).forEach((el) => state.electrolysisUnits.push(createElectrolysisUnit(sx(el.x), sy(el.y), el)));
    (p.lemonCells || []).forEach((lc) => state.lemonCells.push(createLemonCell(sx(lc.x), sy(lc.y), lc)));
    (p.ethyleneRigs || []).forEach((er) => state.ethyleneRigs.push(createEthyleneRig(sx(er.x), sy(er.y), er)));
    (p.acetyleneRigs || []).forEach((ar) => {
      const dstTube = (ar.connectRackIdx !== undefined && createdRackTubes[ar.connectRackIdx])
        ? createdRackTubes[ar.connectRackIdx][ar.connectRackSlot || 0]
        : null;
      const cfg = Object.assign({}, ar);
      if (dstTube) {
        cfg.targetVesselUid = dstTube.uid;
        cfg.outletX = dstTube.x;
        cfg.outletY = dstTube.y - 8;
        cfg.targetOffsetY = -8;
      }
      state.acetyleneRigs.push(createAcetyleneRig(sx(ar.x), sy(ar.y), cfg));
    });
    (p.dishes || []).forEach((ds) => state.dishes.push(createDish(sx(ds.x), sy(ds.y), ds)));
    (p.instruments || []).forEach((ins) => state.instruments.push(createInstrument(ins.type, sx(ins.x), sy(ins.y), ins)));
    (p.bottles || []).forEach((b) => state.bottles.push(createBottle(b.chemId, sx(b.x), sy(b.y), b)));
    (p.tools || []).forEach((t) => state.tools.push(createTool(t.type, sx(t.x), t.yOffsetFromFloor ? (floorY - t.yOffsetFromFloor) : sy(t.y))));
    (p.paperStrips || []).forEach((ps) => state.paperStrips.push(createPaperStrip(ps.paperType || 'litmus', sx(ps.x), sy(ps.y), ps)));
    (p.burettes || []).forEach((bu) => state.burettes.push(createBurette(sx(bu.x), sy(bu.y), bu)));
    (p.sepFunnels || []).forEach((sf) => state.sepFunnels.push(createSepFunnel(sx(sf.x), sy(sf.y), sf)));
    (p.tripods || []).forEach((tr) => state.tripods.push(createTripod(sx(tr.x), sy(tr.y), tr)));
    // Keep any preset porcelain dish or beaker intended for a tripod seated cleanly ON TOP of the ceramic wire gauze at any canvas height!
    state.dishes.forEach((ds) => {
      const tr = state.tripods.find((t) => Math.abs(ds.x - t.x) < 38);
      if (tr && ds.y < floorY - 12) { ds.x = tr.x; ds.y = tr.y - tr.h - 1; }
    });
    state.vessels.forEach((v) => {
      if (v.kind === 'beaker' || v.kind === 'erlenmeyer') {
        const tr = state.tripods.find((t) => Math.abs(v.x - t.x) < 38);
        if (tr && v.y < floorY - 12) { v.x = tr.x; v.y = tr.y - tr.h - 1; }
      }
    });
    (p.calorimeters || []).forEach((ca) => state.calorimeters.push(createCalorimeter(sx(ca.x), sy(ca.y), ca)));
    (p.stopwatches || []).forEach((sw) => state.stopwatches.push(createStopwatch(sx(sw.x), sy(sw.y))));
    (p.butaneLighters || []).forEach((bl) => state.butaneLighters.push(createButaneLighter(sx(bl.x), sy(bl.y))));
    (p.uvLamps || []).forEach((uv) => state.uvLamps.push(createUVLamp(sx(uv.x), sy(uv.y), uv)));
    (p.accessories || []).forEach((ac) => state.accessories.push(createAccessory(ac.type, sx(ac.x), sy(ac.y), ac)));
  }

  function exportSnapshot() {
    return {
      racks: state.racks.map((r) => ({
        x: Math.round(r.x), y: Math.round(r.y), slots: r.slotsCount,
        tubes: r.slots.map((_, idx) => state.vessels.some((v) => v.inRack && v.rackUid === r.uid && v.slotIndex === idx))
      })),
      beakers: state.vessels.filter((v) => v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder').map((bk) => ({
        kind: bk.kind, maxMl: bk.maxMl, hasXMark: bk.hasXMark, hasWhitePaper: bk.hasWhitePaper, label: bk.label,
        x: Math.round(bk.x), y: Math.round(bk.y),
        tubes: [0, 1].map((slot) => state.vessels.some((v) => v.kind === 'tube' && v.inBeakerUid === bk.uid && v.beakerSlot === slot))
      })),
      ironStands: state.ironStands.map((st) => ({ x: Math.round(st.x), y: Math.round(st.y), clampY: Math.round(st.clampY), armLength: Math.round(st.armLength), clampAngle: st.clampAngle || 0, hasTube: !!st.clampedVesselUid })),
      waterBaths: state.waterBaths.map((wb) => ({ x: Math.round(wb.x), y: Math.round(wb.y), mode: wb.mode, temp: wb.temp })),
      watchGlasses: state.vessels.filter((v) => v.kind === 'watch_glass').map((w) => ({ x: Math.round(w.x), y: Math.round(w.y) })),
      gasJars: state.gasJars.map((g) => ({ x: Math.round(g.x), y: Math.round(g.y), gasType: g.gasType, shape: g.shape, hasWaterCushion: g.hasWaterCushion, hasSandCushion: g.hasSandCushion, inverted: g.inverted })),
      spiritLamps: state.spiritLamps.map((l) => ({ x: Math.round(l.x), y: Math.round(l.y), isOpen: l.isOpen, isLit: l.isLit })),
      matchboxes: state.matchboxes.map((m) => ({ x: Math.round(m.x), y: Math.round(m.y) })),
      ironWires: state.ironWires.map((w) => ({ x: Math.round(w.x), y: Math.round(w.y), metal: w.metal, style: w.style || 'coil' })),
      ptWires: state.ptWires.map((w) => ({ x: Math.round(w.x), y: Math.round(w.y) })),
      splints: state.splints.map((s) => ({ x: Math.round(s.x), y: Math.round(s.y) })),
      electrolysisUnits: state.electrolysisUnits.map((e) => ({ x: Math.round(e.x), y: Math.round(e.y), mode: e.mode, style: e.style, diaphragm: e.diaphragm, isOn: e.isOn, voltage: e.voltage })),
      lemonCells: state.lemonCells.map((l) => ({ x: Math.round(l.x), y: Math.round(l.y), mode: l.mode, pair: l.pair, connected: l.connected })),
      ethyleneRigs: state.ethyleneRigs.map((r) => ({ x: Math.round(r.x), y: Math.round(r.y), showKMnO4: r.showKMnO4, targetTemp: r.targetTemp, naohWash: r.naohWash, destination: r.destination })),
      acetyleneRigs: state.acetyleneRigs.map((r) => ({ x: Math.round(r.x), y: Math.round(r.y), naohLevel: r.naohLevel, waterLevel: r.waterLevel, showLabels: r.showLabels })),
      dishes: state.dishes.map((d) => ({ x: Math.round(d.x), y: Math.round(d.y), hasHeatPad: d.hasHeatPad })),
      instruments: state.instruments.map((ins) => ({ type: ins.type, x: Math.round(ins.x), y: Math.round(ins.y) })),
      bottles: state.bottles.map((b) => ({ chemId: b.chemId, x: Math.round(b.x), y: Math.round(b.y) })),
      tools: state.tools.map((t) => ({ type: t.type, x: Math.round(t.x), y: Math.round(t.y) })),
      burettes: state.burettes.map((bu) => ({ x: Math.round(bu.x), y: Math.round(bu.y), titrant: bu.titrant })),
      sepFunnels: state.sepFunnels.map((sf) => ({ x: Math.round(sf.x), y: Math.round(sf.y) })),
      tripods: state.tripods.map((tr) => ({ x: Math.round(tr.x), y: Math.round(tr.y) })),
      calorimeters: state.calorimeters.map((ca) => ({ x: Math.round(ca.x), y: Math.round(ca.y) })),
      stopwatches: state.stopwatches.map((sw) => ({ x: Math.round(sw.x), y: Math.round(sw.y) })),
      butaneLighters: state.butaneLighters.map((bl) => ({ x: Math.round(bl.x), y: Math.round(bl.y) })),
      uvLamps: state.uvLamps.map((uv) => ({ x: Math.round(uv.x), y: Math.round(uv.y), uvOn: uv.uvOn })),
      accessories: state.accessories.map((ac) => ({ type: ac.type, x: Math.round(ac.x), y: Math.round(ac.y) }))
    };
  }

  // =========================================================================
  // SPAWN / STOW
  // =========================================================================

  function spawnItem(kind, idOrType, wx, wy) {
    const bounds = getVisibleWorldBounds();
    const floorY = getFloorY();
    const x = wx !== undefined ? clamp(wx, bounds.minX + 42, bounds.maxX - 42) : (bounds.minX + bounds.maxX) * 0.5 + (Math.random() - 0.5) * 90;
    const y = wy !== undefined ? clamp(wy, bounds.minY + 60, bounds.maxY - 26) : floorY;

    if (kind === 'chemical') {
      const b = createBottle(idOrType, x, wy !== undefined ? y : floorY);
      state.bottles.push(b);
      return b;
    }

    switch (idOrType) {
      case 'test_tube': { const t = createTestTube(x, wy !== undefined ? y : floorY - 12); state.vessels.push(t); tryDockTubeToRackOrBath(t); return t; }
      case 'beaker': { const bk = createBeaker(x, wy !== undefined ? y : floorY); state.vessels.push(bk); return bk; }
      case 'erlenmeyer': { const ef = createBeaker(x, wy !== undefined ? y : floorY, { kind: 'erlenmeyer', maxMl: 100 }); state.vessels.push(ef); return ef; }
      case 'erlenmeyer_x': { const efx = createBeaker(x, wy !== undefined ? y : floorY, { kind: 'erlenmeyer', maxMl: 100, hasXMark: true, hasWhitePaper: true }); state.vessels.push(efx); return efx; }
      case 'grad_cylinder': { const gc = createBeaker(x, wy !== undefined ? y : floorY, { kind: 'grad_cylinder', maxMl: 100 }); state.vessels.push(gc); return gc; }
      case 'tube_rack': { const rk = createTubeRack(x, wy !== undefined ? y : floorY, RACK_SLOTS); state.racks.push(rk); return rk; }
      case 'watch_glass': { const wg = createWatchGlass(x, wy !== undefined ? y : floorY); state.vessels.push(wg); return wg; }
      case 'porcelain_dish': { const d = createDish(x, wy !== undefined ? y : floorY); state.dishes.push(d); return d; }
      case 'dropper': case 'pipette': case 'spatula': case 'wooden_clamp': case 'forceps': case 'stir_rod': { const tl = createTool(idOrType, x, wy !== undefined ? y : Math.min(260, floorY - 160)); state.tools.push(tl); return tl; }
      case 'burette': { const bu = createBurette(x, wy !== undefined ? y : floorY); state.burettes.push(bu); return bu; }
      case 'sep_funnel': { const sf = createSepFunnel(x, wy !== undefined ? y : floorY); state.sepFunnels.push(sf); return sf; }
      case 'tripod': { const tr = createTripod(x, wy !== undefined ? y : floorY); state.tripods.push(tr); return tr; }
      case 'calorimeter': { const ca = createCalorimeter(x, wy !== undefined ? y : floorY); state.calorimeters.push(ca); return ca; }
      case 'stopwatch': { const sw = createStopwatch(x, wy !== undefined ? y : Math.min(140, floorY - 260)); state.stopwatches.push(sw); return sw; }
      case 'butane_lighter': { const bl = createButaneLighter(x, wy !== undefined ? y : floorY - 30); state.butaneLighters.push(bl); return bl; }
      case 'uv_lamp': { const uv = createUVLamp(x, wy !== undefined ? y : Math.min(180, floorY - 220)); state.uvLamps.push(uv); return uv; }
      case 'filter_paper': case 'cobalt_glass': case 'wash_bottle': case 'ph_chart': case 'thermometer': case 'glass_funnel': {
        const ay = (idOrType === 'wash_bottle' || idOrType === 'filter_paper' || idOrType === 'glass_funnel') ? floorY : (wy !== undefined ? y : 250);
        const ac = createAccessory(idOrType, x, ay); state.accessories.push(ac); return ac;
      }
      case 'delivery_tube': { const dtb = createDeliveryTube(x, wy !== undefined ? y : Math.min(240, floorY - 180)); state.deliveryTubes.push(dtb); return dtb; }
      case 'iron_stand': { const st = createIronStand(x, wy !== undefined ? y : floorY); state.ironStands.push(st); return st; }
      case 'spirit_lamp': { const lm = createSpiritLamp(x, wy !== undefined ? y : floorY); state.spiritLamps.push(lm); return lm; }
      case 'matchbox': { const mb = createMatchbox(x, wy !== undefined ? y : floorY); state.matchboxes.push(mb); return mb; }
      case 'water_bath': { const wb = createWaterBath(x, wy !== undefined ? y : floorY, { mode: 'hot', temp: 72 }); state.waterBaths.push(wb); return wb; }
      case 'ice_bath': { const wb = createWaterBath(x, wy !== undefined ? y : floorY, { mode: 'ice', temp: 0 }); state.waterBaths.push(wb); return wb; }
      case 'cold_trough': { const wb = createWaterBath(x, wy !== undefined ? y : floorY, { mode: 'cold', temp: 25 }); state.waterBaths.push(wb); return wb; }
      case 'o2_jar': { const gj = createGasJar(x, wy !== undefined ? y : floorY, { gasType: 'O2', hasWaterCushion: true }); state.gasJars.push(gj); return gj; }
      case 'co2_jar': { const gj = createGasJar(x, wy !== undefined ? y : floorY, { gasType: 'CO2', hasWaterCushion: false }); state.gasJars.push(gj); return gj; }
      case 'cl2_jar': { const gj = createGasJar(x, wy !== undefined ? y : floorY, { gasType: 'Cl2', shape: 'erlenmeyer', hasWaterCushion: false }); state.gasJars.push(gj); return gj; }
      case 'iron_wire': { const iw = createIronWire(x, wy !== undefined ? y : 270, { style: 'coil', metal: 'Fe' }); state.ironWires.push(iw); return iw; }
      case 'combustion_spoon': { const spn = createIronWire(x, wy !== undefined ? y : 270, { style: 'spoon', metal: null }); state.ironWires.push(spn); return spn; }
      case 'pt_wire': { const pw = createPtWire(x, wy !== undefined ? y : 270); state.ptWires.push(pw); return pw; }
      case 'glowing_splint': { const sp = createSplint(x, wy !== undefined ? y : 320); state.splints.push(sp); return sp; }
      case 'electrolysis': { const el = createElectrolysisUnit(x, wy !== undefined ? y : floorY); state.electrolysisUnits.push(el); return el; }
      case 'lemon_cell': { const lc = createLemonCell(x, wy !== undefined ? y : floorY); state.lemonCells.push(lc); return lc; }
      case 'ethylene_rig': { const er = createEthyleneRig(x, wy !== undefined ? y : floorY, { showKMnO4: true }); state.ethyleneRigs.push(er); return er; }
      case 'acetylene_rig': { const ar = createAcetyleneRig(clamp(x, 224, Math.max(224, (state.benchDims.width || 920) - 260)), wy !== undefined ? y : floorY, {}); state.acetyleneRigs.push(ar); return ar; }
      case 'ph_meter': case 'scale': case 'conductivity': case 'magnet': {
        const iy = idOrType === 'scale' ? floorY : (wy !== undefined ? y : 260);
        const ins = createInstrument(idOrType, x, iy);
        state.instruments.push(ins);
        return ins;
      }
      default: return null;
    }
  }

  function stowEntity(entityType, uid) {
    if (entityType === 'vessel') {
      const v = state.vessels.find((item) => item.uid === uid);
      if (v) {
        if (v.clampedBy) { const cl = state.tools.find((t) => t.uid === v.clampedBy); if (cl) cl.clampedVesselUid = null; }
        if (v.ironStandUid) { const st = state.ironStands.find((s) => s.uid === v.ironStandUid); if (st) st.clampedVesselUid = null; }
        if (v.kind === 'beaker') {
          state.vessels.forEach((other) => { if (other.inBeakerUid === uid) { other.inBeakerUid = null; other.beakerSlot = -1; } });
        }
        state.deliveryTubes.forEach((dtb) => {
          if (dtb.sourceVesselUid === uid) dtb.sourceVesselUid = null;
          if (dtb.targetVesselUid === uid) dtb.targetVesselUid = null;
        });
        state.acetyleneRigs.forEach((ar) => {
          if (ar.targetVesselUid === uid) ar.targetVesselUid = null;
        });
      }
      state.vessels = state.vessels.filter((item) => item.uid !== uid);
    } else if (entityType === 'delivery_tube') {
      state.deliveryTubes = state.deliveryTubes.filter((d) => d.uid !== uid);
    } else if (entityType === 'rack') {
      state.vessels.forEach((v) => { if (v.inRack && v.rackUid === uid) { v.inRack = false; v.rackUid = null; v.slotIndex = -1; } });
      state.racks = state.racks.filter((r) => r.uid !== uid);
    } else if (entityType === 'bottle') {
      state.tools.forEach((tl) => { if (tl.insideTargetUid === uid) { tl.insideTargetUid = null; tl.insideTargetKind = null; } });
      state.bottles = state.bottles.filter((b) => b.uid !== uid);
    } else if (entityType === 'tool') {
      const tl = state.tools.find((t) => t.uid === uid);
      if (tl && tl.type === 'wooden_clamp' && tl.clampedVesselUid) releaseWoodenClamp(tl);
      state.tools = state.tools.filter((t) => t.uid !== uid);
    } else if (entityType === 'iron_stand') {
      const st = state.ironStands.find((s) => s.uid === uid);
      if (st && st.clampedVesselUid) { const v = state.vessels.find((item) => item.uid === st.clampedVesselUid); if (v) v.ironStandUid = null; }
      state.ironStands = state.ironStands.filter((s) => s.uid !== uid);
    } else if (entityType === 'spirit_lamp') state.spiritLamps = state.spiritLamps.filter((l) => l.uid !== uid);
    else if (entityType === 'matchbox') {
      state.matchsticks = state.matchsticks.filter((m) => !(m.boxUid === uid && m.restingOnBox));
      state.matchboxes = state.matchboxes.filter((m) => m.uid !== uid);
    } else if (entityType === 'matchstick') state.matchsticks = state.matchsticks.filter((m) => m.uid !== uid);
    else if (entityType === 'water_bath') {
      state.vessels.forEach((v) => { if (v.inWaterBathUid === uid) v.inWaterBathUid = null; });
      state.waterBaths = state.waterBaths.filter((w) => w.uid !== uid);
    } else if (entityType === 'gas_jar') state.gasJars = state.gasJars.filter((g) => g.uid !== uid);
    else if (entityType === 'iron_wire') state.ironWires = state.ironWires.filter((w) => w.uid !== uid);
    else if (entityType === 'pt_wire') state.ptWires = state.ptWires.filter((w) => w.uid !== uid);
    else if (entityType === 'splint') state.splints = state.splints.filter((s) => s.uid !== uid);
    else if (entityType === 'electrolysis') state.electrolysisUnits = state.electrolysisUnits.filter((e) => e.uid !== uid);
    else if (entityType === 'lemon_cell') state.lemonCells = state.lemonCells.filter((e) => e.uid !== uid);
    else if (entityType === 'ethylene_rig') state.ethyleneRigs = state.ethyleneRigs.filter((e) => e.uid !== uid);
    else if (entityType === 'acetylene_rig') state.acetyleneRigs = state.acetyleneRigs.filter((e) => e.uid !== uid);
    else if (entityType === 'dish') state.dishes = state.dishes.filter((e) => e.uid !== uid);
    else if (entityType === 'instrument') state.instruments = state.instruments.filter((e) => e.uid !== uid);
    else if (entityType === 'paper_strip') state.paperStrips = state.paperStrips.filter((p) => p.uid !== uid);
    else if (entityType === 'burette') state.burettes = state.burettes.filter((e) => e.uid !== uid);
    else if (entityType === 'sep_funnel') state.sepFunnels = state.sepFunnels.filter((e) => e.uid !== uid);
    else if (entityType === 'tripod') state.tripods = state.tripods.filter((e) => e.uid !== uid);
    else if (entityType === 'calorimeter') state.calorimeters = state.calorimeters.filter((e) => e.uid !== uid);
    else if (entityType === 'stopwatch') state.stopwatches = state.stopwatches.filter((e) => e.uid !== uid);
    else if (entityType === 'butane_lighter') state.butaneLighters = state.butaneLighters.filter((e) => e.uid !== uid);
    else if (entityType === 'uv_lamp') state.uvLamps = state.uvLamps.filter((e) => e.uid !== uid);
    else if (entityType === 'accessory') state.accessories = state.accessories.filter((e) => e.uid !== uid);
  }

  // =========================================================================
  // MOVEMENT & CONTAINMENT MECHANICS
  // =========================================================================

  function releaseWoodenClamp(clampTool) {
    if (!clampTool || !clampTool.clampedVesselUid) return;
    const v = state.vessels.find((item) => item.uid === clampTool.clampedVesselUid);
    if (v) { v.clampedBy = null; v.tilt = 0; v.x = v.heldX; v.y = clamp(v.heldY + v.bounds.h * (2 / 3), 160, getFloorY()); }
    clampTool.clampedVesselUid = null;
  }

  function releaseIronClamp(vessel) {
    if (!vessel || !vessel.ironStandUid) return;
    const st = state.ironStands.find((s) => s.uid === vessel.ironStandUid);
    if (st) st.clampedVesselUid = null;
    vessel.ironStandUid = null;
    vessel.ironDetachLockX = vessel.x;
  }

  function moveBottle(bottle, nx, ny) {
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 24, b.maxX - 24);
    const cy = clamp(ny, b.minY + 34, b.maxY - 12);
    const dx = cx - bottle.x, dy = cy - bottle.y;
    bottle.x = cx; bottle.y = cy;
    bottle.isLiftingBottom = false;
    if (!bottle.isOpen) { bottle.capX = bottle.x; bottle.capY = bottle.y - bottle.h + 14; }
    state.tools.forEach((tl) => { if (tl.insideTargetUid === bottle.uid && tl.insideTargetKind === 'bottle') { tl.x += dx; tl.y += dy; } });

    // Clear previous pour target before evaluating proximity
    bottle.pourTargetWashUid = null;
    bottle.pourTargetBeakerUid = null;
    bottle.pourReady = false;
    bottle.pourTargetTilt = 0;

    // 1. Check proximity to an Acetylene Rig's Gas Washing Bottle (two-stage poised tilt -> lift bottom to pour!)
    if (bottle.state === 'liquid' && (state.acetyleneRigs || []).length) {
      let bestRig = null, bestWD = 999;
      for (const rig of state.acetyleneRigs) {
        const wMouthY = rig.washY - rig.washH;
        const botMouthY = bottle.y - bottle.h + 14;
        const dxW = bottle.x - rig.washX;
        if (Math.abs(dxW) >= 8 && Math.abs(dxW) <= 96 && botMouthY >= wMouthY - 108 && botMouthY <= wMouthY + 54) {
          const d = Math.hypot(dxW, botMouthY - (wMouthY - 22));
          if (d < bestWD) { bestWD = d; bestRig = rig; }
        }
      }
      if (bestRig) {
        if (bestRig.washStopperSeated) {
          logReaction('ac_unplug_wash_first', '⚠️ Hãy kéo tháo nút cao su 2 lỗ trên bình rửa khí ra trước khi rót dung dịch NaOH vào bình!', '⚠️ Pull the 2-hole rubber stopper off the gas washing bottle before pouring NaOH in!', 'Tháo nút 2 lỗ → Đổ NaOH vào bình rửa khí');
        } else if (!bottle.isOpen) {
          logReaction('bottle_open_cap_first', '⚠️ Hãy kéo mở nắp lọ hóa chất ra trước khi đưa lại gần miệng bình để rót!', '⚠️ Pull the reagent bottle cap off before bringing it to the mouth to pour!', 'Mở nắp lọ → Đưa sát miệng bình → Nâng đáy rót');
        } else {
          const side = bottle.x <= bestRig.washX ? 1 : -1;
          bottle.pourTargetWashUid = bestRig.uid;
          bottle.pourSide = side;
          bottle.pourReady = true;
          bottle.pourTargetTilt = side * BOTTLE_READY_TILT;
          if (state.pourUI && state.pourUI.bottleUid === bottle.uid) state.pourUI = null;
          return;
        }
      }
    }

    // 2. Check proximity to a beaker / erlenmeyer / grad_cylinder
    if (bottle.state === 'liquid' && (!state.activeBottlePour || state.activeBottlePour.bottleUid !== bottle.uid)) {
      let nearestBk = null, bestD = 999;
      for (const v of state.vessels) {
        if (v.kind !== 'beaker' && v.kind !== 'erlenmeyer' && v.kind !== 'grad_cylinder') continue;
        const dxB = bottle.x - v.x;
        const mouthY = v.y - v.bounds.h;
        const botMouthY = bottle.y - bottle.h + 14;
        if (Math.abs(dxB) <= 96 && botMouthY >= mouthY - 108 && botMouthY <= v.y - 10) {
          const d = Math.hypot(dxB, botMouthY - (mouthY - 24));
          if (d < bestD) { bestD = d; nearestBk = v; }
        }
      }
      if (nearestBk) {
        const useSliderUI = (state.experimentId === 'k8_b4_solutions' || state.experimentId === 'k8_b4_saline_09');
        const side = bottle.x <= nearestBk.x ? 1 : -1;
        if (bottle.isOpen) {
          bottle.pourTargetBeakerUid = nearestBk.uid;
          bottle.pourSide = side;
          bottle.pourReady = true;
          bottle.pourTargetTilt = side * BOTTLE_READY_TILT;
        } else if (useSliderUI) {
          bottle.pourTargetBeakerUid = nearestBk.uid;
          bottle.pourSide = side;
          bottle.pourTargetTilt = side * BOTTLE_READY_TILT;
        } else {
          logReaction('bottle_open_cap_first', '⚠️ Hãy kéo mở nắp lọ hóa chất ra trước khi đưa lại gần miệng bình để rót!', '⚠️ Pull the reagent bottle cap off before bringing it to the mouth to pour!', 'Mở nắp lọ → Đưa sát miệng bình → Nâng đáy rót');
        }
        if (useSliderUI) {
          const defVol = nearestBk.maxMl === 100 ? (state.experimentId === 'k8_b4_saline_09' ? 99.1 : 50) : 100;
          const prevVol = (state.pourUI && state.pourUI.bottleUid === bottle.uid && state.pourUI.beakerUid === nearestBk.uid) ? state.pourUI.volumeMl : defVol;
          state.pourUI = { bottleUid: bottle.uid, beakerUid: nearestBk.uid, volumeMl: prevVol, side: -side, maxMl: nearestBk.maxMl || 250 };
        } else if (state.pourUI && state.pourUI.bottleUid === bottle.uid) {
          state.pourUI = null;
        }
      } else {
        if (state.pourUI && state.pourUI.bottleUid === bottle.uid) state.pourUI = null;
      }
    }
  }

  function releaseBottle(bottle) {
    if (!bottle) return;
    bottle.isLiftingBottom = false;
    if (bottle.pourReady && bottle.isOpen) {
      const side = bottle.pourSide || 1;
      if (bottle.pourTargetWashUid) {
        const rig = (state.acetyleneRigs || []).find((r) => r.uid === bottle.pourTargetWashUid && !r.washStopperSeated);
        if (rig) {
          const wMouthY = rig.washY - rig.washH;
          bottle.x = rig.washX - side * 20;
          bottle.y = wMouthY - 22 + (bottle.h - 22);
          bottle.pourTargetTilt = side * BOTTLE_READY_TILT;
          return;
        }
      } else if (bottle.pourTargetBeakerUid) {
        const bk = state.vessels.find((v) => v.uid === bottle.pourTargetBeakerUid);
        if (bk) {
          const mouthY = bk.y - bk.bounds.h;
          bottle.x = bk.x - side * (bk.bounds.w * 0.22 + 16);
          bottle.y = mouthY - 20 + (bottle.h - 22);
          bottle.pourTargetTilt = side * BOTTLE_READY_TILT;
          return;
        }
      }
      bottle.pourReady = false;
      bottle.pourTargetWashUid = null;
      bottle.pourTargetBeakerUid = null;
      bottle.pourTargetTilt = 0;
    }
    const fy = getFloorY();
    if (Math.abs(bottle.y - fy) < 34) {
      bottle.y = fy;
      if (!bottle.isOpen) { bottle.capX = bottle.x; bottle.capY = bottle.y - bottle.h + 14; }
    }
  }

  function beginBottleBottomLift(bottle) {
    if (!bottle || !bottle.pourReady || !bottle.isOpen) return;
    bottle.isLiftingBottom = true;
    if (state.pourUI && state.pourUI.bottleUid === bottle.uid) state.pourUI = null;
  }

  function liftBottleBottom(bottle, liftPx) {
    if (!bottle || !bottle.pourReady || !bottle.isOpen) return;
    bottle.isLiftingBottom = true;
    const side = bottle.pourSide || 1;
    const nextAbs = clamp(BOTTLE_READY_TILT + (liftPx || 0) / 54, BOTTLE_READY_TILT, BOTTLE_MAX_TILT);
    bottle.pourTargetTilt = side * nextAbs;
    bottle.pourTilt = lerp(bottle.pourTilt || (side * BOTTLE_READY_TILT), bottle.pourTargetTilt, 0.58);
  }

  function releaseBottleBottom(bottle) {
    if (!bottle) return;
    bottle.isLiftingBottom = false;
    bottle.pouringStream = null;
    if (bottle.pourReady) {
      bottle.pourTargetTilt = (bottle.pourSide || 1) * BOTTLE_READY_TILT;
    } else {
      bottle.pourTargetTilt = 0;
    }
  }

  function setPourUIVolume(ml) {
    if (!state.pourUI) return;
    const val = Math.round((Number(ml) || 100) * 10) / 10;
    state.pourUI.volumeMl = clamp(val, 5, state.pourUI.maxMl || 250);
  }

  function startBottlePour(bottleUid, beakerUid, volumeMl) {
    const bot = state.bottles.find((b) => b.uid === bottleUid);
    const bk = state.vessels.find((v) => v.uid === beakerUid && (v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder'));
    if (!bot || !bk) return false;
    if (!bot.isOpen) {
      bot.isOpen = true;
      bot.capX = bot.x + 42;
      bot.capY = getFloorY() - 6;
      sfx('playBottleOpen');
    }
    const side = bot.x <= bk.x ? -1 : 1;
    bot.x = bk.x + side * (bk.bounds.w * 0.5 + 34);
    bot.y = bk.y - bk.bounds.h + 26;
    bot.pourTilt = -side * 1.12;
    bot.pourTargetBeakerUid = bk.uid;
    state.pourUI = null;
    state.activeBottlePour = {
      bottleUid: bot.uid,
      beakerUid: bk.uid,
      targetMl: clamp(Number(volumeMl) || 100, 5, bk.maxMl || 250),
      pouredMl: 0,
      side
    };
    sfx('playLiquidDrop');
    return true;
  }

  function cancelBottlePourUI() {
    if (state.pourUI) {
      const bot = state.bottles.find((b) => b.uid === state.pourUI.bottleUid);
      if (bot) {
        bot.pourTilt = 0; bot.pourTargetTilt = 0; bot.pourReady = false;
        bot.isLiftingBottom = false; bot.pourTargetBeakerUid = null;
      }
      state.pourUI = null;
    }
  }

  function moveBottleCap(bottle, nx, ny) {
    const b = getVisibleWorldBounds();
    const wasOpen = bottle.isOpen;
    bottle.capX = clamp(nx, b.minX + 14, b.maxX - 14);
    bottle.capY = clamp(ny, b.minY + 14, b.maxY - 14);
    const mouthY = bottle.y - bottle.h + 14;
    const d = dist(bottle.capX, bottle.capY, bottle.x, mouthY);
    if (d > 22) {
      bottle.isOpen = true;
      if (!wasOpen) sfx('playBottleOpen');
    } else if (d < 34) {
      bottle.isOpen = false; bottle.capX = bottle.x; bottle.capY = mouthY;
      if (wasOpen) sfx('playBottleClose');
    }
  }

  function releaseBottleCap(bottle) {
    const mouthY = bottle.y - bottle.h + 14;
    const wasOpen = bottle.isOpen;
    if (dist(bottle.capX, bottle.capY, bottle.x, mouthY) < 38) {
      bottle.isOpen = false; bottle.capX = bottle.x; bottle.capY = mouthY;
      if (wasOpen) {
        sfx('playBottleClose');
        if (state.bottles.filter((b) => b.state !== 'paper').every((b) => !b.isOpen)) {
          logReaction('bottles_capped_safe', 'Rất tốt! Đã đậy kín toàn bộ nút lọ hóa chất sau khi sử dụng đúng quy tắc an toàn PTN.', 'Great! All reagent bottles are neatly recapped after use.', 'An toàn PTN: Đậy nút kín');
        }
      }
    }
  }

  function checkSuckBackOnLampExtinguish(lamp) {
    for (const dtube of state.deliveryTubes) {
      if (!dtube.sourceVesselUid) continue;
      const src = state.vessels.find((v) => v.uid === dtube.sourceVesselUid);
      if (!src || src.temp < 95) continue;
      const submergedInTrough = state.waterBaths.some((wb) => Math.abs(dtube.outletX - wb.x) < wb.w * 0.52 && dtube.outletY > wb.y - wb.h * 0.72)
        || state.gasJars.some((gj) => gj.inWaterTrough && Math.abs(dtube.outletX - gj.x) < gj.w * 0.6 && dtube.outletY > gj.y - gj.h * 0.8);
      if (submergedInTrough) {
        logReaction('suckback_warning', '⚠️ CẢNH BÁO AN TOÀN HÚT NGƯỢC: Cần rút đầu ống dẫn khí ra khỏi nước TRƯỚC khi tắt đèn cồn để tránh nước lạnh hút ngược làm vỡ ống nghiệm nóng!', '⚠️ SUCK-BACK HAZARD: Always remove the delivery tube from water BEFORE extinguishing the spirit lamp so cold water does not suck back and crack the hot tube!', 'Rút ống dẫn trước → Tắt đèn cồn sau');
      }
    }
  }

  function moveSpiritLamp(lamp, nx, ny) {
    const b = getVisibleWorldBounds();
    lamp.x = clamp(nx, b.minX + 32, b.maxX - 32);
    lamp.y = clamp(ny, b.minY + 80, b.maxY - 12);
    if (!lamp.isOpen) { lamp.capX = lamp.x; lamp.capY = lamp.y - 72; }
  }

  function moveLampCap(lamp, nx, ny) {
    const b = getVisibleWorldBounds();
    const wasOpen = lamp.isOpen;
    const wasLit = lamp.isLit;
    lamp.capX = clamp(nx, b.minX + 16, b.maxX - 16);
    lamp.capY = clamp(ny, b.minY + 16, b.maxY - 16);
    const d = dist(lamp.capX, lamp.capY, lamp.x, lamp.y - 72);
    if (d > 24) {
      lamp.isOpen = true;
      if (!wasOpen) sfx('playBottleOpen');
    } else if (d < 28) {
      lamp.isOpen = false; lamp.isLit = false; lamp.capX = lamp.x; lamp.capY = lamp.y - 72;
      if (wasLit) checkSuckBackOnLampExtinguish(lamp);
      if (wasOpen) sfx('playBottleClose');
    }
  }

  function releaseLampCap(lamp) {
    const wasOpen = lamp.isOpen;
    const wasLit = lamp.isLit;
    if (dist(lamp.capX, lamp.capY, lamp.x, lamp.y - 72) < 36) {
      lamp.isOpen = false; lamp.isLit = false; lamp.capX = lamp.x; lamp.capY = lamp.y - 72;
      if (wasLit) checkSuckBackOnLampExtinguish(lamp);
      if (wasOpen) sfx('playBottleClose');
    }
  }

  function moveMatchbox(mb, nx, ny) {
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 38, b.maxX - 38);
    const cy = clamp(ny, b.minY + 46, b.maxY - 10);
    const dx = cx - mb.x, dy = cy - mb.y;
    mb.x = cx; mb.y = cy;
    state.matchsticks.forEach((ms) => {
      if (ms.boxUid === mb.uid && ms.restingOnBox) { ms.x += dx; ms.y += dy; ms.lastX = ms.x; ms.lastY = ms.y; }
    });
  }

  function moveMatchstick(ms, nx, ny) {
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 16, b.maxX - 16);
    const cy = clamp(ny, b.minY + 16, b.maxY - 16);
    const dx = cx - ms.lastX, dy = cy - ms.lastY;
    const spd = Math.hypot(dx, dy);
    ms.x = cx; ms.y = cy;

    if (!ms.isLit && !ms.isCharred) {
      const headX = ms.x - 28, headY = ms.y;
      for (const mb of state.matchboxes) {
        const onBox = Math.abs(headX - mb.x) <= mb.w * 0.62 && headY >= mb.y - mb.h - 10 && headY <= mb.y + 12;
        if (onBox && spd > 1.8) {
          ms.strikeDist += spd;
          if (Math.random() < 0.35) sfx('playMatchStrike', false);
          if (Math.random() < 0.5) state.sparks.push({ x: headX, y: headY, vx: (Math.random() - 0.5) * 95, vy: -30 - Math.random() * 55, life: 0.25, maxLife: 0.25, color: '#fde047' });
          if (ms.strikeDist >= 18) {
            ms.isLit = true; ms.burnTime = 0;
            sfx('playMatchStrike', true);
            if (ms.restingOnBox) { ms.restingOnBox = false; spawnRestingMatchstick(mb); }
            for (let i = 0; i < 10; i++) state.sparks.push({ x: headX, y: headY, vx: (Math.random() - 0.5) * 140, vy: -40 - Math.random() * 90, life: 0.35, maxLife: 0.35, color: '#fbbf24' });
          }
        }
      }
    } else if (ms.isLit) {
      if (Math.abs(dx) > 10) {
        const dir = dx > 0 ? 1 : -1;
        if (ms.lastFlickDir !== 0 && dir !== ms.lastFlickDir) {
          ms.flickCount += 1;
          if (ms.flickCount >= 3) {
            ms.isLit = false; ms.isCharred = true;
            for (let i = 0; i < 6; i++) state.smoke.push({ x: ms.x - 28, y: ms.y, vx: (Math.random() - 0.5) * 18, vy: -28 - Math.random() * 20, r: 4 + Math.random() * 4, life: 0.9, maxLife: 0.9 });
          }
        }
        ms.lastFlickDir = dir;
      }
      const headX = ms.x - 28, headY = ms.y;
      state.spiritLamps.forEach((lamp) => {
        if (lamp.isOpen && !lamp.isLit && dist(headX, headY, lamp.x, lamp.y - 72) < 32) {
          lamp.isLit = true;
          sfx('playFlameIgnite', 0.9);
        }
      });
    }

    if (ms.restingOnBox) {
      const home = state.matchboxes.find((m) => m.uid === ms.boxUid);
      if (home && dist(ms.x, ms.y, home.x + 2, home.y - 7) > 26) { ms.restingOnBox = false; spawnRestingMatchstick(home); }
    }
    ms.lastX = cx; ms.lastY = cy;
  }

  function moveTubeRack(rack, nx, ny) {
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + rack.w * 0.5 + 8, b.maxX - rack.w * 0.5 - 8);
    const cy = clamp(ny, b.minY + rack.h + 18, b.maxY - 10);
    const dx = cx - rack.x, dy = cy - rack.y;
    rack.x = cx; rack.y = cy;
    syncRackSlots(rack);
    state.vessels.forEach((v) => {
      if (v.inRack && v.rackUid === rack.uid) {
        v.x += dx; v.y += dy;
        v.solids.forEach((s) => { s.y += dy; });
        v.bubbles.forEach((bb) => { bb.y += dy; });
      }
    });
  }

  function moveWaterBath(wb, nx, ny) {
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + wb.w * 0.5 + 10, b.maxX - wb.w * 0.5 - 10);
    const cy = clamp(ny, b.minY + wb.h + 18, b.maxY - 10);
    const dx = cx - wb.x, dy = cy - wb.y;
    wb.x = cx; wb.y = cy;
    state.vessels.forEach((v) => { if (v.inWaterBathUid === wb.uid) { v.x += dx; v.y += dy; v.solids.forEach((s) => { s.y += dy; }); } });
    wb.naPieces.forEach((na) => { na.x += dx; });
  }

  function moveIronStandBody(st, nx, ny) {
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 46, b.maxX - 96);
    const cy = clamp(ny, b.minY + st.rodH + 14, b.maxY - 10);
    const dx = cx - st.x, dy = cy - st.y;
    st.x = cx; st.y = cy; st.clampY += dy;
    if (st.clampedVesselUid) {
      const v = state.vessels.find((item) => item.uid === st.clampedVesselUid);
      if (v) { v.x += dx; v.y += dy; v.solids.forEach((s) => { s.y += dy; }); }
    }
  }

  function slideIronStandClamp(st, ny) {
    adjustIronStandClamp(st, st.x + st.armLength, ny);
  }

  function adjustIronStandClamp(st, targetJawX, ny) {
    const minClampY = st.y - st.rodH + 28;
    let maxClampY = st.y - 68;
    const newArmLen = clamp(targetJawX - st.x, IRON_ARM_MIN, IRON_ARM_MAX);
    const jawX = st.x + newArmLen;
    if (st.clampedVesselUid) {
      const v = state.vessels.find((item) => item.uid === st.clampedVesselUid);
      if (v) {
        let maxBotY = getFloorY();
        for (const wb of state.waterBaths) if (Math.abs(jawX - wb.x) < wb.w * 0.44) maxBotY = Math.min(maxBotY, wb.y - 5);
        maxClampY = Math.min(maxClampY, maxBotY - v.bounds.h * (2 / 3) * Math.cos(st.clampAngle || 0));
        const newClampY = clamp(ny, minClampY, maxClampY);
        const dy = newClampY - st.clampY;
        st.armLength = newArmLen;
        st.clampY = newClampY;
        v.x = jawX; v.y = st.clampY + v.bounds.h * (2 / 3);
        v.solids.forEach((s) => { s.y += dy; });
        updateTubeWaterBathMembership(v);
        return;
      }
    }
    st.armLength = newArmLen;
    st.clampY = clamp(ny, minClampY, maxClampY);
  }

  function rotateIronStandClamp(st, wx, wy) {
    const jawX = st.x + st.armLength;
    const jawY = st.clampY;
    // Compute intuitive tilt angle from pointer relative to clamp pivot
    const dx = wx - jawX;
    const dy = wy - jawY;
    // If dragging the swivel knob on the left/right or bottom/top of clamp, map cleanly to -0.58..+0.78 rad
    const rawAng = Math.atan2(dx, -dy);
    // Allow natural dragging either above or below pivot
    let ang = rawAng;
    if (dy > 10) ang = Math.atan2(-dx, dy);
    st.clampAngle = clamp(ang, -0.58, 0.78);
  }

  function updateTubeWaterBathMembership(v) {
    const prevUid = v.inWaterBathUid;
    for (const wb of state.waterBaths) {
      const wbTopY = wb.y - wb.h;
      const maxHalfX = wb.w * 0.5 - v.bounds.w * 0.5 - 10;
      if (prevUid === wb.uid) {
        if (v.y < wbTopY - 6) v.inWaterBathUid = null;
        else { v.x = clamp(v.x, wb.x - maxHalfX, wb.x + maxHalfX); v.y = Math.min(v.y, wb.y - 5); }
        return;
      } else if (!prevUid && Math.abs(v.x - wb.x) <= maxHalfX && v.y >= wbTopY + 4 && v.y <= wb.y + 8) {
        v.inWaterBathUid = wb.uid;
        v.x = clamp(v.x, wb.x - maxHalfX, wb.x + maxHalfX);
        v.y = Math.min(v.y, wb.y - 5);
        return;
      }
    }
  }

  function moveVessel(v, nx, ny) {
    const b = getVisibleWorldBounds();
    if (v.kind === 'watch_glass') {
      const cx = clamp(nx, b.minX + 48, b.maxX - 48);
      const cy = clamp(ny, b.minY + 34, b.maxY - 12);
      const dx = cx - v.x, dy = cy - v.y;
      v.x = cx; v.y = cy;
      state.paperStrips.forEach((ps) => {
        if (Math.abs(ps.x - (v.x - dx)) < 42 && Math.abs(ps.y - (v.y - dy - 6)) < 22) { ps.x += dx; ps.y += dy; }
      });
      return 'moved';
    }

    if (v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder') {
      const cx = clamp(nx, b.minX + v.bounds.w * 0.5 + 6, b.maxX - v.bounds.w * 0.5 - 6);
      const cy = clamp(ny, b.minY + 34, b.maxY - 10);
      const dx = cx - v.x, dy = cy - v.y;
      v.x = cx; v.y = cy;
      v.isLiftingBottom = false;
      v.solids.forEach((s) => { s.y += dy; });
      v.bubbles.forEach((bb) => { bb.y += dy; });
      if (Math.abs(dx) > 5 && v.liquidVol > 2) {
        v.stirEnergy = clamp((v.stirEnergy || 0) + Math.abs(dx) * 0.03, 0, 1);
        v.swirlTimer = 0.6;
      }
      state.vessels.forEach((other) => {
        if (other.inBeakerUid === v.uid) {
          other.x += dx; other.y += dy;
          other.solids.forEach((s) => { s.y += dy; });
          other.bubbles.forEach((bb) => { bb.y += dy; });
        }
      });
      // Two-stage tactile pouring: approaching mouth tilts beaker ready; user then lifts bottom UP to pour!
      v.pourTargetUid = null;
      v.pourTargetAcetyleneUid = null;
      v.pourViaFunnelUid = null;
      v.pourReady = false;
      v.pourTargetTilt = 0;
      if (v.liquidVol > 0.3 && !v.stoppered) {
        // 1. Check proximity to Acetylene Rig's Separatory Funnel / seated Glass Funnel
        let bestAcRig = null, bestAcD = 999, viaFunnel = null;
        for (const rig of (state.acetyleneRigs || [])) {
          const seatedF = (state.accessories || []).find((ac) => ac.type === 'glass_funnel' && ac.seatedOnRigUid === rig.uid);
          const tX = rig.sepX;
          const tY = seatedF ? (rig.sepY - 118) : (rig.sepY - 77);
          const srcMouthY = v.y - v.bounds.h;
          const dxA = v.x - tX;
          const dyA = srcMouthY - tY;
          if (Math.abs(dxA) >= 6 && Math.abs(dxA) <= 116 && dyA >= -118 && dyA <= 84) {
            const d = Math.hypot(dxA, dyA);
            if (d < bestAcD) { bestAcD = d; bestAcRig = rig; viaFunnel = seatedF || null; }
          }
        }
        if (bestAcRig) {
          if (!bestAcRig.topStopperOpen) {
            logReaction('ac_open_sep_stopper', '⚠️ Hãy kéo mở nút thủy tinh trên đỉnh phễu chiết (như mở nắp lọ hóa chất) và đặt phễu thủy tinh vào trước khi rót nước!', '⚠️ Pull the top glass stopper off the separatory funnel (like uncapping a bottle) and seat the glass funnel before pouring water!', 'Kéo mở nút phễu chiết → Đặt phễu thủy tinh → Rót H₂O');
          } else {
            const side = v.x <= bestAcRig.sepX ? 1 : -1;
            v.pourTargetAcetyleneUid = bestAcRig.uid;
            v.pourViaFunnelUid = viaFunnel ? viaFunnel.uid : null;
            v.pourSide = side;
            v.pourReady = true;
            v.pourTargetTilt = side * BEAKER_READY_TILT;
            return 'moved';
          }
        }

        let bestDst = null, bestDist = 999;
        for (const dst of state.vessels) {
          if (dst.uid === v.uid || !isLiquidContainer(dst) || dst.cracked || dst.clampedBy || dst.stoppered) continue;
          const dstMouth = getVesselMouthPos(dst);
          const srcMouthY = v.y - v.bounds.h;
          const maxDx = dst.kind === 'tube' ? 76 : 98;
          const dxM = v.x - dstMouth.x;
          const dyM = srcMouthY - dstMouth.y;
          if (Math.abs(dxM) >= 12 && Math.abs(dxM) <= maxDx && dyM >= -102 && dyM <= 54) {
            const d = Math.hypot(dxM, dyM);
            if (d < bestDist) { bestDist = d; bestDst = dst; }
          }
        }
        if (bestDst) {
          const side = v.x <= bestDst.x ? 1 : -1;
          v.pourTargetUid = bestDst.uid;
          v.pourSide = side;
          v.pourReady = true;
          v.pourTargetTilt = side * BEAKER_READY_TILT;
        }
      }
      return 'moved';
    }

    if (v.ironStandUid) {
      const st = state.ironStands.find((s) => s.uid === v.ironStandUid);
      const jawX = st ? st.x + st.armLength : v.x;
      if (Math.abs(nx - jawX) > 36) releaseIronClamp(v);
      else if (st) { slideIronStandClamp(st, ny - v.bounds.h * (2 / 3)); return 'moved'; }
    }

    if (v.inRack) { v.inRack = false; v.rackUid = null; v.slotIndex = -1; }
    if (v.inBeakerUid) { v.inBeakerUid = null; v.beakerSlot = -1; }
    let cx = clamp(nx, b.minX + 16, b.maxX - 16);
    let cy = clamp(ny, b.minY + v.bounds.h + 10, b.maxY - 12);
    const oldY = v.y;

    if (v.inWaterBathUid) {
      const wb = state.waterBaths.find((w) => w.uid === v.inWaterBathUid);
      if (wb) {
        const wbTopY = wb.y - wb.h;
        const maxHalfX = wb.w * 0.5 - v.bounds.w * 0.5 - 10;
        if (cy < wbTopY - 6) v.inWaterBathUid = null;
        else { cx = clamp(cx, wb.x - maxHalfX, wb.x + maxHalfX); cy = Math.min(cy, wb.y - 5); }
      } else v.inWaterBathUid = null;
    } else {
      for (const wb of state.waterBaths) {
        const wbTopY = wb.y - wb.h;
        const maxHalfX = wb.w * 0.5 - v.bounds.w * 0.5 - 10;
        if (Math.abs(cx - wb.x) <= maxHalfX && cy >= wbTopY + 4 && oldY < wbTopY + 26) {
          v.inWaterBathUid = wb.uid;
          cx = clamp(cx, wb.x - maxHalfX, wb.x + maxHalfX);
          cy = Math.min(cy, wb.y - 5);
          break;
        }
      }
    }

    const moveDx = Math.abs(cx - v.x);
    if (moveDx > 7 && v.inWaterBathUid && (v.reagents.AgNO3 || 0) > 0.4 && (v.reagents.NH3 || 0) > 0.4 && v.temp > 45) {
      v.shakenInHotBath = true;
    }
    if (moveDx > 6 && v.solids.some((s) => s.chemId === 'Fe') && v.solids.some((s) => s.chemId === 'S')) {
      v.feMixed = true;
    }

    v.x = cx; v.y = cy;
    const dy = v.y - oldY;
    v.solids.forEach((s) => { s.y += dy; });
    v.bubbles.forEach((bb) => { bb.y += dy; });

    // Vessel-to-vessel pouring: tube -> tube pouring is ONLY allowed in Conservation of Mass (k8_b5_conservation_mass)!
    v.pourTargetUid = null;
    const isStopperedByDelivery = state.deliveryTubes.some((dt) => dt.sourceVesselUid === v.uid);
    if (v.liquidVol > 0.3 && !v.clampedBy && !v.ironStandUid && !v.inRack && !v.inBeakerUid && !v.stoppered && !v.gasNO2 && !isStopperedByDelivery) {
      const allowTubeToTubePour = (state.experimentId === 'k8_b5_conservation_mass');
      let bestDst = null, bestDist = 999;
      for (const dst of state.vessels) {
        if (dst.uid === v.uid || !isLiquidContainer(dst) || dst.cracked || dst.clampedBy || dst.stoppered || dst.gasNO2) continue;
        if (v.kind === 'tube' && dst.kind === 'tube' && !allowTubeToTubePour) continue;
        const dstMouth = getVesselMouthPos(dst);
        const srcMouthY = v.y - v.bounds.h;
        const maxDx = dst.kind === 'tube' ? 66 : 84;
        const dxM = v.x - dstMouth.x;
        const dyM = srcMouthY - dstMouth.y;
        if (Math.abs(dxM) >= 10 && Math.abs(dxM) <= maxDx && dyM >= -95 && dyM <= 48) {
          const d = Math.hypot(dxM, dyM);
          if (d < bestDist) { bestDist = d; bestDst = dst; }
        }
      }
      if (bestDst) {
        v.pourTargetUid = bestDst.uid;
        v.pourSide = v.x <= bestDst.x ? 1 : -1;
      }
    }

    if (v.ironDetachLockX !== null && Math.abs(v.x - v.ironDetachLockX) > 48) v.ironDetachLockX = null;

    if (!v.clampedBy && !v.ironStandUid && !v.pourTargetUid && v.ironDetachLockX === null) {
      for (const st of state.ironStands) {
        if (st.clampedVesselUid) continue;
        const jawX = st.x + st.armLength;
        const tubeOneThirdY = v.y - v.bounds.h * (2 / 3);
        if (dist(v.x, tubeOneThirdY, jawX, st.clampY) < 40) {
          const snapY = st.clampY + v.bounds.h * (2 / 3);
          const snapDy = snapY - v.y;
          v.x = jawX; v.y = snapY;
          v.solids.forEach((s) => { s.y += snapDy; });
          v.ironStandUid = st.uid; st.clampedVesselUid = v.uid;
          updateTubeWaterBathMembership(v);
          sfx('playGlassClink', 1.05);
          return 'snapped_iron';
        }
      }
    }
    return 'moved';
  }

  function tryDockTubeToRackOrBath(v) {
    if (v.kind === 'watch_glass') {
      for (const ins of state.instruments) {
        if (ins.type === 'scale' && Math.abs(v.x - ins.x) < 58 && Math.abs(v.y - (ins.y - ins.h)) < 32) {
          v.x = ins.x; v.y = ins.y - ins.h - 2;
          sfx('playGlassClink', 0.9);
          return;
        }
      }
      return;
    }

    if (v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder') {
      v.isLiftingBottom = false;
      // Keep beaker/flask poised in its ready-to-pour tilt when released near funnel or target vessel!
      if (v.pourReady && v.liquidVol > 0.2 && !v.stoppered) {
        const side = v.pourSide || 1;
        const hw = v.bounds.w * 0.5, h = v.bounds.h;
        if (v.pourTargetAcetyleneUid) {
          const rig = (state.acetyleneRigs || []).find((r) => r.uid === v.pourTargetAcetyleneUid && r.topStopperOpen);
          if (rig) {
            const seatedF = (state.accessories || []).find((ac) => ac.type === 'glass_funnel' && ac.seatedOnRigUid === rig.uid);
            const tX = rig.sepX;
            const tY = seatedF ? (rig.sepY - 118) : (rig.sepY - 77);
            const targetX = tX - side * (hw + 7);
            const targetY = tY + h - 22;
            const dy = targetY - v.y;
            v.x = targetX; v.y = targetY;
            v.solids.forEach((s) => { s.y += dy; });
            v.bubbles.forEach((bb) => { bb.y += dy; });
            v.pourViaFunnelUid = seatedF ? seatedF.uid : null;
            v.pourTargetTilt = side * BEAKER_READY_TILT;
            return;
          }
        } else if (v.pourTargetUid) {
          const dst = state.vessels.find((item) => item.uid === v.pourTargetUid && !item.cracked && !item.stoppered);
          if (dst) {
            const dstMouth = getVesselMouthPos(dst);
            const targetX = dstMouth.x - side * (hw + (dst.kind === 'tube' ? 6 : 12));
            const targetY = dstMouth.y + h - 24;
            const dy = targetY - v.y;
            v.x = targetX; v.y = targetY;
            v.solids.forEach((s) => { s.y += dy; });
            v.bubbles.forEach((bb) => { bb.y += dy; });
            v.pourTargetTilt = side * BEAKER_READY_TILT;
            return;
          }
        }
      }
      v.pourReady = false;
      v.pourTargetTilt = 0;
      v.pourTargetUid = null;
      v.pourTargetAcetyleneUid = null;
      v.pourViaFunnelUid = null;
      for (const tr of state.tripods) {
        const topY = tr.y - tr.h;
        if (Math.abs(v.x - tr.x) < 52 && Math.abs(v.y - topY) < 34) {
          const dy = (topY - 2) - v.y;
          v.x = tr.x; v.y = topY - 2;
          v.solids.forEach((s) => { s.y += dy; });
          sfx('playGlassClink', 0.95);
          return;
        }
      }
      for (const ins of state.instruments) {
        if (ins.type === 'scale' && Math.abs(v.x - ins.x) < 60 && Math.abs(v.y - (ins.y - ins.h)) < 36) {
          const dx = ins.x - v.x;
          const dy = (ins.y - ins.h - 3) - v.y;
          v.x = ins.x; v.y = ins.y - ins.h - 3;
          v.solids.forEach((s) => { s.y += dy; });
          state.vessels.forEach((other) => {
            if (other.inBeakerUid === v.uid) {
              other.x += dx; other.y += dy;
              other.solids.forEach((s) => { s.y += dy; });
            }
          });
          sfx('playGlassClink', 0.92);
          return;
        }
      }
      const fy = getFloorY();
      if (Math.abs(v.y - fy) < 30) {
        const dy = fy - v.y;
        v.y = fy; v.solids.forEach((s) => { s.y += dy; });
        state.vessels.forEach((other) => { if (other.inBeakerUid === v.uid) { other.y += dy; other.solids.forEach((s) => { s.y += dy; }); } });
      }
      return;
    }

    if (v.kind !== 'tube' || v.clampedBy || v.ironStandUid) return;
    v.pourTargetUid = null;
    if (v.inWaterBathUid) {
      const wb = state.waterBaths.find((w) => w.uid === v.inWaterBathUid);
      if (wb) { const dy = (wb.y - 5) - v.y; v.y = wb.y - 5; v.solids.forEach((s) => { s.y += dy; }); sfx('playGlassClink', 0.85); }
      return;
    }
    // Check docking inside a 250 mL Beaker (holds up to 2 test tubes side by side!)
    for (const bk of state.vessels) {
      if (bk.kind !== 'beaker') continue;
      if (Math.abs(v.x - bk.x) < bk.bounds.w * 0.52 && v.y >= bk.y - bk.bounds.h - 24 && v.y <= bk.y + 22) {
        const slot0Taken = state.vessels.some((o) => o.uid !== v.uid && o.inBeakerUid === bk.uid && o.beakerSlot === 0);
        const slot1Taken = state.vessels.some((o) => o.uid !== v.uid && o.inBeakerUid === bk.uid && o.beakerSlot === 1);
        let pickSlot = -1;
        if (!slot0Taken && !slot1Taken) pickSlot = v.x <= bk.x ? 0 : 1;
        else if (!slot0Taken) pickSlot = 0;
        else if (!slot1Taken) pickSlot = 1;
        if (pickSlot !== -1) {
          const tx = bk.x + (pickSlot === 0 ? -15 : 15);
          const ty = bk.y - 6;
          const dy = ty - v.y;
          v.x = tx; v.y = ty;
          v.solids.forEach((s) => { s.y += dy; });
          v.inBeakerUid = bk.uid; v.beakerSlot = pickSlot;
          sfx('playGlassClink', 1.02);
          return;
        }
      }
    }
    // Check resting on an Electronic Scale pan!
    for (const ins of state.instruments) {
      if (ins.type === 'scale' && Math.abs(v.x - ins.x) < 52 && Math.abs(v.y - (ins.y - ins.h)) < 26) {
        const dy = (ins.y - ins.h) - v.y;
        v.y = ins.y - ins.h;
        v.solids.forEach((s) => { s.y += dy; });
        sfx('playGlassClink', 0.95);
        return;
      }
    }
    for (const rk of state.racks) {
      for (const sl of rk.slots) {
        if (state.vessels.some((other) => other.uid !== v.uid && other.inRack && other.rackUid === rk.uid && other.slotIndex === sl.index)) continue;
        if (Math.abs(v.x - sl.x) < 28 && Math.abs(v.y - sl.bottomY) < 42) {
          const dy = sl.bottomY - v.y;
          v.x = sl.x; v.y = sl.bottomY;
          v.solids.forEach((s) => { s.y += dy; });
          v.inRack = true; v.rackUid = rk.uid; v.slotIndex = sl.index;
          sfx('playGlassClink', 1.1);
          return;
        }
      }
    }
  }

  function moveWoodenClamp(cl, nx, ny) {
    const b = getVisibleWorldBounds();
    if (cl.clampedVesselUid) {
      const v = state.vessels.find((item) => item.uid === cl.clampedVesselUid);
      if (v) {
        v.heldX = clamp(nx, b.minX + 34, b.maxX - 34);
        v.heldY = clamp(ny, b.minY + 46, b.maxY - 66);
        cl.x = v.heldX; cl.y = v.heldY;
        return 'moved';
      }
      cl.clampedVesselUid = null;
    }
    cl.x = clamp(nx, b.minX + 24, b.maxX - 24);
    cl.y = clamp(ny, b.minY + 24, b.maxY - 24);
    for (const v of state.vessels) {
      if (v.kind !== 'tube' || v.clampedBy || v.ironStandUid) continue;
      const targetY = (v.y - v.bounds.h) + v.bounds.h / 3;
      if (Math.abs(cl.x - v.x) < 44 && Math.abs(cl.y - targetY) < 52) {
        v.inRack = false; v.rackUid = null; v.slotIndex = -1; v.inWaterBathUid = null;
        v.clampedBy = cl.uid; v.tilt = CLAMP_TILT; v.heldX = v.x; v.heldY = targetY;
        cl.clampedVesselUid = v.uid; cl.x = v.heldX; cl.y = v.heldY;
        sfx('playGlassClink', 0.92);
        return 'snapped';
      }
    }
    return 'moved';
  }

  function moveDropper(d, nx, ny) {
    const b = getVisibleWorldBounds();
    let cx = clamp(nx, b.minX + 12, b.maxX - 12);
    let cy = clamp(ny, b.minY + 24, b.maxY - 24);
    const tipOffset = 62;

    if (d.insideTargetUid) {
      if (d.insideTargetKind === 'bottle') {
        const bot = state.bottles.find((item) => item.uid === d.insideTargetUid);
        if (bot && bot.isOpen) {
          const mouthY = bot.y - bot.h + 14;
          if (cy + tipOffset < mouthY - 4) { d.insideTargetUid = null; d.insideTargetKind = null; }
          else { d.x = clamp(cx, bot.x - 8, bot.x + 8); d.y = Math.min(cy, bot.y - 12 - tipOffset); return; }
        } else { d.insideTargetUid = null; d.insideTargetKind = null; }
      } else if (d.insideTargetKind === 'tube') {
        const v = state.vessels.find((item) => item.uid === d.insideTargetUid);
        if (v && !v.clampedBy) {
          const mouthY = v.y - v.bounds.h;
          if (cy + tipOffset < mouthY - 4) { d.insideTargetUid = null; d.insideTargetKind = null; }
          else { d.x = clamp(cx, v.x - 6, v.x + 6); d.y = Math.min(cy, v.y - 12 - tipOffset); return; }
        } else { d.insideTargetUid = null; d.insideTargetKind = null; }
      }
    }

    const tipY = cy + tipOffset;
    for (const bot of state.bottles) {
      if (bot.state !== 'liquid' || !bot.isOpen) continue;
      const mouthY = bot.y - bot.h + 14;
      if (Math.abs(cx - bot.x) <= 22 && tipY >= mouthY - 2 && tipY <= bot.y - 8) {
        d.insideTargetUid = bot.uid; d.insideTargetKind = 'bottle';
        d.x = clamp(cx, bot.x - 8, bot.x + 8); d.y = Math.min(cy, bot.y - 12 - tipOffset); return;
      }
    }
    for (const v of state.vessels) {
      if (!isLiquidContainer(v) || v.clampedBy) continue;
      const isStoppered = v.kind === 'tube' && state.deliveryTubes.some((dt) => dt.sourceVesselUid === v.uid);
      if (isStoppered || v.stoppered) continue;
      const mp = getVesselMouthPos(v);
      const mouthX = mp.x, mouthY = mp.y;
      const halfAllow = v.kind === 'tube' ? 20 : v.bounds.w * 0.44;
      if (Math.abs(cx - mouthX) <= halfAllow && tipY >= mouthY - 2 && tipY <= v.y - 8) {
        if (v.kind === 'tube' && Math.abs(mp.angle) < 0.08) {
          d.insideTargetUid = v.uid; d.insideTargetKind = 'tube';
          d.x = clamp(cx, v.x - 6, v.x + 6); d.y = Math.min(cy, v.y - 12 - tipOffset); return;
        }
      }
    }
    d.x = cx; d.y = cy;
  }

  function squeezeDropper(d) {
    d.bulbSqueeze = 1.0;
    const tipX = d.x, tipY = d.y + 62;
    // Check rinsing in distilled water wash bottle
    for (const ac of state.accessories) {
      if (ac.type === 'wash_bottle' && Math.abs(tipX - ac.x) <= 28 && tipY >= ac.y - ac.h && tipY <= ac.y) {
        d.lastChemId = null; d.chemId = null; d.fillLevel = 0; d.targetFillLevel = 0;
        sfx('playLiquidDrop');
        return 'rinsed';
      }
    }
    for (const bot of state.bottles) {
      if (bot.state !== 'liquid' || !bot.isOpen) continue;
      const mouthY = bot.y - bot.h + 14;
      if (Math.abs(tipX - bot.x) <= 20 && tipY >= mouthY - 6 && tipY <= bot.y) {
        if (d.lastChemId && d.lastChemId !== bot.chemId && d.lastChemId !== 'H2O' && bot.chemId !== 'H2O') {
          logReaction('cross_contamination_warn', `⚠️ Cảnh báo nhiễm chéo ống hút: Đã dùng chung ống hút giữa ${d.lastChemId} và ${bot.chemId} mà chưa tráng nước cất! Hãy dùng ống hút riêng cho mỗi lọ.`, `⚠️ Dropper cross-contamination: Reused dropper between ${d.lastChemId} and ${bot.chemId} without rinsing! Use dedicated droppers.`, 'Tránh nhiễm chéo hóa chất');
        }
        d.chemId = bot.chemId; d.lastChemId = bot.chemId; d.targetFillLevel = 1.0; d.fillLevel = Math.max(d.fillLevel, 0.28);
        sfx('playDropperSqueeze', true);
        return 'drawn';
      }
    }
    if (!d.chemId || d.fillLevel <= 0.02) return 'empty';
    sfx('playDropperSqueeze', false);

    const chem = NS.CHEMICALS && NS.CHEMICALS[d.chemId];
    const col = chem ? chem.color : 'rgba(226,240,252,0.5)';
    const isIndicator = d.chemId === 'Phenolphthalein' || d.chemId === 'MethylOrange';

    let overWatchGlass = state.vessels.some((v) => v.kind === 'watch_glass' && Math.abs(tipX - v.x) < 46 && tipY < v.y + 10 && tipY > v.y - 150)
      || state.paperStrips.some((ps) => Math.abs(tipX - ps.x) < 28 && tipY < ps.y + 10 && tipY > ps.y - 150);

    // Finer drop resolution for neutralization (#013) so pink fades step by step!
    let fraction = 0.20, dropCount = 4, totalVol = FULL_DRAW_TUBE_VOL * 0.20, totalUnits = 2.6;
    if (overWatchGlass) { fraction = 0.12; dropCount = 2; totalVol = 1.6; totalUnits = 1.2; }
    else if (isIndicator) { fraction = 0.125; dropCount = 3; totalVol = 2.0; totalUnits = 1.4; }

    const actualFrac = Math.min(d.fillLevel, fraction);
    d.fillLevel = Math.max(0, d.fillLevel - actualFrac);
    d.targetFillLevel = Math.max(0, d.targetFillLevel - actualFrac);

    const perDropVol = (totalVol * (actualFrac / fraction)) / dropCount;
    const perDropUnits = (totalUnits * (actualFrac / fraction)) / dropCount;
    for (let i = 0; i < dropCount; i++) {
      state.fallingDrops.push({ uid: nextUid('drop'), chemId: d.chemId, color: col, x: tipX + (Math.random() - 0.5) * 1.4, y: tipY + 2, vy: 55, delay: i * 0.065, vol: perDropVol, units: perDropUnits });
    }
    if (d.fillLevel <= 0.01) { d.fillLevel = 0; d.targetFillLevel = 0; }
    return 'dispensed';
  }

  function movePipette(p, nx, ny) {
    const b = getVisibleWorldBounds();
    p.x = clamp(nx, b.minX + 14, b.maxX - 14);
    p.y = clamp(ny, b.minY + 34, b.maxY - 34);
  }

  function squeezePipette(p) {
    p.bulbSqueeze = 1.0;
    const tipX = p.x, tipY = p.y + 74;
    for (const bot of state.bottles) {
      if (bot.state !== 'liquid' || !bot.isOpen) continue;
      if (Math.abs(tipX - bot.x) <= 24 && tipY >= bot.y - bot.h + 10 && tipY <= bot.y) {
        p.chemId = bot.chemId; p.volumeMl = 10.0; p.targetFillLevel = 1.0; p.fillLevel = 0.4;
        sfx('playDropperSqueeze', true);
        logReaction('pipette_drawn', `Pipette bầu 10 mL đã hút chính xác 10,0 mL dung dịch ${bot.chemId} đến đúng vạch ngấn cổ!`, `10 mL volumetric pipette drew exactly 10.0 mL of ${bot.chemId} to the calibration mark!`, 'V_pipette = 10,0 mL');
        return 'drawn';
      }
    }
    if (!p.chemId || p.volumeMl <= 0.1) return 'empty';
    // Dispense exact 10.0 mL into Erlenmeyer, Beaker, or Calorimeter below tip!
    for (const v of state.vessels) {
      if (!isLiquidContainer(v)) continue;
      if (Math.abs(tipX - v.x) <= v.bounds.w * 0.5 && tipY <= v.y && tipY >= v.y - v.bounds.h - 50) {
        const dVol = (p.volumeMl / (v.maxMl || 100)) * 100;
        addLiquidToVessel(v, p.chemId, Math.max(12, dVol), 5.0);
        v.titrationAnalyteMl = (v.titrationAnalyteMl || 0) + p.volumeMl;
        logReaction('pipette_dispensed', `Đã chuyển chính xác 10,0 mL ${p.chemId} từ Pipette bầu vào bình chuẩn độ!`, `Transferred exact 10.0 mL of ${p.chemId} from volumetric pipette into flask!`, 'V_mẫu = 10,0 mL');
        p.volumeMl = 0; p.fillLevel = 0; p.targetFillLevel = 0;
        sfx('playLiquidDrop');
        return 'dispensed';
      }
    }
    for (const ca of state.calorimeters) {
      if (Math.abs(tipX - ca.x) <= ca.w * 0.5 && tipY <= ca.y && tipY >= ca.y - ca.h - 50) {
        addLiquidToCalorimeter(ca, p.chemId, p.volumeMl);
        p.volumeMl = 0; p.fillLevel = 0; p.targetFillLevel = 0;
        sfx('playLiquidDrop');
        return 'dispensed';
      }
    }
    return 'empty';
  }

  function moveSpatula(sp, nx, ny) {
    const b = getVisibleWorldBounds();
    let cx = clamp(nx, b.minX + 16, b.maxX - 16);
    let cy = clamp(ny, b.minY + 20, b.maxY - 20);
    const bowlOffset = 46;

    let near = false;
    for (const bot of state.bottles) {
      if (bot.state !== 'solid' || !bot.isOpen) continue;
      if (Math.abs(cx - bot.x) <= 42 && cy + bowlOffset >= (bot.y - bot.h + 14) - 68 && cy + bowlOffset <= bot.y) { near = true; break; }
    }
    if (!near) {
      for (const v of state.vessels) {
        if (v.kind !== 'tube' && v.kind !== 'beaker') continue;
        const mp = getVesselMouthPos(v);
        const allowW = v.kind === 'beaker' ? v.bounds.w * 0.52 : 42;
        if (Math.abs(cx - mp.x) <= allowW && cy + bowlOffset >= mp.y - 68 && cy + bowlOffset <= v.y) { near = true; break; }
      }
    }
    sp.nearMouth = near;

    if (sp.insideTargetUid) {
      if (sp.insideTargetKind === 'bottle') {
        const bot = state.bottles.find((item) => item.uid === sp.insideTargetUid);
        if (bot && bot.isOpen) {
          const mouthY = bot.y - bot.h + 14;
          if (cy + bowlOffset < mouthY - 4) { sp.insideTargetUid = null; sp.insideTargetKind = null; sp.cooldown = 0; }
          else {
            cx = clamp(cx, bot.x - 10, bot.x + 10); cy = Math.min(cy, bot.y - 14 - bowlOffset);
            sp.x = cx; sp.y = cy; sp.verticalBlend = 1;
            const solidTopY = bot.y - (bot.h - 26) * 0.48;
            if (cy + bowlOffset >= solidTopY - 14 && !sp.hasSolid && sp.cooldown <= 0) { sp.chemId = bot.chemId; sp.hasSolid = true; sp.solidAmount = 1.0; sp.cooldown = 0.5; }
            return;
          }
        } else { sp.insideTargetUid = null; sp.insideTargetKind = null; }
      } else if (sp.insideTargetKind === 'tube') {
        const v = state.vessels.find((item) => item.uid === sp.insideTargetUid);
        if (v && !v.clampedBy) {
          const mouthY = v.y - v.bounds.h;
          if (cy + bowlOffset < mouthY - 4) { sp.insideTargetUid = null; sp.insideTargetKind = null; sp.cooldown = 0; }
          else {
            cx = clamp(cx, v.x - 5, v.x + 5); cy = Math.min(cy, v.y - 16 - bowlOffset);
            sp.x = cx; sp.y = cy; sp.verticalBlend = 1;
            if (sp.hasSolid && cy + bowlOffset >= mouthY + v.bounds.h * 0.25) dropSolidFromSpatulaIntoVessel(sp, v);
            return;
          }
        } else { sp.insideTargetUid = null; sp.insideTargetKind = null; }
      }
    }

    const bowlY = cy + bowlOffset;
    for (const bot of state.bottles) {
      if (bot.state !== 'solid' || !bot.isOpen) continue;
      const mouthY = bot.y - bot.h + 14;
      if (Math.abs(cx - bot.x) <= 22 && bowlY >= mouthY - 2 && bowlY <= bot.y - 6) {
        sp.insideTargetUid = bot.uid; sp.insideTargetKind = 'bottle'; sp.verticalBlend = 1;
        cx = clamp(cx, bot.x - 10, bot.x + 10); cy = Math.min(cy, bot.y - 14 - bowlOffset);
        sp.x = cx; sp.y = cy;
        const solidTopY = bot.y - (bot.h - 26) * 0.48;
        if (cy + bowlOffset >= solidTopY - 14 && !sp.hasSolid && sp.cooldown <= 0) { sp.chemId = bot.chemId; sp.hasSolid = true; sp.solidAmount = 1.0; sp.cooldown = 0.5; }
        return;
      }
    }
    for (const v of state.vessels) {
      if (!isLiquidContainer(v) && v.kind !== 'watch_glass') continue;
      const isStoppered = v.kind === 'tube' && state.deliveryTubes.some((dt) => dt.sourceVesselUid === v.uid);
      if (isStoppered || v.stoppered) continue;
      const mp = getVesselMouthPos(v);
      const bp = getVesselBottomPos(v);
      const mouthX = mp.x, mouthY = mp.y;
      if (v.kind === 'watch_glass') {
        if (Math.abs(cx - v.x) <= 40 && bowlY >= v.y - 26 && bowlY <= v.y + 4) {
          sp.x = cx; sp.y = cy; sp.verticalBlend = 1;
          if (sp.hasSolid) dropSolidFromSpatulaIntoVessel(sp, v);
          return;
        }
      } else if (v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder') {
        if (Math.abs(cx - v.x) <= v.bounds.w * 0.44 && bowlY >= mouthY - 2 && bowlY <= v.y - 6) {
          sp.x = cx; sp.y = cy; sp.verticalBlend = 1;
          if (sp.hasSolid && bowlY >= mouthY + v.bounds.h * 0.18) dropSolidFromSpatulaIntoVessel(sp, v);
          return;
        }
      } else if (Math.abs(mp.angle) < 0.08) {
        if (!v.clampedBy && Math.abs(cx - mouthX) <= 22 && bowlY >= mouthY - 2 && bowlY <= v.y - 6) {
          sp.insideTargetUid = v.uid; sp.insideTargetKind = 'tube'; sp.verticalBlend = 1;
          cx = clamp(cx, v.x - 5, v.x + 5); cy = Math.min(cy, v.y - 16 - bowlOffset);
          sp.x = cx; sp.y = cy;
          if (sp.hasSolid && cy + bowlOffset >= mouthY + v.bounds.h * 0.25) dropSolidFromSpatulaIntoVessel(sp, v);
          return;
        }
      } else {
        const dMouth = dist(cx, bowlY, mouthX, mouthY);
        const maxBottomY = Math.max(mouthY + 40, bp.y);
        if ((dMouth <= 26 || (Math.abs(cx - mouthX) <= 24 && bowlY >= mouthY - 4 && bowlY <= maxBottomY)) && bowlY >= mouthY - 6) {
          sp.x = cx; sp.y = cy; sp.verticalBlend = 1;
          if (sp.hasSolid && bowlY >= mouthY + 8) dropSolidFromSpatulaIntoVessel(sp, v);
          return;
        }
      }
    }

    // Dropping CaC2 solid with spatula into open Wurtz flask of an Acetylene Rig!
    if (sp.hasSolid && sp.chemId === 'CaC2') {
      for (const rig of (state.acetyleneRigs || [])) {
        if (!rig.sepInFlask && Math.abs(cx - rig.flaskX) < 24 && bowlY >= rig.flaskY - 166 && bowlY <= rig.flaskY - 96) {
          rig.cac2Left = clamp(rig.cac2Left + 0.38, 0, 1);
          sp.hasSolid = false; sp.chemId = null; sp.tiltAnim = 1.0; sp.cooldown = 0.45;
          sfx('playPowderPour');
          logReaction('ac_added_cac2', 'Đã dùng thìa xúc thêm đất đèn CaC₂ vào bình cầu có nhánh!', 'Added fresh calcium carbide (CaC₂) chunks into the side-arm flask with the spatula!', 'Nạp thêm CaC₂ vào bình cầu');
          break;
        }
      }
    }

    // Dropping solid into Calorimeter (e.g. NH4Cl endothermic test #039!)
    if (sp.hasSolid) {
      for (const ca of state.calorimeters) {
        if (Math.abs(cx - ca.x) < ca.w * 0.45 && bowlY >= ca.y - ca.h - 14 && bowlY <= ca.y - 8) {
          addSolidToCalorimeter(ca, sp.chemId, 1.0);
          sp.hasSolid = false; sp.chemId = null; sp.tiltAnim = 1.0; sp.cooldown = 0.45;
          sfx('playPowderPour');
          break;
        }
      }
    }

    // Dropping Group IA alkali metals (Li, Na, K) into cold water trough (with safety warning to use forceps!)
    if (sp.hasSolid && (sp.chemId === 'Li' || sp.chemId === 'Na' || sp.chemId === 'K')) {
      for (const wb of state.waterBaths) {
        const waterTopY = wb.y - wb.h * 0.72;
        if (Math.abs(cx - wb.x) < wb.w * 0.42 && bowlY >= wb.y - wb.h - 14 && bowlY <= waterTopY + 14) {
          logReaction('alkali_use_forceps_warn', '⚠️ Lưu ý an toàn SGK: Nên dùng panh gắp (forceps) và giấy lọc thấm khô dầu hỏa khi lấy kim loại kiềm Li/Na/K thay vì dùng thìa!', '⚠️ Safety note: Always use metal forceps and blot oil on filter paper when handling Li/Na/K instead of a spatula!', 'Dùng panh + giấy lọc cho kim loại kiềm');
          dropAlkaliIntoWaterBath(wb, cx, sp.chemId, false);
          sp.hasSolid = false; sp.chemId = null; sp.tiltAnim = 1.0; sp.cooldown = 0.45;
          break;
        }
      }
    }
    sp.x = cx; sp.y = cy;
  }

  function dropSolidFromSpatulaIntoVessel(sp, v) {
    const chemId = sp.chemId;
    sp.hasSolid = false; sp.chemId = null; sp.tiltAnim = 1.0; sp.cooldown = 0.4;
    sfx('playPowderPour');
    const chem = NS.CHEMICALS && NS.CHEMICALS[chemId];
    const form = (chem && chem.solidForm) || 'granules';
    const isFine = form === 'powder' || form === 'crystals';
    // Strictly equal 1.00 g total mass per scoop for CaCO3 chips vs CaCO3_pwd (#010, #042) and exact 0.90 g NaCl in saline lab (#006)!
    const count = form === 'powder' ? 14 : (form === 'crystals' ? 9 : ((form === 'tablet' || form === 'nail' || form === 'nail_cu' || form === 'nail_zn' || form === 'cu_wire') ? 1 : (chemId === 'CuSO4_s' ? 6 : 2)));
    const scoopTotalMass = (state.experimentId === 'k8_b4_saline_09' && chemId === 'NaCl_s') ? 0.90 : ((chemId === 'CaCO3' || chemId === 'CaCO3_pwd') ? 1.00 : ((chemId === 'Fe' || chemId === 'Zn') && state.experimentId === 'k8_b7_rate_conc' ? 0.50 : null));
    const activeCount = (isFine || chemId === 'CuSO4_s') ? 3 : count;
    const perMass = scoopTotalMass !== null ? (scoopTotalMass / activeCount) : ((isFine || chemId === 'CuSO4_s') ? 0.50 : 1.0);
    const mp = getVesselMouthPos(v);
    const ang = v.kind === 'tube' ? getTubeAngle(v) : 0;
    const isTiltedTube = v.kind === 'tube' && Math.abs(ang) > 0.03;
    const ax = -Math.sin(ang), ay = Math.cos(ang);
    const px = Math.cos(ang), py = Math.sin(ang);
    const wallSign = ang >= 0 ? 1 : -1;
    const innerWallR = v.bounds.w * 0.5 - 3.3;

    for (let i = 0; i < count; i++) {
      const isVisOnly = (isFine && i >= 3) || (chemId === 'CuSO4_s' && i >= 3);
      if (isTiltedTube) {
        const sInit = 6 + i * (isFine ? 2.4 : 4.2);
        const radInit = wallSign * (innerWallR * 0.45) + (Math.random() - 0.5) * (isFine ? 5 : 3);
        const targetRad = wallSign * innerWallR + (Math.random() - 0.5) * (isFine ? 2.4 : 1.2);
        state.fallingSolids.push({
          uid: nextUid('fsol'), chemId, form,
          color: chem ? chem.color : '#94a3b8',
          targetVesselUid: v.uid, alongTube: true,
          s: sInit, vs: 36 + Math.random() * 26, radial: radInit, targetRadial: targetRad,
          x: mp.x + sInit * ax + radInit * px, y: mp.y + sInit * ay + radInit * py, vy: 0,
          r: form === 'powder' ? (1.0 + Math.random() * 0.9) : (form === 'crystals' ? (1.5 + Math.random() * 1.0) : (form === 'tablet' ? 4.2 : 3.2)),
          isVisualOnly: isVisOnly, mass: isVisOnly ? 0 : perMass
        });
      } else {
        state.fallingSolids.push({
          uid: nextUid('fsol'), chemId, form,
          color: chem ? chem.color : '#94a3b8', targetVesselUid: v.uid,
          x: (v.kind === 'tube' ? mp.x : clamp(sp.x, v.x - 24, v.x + 24)) + (Math.random() - 0.5) * (isFine ? 11 : (count === 1 ? 2 : 7)),
          y: sp.y + 46 + i * (isFine ? 1.8 : 3), vy: 42 + Math.random() * 35,
          r: form === 'powder' ? (1.0 + Math.random() * 0.9) : (form === 'crystals' ? (1.5 + Math.random() * 1.0) : (form === 'tablet' ? 4.2 : 3.2)),
          isVisualOnly: isVisOnly, mass: isVisOnly ? 0 : perMass
        });
      }
    }
  }

  function dropAlkaliIntoWaterBath(wb, x, metal, wasBlotted) {
    const spd = metal === 'K' ? 140 : (metal === 'Na' ? 92 : 44);
    const angle = (Math.random() - 0.5) * 1.1;
    wb.naPieces.push({
      uid: nextUid('alk'), metal: metal || 'Na',
      x: clamp(x, wb.x - wb.w * 0.36, wb.x + wb.w * 0.36),
      z: 0, vx: Math.cos(angle) * spd * (Math.random() < 0.5 ? -1 : 1), vz: Math.sin(angle) * 28,
      mass: 1.0, maxMass: 1.0, r: 6.0, trail: [], hasOilFilm: wasBlotted === false
    });
    if (wasBlotted === false) {
      logReaction('alkali_oil_film', 'Mẩu kim loại chưa thấm dầu hỏa trên giấy lọc nên để lại váng dầu nhỏ trên mặt nước — lần sau nhớ thấm khô trước nhé!', 'Piece was not blotted on filter paper, leaving a slight oil sheen on water!', 'Thấm khô dầu trên giấy lọc trước khi thả');
    }
    sfx('playLiquidDrop');
    if (metal === 'K') sfx('playPopExplosion', 0.95);
    else if (metal === 'Na') sfx('playSparkCrackle', 0.9);
    if (metal === 'Li') {
      logReaction('li_water', 'Mẩu Lithium (Li) nổi và sủi bọt khí H₂ êm dịu trên mặt nước, tạo dd LiOH.', 'Lithium floats and fizzes briskly on water producing LiOH and H₂.', '2Li + 2H₂O → 2LiOH + H₂↑');
    } else if (metal === 'K') {
      logReaction('k_water', 'Mẩu Potassium (K) phản ứng mãnh liệt nhất với nước, bùng lửa tím hoa cà (#d946ef)!', 'Potassium reacts violently with water, igniting with lilac flame & sparks!', '2K + 2H₂O → 2KOH + H₂↑ (ngọn lửa tím hoa cà)');
    } else {
      logReaction('na_water', 'Mẩu Sodium (Na) nóng chảy thành giọt cầu trắng bạc chạy cong tròn trên mặt nước kèm vệt sóng & vệt hồng PP!', 'Sodium melts into a silvery sphere darting in 2D curves on water with pink PP wake!', '2Na + 2H₂O → 2NaOH + H₂↑');
    }
  }

  function moveForceps(fp, nx, ny) {
    const b = getVisibleWorldBounds();
    fp.x = clamp(nx, b.minX + 16, b.maxX - 16);
    fp.y = clamp(ny, b.minY + 16, b.maxY - 16);
    const tipX = fp.x, tipY = fp.y + 44;
    if (!fp.hasSolid) {
      if ((fp.cooldown || 0) <= 0) {
        // Pick up nitrated cotton from test tube (#088)!
        for (const v of state.vessels) {
          if (v.kind === 'tube' && v.solids.some((s) => s.chemId === 'Cotton' && s.nitrated)) {
            const mp = getVesselMouthPos(v);
            if (Math.abs(tipX - mp.x) < 22 && tipY >= mp.y - 6 && tipY <= v.y) {
              const idx = v.solids.findIndex((s) => s.chemId === 'Cotton' && s.nitrated);
              if (idx >= 0) {
                v.solids.splice(idx, 1);
                fp.hasSolid = true; fp.chemId = 'NitroCotton'; fp.washed = false; fp.dried = false; fp.squeeze = 1.0; fp.cooldown = 0.45;
                sfx('playGlassClink', 1.05);
                return;
              }
            }
          }
        }
        // Pick up solid from open reagent bottle
        for (const bot of state.bottles) {
          if (bot.state !== 'solid' || !bot.isOpen) continue;
          if (Math.abs(tipX - bot.x) < 24 && tipY >= bot.y - bot.h + 14 && tipY <= bot.y - 4) {
            fp.hasSolid = true; fp.chemId = bot.chemId; fp.blotted = false; fp.washed = false; fp.dried = false; fp.squeeze = 1.0; fp.cooldown = 0.45;
            sfx('playGlassClink', 1.15);
            break;
          }
        }
      }
    } else {
      // Blot alkali oil OR dry washed nitrocellulose cotton on filter_paper!
      for (const ac of state.accessories) {
        if (ac.type === 'filter_paper' && Math.abs(tipX - ac.x) < ac.w * 0.55 && Math.abs(tipY - ac.y) < 28) {
          if ((fp.chemId === 'Li' || fp.chemId === 'Na' || fp.chemId === 'K') && !fp.blotted) {
            fp.blotted = true; ac.oilSpots = Math.min(5, (ac.oilSpots || 0) + 1);
            logReaction('alkali_blotted', `Đã thấm khô lớp dầu khoáng trên mẩu kim loại ${fp.chemId} bằng giấy lọc chuẩn an toàn PTN!`, `Blotted mineral oil off ${fp.chemId} on filter paper!`, 'Thấm khô dầu trên giấy lọc');
          } else if (fp.chemId === 'NitroCotton' && fp.washed && !fp.dried) {
            fp.dried = true;
            logReaction('nitro_cotton_dried', 'Đã ép thấm khô bông thuốc súng (Cellulose trinitrate) trên giấy lọc — sẵn sàng đặt lên bát sứ đốt thử!', 'Blotted washed nitrocellulose dry on filter paper — ready for flash-burn test on porcelain dish!', 'Rửa sạch → Thấm khô');
          }
        }
      }
      // Wash nitrocellulose cotton in distilled water beaker (#088)
      if (fp.chemId === 'NitroCotton' && !fp.washed) {
        for (const v of state.vessels) {
          if (v.kind === 'beaker' && ((v.reagents.H2O || 0) > 0.3 || v.liquidVol > 5) && Math.abs(tipX - v.x) < v.bounds.w * 0.48 && tipY >= v.y - v.bounds.h && tipY <= v.y) {
            fp.washed = true;
            sfx('playLiquidDrop');
            logReaction('nitro_cotton_washed', 'Đã rửa sạch acid dư trên bông thuốc súng trong cốc nước cất! Hãy chạm vào giấy lọc để thấm khô.', 'Washed residual acid off nitrocellulose in distilled water beaker! Now blot dry on filter paper.', 'Rửa sạch acid bằng H₂O');
            return;
          }
        }
      }
      // Place nitrocellulose or plain cotton onto porcelain dish (#088)
      if (fp.chemId === 'NitroCotton' || fp.chemId === 'Cotton') {
        for (const d of state.dishes) {
          if (Math.abs(tipX - d.x) < d.w * 0.5 && Math.abs(tipY - (d.y - 16)) < 26) {
            if (fp.chemId === 'NitroCotton') { d.nitroCotton = true; d.nitroDry = fp.dried; }
            else d.plainCotton = true;
            fp.hasSolid = false; fp.chemId = null; fp.cooldown = 0.45;
            sfx('playGlassClink', 0.9);
            return;
          }
        }
      }
      // Place NaOH_cotton plug onto open gasJar or tube mouth!
      if (fp.chemId === 'NaOH_cotton') {
        for (const gj of state.gasJars) {
          if (Math.abs(tipX - gj.x) < 36 && Math.abs(tipY - (gj.y - gj.h)) < 28) {
            gj.naohCotton = true; fp.hasSolid = false; fp.chemId = null; fp.cooldown = 0.45;
            logReaction('naoh_cotton_placed', 'Đã đặt bông tẩm NaOH ở miệng bình khí hấp thụ khí độc Cl₂ / SO₂ an toàn!', 'Placed NaOH-soaked cotton plug on jar mouth to trap toxic Cl₂ / SO₂!', '2NaOH + Cl₂ → NaCl + NaClO + H₂O');
            return;
          }
        }
      }
      // Dip RosePetal into Electrolysis NaCl cell (#096) or Cl2 gas jar!
      if (fp.chemId === 'RosePetal') {
        for (const el of state.electrolysisUnits) {
          if (el.mode === 'NaCl' && el.javelStrength > 0.25 && Math.abs(tipX - (el.x - 40)) < 75 && tipY >= el.y - 150 && tipY <= el.y) {
            el.hasPetal = true; el.petalBleach = clamp(el.petalBleach + 0.5, 0, 1);
            logReaction('javel_bleach_petal', 'Cánh hoa hồng nhúng vào dung dịch nước Javel (NaClO) bị tẩy mất màu sang trắng ngà hoàn toàn!', 'Rose petal dipped in Javel bleach (NaClO) bleaches completely white!', 'NaClO + Chất màu → Tẩy trắng');
            fp.hasSolid = false; fp.chemId = null; fp.cooldown = 0.45;
            return;
          }
        }
      }
      if (fp.chemId === 'Li' || fp.chemId === 'Na' || fp.chemId === 'K') {
        for (const wb of state.waterBaths) {
          if (Math.abs(tipX - wb.x) < wb.w * 0.42 && tipY >= wb.y - wb.h - 10 && tipY <= wb.y - 10) {
            dropAlkaliIntoWaterBath(wb, tipX, fp.chemId, fp.blotted); fp.hasSolid = false; fp.chemId = null; fp.blotted = false; fp.cooldown = 0.45; return;
          }
        }
        // Also allow placing blotted alkali metal onto combustion spoon! (#019, #102)
        for (const iw of state.ironWires) {
          if (iw.style === 'spoon') {
            const stp = getWireActiveTip(iw);
            if (dist(tipX, tipY, stp.x, stp.y) < 26) {
              iw.metal = fp.chemId; iw.burnRemaining = 1.0; iw.glowTemp = 0;
              fp.hasSolid = false; fp.chemId = null; fp.blotted = false; fp.cooldown = 0.45;
              sfx('playGlassClink', 1.0);
              return;
            }
          }
        }
      }
      for (const v of state.vessels) {
        if (!isLiquidContainer(v) || v.clampedBy) continue;
        const mp = getVesselMouthPos(v);
        const allowW = v.kind === 'tube' ? 18 : v.bounds.w * 0.46;
        if (Math.abs(tipX - mp.x) < allowW && tipY >= mp.y - 4 && tipY <= v.y - 10) {
          const chem = NS.CHEMICALS && NS.CHEMICALS[fp.chemId];
          state.fallingSolids.push({
            uid: nextUid('fsol'), chemId: fp.chemId, form: (chem && chem.solidForm) || 'granules',
            color: (chem && chem.color) || '#94a3b8', targetVesselUid: v.uid,
            x: v.kind === 'tube' ? mp.x : tipX, y: tipY + 2, vy: 55,
            r: (chem && (chem.solidForm === 'nail' || chem.solidForm === 'nail_cu' || chem.solidForm === 'nail_zn')) ? 4.8 : 3.4, isVisualOnly: false, mass: 1.0
          });
          fp.hasSolid = false; fp.chemId = null; fp.blotted = false; fp.squeeze = 0; fp.cooldown = 0.45;
          sfx('playGlassClink', 0.9);
          break;
        }
      }
    }
  }

  function moveStirRod(sr, nx, ny) {
    const b = getVisibleWorldBounds();
    let cx = clamp(nx, b.minX + 14, b.maxX - 14);
    let cy = clamp(ny, b.minY + 20, b.maxY - 20);
    const dx = cx - (sr.lastX !== undefined ? sr.lastX : cx);
    const tipX = cx - Math.sin(sr.angle || 0.14) * 56;
    const tipY = cy + Math.cos(sr.angle || 0.14) * 56;
    sr.insideVesselUid = null;

    for (const v of state.vessels) {
      if (!isLiquidContainer(v) || v.clampedBy) continue;
      const hw = v.bounds.w * 0.46;
      const topY = v.y - v.bounds.h;
      if (Math.abs(tipX - v.x) <= hw && tipY >= topY + 6 && tipY <= v.y + 8) {
        sr.insideVesselUid = v.uid;
        if (tipY > v.y - 6) cy = (v.y - 6) - Math.cos(sr.angle || 0.14) * 56;
        const spd = Math.abs(dx);
        if (spd > 0.7) {
          v.stirEnergy = clamp((v.stirEnergy || 0) + spd * 0.055, 0, 1.0);
          v.stirPhase = (v.stirPhase || 0) + spd * 0.16;
          if (v.solids.some((s) => s.chemId === 'Fe') && v.solids.some((s) => s.chemId === 'S')) v.feMixed = true;
          if (spd > 3.5 && Math.random() < 0.08) sfx('playGlassClink', 1.35);
        }
        break;
      }
    }
    // Also stir porcelain dishes (saponification #081!) & calorimeters (#039!)
    const spd = Math.abs(dx);
    for (const d of state.dishes) {
      if (Math.abs(tipX - d.x) <= d.w * 0.48 && tipY >= d.y - d.h - 8 && tipY <= d.y + 6 && spd > 0.7) {
        d.stirEnergy = clamp((d.stirEnergy || 0) + spd * 0.06, 0, 1.0);
        if (spd > 3.5 && Math.random() < 0.08) sfx('playGlassClink', 1.25);
      }
    }
    for (const ca of state.calorimeters) {
      if (Math.abs(tipX - ca.x) <= ca.w * 0.46 && tipY >= ca.y - ca.h && tipY <= ca.y + 6 && spd > 0.7) {
        ca.stirEnergy = clamp((ca.stirEnergy || 0) + spd * 0.06, 0, 1.0);
      }
    }
    sr.x = cx; sr.y = cy; sr.lastX = cx; sr.lastY = cy;
  }

  function moveDeliveryTubeStopper(dtube, nx, ny) {
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 18, b.maxX - 18);
    const cy = clamp(ny, b.minY + 18, b.maxY - 18);
    const dx = cx - dtube.x, dy = cy - dtube.y;

    // If currently attached, detach cleanly once pulled > 18px away from source tube mouth
    if (dtube.sourceVesselUid) {
      const src = state.vessels.find((v) => v.uid === dtube.sourceVesselUid);
      if (src) {
        const mp = getVesselMouthPos(src);
        if (dist(cx, cy, mp.x, mp.y) > 18) {
          dtube.sourceVesselUid = null;
          dtube.lastDetachedSourceUid = src.uid;
          sfx('playBottleOpen');
        } else {
          dtube.x = mp.x; dtube.y = mp.y;
          return;
        }
      } else dtube.sourceVesselUid = null;
    }

    dtube.x = cx; dtube.y = cy;
    // If outlet is NOT docked to a target vessel, carry the whole delivery tube smoothly
    if (!dtube.targetVesselUid) {
      dtube.outletX = clamp(dtube.outletX + dx, b.minX + 18, b.maxX - 18);
      dtube.outletY = clamp(dtube.outletY + dy, b.minY + 24, b.maxY - 12);
    }

    // Clear detach lockout once stopper has moved past 30px from the mouth it just exited
    if (dtube.lastDetachedSourceUid) {
      const prevSrc = state.vessels.find((v) => v.uid === dtube.lastDetachedSourceUid);
      if (!prevSrc || dist(cx, cy, getVesselMouthPos(prevSrc).x, getVesselMouthPos(prevSrc).y) > 30) {
        dtube.lastDetachedSourceUid = null;
      }
    }

    // Try snapping rubber stopper onto any open test tube mouth
    for (const v of state.vessels) {
      if (v.kind !== 'tube' || v.uid === dtube.targetVesselUid || v.uid === dtube.lastDetachedSourceUid) continue;
      if (state.deliveryTubes.some((other) => other.uid !== dtube.uid && other.sourceVesselUid === v.uid)) continue;
      const mp = getVesselMouthPos(v);
      if (dist(cx, cy, mp.x, mp.y) < 22) {
        dtube.sourceVesselUid = v.uid;
        dtube.x = mp.x; dtube.y = mp.y;
        sfx('playBottleClose');
        return;
      }
    }
  }

  function moveDeliveryTubeOutlet(dtube, nx, ny) {
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 18, b.maxX - 18);
    const cy = clamp(ny, b.minY + 24, b.maxY - 12);

    // If currently inside a vessel, slide smoothly up/down through mouth with zero jump, stopping cleanly at the glass bottom!
    if (dtube.targetVesselUid) {
      const cur = state.vessels.find((v) => v.uid === dtube.targetVesselUid);
      if (cur && (cur.kind === 'tube' || cur.kind === 'beaker' || cur.kind === 'erlenmeyer')) {
        const mouthY = cur.y - cur.bounds.h;
        const hw = cur.kind === 'tube' ? 22 : (cur.bounds.w * 0.44);
        if (Math.abs(cx - cur.x) <= hw && cy >= mouthY + 2) {
          dtube.outletX = cur.kind === 'tube' ? cur.x : clamp(cx, cur.x - hw + 8, cur.x + hw - 8);
          dtube.outletY = clamp(cy, mouthY + 2, cur.y - 10);
          dtube.targetOffsetX = dtube.outletX - cur.x;
          dtube.targetOffsetY = dtube.outletY - cur.y;
          return;
        }
        // Smoothly pulled out the top mouth or moved sideways out of the tube
        dtube.targetVesselUid = null;
        dtube.targetOffsetX = 0;
        dtube.targetOffsetY = null;
        dtube.outletX = cx;
        dtube.outletY = cy;
        return;
      }
      dtube.targetVesselUid = null;
    }

    dtube.outletX = cx; dtube.outletY = cy;
    dtube.targetVesselUid = null;
    dtube.targetOffsetX = 0;
    dtube.targetOffsetY = null;

    // Smoothly enter any open test tube, beaker, or erlenmeyer flask (never piercing through the glass bottom)
    for (const v of state.vessels) {
      if ((v.kind !== 'tube' && v.kind !== 'beaker' && v.kind !== 'erlenmeyer') || v.uid === dtube.sourceVesselUid) continue;
      const mouthY = v.y - v.bounds.h;
      const hw = v.kind === 'tube' ? 20 : (v.bounds.w * 0.44);
      if (Math.abs(cx - v.x) <= hw && cy >= mouthY + 2 && cy <= v.y + 12) {
        dtube.targetVesselUid = v.uid;
        dtube.outletX = v.kind === 'tube' ? v.x : clamp(cx, v.x - hw + 8, v.x + hw - 8);
        dtube.outletY = clamp(cy, mouthY + 2, v.y - 10);
        dtube.targetOffsetX = dtube.outletX - v.x;
        dtube.targetOffsetY = dtube.outletY - v.y;
        sfx('playGlassClink', 1.35);
        return;
      }
    }
  }

  function moveDeliveryTubeBody(dtube, nx, ny) {
    const b = getVisibleWorldBounds();
    const spanX = dtube.outletX - dtube.x;
    const spanY = dtube.outletY - dtube.y;
    const minX = Math.max(b.minX + 18, b.minX + 18 - spanX);
    const maxX = Math.min(b.maxX - 18, b.maxX - 18 - spanX);
    const minY = Math.max(b.minY + 18, b.minY + 24 - spanY);
    const maxY = Math.min(b.maxY - 18, b.maxY - 12 - spanY);
    const cx = clamp(nx, Math.min(minX, maxX), Math.max(minX, maxX));
    const cy = clamp(ny, Math.min(minY, maxY), Math.max(minY, maxY));

    // If stopper is currently sealed, detach once dragged > 16px away from tube mouth
    if (dtube.sourceVesselUid) {
      const src = state.vessels.find((v) => v.uid === dtube.sourceVesselUid);
      if (src) {
        const mp = getVesselMouthPos(src);
        if (dist(cx, cy, mp.x, mp.y) > 16) {
          dtube.sourceVesselUid = null;
          dtube.lastDetachedSourceUid = src.uid;
          sfx('playBottleOpen');
        } else {
          return;
        }
      } else {
        dtube.sourceVesselUid = null;
      }
    }

    const dx = cx - dtube.x, dy = cy - dtube.y;
    dtube.x = cx; dtube.y = cy;
    dtube.outletX = clamp(dtube.outletX + dx, b.minX + 18, b.maxX - 18);
    dtube.outletY = clamp(dtube.outletY + dy, b.minY + 24, b.maxY - 12);

    if (dtube.lastDetachedSourceUid) {
      const prevSrc = state.vessels.find((v) => v.uid === dtube.lastDetachedSourceUid);
      if (!prevSrc || dist(dtube.x, dtube.y, getVesselMouthPos(prevSrc).x, getVesselMouthPos(prevSrc).y) > 30) {
        dtube.lastDetachedSourceUid = null;
      }
    }

    // Track whether outlet end is inside a receiving vessel (stopping cleanly at the glass bottom)
    let matchedTarget = null;
    for (const v of state.vessels) {
      if ((v.kind !== 'tube' && v.kind !== 'beaker' && v.kind !== 'erlenmeyer') || v.uid === dtube.sourceVesselUid) continue;
      const mouthY = v.y - v.bounds.h;
      const hw = v.kind === 'tube' ? 20 : (v.bounds.w * 0.44);
      const maxYCheck = dtube.targetVesselUid === v.uid ? Infinity : (v.y + 12);
      if (Math.abs(dtube.outletX - v.x) <= hw && dtube.outletY >= mouthY + 2 && dtube.outletY <= maxYCheck) {
        matchedTarget = v;
        break;
      }
    }
    if (matchedTarget) {
      const wasDocked = dtube.targetVesselUid === matchedTarget.uid;
      dtube.targetVesselUid = matchedTarget.uid;
      if (matchedTarget.kind === 'tube') dtube.outletX = matchedTarget.x;
      dtube.outletY = clamp(dtube.outletY, matchedTarget.y - matchedTarget.bounds.h + 2, matchedTarget.y - 10);
      dtube.targetOffsetX = dtube.outletX - matchedTarget.x;
      dtube.targetOffsetY = dtube.outletY - matchedTarget.y;
      if (!wasDocked) sfx('playGlassClink', 1.35);
    } else {
      dtube.targetVesselUid = null;
      dtube.targetOffsetX = 0;
      dtube.targetOffsetY = null;
    }

    // Re-snap rubber stopper onto an open test tube mouth when brought close
    for (const v of state.vessels) {
      if (v.kind !== 'tube' || v.uid === dtube.targetVesselUid || v.uid === dtube.lastDetachedSourceUid) continue;
      if (state.deliveryTubes.some((other) => other.uid !== dtube.uid && other.sourceVesselUid === v.uid)) continue;
      const mp = getVesselMouthPos(v);
      if (dist(dtube.x, dtube.y, mp.x, mp.y) < 22) {
        const sdx = mp.x - dtube.x, sdy = mp.y - dtube.y;
        dtube.sourceVesselUid = v.uid;
        dtube.x = mp.x; dtube.y = mp.y;
        if (!dtube.targetVesselUid) {
          dtube.outletX = clamp(dtube.outletX + sdx, b.minX + 18, b.maxX - 18);
          dtube.outletY = clamp(dtube.outletY + sdy, b.minY + 24, b.maxY - 12);
        }
        sfx('playBottleClose');
        return;
      }
    }
  }

  function releaseDeliveryTube(dtube) {
    if (dtube) dtube.lastDetachedSourceUid = null;
  }

  function moveGasJar(jar, nx, ny) {
    const b = getVisibleWorldBounds();
    jar.x = clamp(nx, b.minX + 48, b.maxX - 48); jar.y = clamp(ny, b.minY + jar.h + 14, b.maxY - 10);
    if (!jar.isOpen) { jar.lidX = jar.x; jar.lidY = jar.y - jar.h; }
  }
  function moveGasJarLid(jar, nx, ny) {
    const b = getVisibleWorldBounds();
    const wasOpen = jar.isOpen;
    jar.lidX = clamp(nx, b.minX + 28, b.maxX - 28); jar.lidY = clamp(ny, b.minY + 18, b.maxY - 18);
    const d = dist(jar.lidX, jar.lidY, jar.x, jar.y - jar.h);
    if (d > 24) { jar.isOpen = true; if (!wasOpen) sfx('playBottleOpen'); }
    else if (d < 30) { jar.isOpen = false; jar.lidX = jar.x; jar.lidY = jar.y - jar.h; if (wasOpen) sfx('playBottleClose'); }
  }
  function releaseGasJarLid(jar) {
    const wasOpen = jar.isOpen;
    if (dist(jar.lidX, jar.lidY, jar.x, jar.y - jar.h) < 38) { jar.isOpen = false; jar.lidX = jar.x; jar.lidY = jar.y - jar.h; if (wasOpen) sfx('playBottleClose'); }
  }

  function moveIronWire(iw, nx, ny) {
    const b = getVisibleWorldBounds();
    iw.x = clamp(nx, b.minX + 22, b.maxX - 22);
    iw.y = clamp(ny, b.minY + 24, b.maxY - 60);
    // Stainless steel combustion spoon can scoop fresh Na or S from an open bottle!
    if (iw.style === 'spoon' && (!iw.metal || iw.burnRemaining <= 0.12)) {
      const tip = getWireActiveTip(iw);
      for (const bot of state.bottles) {
        if (!bot.isOpen || bot.state !== 'solid') continue;
        if (bot.chemId !== 'Na' && bot.chemId !== 'S' && bot.chemId !== 'Mg') continue;
        const mouthY = bot.y - bot.h + 12;
        if (Math.abs(tip.x - bot.x) <= 22 && tip.y >= mouthY && tip.y <= bot.y - 4) {
          iw.metal = bot.chemId;
          iw.burnRemaining = 1.0;
          iw.glowTemp = 0;
          sfx('playPowderPour');
          break;
        }
      }
    }
  }

  function movePtWire(pw, nx, ny) {
    const b = getVisibleWorldBounds();
    pw.x = clamp(nx, b.minX + 20, b.maxX - 20); pw.y = clamp(ny, b.minY + 24, b.maxY - 50);
    const tipX = pw.x, tipY = pw.y + pw.len;
    for (const bot of state.bottles) {
      if (!bot.isOpen) continue;
      if (Math.abs(tipX - bot.x) < 22 && tipY >= bot.y - bot.h + 14 && tipY <= bot.y) {
        if (bot.chemId === 'HCl_conc' || bot.chemId === 'HCl') {
          pw.dippedIon = null; pw.contaminatedBy = null; pw.cleanTimer = 1.0;
          sfx('playLiquidDrop');
          logReaction('pt_wire_cleaned', 'Đã nhúng rửa vòng dây Platinum trong HCl đặc (đưa qua đèn cồn đốt sạch trước khi thử ion mới)!', 'Rinsed Platinum loop in conc. HCl — ready to flame-clean before next ion!', 'Rửa dây Pt bằng HCl đặc');
        } else if (bot.chemId === 'LiCl') {
          if (pw.dippedIon === 'Na') pw.contaminatedBy = 'Na';
          pw.dippedIon = 'Li';
        } else if (bot.chemId === 'NaCl' || bot.chemId === 'NaCl_sat') {
          pw.dippedIon = 'Na'; pw.contaminatedBy = null;
        } else if (bot.chemId === 'KCl') {
          if (pw.dippedIon === 'Na') pw.contaminatedBy = 'Na';
          pw.dippedIon = 'K';
        }
      }
    }
  }

  function moveSplint(sp, nx, ny) {
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 20, b.maxX - 20);
    const cy = clamp(ny, b.minY + 20, b.maxY - 20);
    const dx = Math.abs(cx - sp.lastX);
    if (sp.state === 'burning' && dx > 12) {
      sp.flickAccum += dx;
      if (sp.flickAccum > 62) {
        sp.state = 'glowing'; sp.glowLife = 16; sp.flickAccum = 0;
        state.smoke.push({ x: sp.x - 56, y: sp.y, vx: 0, vy: -26, r: 5, life: 0.7, maxLife: 0.7 });
      }
    }
    sp.x = cx; sp.y = cy; sp.lastX = cx;
  }

  function moveElectrolysisUnit(el, nx, ny) { const b = getVisibleWorldBounds(); el.x = clamp(nx, b.minX + 120, b.maxX - 120); el.y = clamp(ny, b.minY + 190, b.maxY - 10); }
  function toggleElectrolysisPower(el) {
    el.isOn = !el.isOn;
    sfx('playSwitchClick');
    if (el.isOn) {
      if (el.mode === 'H2O' && !el.hasElectrolyte) {
        logReaction('elec_pure_water_note', 'Nước cất tinh khiết hầu như KHÔNG dẫn điện (cực ít bọt khí)! Hãy bật "Thêm H₂SO₄/NaOH" (chất điện li) để điện phân mạnh.', 'Pure distilled water barely conducts electricity! Enable electrolyte (H₂SO₄/NaOH) to run electrolysis.', 'H₂O tinh khiết hầu như không dẫn điện');
      } else if (el.mode === 'CuSO4') logReaction('elec_cuso4_on', 'Điện phân dd CuSO₄ với 2 cực than chì: Cu đỏ bám cathode (−), O₂ sủi anode (+), màu xanh nhạt dần và pH giảm (tạo H₂SO₄)!', 'CuSO₄ electrolysis with graphite electrodes: Cu plates cathode (−), O₂ evolves at anode (+), blue fades & pH drops!', '2CuSO₄ + 2H₂O —đpdd→ 2Cu↓ + O₂↑ + 2H₂SO₄');
      else if (el.mode === 'NaCl') {
        if (el.diaphragm) logReaction('elec_nacl_on', 'Điện phân dd NaCl bão hòa CÓ MÀNG NGĂN (tỉ lệ H₂ : Cl₂ = 1 : 1): cathode (−) hóa hồng PP do NaOH, anode (+) thoát khí Cl₂ vàng lục!', 'Brine electrolysis WITH diaphragm (1:1 H₂:Cl₂): cathode turns PP pink (NaOH), anode evolves pale-green Cl₂!', '2NaCl + 2H₂O —đpdd, cmn→ 2NaOH + H₂↑ + Cl₂↑ (1 : 1)');
        else logReaction('elec_nacl_on', 'Điện phân dd NaCl bão hòa KHÔNG MÀNG NGĂN: Cl₂ tác dụng ngay với NaOH tạo nước Javel (NaCl + NaClO) tẩy trắng cánh hoa hồng!', 'Brine electrolysis WITHOUT diaphragm: Cl₂ reacts with NaOH forming Javel bleach (NaClO) that bleaches colored petals!', 'NaCl + H₂O —đpdd, kmn→ NaClO + H₂↑');
      } else logReaction('electrolysis_on', 'Đã bật nguồn DC: khí H₂ (cực âm −) và O₂ (cực dương +) thoát ra theo tỉ lệ 2 : 1.', 'DC power ON: H₂ (cathode −) and O₂ (anode +) evolve at 2:1 ratio.', '2H₂O —đp→ 2H₂↑ + O₂↑');
    }
  }
  function cycleElectrolysisVoltage(el) { el.voltage = el.voltage === 6 ? 9 : (el.voltage === 9 ? 12 : 6); sfx('playSwitchClick'); }
  function toggleElectrolysisDiaphragm(el) {
    if (!el || el.mode !== 'NaCl') return;
    el.diaphragm = !el.diaphragm;
    el.cathodePink = 0; el.javelStrength = 0;
    sfx('playSwitchClick', el.diaphragm);
    logReaction(el.diaphragm ? 'elec_diaphragm_on' : 'elec_diaphragm_off',
      el.diaphragm ? 'Đã lắp Màng ngăn xốp: tách riêng ngăn NaOH (hồng PP) và khí Cl₂ (1 : 1 với H₂).' : 'Đã tháo Màng ngăn: chuyển sang chế độ điều chế nước Javel (NaCl + NaClO) tẩy màu!',
      el.diaphragm ? 'Porous diaphragm ON: separates NaOH cathode & Cl₂ anode (1:1).' : 'Diaphragm OFF: Cl₂ + NaOH produces Javel bleach!',
      el.diaphragm ? 'Có màng ngăn → NaOH + H₂ + Cl₂ (1:1)' : 'Không màng ngăn → Nước Javel (NaClO)');
  }
  function toggleElectrolysisElectrolyte(el) {
    if (!el || el.mode !== 'H2O') return;
    el.hasElectrolyte = !el.hasElectrolyte;
    sfx('playSwitchClick', el.hasElectrolyte);
  }
  function toggleElectrolysisValve(el, side) {
    if (!el || el.mode !== 'H2O') return;
    if (side === 'h2') el.h2ValveOpen = !el.h2ValveOpen;
    else el.o2ValveOpen = !el.o2ValveOpen;
    sfx('playGlassClink', 1.15);
  }

  function moveLemonCell(lc, nx, ny) { const b = getVisibleWorldBounds(); lc.x = clamp(nx, b.minX + 110, b.maxX - 110); lc.y = clamp(ny, b.minY + 120, b.maxY - 10); }
  function computeCellVoltage(lc) {
    if (!lc.connected) return 0;
    if (lc.mode === 'daniell') {
      if (!lc.saltBridgeIn) return 0;
      return (lc.reversed ? -1 : 1) * 1.10;
    }
    const base = pairVoltage(lc.pair) * (lc.seriesCount || 1);
    return (lc.reversed ? -1 : 1) * base;
  }
  function toggleLemonCell(lc) {
    lc.connected = !lc.connected;
    lc.voltage = computeCellVoltage(lc);
    sfx('playSwitchClick');
    if (lc.connected) {
      if (lc.mode === 'daniell') {
        logReaction('daniell_measured', lc.saltBridgeIn ? `Pin Daniell (Zn|ZnSO₄ || CuSO₄|Cu) đo được sức điện động chuẩn E° = ${lc.voltage >= 0 ? '+' : ''}${lc.voltage.toFixed(2)} V!` : 'Cầu muối chữ U đang bị rút ra → mạch hở, vôn kế chỉ 0,00 V!', `Daniell cell voltage: ${lc.voltage.toFixed(2)} V`, 'E°_pin = E°(Cu²⁺/Cu) − E°(Zn²⁺/Zn) = +1,10 V');
      } else {
        logReaction('lemon_cell_measured', `Pin quả chanh (${lc.seriesCount} quả nối tiếp, cặp ${lc.pair}) đo được E ≈ ${lc.voltage.toFixed(2)} V!`, `Lemon galvanic cell (${lc.seriesCount}× ${lc.pair}) outputs E ≈ ${lc.voltage.toFixed(2)} V!`, `Pin ${lc.pair}: E_pin ≈ ${lc.voltage.toFixed(2)} V`);
      }
    }
  }
  function cycleLemonPair(lc) {
    sfx('playSwitchClick');
    lc.pair = lc.pair === 'Zn-Cu' ? 'Fe-Cu' : (lc.pair === 'Fe-Cu' ? 'Al-Cu' : 'Zn-Cu');
    lc.connected = true;
    lc.voltage = computeCellVoltage(lc);
    logReaction('lemon_cell_measured', `Đã chuyển cặp điện cực sang ${lc.pair}: sức điện động E ≈ ${lc.voltage.toFixed(2)} V.`, `Switched electrodes to ${lc.pair}: EMF ≈ ${lc.voltage.toFixed(2)} V.`, `Pin ${lc.pair}: E_pin ≈ ${lc.voltage.toFixed(2)} V`);
  }
  function toggleCellMode(lc) {
    lc.mode = lc.mode === 'daniell' ? 'lemon' : 'daniell';
    lc.voltage = computeCellVoltage(lc);
    sfx('playSwitchClick', lc.mode === 'daniell');
  }
  function toggleSaltBridge(lc) {
    if (lc.mode !== 'daniell') return;
    lc.saltBridgeIn = !lc.saltBridgeIn;
    lc.voltage = computeCellVoltage(lc);
    sfx('playGlassClink', 0.95);
    logReaction(lc.saltBridgeIn ? 'daniell_measured' : 'salt_bridge_removed',
      lc.saltBridgeIn ? `Lắp cầu muối chữ U (gel KCl): mạch kín hoàn chỉnh, vôn kế chỉ ${lc.voltage >= 0 ? '+' : ''}${lc.voltage.toFixed(2)} V!` : 'Rút cầu muối chữ U ra khỏi 2 cốc: mạch ion bị hở → vôn kế tụt ngay về 0,00 V!',
      lc.saltBridgeIn ? `U-salt bridge inserted: circuit closed, voltmeter reads ${lc.voltage.toFixed(2)} V!` : 'Salt bridge removed: open ion circuit → voltmeter drops immediately to 0.00 V!',
      lc.saltBridgeIn ? 'Cầu muối KCl khép kín mạch → +1,10 V' : 'Thiếu cầu muối → 0,00 V');
  }
  function toggleCellPolarity(lc) {
    lc.reversed = !lc.reversed;
    lc.voltage = computeCellVoltage(lc);
    sfx('playSwitchClick');
    if (lc.connected && lc.reversed) {
      logReaction('cell_reversed', `Đảo chiều dây đo vôn kế: kim/số hiển thị giá trị âm ${lc.voltage.toFixed(2)} V (xác nhận cực âm là ${lc.mode === 'daniell' ? 'Zn' : lc.pair.split('-')[0]}, cực dương là Cu).`, `Reversed leads: voltmeter reads negative ${lc.voltage.toFixed(2)} V.`, `Đảo dây → ${lc.voltage.toFixed(2)} V`);
    }
  }
  function toggleLemonSeries(lc) {
    if (lc.mode !== 'lemon') return;
    lc.seriesCount = lc.seriesCount === 1 ? 2 : 1;
    lc.connected = true;
    lc.voltage = computeCellVoltage(lc);
    sfx('playSwitchClick', lc.seriesCount === 2);
    if (lc.seriesCount === 2) {
      logReaction('lemon_led_lit', `Mắc nối tiếp 2 quả chanh đạt E ≈ ${Math.abs(lc.voltage).toFixed(2)} V — đủ điện áp làm ĐÈN LED SÁNG RỰC!`, `Two lemons wired in series reach ~${Math.abs(lc.voltage).toFixed(2)} V — lighting up the LED!`, '2 pin chanh nối tiếp ≈ 1,90 V → LED sáng');
    }
  }

  function moveDish(d, nx, ny) {
    const b = getVisibleWorldBounds();
    d.x = clamp(nx, b.minX + 46, b.maxX - 46);
    d.y = clamp(ny, b.minY + 34, b.maxY - 10);
    // Snap neatly onto Tripod wire gauze if dragged near it (#081)
    for (const tr of state.tripods) {
      const topY = tr.y - tr.h;
      if (Math.abs(d.x - tr.x) < 42 && Math.abs(d.y - topY) < 26) {
        d.x = tr.x; d.y = topY - 1;
        break;
      }
    }
  }
  function moveInstrument(ins, nx, ny) { const b = getVisibleWorldBounds(); ins.x = clamp(nx, b.minX + 36, b.maxX - 36); ins.y = clamp(ny, b.minY + 36, b.maxY - 10); }

  // -------------------- NEW 10 APPARATUS CONTROLS --------------------
  function tareScale(ins) {
    if (!ins || ins.type !== 'scale') return;
    ins.tareOffset = ins.rawGrams || 0;
    ins.grams = 0;
    sfx('playSwitchClick', true);
    logReaction('scale_tared', 'Đã nhấn nút TARE (trừ bì) đưa cân điện tử về chính xác 0,00 g!', 'Pressed TARE to zero the electronic balance to 0.00 g!', 'TARE → 0,00 g');
  }
  function recordScaleM1(ins) {
    if (!ins || ins.type !== 'scale') return;
    ins.m1 = ins.grams;
    sfx('playSwitchClick', true);
    logReaction('scale_m1', `Đã ghi nhận khối lượng trước phản ứng m₁ = ${ins.m1.toFixed(2)} g.`, `Recorded pre-reaction mass m₁ = ${ins.m1.toFixed(2)} g.`, `m₁ = ${ins.m1.toFixed(2)} g`);
  }
  function recordScaleM2(ins) {
    if (!ins || ins.type !== 'scale') return;
    ins.m2 = ins.grams;
    sfx('playSwitchClick', true);
    const match = ins.m1 !== null && Math.abs(ins.m2 - ins.m1) < 0.05;
    logReaction('scale_m2', match ? `Đã ghi nhận khối lượng sau phản ứng m₂ = ${ins.m2.toFixed(2)} g = m₁ → Chứng minh Định luật bảo toàn khối lượng!` : `Đã ghi nhận m₂ = ${ins.m2.toFixed(2)} g.`, match ? `Post-reaction mass m₂ = ${ins.m2.toFixed(2)} g = m₁ — Law of Conservation of Mass verified!` : `Recorded m₂ = ${ins.m2.toFixed(2)} g.`, `m₁ = ${ins.m1 !== null ? ins.m1.toFixed(2) : '?'} g, m₂ = ${ins.m2.toFixed(2)} g`);
  }

  function moveBurette(bu, nx, ny) { const b = getVisibleWorldBounds(); bu.x = clamp(nx, b.minX + 60, b.maxX - 60); bu.y = clamp(ny, b.minY + 260, getFloorY()); }
  function cycleBuretteValve(bu) {
    if (!bu) return;
    bu.valveState = bu.valveState === 'closed' ? 'drop' : (bu.valveState === 'drop' ? 'stream' : 'closed');
    sfx('playGlassClink', bu.valveState === 'closed' ? 0.85 : 1.15);
  }
  function refillBurette(bu) {
    if (!bu) return;
    bu.readingMl = 0.0; bu.valveState = 'closed';
    sfx('playLiquidDrop');
    logReaction('burette_zeroed', `Đã tráng và điều chỉnh dung dịch ${bu.titrant} trên burette về đúng vạch 0,00 mL (đuổi hết bọt khí ở vòi)!`, `Rinsed and zeroed burette with ${bu.titrant} to exact 0.00 mL!`, 'V₀ = 0,00 mL');
  }
  function recordBuretteTrial(bu) {
    if (!bu) return;
    const vRead = Math.round(bu.readingMl * 100) / 100;
    if (vRead <= 0.1) return;
    if (bu.trials.length >= 3) bu.trials = [];
    bu.trials.push(vRead);
    const avg = bu.trials.reduce((a, b) => a + b, 0) / bu.trials.length;
    sfx('playSwitchClick', true);
    if (bu.isKMnO4) {
      const cFe = (5 * 0.02 * avg) / 10.0;
      logReaction('fe2_kmno4_titration', `Ghi nhận lần chuẩn độ ${bu.trials.length}: V(KMnO₄) = ${vRead.toFixed(2)} mL (V_tb = ${avg.toFixed(2)} mL → C(FeSO₄) ≈ ${cFe.toFixed(3)} M)!`, `Recorded trial ${bu.trials.length}: V(KMnO₄) = ${vRead.toFixed(2)} mL (avg ${avg.toFixed(2)} mL → C(FeSO₄) ≈ ${cFe.toFixed(3)} M)!`, `C(FeSO₄) = 5×0,02×${avg.toFixed(2)}/10 = ${cFe.toFixed(3)} M`);
    } else {
      const cNaOH = (0.10 * 10.0) / Math.max(0.1, avg);
      logReaction('titration_recorded', `Ghi nhận lần chuẩn độ ${bu.trials.length}: V(NaOH) = ${vRead.toFixed(2)} mL (V_tb = ${avg.toFixed(2)} mL → C(NaOH) ≈ ${cNaOH.toFixed(3)} M)!`, `Recorded trial ${bu.trials.length}: V(NaOH) = ${vRead.toFixed(2)} mL (avg ${avg.toFixed(2)} mL → C(NaOH) ≈ ${cNaOH.toFixed(3)} M)!`, `C(NaOH) = 0,10×10/${avg.toFixed(2)} = ${cNaOH.toFixed(3)} M`);
    }
  }

  function moveSepFunnel(sf, nx, ny) { const b = getVisibleWorldBounds(); sf.x = clamp(nx, b.minX + 60, b.maxX - 60); sf.y = clamp(ny, b.minY + 240, getFloorY()); }
  function shakeSepFunnel(sf) {
    if (!sf) return;
    if (sf.lowerVol <= 2 || sf.upperVol <= 2) {
      logReaction('sepf_need_both', 'Hãy rót đủ cả nước ép cà rốt và hexane vào phễu chiết trước khi lắc!', 'Add both carrot juice and hexane into the separatory funnel before shaking!', 'Cần cả 2 pha lỏng');
      return;
    }
    if (!sf.stoppered) {
      logReaction('sepf_need_stopper', '⚠️ Hãy đậy nút thủy tinh trên đỉnh phễu chiết trước khi lắc để tránh bắn dung dịch!', '⚠️ Insert the top glass stopper before shaking the separatory funnel!', 'Đậy nút trước khi lắc');
      return;
    }
    sf.shaken = true; sf.shakeAnim = 1.6; sf.emulsion = 1.0;
    sfx('playLiquidDrop');
    logReaction('sepf_shaken', 'Đã lắc đều phễu chiết tạo nhũ tương tạm thời — hãy bấm "Xả khí" để giảm áp suất hơi hexane, sau đó chờ yên tách 2 lớp!', 'Shook separatory funnel thoroughly — click "Vent" to release hexane vapor pressure, then let phases separate!', 'Lắc phễu chiết → Xả khí → Tách lớp');
  }
  function ventSepFunnel(sf) {
    if (!sf) return;
    sf.vented = true;
    sfx('playFizz', 0.4);
    logReaction('sepf_vented', 'Đã mở khóa xả hơi hexane an toàn! Để yên phễu trên vòng sắt: sắc tố β-carotene tan sang lớp Hexane màu vàng cam đậm ở phía trên!', 'Vented hexane vapor safely! β-carotene transfers into the vibrant orange upper hexane layer!', 'Xả khí an toàn → β-carotene lên lớp Hexane');
  }
  function toggleSepFunnelStopper(sf) {
    if (!sf) return;
    sf.stoppered = !sf.stoppered;
    sfx(sf.stoppered ? 'playBottleClose' : 'playBottleOpen');
  }
  function toggleSepFunnelValve(sf) {
    if (!sf) return;
    if (!sf.valveOpen && sf.stoppered) {
      logReaction('sepf_unstopper_first', '⚠️ Mẹo thực hành: Cần tháo nút thủy tinh ở đỉnh phễu chiết để không khí lọt vào thì chất lỏng mới chảy đều xuống bình hứng!', '⚠️ Tip: Remove the top glass stopper so air enters and liquid drains smoothly!', 'Tháo nút đỉnh trước khi mở khóa rút');
    }
    sf.valveOpen = !sf.valveOpen;
    sfx('playGlassClink', sf.valveOpen ? 1.15 : 0.85);
  }

  function moveTripod(tr, nx, ny) { const b = getVisibleWorldBounds(); tr.x = clamp(nx, b.minX + 54, b.maxX - 54); tr.y = getFloorY(); }
  function moveCalorimeter(ca, nx, ny) { const b = getVisibleWorldBounds(); ca.x = clamp(nx, b.minX + 52, b.maxX - 52); ca.y = clamp(ny, b.minY + 120, getFloorY()); }
  function addLiquidToCalorimeter(ca, chemId, ml) {
    ca.liquidVol = clamp(ca.liquidVol + ml * 0.8, 0, 95);
    ca.reagents[chemId] = (ca.reagents[chemId] || 0) + ml * 0.1;
    const r = ca.reagents;
    const naoh = sumNaOH(r);
    const hcl = (r.HCl || 0) + (r.HCl_05 || 0) * 0.5 + (r.HCl_01 || 0) * 0.1;
    if (naoh >= 0.4 && hcl >= 0.4) {
      const limiting = Math.min(naoh, hcl);
      // Realistic ΔT proportional to limiting moles (ΔrH° = -57.3 kJ/mol -> 25.0°C -> ~30.8°C for 50 mL 1M + 50 mL 1M!)
      ca.targetTemp = clamp(25.0 + limiting * 1.18, 25.8, 36.5);
      if (!ca.exothermicLogged) {
        ca.exothermicLogged = true;
        logReaction('neutral_exothermic', `Nhiệt lượng kế ghi nhận phản ứng trung hòa HCl + NaOH tỏa nhiệt (ΔrH° = −57,3 kJ/mol), nhiệt độ tăng mượt từ 25,0°C lên ${ca.targetTemp.toFixed(1)}°C!`, `Calorimeter records exothermic HCl + NaOH neutralization (ΔrH° = −57.3 kJ/mol), smoothly rising from 25.0°C to ${ca.targetTemp.toFixed(1)}°C!`, `HCl + NaOH → NaCl + H₂O (ΔT = +${(ca.targetTemp - 25).toFixed(1)}°C)`);
      }
    }
  }
  function addSolidToCalorimeter(ca, chemId, mass) {
    ca.solids.push({ chemId, mass });
    if (chemId === 'NH4Cl_s' && ca.liquidVol > 5) {
      ca.targetTemp = clamp(ca.targetTemp - 3.6, 16.0, 25.0);
      if (!ca.endothermicLogged) {
        ca.endothermicLogged = true;
        logReaction('nh4cl_endothermic', `Đối chứng thu nhiệt: Hòa tan tinh thể NH₄Cl vào nước làm nhiệt độ trong nhiệt lượng kế GIẢM xuống ${ca.targetTemp.toFixed(1)}°C (ΔrH > 0)!`, `Endothermic control: Dissolving NH₄Cl lowers calorimeter temperature to ${ca.targetTemp.toFixed(1)}°C (ΔH > 0)!`, 'NH₄Cl (r) + H₂O → dd NH₄Cl (ΔH > 0, thu nhiệt)');
      }
    }
  }

  function moveStopwatch(sw, nx, ny) { const b = getVisibleWorldBounds(); sw.x = clamp(nx, b.minX + 56, b.maxX - 56); sw.y = clamp(ny, b.minY + 42, b.maxY - 42); }
  function toggleStopwatch(sw) { if (!sw) return; sw.running = !sw.running; sfx('playSwitchClick', sw.running); }
  function resetStopwatch(sw) { if (!sw) return; sw.running = false; sw.elapsed = 0; sw.laps = []; sfx('playSwitchClick', false); }
  function lapStopwatch(sw) {
    if (!sw || sw.elapsed <= 0.05) return;
    sw.laps.push(Math.round(sw.elapsed * 10) / 10);
    sfx('playSwitchClick', true);
    logReaction('stopwatch_lap', `Đồng hồ bấm giờ ghi nhận mốc thời gian t_${sw.laps.length} = ${sw.elapsed.toFixed(1)} s (tốc độ tương đối 1/t = ${(1 / Math.max(0.1, sw.elapsed)).toFixed(3)} s⁻¹).`, `Stopwatch recorded lap t_${sw.laps.length} = ${sw.elapsed.toFixed(1)} s (relative rate 1/t = ${(1 / Math.max(0.1, sw.elapsed)).toFixed(3)} s⁻¹).`, `t_${sw.laps.length} = ${sw.elapsed.toFixed(1)} s`);
  }

  function moveButaneLighter(bl, nx, ny) { const b = getVisibleWorldBounds(); bl.x = clamp(nx, b.minX + 48, b.maxX - 48); bl.y = clamp(ny, b.minY + 34, b.maxY - 20); }
  function toggleButaneLighter(bl) {
    if (!bl) return;
    bl.isLit = !bl.isLit;
    sfx(bl.isLit ? 'playFlameIgnite' : 'playSwitchClick', 0.9);
  }
  function flipGasJar(gj) {
    if (!gj) return;
    gj.inverted = !gj.inverted;
    gj.isOpen = true;
    sfx('playGlassClink', 0.95);
    if (!gj.inverted && gj.co2Accum > 0.35) {
      gj.gasType = 'CO2'; gj.gasRemaining = 1.0;
      logReaction('butane_flask_flipped', 'Đã xoay xuôi bình tam giác chứa khí sản phẩm cháy (CO₂) và hơi nước ngưng tụ — hãy rót nước vôi trong Ca(OH)₂ vào và lắc đều!', 'Flipped the flask upright with combustion CO₂ & condensation — now pour in Ca(OH)₂ limewater and shake!', 'Bước 2: Xoay xuôi bình → Rót Ca(OH)₂');
    }
  }
  function shakeGasJar(gj) {
    if (!gj) return;
    gj.shaken = true;
    sfx('playLiquidDrop');
    if (gj.hasLimewater && (gj.gasType === 'CO2' || gj.co2Accum > 0.3)) {
      gj.milkiness = clamp(gj.milkiness + 0.55, 0.72, 1.0);
      logReaction('co2_limewater', 'Lắc đều bình tam giác: nước vôi trong Ca(OH)₂ hóa trắng đục rõ rệt do tạo kết tủa CaCO₃↓ — khẳng định phản ứng cháy Butane sinh khí CO₂!', 'Shaking turns Ca(OH)₂ limewater milky white (CaCO₃↓), confirming CO₂ from butane combustion!', 'CO₂ + Ca(OH)₂ → CaCO₃↓ (trắng đục) + H₂O');
    }
  }

  function moveUVLamp(uv, nx, ny) { const b = getVisibleWorldBounds(); uv.x = clamp(nx, b.minX + 60, b.maxX - 60); uv.y = clamp(ny, b.minY + 36, b.maxY - 36); }
  function toggleUVLamp(uv) {
    if (!uv) return;
    uv.uvOn = !uv.uvOn;
    sfx('playSwitchClick', uv.uvOn);
    logReaction(uv.uvOn ? 'uv_lamp_on' : 'uv_lamp_off',
      uv.uvOn ? 'Đã bật đèn tử ngoại (UV) chiếu sáng kích hoạt phản ứng quang hóa!' : 'Đã tắt đèn tử ngoại (UV) — trong bóng tối phản ứng cộng/thế halogen hầu như không xảy ra.',
      uv.uvOn ? 'UV lamp switched ON to initiate photochemical halogenation!' : 'UV lamp OFF — photochemical reaction halts in darkness.',
      uv.uvOn ? 'Chiếu sáng UV (hν)' : 'Tắt UV');
  }

  function moveAccessory(ac, nx, ny) {
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 26, b.maxX - 26);
    const cy = clamp(ny, b.minY + 32, b.maxY - 12);
    if (ac.type === 'glass_funnel') {
      if (ac.seatedOnRigUid) {
        const rig = (state.acetyleneRigs || []).find((r) => r.uid === ac.seatedOnRigUid);
        if (!rig || !rig.topStopperOpen || dist(cx, cy, rig.sepX, rig.sepY - 64) > 30) {
          ac.seatedOnRigUid = null;
          sfx('playGlassClink', 0.8);
        } else {
          ac.x = rig.sepX;
          ac.y = rig.sepY - 64;
          return;
        }
      } else {
        for (const rig of (state.acetyleneRigs || [])) {
          if (rig.topStopperOpen && dist(cx, cy, rig.sepX, rig.sepY - 72) < 34) {
            ac.seatedOnRigUid = rig.uid;
            ac.x = rig.sepX;
            ac.y = rig.sepY - 64;
            sfx('playGlassClink', 1.08);
            logReaction('ac_funnel_seated', 'Đã đặt phễu thủy tinh vào miệng phễu chiết! Hãy kéo cốc nước lại gần phễu để rót H₂O vào phễu chiết.', 'Glass funnel seated on the separatory funnel! Bring the water beaker over to pour H₂O in.', 'Đặt phễu thủy tinh vào phễu chiết');
            return;
          }
        }
      }
      const fy = getFloorY();
      ac.x = cx;
      ac.y = Math.abs(cy - fy) < 22 ? fy : cy;
      return;
    }
    ac.x = cx; ac.y = cy;
  }
  function toggleTyndallBeam(v) {
    if (!v || v.kind !== 'beaker') return;
    v.hasTyndallBeam = !v.hasTyndallBeam;
    sfx('playSwitchClick', v.hasTyndallBeam);
    if (v.hasTyndallBeam) {
      const isColloid = (v.milkiness || 0) > 0.12;
      logReaction('tyndall_checked', isColloid ? 'Chiếu tia laser qua cốc huyền phù/keo sữa: thấy rõ vệt đường đi của tia sáng (Hiệu ứng Tyndall dương tính)!' : 'Chiếu tia laser qua dung dịch thật trong suốt: tia sáng đi xuyên không tán xạ (không có hiệu ứng Tyndall).', isColloid ? 'Laser beam clearly visible inside milky colloid/suspension (positive Tyndall effect)!' : 'Laser passes through true solution without scattering.', isColloid ? 'Hiệu ứng Tyndall (+) → Hệ keo/Huyền phù' : 'Tyndall (−) → Dung dịch thật');
    }
  }

  function movePaperStrip(ps, nx, ny) {
    const b = getVisibleWorldBounds();
    ps.x = clamp(nx, b.minX + 24, b.maxX - 24); ps.y = clamp(ny, b.minY + 16, b.maxY - 12);
    for (const v of state.vessels) {
      if (v.kind === 'watch_glass' && Math.abs(ps.x - v.x) < 34 && Math.abs(ps.y - (v.y - 7)) < 16) { ps.y = v.y - 7; break; }
    }
  }

  function pullStripFromBooklet(bottle, wx, wy) {
    const chem = NS.CHEMICALS && NS.CHEMICALS[bottle.chemId];
    const strip = createPaperStrip((chem && chem.paperType) || 'litmus', wx, wy);
    state.paperStrips.push(strip);
    return strip;
  }

  // =========================================================================
  // REAL-TIME SIMULATION STEP
  // =========================================================================

  function step(realDt) {
    const clampedReal = Math.min(realDt || 0.016, 0.05);
    const dt = clampedReal * (state.speed || 1);
    state.time += clampedReal;

    // 1. Tools lerp
    for (const tl of state.tools) {
      if (tl.type === 'dropper' || tl.type === 'pipette') { tl.fillLevel = lerp(tl.fillLevel, tl.targetFillLevel, clampedReal * 9); tl.bulbSqueeze = Math.max(0, tl.bulbSqueeze - clampedReal * 5.2); }
      else if (tl.type === 'spatula') { tl.verticalBlend = lerp(tl.verticalBlend, (tl.nearMouth || tl.insideTargetUid) ? 1 : 0, clampedReal * 18); tl.tiltAnim = Math.max(0, tl.tiltAnim - clampedReal * 3.5); tl.cooldown = Math.max(0, tl.cooldown - clampedReal); }
      else if (tl.type === 'forceps') { tl.cooldown = Math.max(0, (tl.cooldown || 0) - clampedReal); }
    }

    // 1b. Active water/liquid bottle pouring animation into beaker / erlenmeyer / grad_cylinder
    if (state.activeBottlePour) {
      const ap = state.activeBottlePour;
      const bot = state.bottles.find((b) => b.uid === ap.bottleUid);
      const bk = state.vessels.find((v) => v.uid === ap.beakerUid && (v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder'));
      if (!bot || !bk) {
        state.activeBottlePour = null;
      } else {
        const rateMl = 95 * clampedReal;
        const dMl = Math.min(rateMl, ap.targetMl - ap.pouredMl);
        ap.pouredMl += dMl;
        const dVol = (dMl / (bk.maxMl || 250)) * 100;
        if (dVol > 0) {
          addLiquidToVessel(bk, bot.chemId, dVol, dVol * 0.45);
          if (Math.random() < clampedReal * 18) {
            bk.surfaceFoam.push({ rx: (Math.random() - 0.5) * 18, r: 1.8 + Math.random() * 2.2, life: 0.35, maxLife: 0.35 });
          }
        }
        bot.pourTilt = lerp(bot.pourTilt, -ap.side * 1.16, clampedReal * 10);
        if (ap.pouredMl >= ap.targetMl - 0.05 || bk.liquidVol >= 99.5) {
          bot.pourTilt = 0;
          bot.pourTargetBeakerUid = null;
          state.activeBottlePour = null;
        }
      }
    }

    // 1b-2. Two-stage Reagent Bottle Pouring (Poised Tilt -> Lift Bottle Bottom Upward to Pour -> Release Returns to Poised Tilt!)
    for (const bot of state.bottles) {
      bot.pouringStream = null;
      if (state.activeBottlePour && state.activeBottlePour.bottleUid === bot.uid) continue;

      if (bot.pourReady && bot.isOpen && bot.pourTargetWashUid) {
        const rig = (state.acetyleneRigs || []).find((r) => r.uid === bot.pourTargetWashUid);
        const wMouthY = rig ? (rig.washY - rig.washH) : 0;
        const botMouthY = bot.y - bot.h + 14;
        const inRange = !!(rig && !rig.washStopperSeated
          && Math.abs(bot.x - rig.washX) <= 104 && botMouthY >= wMouthY - 112 && botMouthY <= wMouthY + 62);
        if (inRange) {
          const side = bot.pourSide || (bot.x <= rig.washX ? 1 : -1);
          const desiredTilt = bot.isLiftingBottom ? (bot.pourTargetTilt || (side * BOTTLE_READY_TILT)) : (side * BOTTLE_READY_TILT);
          bot.pourTilt = lerp(bot.pourTilt || 0, desiredTilt, clampedReal * 12);
          if (bot.isLiftingBottom && Math.abs(bot.pourTilt) >= BOTTLE_POUR_START && rig.naohLevel < 0.78) {
            const flowFrac = clamp((Math.abs(bot.pourTilt) - BOTTLE_POUR_START) / (BOTTLE_MAX_TILT - BOTTLE_POUR_START), 0.16, 1.0);
            const dLvl = Math.min(0.78 - rig.naohLevel, 0.28 * flowFrac * clampedReal);
            rig.naohLevel = clamp(rig.naohLevel + dLvl, 0, 0.78);
            rig.naohWash = rig.naohLevel > 0.08;
            if (Math.random() < clampedReal * (9 + flowFrac * 7)) sfx('playLiquidDrop');
            if (rig.naohLevel >= 0.22) {
              const isNaOH = bot.chemId === 'NaOH' || bot.chemId === 'NaOH_01' || bot.chemId === 'NaOH_30';
              logReaction(
                'acetylene_naoh_filled',
                isNaOH
                  ? 'Đã rót trực tiếp dung dịch NaOH từ lọ vào bình rửa khí! Thả đáy lọ, đưa lọ ra đậy nắp và đậy kín lại nút cao su 2 lỗ.'
                  : `Đã rót ${bot.chemId} vào bình rửa khí (lưu ý chuẩn SGK dùng dung dịch NaOH để hấp thụ tạp khí H₂S, PH₃).`,
                isNaOH
                  ? 'Poured NaOH solution directly into the gas washing bottle! Release bottom, move bottle away to recap, and reseal the 2-hole stopper.'
                  : `Poured ${bot.chemId} into the gas washing bottle (NaOH solution is recommended to scrub H₂S/PH₃).`,
                'H₂S + 2NaOH → Na₂S + 2H₂O'
              );
            }
            const g = getBottlePourGeom(bot);
            const chem = NS.CHEMICALS && NS.CHEMICALS[bot.chemId];
            const surfY = rig.washY - 6 - rig.naohLevel * 76;
            const streamCol = (chem && chem.color && !chem.color.includes('226, 240')) ? chem.color : 'rgba(186, 230, 253, 0.68)';
            bot.pouringStream = { x1: g.lipX, y1: g.lipY, x2: rig.washX, y2: surfY, color: streamCol, width: 2.6 + flowFrac * 2.0 };
          }
        } else {
          bot.pourReady = false;
          bot.isLiftingBottom = false;
          bot.pourTargetWashUid = null;
          bot.pourTargetTilt = 0;
        }
      } else if (bot.pourReady && bot.isOpen && bot.pourTargetBeakerUid) {
        const bk = state.vessels.find((v) => v.uid === bot.pourTargetBeakerUid && !v.cracked && !v.stoppered);
        const mouthY = bk ? (bk.y - bk.bounds.h) : 0;
        const botMouthY = bot.y - bot.h + 14;
        const inRange = !!(bk && Math.abs(bot.x - bk.x) <= 104 && botMouthY >= mouthY - 112 && botMouthY <= bk.y - 6);
        if (inRange) {
          const side = bot.pourSide || (bot.x <= bk.x ? 1 : -1);
          const desiredTilt = bot.isLiftingBottom ? (bot.pourTargetTilt || (side * BOTTLE_READY_TILT)) : (side * BOTTLE_READY_TILT);
          bot.pourTilt = lerp(bot.pourTilt || 0, desiredTilt, clampedReal * 12);
          if (bot.isLiftingBottom && Math.abs(bot.pourTilt) >= BOTTLE_POUR_START && bk.liquidVol < 95) {
            const flowFrac = clamp((Math.abs(bot.pourTilt) - BOTTLE_POUR_START) / (BOTTLE_MAX_TILT - BOTTLE_POUR_START), 0.16, 1.0);
            const rateMl = 95 * flowFrac * clampedReal;
            const dVol = Math.min(95 - bk.liquidVol, (rateMl / (bk.maxMl || 250)) * 100);
            if (dVol > 0.001) {
              addLiquidToVessel(bk, bot.chemId, dVol, dVol * 0.45);
              if (Math.random() < clampedReal * 14) {
                bk.surfaceFoam.push({ rx: (Math.random() - 0.5) * 16, r: 1.6 + Math.random() * 2.0, life: 0.35, maxLife: 0.35 });
              }
              if (Math.random() < clampedReal * (9 + flowFrac * 6)) sfx('playLiquidDrop');
            }
            const g = getBottlePourGeom(bot);
            const chem = NS.CHEMICALS && NS.CHEMICALS[bot.chemId];
            const surfY = bk.liquidVol > 0.5 ? getTubeSurfaceY(bk) : (bk.y - 6);
            const streamCol = (chem && chem.color) || 'rgba(186, 230, 253, 0.65)';
            bot.pouringStream = { x1: g.lipX, y1: g.lipY, x2: bk.x, y2: surfY, color: streamCol, width: 2.6 + flowFrac * 2.0 };
          }
        } else {
          bot.pourReady = false;
          bot.isLiftingBottom = false;
          bot.pourTargetBeakerUid = null;
          bot.pourTargetTilt = 0;
        }
      } else if (bot.pourTargetBeakerUid && state.pourUI && state.pourUI.bottleUid === bot.uid) {
        const desiredTilt = bot.pourTargetTilt || ((bot.pourSide || 1) * BOTTLE_READY_TILT);
        bot.pourTilt = lerp(bot.pourTilt || 0, desiredTilt, clampedReal * 10);
      } else {
        bot.pourTilt = lerp(bot.pourTilt || 0, 0, clampedReal * 11);
        if (Math.abs(bot.pourTilt) < 0.01) bot.pourTilt = 0;
      }
    }

    // 1c. Vessel Tilting & Pouring (Two-stage Poised Tilt -> Lift Bottom Upward for Beakers/Flasks; Conservation of Mass tube->tube preserved)
    for (const v of state.vessels) {
      if (!isLiquidContainer(v)) continue;
      v.pouringStream = null;
      const isBeakerLike = v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder';
      const canPour = v.pourTargetUid && v.liquidVol > 0.15 && !v.clampedBy && !v.ironStandUid && !v.inRack && !v.inBeakerUid && !v.stoppered && !v.gasNO2;
      if (canPour) {
        const dst = state.vessels.find((item) => item.uid === v.pourTargetUid);
        const tubeToTubeAllowed = !(v.kind === 'tube' && dst && dst.kind === 'tube') || state.experimentId === 'k8_b5_conservation_mass';
        if (dst && !dst.cracked && !dst.stoppered && tubeToTubeAllowed) {
          const dstMouth = getVesselMouthPos(dst);
          const maxDx = dst.kind === 'tube' ? 84 : 106;
          const inRange = Math.abs(v.x - dstMouth.x) <= maxDx && (v.y - v.bounds.h) <= dstMouth.y + 62 && (v.y - v.bounds.h) >= dstMouth.y - 112;
          if (inRange) {
            const side = v.pourSide || 1;
            const targetTilt = isBeakerLike
              ? (v.isLiftingBottom ? (v.pourTargetTilt || (side * BEAKER_READY_TILT)) : (side * BEAKER_READY_TILT))
              : (side * 1.14);
            v.pourTilt = lerp(v.pourTilt || 0, targetTilt, clampedReal * (isBeakerLike ? 12 : 9));
            const shouldFlow = isBeakerLike
              ? (v.isLiftingBottom && Math.abs(v.pourTilt) >= BEAKER_POUR_START)
              : (Math.abs(v.pourTilt) > 0.54);
            if (shouldFlow && dst.liquidVol < 94) {
              const flowFrac = isBeakerLike
                ? clamp((Math.abs(v.pourTilt) - BEAKER_POUR_START) / (BEAKER_MAX_TILT - BEAKER_POUR_START), 0.18, 1.0)
                : 1.0;
              const dVol = Math.min(v.liquidVol, 30 * flowFrac * clampedReal, 94 - dst.liquidVol);
              if (dVol > 0.001) {
                const frac = dVol / v.liquidVol;
                const prevDstVol = dst.liquidVol;
                v.liquidVol = Math.max(0, v.liquidVol - dVol);
                const srcMaxMl = v.kind === 'tube' ? 40 : (v.maxMl || 250);
                const dstMaxMl = dst.kind === 'tube' ? 40 : (dst.maxMl || 250);
                const transferredMl = (dVol / 100) * srcMaxMl;
                const dstDeltaVol = (transferredMl / dstMaxMl) * 100;
                dst.liquidVol = clamp(dst.liquidVol + dstDeltaVol, 0, 96);
                Object.keys(v.reagents).forEach((cid) => {
                  const amt = v.reagents[cid] || 0;
                  if (amt <= 0) return;
                  const moveAmt = amt * frac;
                  v.reagents[cid] = Math.max(0, amt - moveAmt);
                  dst.reagents[cid] = (dst.reagents[cid] || 0) + moveAmt;
                });
                if (v.hasPhenolphthalein) dst.hasPhenolphthalein = true;
                if ((v.nitroLayer || 0) > 0.35 && ((dst.reagents.H2O || 0) > 0.3 || dst.kind === 'beaker')) {
                  dst.bottomLayer = { color: 'rgba(242, 214, 78, 0.86)', ratio: 0.24 };
                  dst.nitroLayer = 1.0;
                  logReaction('nitrobenzene_sink', 'Đổ hỗn hợp sau nitro hóa vào cốc nước lạnh: lớp dầu Nitrobenzene màu vàng nhạt nặng hơn nước (d = 1,20 g/mL) CHÌM xuống đáy cốc!', 'Pouring nitration mix into cold water separates dense pale-yellow Nitrobenzene oil (d = 1.20 g/mL) sinking to the bottom!', 'C₆H₅NO₂ (d = 1,20 g/mL) chìm dưới lớp nước');
                }
                const mixW = clamp(dstDeltaVol / Math.max(0.01, prevDstVol + dstDeltaVol), 0.08, 1);
                for (let ci = 0; ci < 4; ci++) dst.liquidRGBA[ci] = lerp(dst.liquidRGBA[ci], v.liquidRGBA[ci], mixW);
                evaluateInstantLiquidReactions(dst);
                if (Math.random() < clampedReal * 10) sfx('playLiquidDrop');
                const mp = getVesselMouthPos(v);
                const surfDst = dst.liquidVol > 0.5 ? getTubeSurfaceY(dst) : (dst.y - 6);
                v.pouringStream = {
                  x1: mp.x, y1: mp.y + 1,
                  x2: dst.x, y2: surfDst,
                  color: `rgba(${Math.round(v.liquidRGBA[0])},${Math.round(v.liquidRGBA[1])},${Math.round(v.liquidRGBA[2])},${Math.max(0.45, v.liquidRGBA[3])})`,
                  width: isBeakerLike ? (2.6 + flowFrac * 1.9) : 3.0
                };
              }
            }
          } else {
            v.pourTargetUid = null;
            v.pourReady = false;
            v.isLiftingBottom = false;
          }
        } else {
          v.pourTargetUid = null;
          v.pourReady = false;
          v.isLiftingBottom = false;
        }
      } else if (v.pourReady && v.pourTargetAcetyleneUid && v.liquidVol > 0.15 && !v.stoppered) {
        const rig = (state.acetyleneRigs || []).find((r) => r.uid === v.pourTargetAcetyleneUid);
        const seatedF = v.pourViaFunnelUid
          ? (state.accessories || []).find((ac) => ac.uid === v.pourViaFunnelUid && ac.seatedOnRigUid === (rig && rig.uid))
          : (state.accessories || []).find((ac) => ac.type === 'glass_funnel' && ac.seatedOnRigUid === (rig && rig.uid));
        const tX = rig ? rig.sepX : 0;
        const tY = rig ? (seatedF ? rig.sepY - 118 : rig.sepY - 77) : 0;
        const inRange = !!(rig && rig.topStopperOpen
          && Math.abs(v.x - tX) <= 122 && (v.y - v.bounds.h) <= tY + 90 && (v.y - v.bounds.h) >= tY - 120);
        if (inRange) {
          const side = v.pourSide || (v.x <= tX ? 1 : -1);
          const targetTilt = v.isLiftingBottom ? (v.pourTargetTilt || (side * BEAKER_READY_TILT)) : (side * BEAKER_READY_TILT);
          v.pourTilt = lerp(v.pourTilt || 0, targetTilt, clampedReal * 12);
          if (v.isLiftingBottom && Math.abs(v.pourTilt) >= BEAKER_POUR_START && rig.waterLevel < 0.96) {
            const flowFrac = clamp((Math.abs(v.pourTilt) - BEAKER_POUR_START) / (BEAKER_MAX_TILT - BEAKER_POUR_START), 0.18, 1.0);
            const dVol = Math.min(v.liquidVol, 26 * flowFrac * clampedReal);
            if (dVol > 0.001) {
              v.liquidVol = Math.max(0, v.liquidVol - dVol);
              rig.waterLevel = clamp(rig.waterLevel + dVol * 0.015, 0, 0.96);
              if (seatedF) seatedF.pourFlowAlpha = 1.0;
              if (Math.random() < clampedReal * (9 + flowFrac * 6)) sfx('playLiquidDrop');
              const g = getBeakerPourGeom(v);
              v.pouringStream = {
                x1: g.lipX, y1: g.lipY + 1,
                x2: tX, y2: seatedF ? (rig.sepY - 102) : (rig.sepY - 72),
                color: 'rgba(164, 222, 255, 0.72)',
                width: 2.6 + flowFrac * 2.0
              };
              if (rig.waterLevel >= 0.45) {
                logReaction(
                  'acetylene_water_poured',
                  seatedF
                    ? 'Đã dùng phễu thủy tinh rót nước (H₂O) từ cốc vào phễu chiết rất gọn gàng! Thả đáy cốc để dừng rót rồi đậy lại nút phễu chiết.'
                    : 'Đã rót nước (H₂O) từ cốc vào phễu chiết trên bình cầu (mẹo: đặt thêm phễu thủy tinh lên miệng sẽ rót chuẩn xác hơn)!',
                  seatedF
                    ? 'Cleanly poured H₂O from the beaker through the glass funnel into the separatory funnel!'
                    : 'Poured H₂O into the separatory funnel (tip: seat the glass funnel first for spill-free lab technique)!',
                  'Nạp nước H₂O vào phễu chiết'
                );
              }
            }
          }
        } else {
          v.pourReady = false;
          v.isLiftingBottom = false;
          v.pourTargetAcetyleneUid = null;
          v.pourViaFunnelUid = null;
          v.pourTargetTilt = 0;
        }
      } else {
        v.pourReady = false;
        v.isLiftingBottom = false;
        v.pourTilt = lerp(v.pourTilt || 0, 0, clampedReal * 11);
        if (Math.abs(v.pourTilt) < 0.01) v.pourTilt = 0;
      }
    }

    // 2. Spirit lamps (~43px flame physics, +25% over compact 34px), Flame-Test Pt wires & Flame Deflection
    for (const lm of state.spiritLamps) {
      if (lm.isLit) lm.flamePhase += clampedReal * 7.5;
      lm.flameColor = null;
      lm.ptHitY = null;
      lm.flameDeflect = null;
      if (lm.isLit) {
        const flameBaseY = lm.y - 74;
        // Detect nearest vessel / tripod impinging on the ~43px flame (up to -58px above wick)
        let bestAmt = 0, bestDeflect = null;
        for (const v of state.vessels) {
          if (!isLiquidContainer(v)) continue;
          const bp = getVesselBottomPos(v);
          const ang = v.kind === 'tube' ? getTubeAngle(v) : 0;
          const tubeR = v.bounds.w * 0.5;
          const hcX = v.kind === 'tube' ? (bp.x + Math.sin(ang) * tubeR) : bp.x;
          const hcY = v.kind === 'tube' ? (bp.y - Math.cos(ang) * tubeR) : bp.y;
          const lowestY = v.kind === 'tube' ? (hcY + tubeR) : bp.y;
          const dx = hcX - lm.x;
          const dy = lowestY - flameBaseY; // negative means above wick (~43px flame reaches up to -58)
          const maxDx = v.kind === 'tube' ? 30 : 52;
          if (Math.abs(dx) < maxDx && dy < 8 && dy > -58) {
            const horiz = clamp(1 - Math.abs(dx) / maxDx, 0, 1);
            const vert = clamp(1 - Math.abs(dy + 26) / 36, 0.25, 1);
            const amt = clamp(horiz * vert * 1.25, 0, 1);
            if (amt > bestAmt) {
              bestAmt = amt;
              bestDeflect = {
                amount: amt, hitX: hcX, hitY: lowestY, hcX, hcY,
                tubeR, tubeW: v.bounds.w, tubeAngle: ang, isBeaker: v.kind !== 'tube'
              };
            }
          }
        }
        // Also detect Tripods (wire gauze) above the ~43px flame
        for (const tr of state.tripods) {
          const gauzeY = tr.y - tr.h;
          const dx = tr.x - lm.x;
          const dy = gauzeY - flameBaseY;
          if (Math.abs(dx) < 42 && dy < 10 && dy > -60) {
            const amt = clamp(1 - Math.abs(dx) / 42, 0.3, 1);
            if (amt > bestAmt) {
              bestAmt = amt;
              bestDeflect = { amount: amt, hitX: tr.x, hitY: gauzeY, hcX: tr.x, hcY: gauzeY, tubeR: 36, tubeW: 72, tubeAngle: 0, isBeaker: true };
            }
          }
        }
        if (bestDeflect && bestAmt > 0.08) lm.flameDeflect = bestDeflect;

        // Pt wire flame test in ~43px flame (colors ONLY upper flame zone above loop + checks Na+ contamination!) (#103)
        for (const pw of state.ptWires) {
          const tipX = pw.x, tipY = pw.y + pw.len;
          if (Math.abs(tipX - lm.x) < 26 && tipY >= lm.y - 130 && tipY <= lm.y - 72) {
            if (pw.cleanTimer > 0) {
              pw.cleanTimer = Math.max(0, pw.cleanTimer - clampedReal * 1.2);
              continue;
            }
            if (pw.dippedIon) {
              lm.ptHitY = tipY;
              const cobaltOverFlame = state.accessories.some((ac) => ac.type === 'cobalt_glass' && Math.abs(ac.x - lm.x) < 38 && Math.abs(ac.y - (lm.y - 98)) < 48);
              if (pw.contaminatedBy === 'Na' && pw.dippedIon === 'K' && !cobaltOverFlame) {
                lm.flameColor = 'Na+K';
                logReaction('flame_contaminated_warn', '⚠️ Dây Pt chưa rửa sạch bằng HCl đặc sau khi thử Na⁺ nên ánh vàng Na⁺ lấn át màu tím K⁺! Hãy nhúng rửa HCl đặc hoặc đặt Kính lọc Cobalt xanh trước ngọn lửa.', '⚠️ Pt wire not rinsed in conc. HCl after Na⁺ — bright yellow Na⁺ masks lilac K⁺! Rinse in HCl or place Blue Cobalt Glass in front.', 'Rửa HCl đặc hoặc dùng kính lọc Cobalt');
              } else {
                lm.flameColor = pw.dippedIon;
                if (pw.dippedIon === 'Li') logReaction('flame_li', 'Ion Li⁺ đốt trên ngọn lửa cho màu ĐỎ TÍA (#e11d48) đặc trưng ở vùng lửa phía trên vòng dây Pt!', 'Li⁺ ion produces a vivid CRIMSON-RED flame above the Pt loop!', 'Li⁺ → Ngọn lửa đỏ tía');
                else if (pw.dippedIon === 'Na') logReaction('flame_na', 'Ion Na⁺ đốt trên ngọn lửa cho màu VÀNG CAM TƯƠI (#f59e0b) rực rỡ!', 'Na⁺ ion produces an intense GOLDEN-YELLOW flame!', 'Na⁺ → Ngọn lửa vàng tươi');
                else if (pw.dippedIon === 'K') logReaction('flame_k', cobaltOverFlame ? 'Quan sát qua kính lọc Cobalt xanh: ánh vàng tạp bị lọc bỏ, thấy cực rõ ngọn lửa TÍM HOA CÀ (#c084fc) của ion K⁺!' : 'Ion K⁺ đốt trên ngọn lửa cho màu TÍM HOA CÀ (#c084fc) đặc trưng!', 'K⁺ ion produces a characteristic LILAC-VIOLET flame!', 'K⁺ → Ngọn lửa tím hoa cà');
              }
            }
          }
        }
      }
    }
    for (const ms of state.matchsticks) { if (ms.isLit) { ms.burnTime += clampedReal; if (ms.burnTime > 26) { ms.isLit = false; ms.isCharred = true; } } }

    // 3. Falling drops (swept prevY -> dr.y collision prevents tunneling at low FPS on empty tubes/dishes!)
    for (let i = state.fallingDrops.length - 1; i >= 0; i--) {
      const dr = state.fallingDrops[i];
      if (dr.delay > 0) { dr.delay -= clampedReal; continue; }
      const prevY = dr.y;
      dr.vy += 680 * clampedReal; dr.y += dr.vy * clampedReal;
      let hit = false;

      for (const ps of state.paperStrips) {
        if (Math.abs(dr.x - ps.x) <= ps.w * 0.52 && dr.y >= ps.y - 10 && prevY <= ps.y + 10) { applyDropToPaperStrip(ps, dr.chemId, dr.x, ps.y); hit = true; break; }
      }
      if (!hit) {
        for (const v of state.vessels) {
          if (v.kind === 'tube' && !v.clampedBy) {
            const isStoppered = state.deliveryTubes.some((dt) => dt.sourceVesselUid === v.uid);
            if (isStoppered) continue;
            const mp = getVesselMouthPos(v);
            const surfY = v.liquidVol > 0 ? getTubeSurfaceY(v) : (v.y - 6);
            // Support both upright tubes and tilted iron-stand tubes!
            if (Math.abs(mp.angle) > 0.08) {
              if (Math.abs(dr.x - mp.x) <= 22 && dr.y >= mp.y - 4 && prevY <= v.y + 8) {
                addLiquidToVessel(v, dr.chemId, dr.vol, dr.units); sfx('playLiquidDrop'); hit = true; break;
              }
            } else if (Math.abs(dr.x - v.x) <= v.bounds.w * 0.55 && dr.y >= surfY && prevY <= v.y + 8) {
              addLiquidToVessel(v, dr.chemId, dr.vol, dr.units); sfx('playLiquidDrop'); hit = true; break;
            }
          } else if (v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder') {
            const surfY = v.liquidVol > 0 ? getTubeSurfaceY(v) : (v.y - 6);
            if (Math.abs(dr.x - v.x) <= v.bounds.w * 0.46 && dr.y >= surfY && prevY <= v.y + 8) {
              addLiquidToVessel(v, dr.chemId, dr.vol / (v.kind === 'beaker' ? 2.5 : 1.4), dr.units); sfx('playLiquidDrop'); hit = true; break;
            }
          } else if (v.kind === 'watch_glass') {
            if (Math.abs(dr.x - v.x) <= 42 && dr.y >= v.y - 10 && prevY <= v.y + 8) {
              addLiquidToVessel(v, dr.chemId, dr.vol, dr.units); sfx('playLiquidDrop');
              state.paperStrips.forEach((ps) => { if (Math.abs(ps.x - v.x) < 40 && Math.abs(ps.y - (v.y - 7)) < 16) applyDropToPaperStrip(ps, dr.chemId, dr.x, ps.y); });
              hit = true; break;
            }
          }
        }
      }
      if (!hit) {
        // Calorimeter receiving drops (#039)
        for (const ca of state.calorimeters) {
          if (Math.abs(dr.x - ca.x) <= ca.w * 0.44 && dr.y >= ca.y - ca.h && prevY <= ca.y) {
            addLiquidToCalorimeter(ca, dr.chemId, dr.vol * 2.2); sfx('playLiquidDrop'); hit = true; break;
          }
        }
      }
      if (!hit) {
        // Separatory funnel receiving CarrotJuice & Hexane (#061) — neck center is cx = sf.x + 16, topY = sf.y - 246
        for (const sf of state.sepFunnels) {
          const sfCx = sf.x + 16;
          if (Math.abs(dr.x - sfCx) <= 32 && dr.y >= sf.y - 262 && prevY <= sf.y - 190) {
            if (sf.stoppered) {
              logReaction('sepf_unstopper_fill', '⚠️ Hãy nhấn vào nút thủy tinh trên đỉnh phễu chiết để mở nút trước khi rót dung dịch vào!', '⚠️ Click the top glass stopper to unstopper the funnel before adding liquids!', 'Mở nút đỉnh trước khi rót');
              hit = true; break;
            }
            if (dr.chemId === 'CarrotJuice') {
              sf.lowerVol = clamp(sf.lowerVol + dr.vol * 2.6, 0, 50);
              sf.lowerRGBA = [249, 115, 22, 0.80];
            } else if (dr.chemId === 'Hexane') {
              sf.upperVol = clamp(sf.upperVol + dr.vol * 2.6, 0, 45);
              sf.upperRGBA = [238, 246, 254, 0.34];
            }
            sfx('playLiquidDrop'); hit = true; break;
          }
        }
      }
      if (!hit) {
        for (const d of state.dishes) {
          if (Math.abs(dr.x - d.x) <= 38 && dr.y >= d.y - 16 && prevY <= d.y + 6) {
            // SAFETY LOCK (#026, #070): Do NOT pour flammable alcohol/hexane into an active burning dish!
            if (d.isBurning && (dr.chemId === 'Ethanol' || dr.chemId === 'Ethanol_90' || dr.chemId === 'Ethanol_abs' || dr.chemId === 'Hexane')) {
              d.flareWarnTimer = 1.6;
              d.isBurning = false;
              sfx('playPopExplosion', 0.85);
              logReaction('dish_refuel_danger', '⚠️ NGUY HIỂM BÙNG LỬA: Tuyệt đối KHÔNG rót thêm cồn/hexane vào bát sứ đang cháy! Ngọn lửa sẽ cháy ngược lên ống hút gây bỏng nặng.', '⚠️ FLASHBACK HAZARD: NEVER pour ethanol or hexane onto an active flame! Fire can travel back into the dropper/bottle.', 'Cấm rót nhiên liệu vào lửa đang cháy!');
              hit = true; break;
            }
            d.liquidVol = clamp(d.liquidVol + dr.vol, 0, 40);
            d.reagents[dr.chemId] = (d.reagents[dr.chemId] || 0) + dr.units;
            if (dr.chemId === 'Ethanol' || dr.chemId === 'Ethanol_90' || dr.chemId === 'Ethanol_abs') d.fuelType = 'Ethanol';
            else if (dr.chemId === 'Hexane') d.fuelType = 'Hexane';
            else if (dr.chemId === 'H2O') {
              d.waterEvap = Math.max(0, (d.waterEvap || 0) - 0.55);
              if (d.sapoHeatTime > 2) logReaction('sapo_water_added', 'Đã bổ sung nước cất giữ thể tích hỗn hợp xà phòng hóa không bị khô cháy!', 'Added distilled water to keep saponification volume constant!', 'Bổ sung H₂O giữ thể tích');
            } else if (dr.chemId === 'NaCl_sat' && d.sapoEmulsion >= 0.72) {
              d.soapSeparated = true;
              logReaction('saponification', 'Rót dd NaCl bão hòa vào hỗn hợp sau xà phòng hóa: lớp xà phòng rắn màu trắng ngà kết vón nổi rõ lên trên bề mặt!', 'Adding saturated NaCl precipitates creamy-white solid soap floating atop the brine!', '(RCOO)₃C₃H₅ + 3NaOH —t°→ 3RCOONa↓ + C₃H₅(OH)₃');
            }
            hit = true; break;
          }
        }
      }
      if (!hit) {
        for (const wb of state.waterBaths) {
          if (Math.abs(dr.x - wb.x) <= wb.w * 0.44 && dr.y >= wb.y - wb.h * 0.72 && dr.y <= wb.y) {
            if (dr.chemId === 'Phenolphthalein') {
              wb.hasPhenolphthalein = true;
              if (wb.alkalinity > 0.15) {
                wb.pinkIntensity = clamp(wb.alkalinity, 0.55, 1);
                logReaction('na_water_pink', 'Phenolphthalein chuyển màu hồng cánh sen rực rỡ trong dung dịch kiềm vừa tạo thành.', 'Phenolphthalein turns vivid magenta-pink in the alkaline solution.', '2M + 2H₂O → 2MOH + H₂↑');
              }
            }
            hit = true; break;
          }
        }
      }
      if (!hit) {
        for (const jar of state.gasJars) {
          if (!jar.isOpen || jar.inverted) continue;
          if (Math.abs(dr.x - jar.x) <= jar.w * 0.44 && dr.y >= jar.y - jar.h && dr.y <= jar.y - 6) {
            jar.liquidVol = clamp(jar.liquidVol + dr.vol * 0.65, 0, 42);
            if (dr.chemId === 'CaOH2' && (jar.gasType === 'CO2' || jar.co2Accum > 0.35)) {
              jar.hasLimewater = true; jar.milkiness = clamp(jar.milkiness + 0.36, 0, 1);
              logReaction('co2_limewater', 'Nước vôi trong Ca(OH)₂ gặp khí CO₂ hóa trắng đục (tạo kết tủa CaCO₃↓)!', 'Clear limewater turns milky white upon reacting with CO₂ (CaCO₃↓)!', 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O');
            } else if (dr.chemId === 'H2O' && jar.gasType === 'Cl2' && jar.smokeDensity > 0.25 && jar.smokeColor && jar.smokeColor.includes('156')) {
              // Dissolving reddish-brown FeCl3 smoke in water -> golden-brown FeCl3 solution! (#020)
              jar.smokeDensity = Math.max(0.05, jar.smokeDensity - 0.4);
              jar.feCl3Dissolved = true;
              logReaction('fecl3_dissolved', 'Rót nước cất vào bình sau khi nguội: khói nâu đỏ FeCl₃ tan hoàn toàn thành dung dịch FeCl₃ màu vàng nâu đặc trưng!', 'Adding distilled water dissolves reddish-brown FeCl₃ smoke into a clear amber-brown FeCl₃ solution!', 'FeCl₃ (r) + H₂O → dd FeCl₃ (vàng nâu)');
            } else if (dr.chemId === 'Benzene' && jar.gasType === 'Cl2') {
              // UV Light Gate (#067): requires UV lamp ON if UV lamp is present!
              const hasUV = state.uvLamps.length > 0;
              const uvActive = !hasUV || state.uvLamps.some((uv) => uv.uvOn);
              jar.hasBenzeneInside = true;
              if (!uvActive) {
                logReaction('benzene_cl2_need_uv', 'Đang ở điều kiện ánh sáng yếu (đèn UV tắt): Benzene chưa phản ứng với khí Cl₂! Hãy bật công tắc Đèn UV chiếu vào bình.', 'UV lamp is OFF: Benzene does not react with Cl₂ in dim light! Switch ON the UV lamp.', 'Cần chiếu sáng UV (as) cho C₆H₆ + 3Cl₂');
              } else {
                jar.whitePowder = clamp(jar.whitePowder + 0.45, 0, 1);
                jar.smokeColor = 'rgba(248, 250, 252, 0.65)'; jar.smokeDensity = 0.72; jar.gasRemaining = Math.max(0.18, jar.gasRemaining - 0.35);
                logReaction('benzene_cl2_add', 'Dưới ánh sáng UV, Benzene cộng Cl₂ làm nhạt màu vàng lục, tạo khói trắng và tinh thể trắng C₆H₆Cl₆ bám thành bình (chất độc 666 đã bị cấm)!', 'Under UV light, benzene photo-adds Cl₂ forming white smoke and crystalline C₆H₆Cl₆ (banned pesticide 666)!', 'C₆H₆ + 3Cl₂ —as UV→ C₆H₆Cl₆↓');
              }
            }
            hit = true; break;
          }
        }
      }
      if (hit || dr.y > getFloorY() + 18) state.fallingDrops.splice(i, 1);
    }

    // 4. Falling solids & paper strip spots
    for (let i = state.fallingSolids.length - 1; i >= 0; i--) {
      const fs = state.fallingSolids[i];
      const v = state.vessels.find((item) => item.uid === fs.targetVesselUid);
      if (fs.alongTube && v && v.kind === 'tube') {
        const mp = getVesselMouthPos(v);
        const ang = getTubeAngle(v);
        const ax = -Math.sin(ang), ay = Math.cos(ang);
        const px = Math.cos(ang), py = Math.sin(ang);
        const liqH = v.liquidVol > 0.5 ? getTubeLiquidHeight(v) : 0;
        const inLiq = liqH > 0 && fs.s >= (v.bounds.h - liqH);
        const accel = (inLiq ? 95 : 340) * Math.max(0.35, Math.cos(ang));
        fs.vs = inLiq ? Math.min(fs.vs + accel * clampedReal, 92) : (fs.vs + accel * clampedReal);
        fs.s += fs.vs * clampedReal;
        fs.radial = lerp(fs.radial, fs.targetRadial, clampedReal * 18);
        fs.x = mp.x + fs.s * ax + fs.radial * px;
        fs.y = mp.y + fs.s * ay + fs.radial * py;
        if (fs.s >= v.bounds.h - 9) {
          if (!fs.isVisualOnly && fs.mass > 0) addSolidToVessel(v, fs.chemId, fs.mass);
          state.fallingSolids.splice(i, 1);
        }
      } else {
        fs.vy += 520 * clampedReal; fs.y += fs.vy * clampedReal;
        if (!v || fs.y >= v.y - 7) { if (v && !fs.isVisualOnly && fs.mass > 0) addSolidToVessel(v, fs.chemId, fs.mass); state.fallingSolids.splice(i, 1); }
      }
    }
    for (const ps of state.paperStrips) {
      for (const sp of ps.spots) sp.r = lerp(sp.r, sp.targetR, clampedReal * 4.5);
      // Bleaching inside open Cl2 jar: STRICT dry vs moist check (#044)!
      for (const jar of state.gasJars) {
        if (jar.gasType === 'Cl2' && jar.isOpen && Math.abs(ps.x - jar.x) < jar.w * 0.42 && ps.y > jar.y - jar.h && ps.y < jar.y - 8) {
          if (!ps.isWet) {
            logReaction('cl2_dry_no_bleach', 'Mẩu giấy màu KHÔ trong khí Cl₂ khô KHÔNG bị mất màu! Hãy nhỏ 1 giọt nước cất H₂O làm ẩm giấy (Cl₂ + H₂O ⇌ HCl + HClO) để thấy tính tẩy màu.', 'DRY paper does NOT bleach in dry Cl₂! Moisten the strip with H₂O to generate bleaching HClO.', 'Cl₂ khô không tẩy màu giấy khô');
          } else {
            // Brief pale acid-red flash (HCl) followed by full bleaching (HClO)!
            ps.acidTint = ps.bleached < 0.3 ? clamp(ps.acidTint + dt * 0.8, 0, 0.6) : Math.max(0, ps.acidTint - dt * 0.9);
            ps.bleached = clamp(ps.bleached + dt * 0.32, 0, 1);
            if (ps.bleached > 0.4) logReaction('cl2_bleach', 'Mẩu giấy ẨM gặp khí Cl₂ chuyển đỏ nhạt thoáng qua (HCl) rồi bị tẩy trắng hoàn toàn nhờ HClO!', 'Moist paper flashes pale pink (HCl) then bleaches pure white via HClO!', 'Cl₂ + H₂O ⇌ HCl + HClO (tẩy màu)');
          }
        }
      }
      // NH3 stream turning ONLY moist paper blue (#054) + HBr reddening moist litmus (#062)!
      for (const v of state.vessels) {
        if (v.kind === 'tube' && v.nh3Stream > 0.15) {
          const mp = getVesselMouthPos(v);
          if (dist(ps.x, ps.y, mp.x, mp.y) < 48) {
            if (!ps.isWet) {
              logReaction('nh3_dry_paper_warn', '⚠️ Giấy quỳ đang KHÔ nên khí NH₃ không đổi màu! Hãy nhỏ 1 giọt nước cất H₂O làm ẩm giấy quỳ rồi đặt lại ở miệng ống.', '⚠️ Dry litmus paper does not change in NH₃! Wet the strip with H₂O first.', 'Cần giấy quỳ tím ẨM để nhận biết NH₃');
            } else {
              if (ps.spots.length < 3) ps.spots.push({ rx: 0, ry: 0, r: 3, targetR: 22, color: '#3b82f6' });
              logReaction('nh4_test', 'Khí NH₃ bay lên từ ống NH₄Cl + NaOH đun nóng làm giấy quỳ tím ẨM ở miệng ống hóa xanh lam!', 'NH₃ gas from warmed NH₄Cl + NaOH turns MOIST purple litmus blue!', 'NH₄Cl + NaOH —t°→ NaCl + NH₃↑ + H₂O');
            }
          }
        }
        if (v.kind === 'tube' && (v.hbrStream || 0) > 0.15) {
          const mp = getVesselMouthPos(v);
          if (dist(ps.x, ps.y, mp.x, mp.y) < 48 && ps.isWet) {
            if (ps.spots.length < 3) ps.spots.push({ rx: 0, ry: 0, r: 3, targetR: 22, color: '#dc2626' });
            logReaction('hexane_hbr_litmus', 'Khí HBr sinh ra từ phản ứng thế bromine vào hexane làm giấy quỳ tím ẩm ở miệng ống hóa đỏ!', 'Evolved HBr from hexane bromination turns moist litmus paper red!', 'C₆H₁₄ + Br₂ → C₆H₁₃Br + HBr↑ (quỳ đỏ)');
          }
        }
      }
    }

    // 5. Instruments update (pH meter, Electronic Scale, Conductivity Tester, Magnet)
    updateInstruments(dt);

    // 6. Test tubes, Beakers, Erlenmeyers & Graduated Cylinders thermal & reaction kinetics
    for (const v of state.vessels) { if (isLiquidContainer(v)) updateTubeThermalAndKinetics(v, dt, clampedReal); }

    // 6b. Rubber Stopper + Glass Delivery Tubes (CO2 -> Ca(OH)2, C2H2 -> Br2/KMnO4, O2 -> inverted jar!)
    for (const dtube of state.deliveryTubes) {
      let src = null, dst = null;
      if (dtube.sourceVesselUid) {
        src = state.vessels.find((v) => v.uid === dtube.sourceVesselUid);
        if (src) {
          const mp = getVesselMouthPos(src);
          dtube.x = mp.x; dtube.y = mp.y;
        } else dtube.sourceVesselUid = null;
      }
      if (dtube.targetVesselUid) {
        dst = state.vessels.find((v) => v.uid === dtube.targetVesselUid);
        if (dst) {
          const oxOff = dst.kind === 'tube' ? 0 : clamp(dtube.targetOffsetX || 0, -dst.bounds.w * 0.36, dst.bounds.w * 0.36);
          dtube.outletX = dst.x + oxOff;
          if (typeof dtube.targetOffsetY === 'number') {
            dtube.outletY = clamp(dst.y + dtube.targetOffsetY, dst.y - dst.bounds.h + 2, dst.y - 10);
          } else {
            dtube.outletY = clamp(dtube.outletY, dst.y - dst.bounds.h + 2, dst.y - 10);
            dtube.targetOffsetY = dtube.outletY - dst.y;
          }
        } else {
          dtube.targetVesselUid = null;
          dtube.targetOffsetX = 0;
          dtube.targetOffsetY = null;
        }
      }
      const gasActive = !!(src && (src.co2Stream > 0.08 || src.h2Stream > 0.08 || src.o2Stream > 0.08 || src.ethyleneStream > 0.08));
      dtube.flowRate = lerp(dtube.flowRate || 0, gasActive ? 1 : 0, clampedReal * 4.5);

      // O2 water-displacement collection into inverted O2 gasJar (#109)!
      if (src && src.o2Stream > 0.08) {
        for (const gj of state.gasJars) {
          if (gj.inWaterTrough && dist(dtube.outletX, dtube.outletY, gj.x, gj.y - 12) < 58) {
            dtube.bubblePhase = (dtube.bubblePhase || 0) + dt * 10;
            gj.waterLevel = Math.max(0.08, (gj.waterLevel || 0.85) - dt * 0.06);
            gj.gasRemaining = clamp(1 - gj.waterLevel, 0.15, 1.0);
            if (gj.waterLevel < 0.45) {
              logReaction('o2_collected_water', 'Khí O₂ từ KMnO₄ theo ống dẫn sục qua chậu nước đẩy mực nước tụt dần trong bình úp ngược (thu khí O₂ bằng phương pháp đẩy nước)!', 'O₂ gas from KMnO₄ bubbles into the inverted jar, displacing water downward!', 'Thu khí O₂ bằng đẩy nước');
            }
          }
        }
      }

      if (gasActive && dst && dst.liquidVol > 2) {
        dtube.bubblePhase = (dtube.bubblePhase || 0) + dt * 10;
        const surfY = getTubeSurfaceY(dst);
        const submerged = dtube.outletY >= surfY - 3;
        if (submerged && Math.random() < dt * 20) {
          spawnTubeBubble(dst, { rx: (Math.random() - 0.5) * 4, y: Math.max(surfY + 3, dtube.outletY) }, surfY);
        } else if (!submerged && Math.random() < dt * 6) {
          state.smoke.push({
            x: dtube.outletX + (Math.random() - 0.5) * 3,
            y: dtube.outletY + 2,
            vx: (Math.random() - 0.5) * 5,
            vy: src.co2Stream > 0.08 ? 10 : -14,
            r: 2.8, life: 0.45, maxLife: 0.45
          });
        }
        // Only react in solution when outlet tip is submerged into the liquid!
        if (submerged) {
          // C2H2 / C2H4 bubbling through SEALED delivery tube into Br2 / KMnO4 (#065)!
          if (src.ethyleneStream > 0.08) {
            if ((dst.reagents.Br2_aq || 0) > 0.4) {
              dst.liquidRGBA[0] = lerp(dst.liquidRGBA[0], 230, dt * 0.42);
              dst.liquidRGBA[1] = lerp(dst.liquidRGBA[1], 242, dt * 0.42);
              dst.liquidRGBA[2] = lerp(dst.liquidRGBA[2], 252, dt * 0.42);
              dst.liquidRGBA[3] = lerp(dst.liquidRGBA[3], 0.34, dt * 0.42);
              logReaction('ethylene_br2', 'Khí C₂H₂/C₂H₄ dẫn qua ống dẫn kín sục vào làm mất màu hoàn toàn nước Bromine!', 'Unsaturated gas bubbled through sealed delivery tube decolorizes bromine water!', 'C₂H₂ + 2Br₂ → C₂H₂Br₄ (mất màu)');
            }
            if ((dst.reagents.KMnO4_aq || 0) > 0.4) {
              dst.liquidRGBA[0] = lerp(dst.liquidRGBA[0], 145, dt * 0.36);
              dst.liquidRGBA[1] = lerp(dst.liquidRGBA[1], 112, dt * 0.36);
              dst.liquidRGBA[2] = lerp(dst.liquidRGBA[2], 92, dt * 0.36);
              dst.precipitate = { type: 'MnO2', color: '#451a03', amount: 0.45, cloud: 0.8 };
              logReaction('alkene_kmno4', 'Khí C₂H₂/C₂H₄ dẫn qua ống dẫn kín làm mất màu tím dd KMnO₄ và tạo kết tủa nâu đen MnO₂↓!', 'Unsaturated gas via delivery tube decolorizes purple KMnO₄ forming brown MnO₂↓!', '3C₂H₂ + 8KMnO₄ → 3K₂C₂O₄ + 8MnO₂↓ + 2KOH + 2H₂O');
            }
          }
          if (src.co2Stream > 0.08 && (dst.reagents.CaOH2 || 0) >= 0.8) {
            dst.co2Dose = (dst.co2Dose || 0) + dt;
            const dose = dst.co2Dose;
            if (dose <= 10.0) {
              const growT = clamp((dose - 0.8) / 6.8, 0, 1);
              const eased = growT * growT * (3 - 2 * growT);
              dst.milkiness = eased * 0.90;
              if (eased > 0.03 && (!dst.precipitate || dst.precipitate.type === 'CaCO3')) {
                dst.precipitate = {
                  type: 'CaCO3', color: '#f8fafc',
                  amount: eased * 0.68,
                  cloud: 0.92, swirl: clamp(0.95 - eased * 0.25, 0.45, 0.95),
                  createdAt: (dst.precipitate && dst.precipitate.createdAt) || state.time,
                  fine: true
                };
              }
              if (eased > 0.26) {
                logReaction('co2_limewater', 'Khí CO₂ đi qua ống dẫn ngập sâu sục vào dung dịch Ca(OH)₂ làm nước vôi trong dần xuất hiện kết tủa trắng đục (CaCO₃↓)!', 'CO₂ bubbles deep through the delivery tube into Ca(OH)₂, gradually forming milky white CaCO₃↓!', 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O');
              }
            } else {
              const clearT = clamp((dose - 10.0) / 7.5, 0, 1);
              const rem = 1 - (clearT * clearT * (3 - 2 * clearT));
              dst.milkiness = rem * 0.90;
              if (dst.precipitate && dst.precipitate.type === 'CaCO3') {
                dst.precipitate.amount = rem * 0.68;
                dst.precipitate.swirl = clamp(rem * 0.7, 0.1, 0.8);
                if (rem < 0.025) { dst.precipitate = null; dst.milkiness = 0; }
              }
              if (clearT > 0.55) {
                logReaction('co2_excess_clear', 'Sục tiếp khí CO₂ dư một thời gian, kết tủa trắng CaCO₃ tan dần tạo dung dịch Ca(HCO₃)₂ trong suốt!', 'Continued excess CO₂ redissolves white CaCO₃ precipitate into clear Ca(HCO₃)₂!', 'CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂ (tan, trong suốt)');
              }
            }
          }
        }
      } else if (gasActive && !dst && Math.random() < dt * 7) {
        // Gas escaping gently from the free delivery tube nozzle into open air
        state.smoke.push({
          x: dtube.outletX + (Math.random() - 0.5) * 3,
          y: dtube.outletY + 2,
          vx: (Math.random() - 0.5) * 7,
          vy: src.co2Stream > 0.08 ? 12 : -16,
          r: 3.0, life: 0.48, maxLife: 0.48
        });
      }
    }

    // 7. REMOVED magical air-jump gas transfer (Table 2.1 & #065)! Gas must pass through sealed delivery_tube!

    // 8. Water Baths (Hot steam + 2D curved darting Alkali metals Li, Na, K!) (#021, #034, #102)
    for (const wb of state.waterBaths) {
      if (wb.mode === 'hot' && Math.random() < clampedReal * 4.2) {
        wb.steam.push({ x: wb.x + (Math.random() - 0.5) * (wb.w * 0.65), y: wb.y - wb.h * 0.78, vx: (Math.random() - 0.5) * 8, vy: -16 - Math.random() * 14, r: 6 + Math.random() * 8, life: 1.5, maxLife: 1.5 });
      }
      for (let i = wb.steam.length - 1; i >= 0; i--) { const s = wb.steam[i]; s.x += s.vx * clampedReal; s.y += s.vy * clampedReal; s.r += 4 * clampedReal; s.life -= clampedReal; if (s.life <= 0) wb.steam.splice(i, 1); }

      const waterTopY = wb.y - wb.h * 0.72;
      for (let i = wb.naPieces.length - 1; i >= 0; i--) {
        const na = wb.naPieces[i];
        // Smooth 2D curved thrust from asymmetric H2 jet!
        const jitter = (Math.random() - 0.5) * (na.metal === 'K' ? 240 : 140) * clampedReal;
        na.vx += jitter;
        na.vz = (na.vz || 0) + (Math.random() - 0.5) * 70 * clampedReal;
        const maxSpd = na.metal === 'K' ? 145 : (na.metal === 'Na' ? 98 : 48);
        na.vx = clamp(na.vx, -maxSpd, maxSpd);
        na.vz = clamp(na.vz, -32, 32);
        na.x += na.vx * clampedReal;
        na.z = clamp((na.z || 0) + na.vz * clampedReal, -9, 9);
        const limit = wb.w * 0.42;
        if (na.x < wb.x - limit) { na.x = wb.x - limit; na.vx = Math.abs(na.vx) * 0.9; }
        if (na.x > wb.x + limit) { na.x = wb.x + limit; na.vx = -Math.abs(na.vx) * 0.9; }
        if (Math.abs(na.z) >= 8.5) na.vz = -na.vz;
        if (!na.trail) na.trail = [];
        if (Math.random() < clampedReal * 22) {
          na.trail.push({ x: na.x, y: waterTopY + (na.z || 0) * 0.45, life: 1.4, maxLife: 1.4 });
          if (na.trail.length > 26) na.trail.shift();
        }
        na.trail.forEach((tr) => { tr.life -= clampedReal * 0.65; });
        na.trail = na.trail.filter((tr) => tr.life > 0);

        const rate = na.metal === 'K' ? 0.16 : (na.metal === 'Li' ? 0.05 : 0.085);
        na.mass -= rate * dt;
        na.r = 2.4 + 3.8 * Math.cbrt(Math.max(0, na.mass / na.maxMass));
        wb.alkalinity = clamp(wb.alkalinity + 0.14 * dt, 0, 1);
        if (wb.hasPhenolphthalein) {
          wb.pinkIntensity = clamp(wb.pinkIntensity + 0.22 * dt, 0, 1);
          if (wb.pinkIntensity > 0.22) logReaction('na_water_pink', 'Phenolphthalein loang dải hồng cánh sen rực rỡ theo quỹ đạo chạy của kim loại kiềm!', 'Phenolphthalein trails vivid magenta-pink along the darting alkali sphere!', '2M + 2H₂O → 2MOH + H₂↑');
        }
        if (Math.random() < dt * (na.metal === 'K' ? 34 : 24)) wb.bubbles.push({ x: na.x + (Math.random() - 0.5) * 10, y: waterTopY + 3, vy: -32, r: 1.3, life: 0.45 });
        if (na.metal === 'K' && Math.random() < dt * 20) {
          if (Math.random() < 0.16) sfx('playPopExplosion', 0.65);
          state.sparks.push({ x: na.x, y: waterTopY - 4, vx: (Math.random() - 0.5) * 110, vy: -45 - Math.random() * 65, life: 0.3, maxLife: 0.3, color: '#d946ef' });
        }
        if (na.mass <= 0.02) wb.naPieces.splice(i, 1);
      }
      for (let i = wb.bubbles.length - 1; i >= 0; i--) { const bb = wb.bubbles[i]; bb.y += bb.vy * clampedReal; bb.life -= clampedReal; if (bb.life <= 0) wb.bubbles.splice(i, 1); }
    }

    // 8b. Open Cl2 jar safety timer (#019) & Benzene + Cl2 UV activation (#067)
    for (const jar of state.gasJars) {
      if (jar.gasType === 'Cl2' && jar.isOpen) {
        jar.openTime = (jar.openTime || 0) + clampedReal;
        if (jar.openTime > 8.0 && !jar.cl2Warned) {
          jar.cl2Warned = true;
          logReaction('cl2_open_warn', '⚠️ Cảnh báo an toàn khí độc: Nắp bình Cl₂ đã mở quá 8 giây! Hãy đậy nắp kính trên miệng bình để tránh rò rỉ khí Cl₂ độc.', '⚠️ Toxic gas alert: Cl₂ flask left uncovered > 8s! Cover with the glass lid.', 'Đậy nắp kính tránh rò rỉ Cl₂');
        }
      } else {
        jar.openTime = 0;
      }
      // If Benzene was already added to Cl2 jar and user now switches UV lamp ON -> photo-addition starts! (#067)
      if (jar.gasType === 'Cl2' && jar.hasBenzeneInside && state.uvLamps.some((uv) => uv.uvOn) && jar.whitePowder < 0.95) {
        jar.whitePowder = clamp(jar.whitePowder + dt * 0.25, 0, 1);
        jar.smokeColor = 'rgba(248, 250, 252, 0.65)';
        jar.smokeDensity = clamp(jar.smokeDensity + dt * 0.28, 0, 0.78);
        jar.gasRemaining = Math.max(0.12, jar.gasRemaining - dt * 0.14);
        if (jar.whitePowder > 0.3) {
          logReaction('benzene_cl2_add', 'Bật đèn UV: khí Cl₂ vàng lục nhạt dần, tạo khói trắng và tinh thể C₆H₆Cl₆ bám thành bình!', 'UV ON: Cl₂ fades and white crystalline C₆H₆Cl₆ coats the inner walls!', 'C₆H₆ + 3Cl₂ —as UV→ C₆H₆Cl₆↓');
        }
      }
    }

    // 9. Iron/Metal Wires & Stainless Combustion Spoons in O2 & Cl2 Vessels (3× flame reach + S/Mg distinct physics!)
    for (const iw of state.ironWires) {
      const tip = getWireActiveTip(iw);
      const tipX = tip.x, tipY = tip.y;
      const hasFuel = iw.style === 'spoon' ? (!!iw.metal && iw.burnRemaining > 0.04) : (iw.burnRemaining > 0.05);
      let overLamp = false;
      for (const lm of state.spiritLamps) {
        if (lm.isLit && hasFuel && Math.abs(tipX - lm.x) < 30 && tipY >= lm.y - 134 && tipY <= lm.y - 70) {
          overLamp = true;
          iw.glowTemp = clamp(iw.glowTemp + clampedReal * 0.62, 0, 1);
        }
      }
      let burning = false;
      for (const jar of state.gasJars) {
        if (!jar.isOpen || jar.gasRemaining <= 0.04 || !hasFuel) continue;
        const innerHW = getJarInnerHalfWidthAtY(jar, tipY);
        const minInY = jar.y - jar.h + (jar.shape === 'erlenmeyer' ? 24 : 8);
        if (Math.abs(tipX - jar.x) < Math.max(16, innerHW + 2) && tipY > minInY && tipY < jar.y - 12 && iw.glowTemp >= 0.58) {
          if (jar.gasType === 'O2' || jar.gasType === 'Cl2') {
            burning = true; iw.burningInO2 = true; iw.glowTemp = 1.0;
            const burnRate = (jar.gasType === 'Cl2' && iw.metal === 'Fe') ? 0.075 : ((jar.gasType === 'Cl2' && iw.metal === 'Na') ? 0.068 : 0.062);
            iw.burnRemaining = Math.max(0, iw.burnRemaining - dt * burnRate);
            jar.gasRemaining = Math.max(0, jar.gasRemaining - dt * 0.042);

            let sparkCol = '#fde047';
            let emitSparks = true;
            if (jar.gasType === 'Cl2' && iw.metal === 'Fe') {
              sparkCol = Math.random() < 0.45 ? '#fde047' : '#fb923c';
              jar.smokeColor = 'rgba(156, 46, 16, 0.80)'; jar.smokeDensity = clamp(jar.smokeDensity + dt * 0.26, 0, 0.92);
              logReaction('fe_cl2_burn', 'Dây sắt cháy mạnh và ngắn dần trong bình tam giác khí Cl₂, bắn tia lửa và tạo làn khói cuộn xoáy màu nâu đỏ FeCl₃!', 'Heated iron wire burns inside Cl₂ flask, showering sparks and swirling reddish-brown FeCl₃ smoke!', '2Fe + 3Cl₂ —t°→ 2FeCl₃');
            } else if (jar.gasType === 'Cl2' && (iw.metal === 'Na' || iw.metal === 'Li' || iw.metal === 'K')) {
              sparkCol = iw.metal === 'Li' ? '#fb7185' : (iw.metal === 'K' ? '#e879f9' : '#fef08a');
              jar.smokeColor = 'rgba(248, 250, 252, 0.86)'; jar.smokeDensity = clamp(jar.smokeDensity + dt * 0.28, 0, 0.96);
              jar.whitePowder = clamp(jar.whitePowder + dt * 0.16, 0, 0.88);
              logReaction(iw.metal === 'Na' ? 'na_cl2_burn' : 'alkali_cl2_burn', `Mẩu ${iw.metal} trên muỗng đốt cháy sáng rực trong khí Cl₂, tạo khói trắng dày và tinh thể muối ${iw.metal}Cl bám phủ thành bình!`, `${iw.metal} burns brilliantly in Cl₂ forming dense white ${iw.metal}Cl crystal dust coating the walls!`, `2${iw.metal} + Cl₂ —t°→ 2${iw.metal}Cl`);
            } else if (jar.gasType === 'O2' && iw.metal === 'S') {
              // #056: Sulfur burns with vivid blue-violet luminous flame halo (NO metal sparks!) & acidifies bottom litmus water!
              emitSparks = false;
              jar.smokeColor = 'rgba(226, 238, 252, 0.35)'; jar.smokeDensity = clamp(jar.smokeDensity + dt * 0.15, 0, 0.42);
              if (jar.hasLitmusWater) jar.litmusWaterAcid = clamp((jar.litmusWaterAcid || 0) + dt * 0.35, 0, 1);
              logReaction('s_o2_burn', 'Lưu huỳnh trên muôi đốt bùng cháy với ngọn lửa XANH TÍM sáng rực (không bắn tia lửa kim loại!) tạo khí SO₂ làm đỏ nhạt nước quỳ tím đáy bình!', 'Sulfur in the combustion spoon blazes with a vivid blue-violet flame (no metal sparks!) producing acidic SO₂!', 'S + O₂ —t°→ SO₂↑');
            } else if (jar.gasType === 'O2' && iw.metal === 'Mg') {
              // #097: Magnesium burns with blinding white continuous star-bloom glare (NO yellow sparks!) + white MgO ash!
              emitSparks = false;
              jar.smokeColor = 'rgba(248, 250, 252, 0.70)'; jar.smokeDensity = clamp(jar.smokeDensity + dt * 0.25, 0, 0.72);
              jar.whitePowder = clamp(jar.whitePowder + dt * 0.28, 0, 1);
              logReaction('mg_o2_burn', 'Dải Magnesium cháy với ÁNH SÁNG TRẮNG CHÓI LÒA liên tục (cảnh báo: không nhìn trực tiếp!) tạo khói & bột tro trắng MgO!', 'Magnesium ribbon burns with blinding continuous white glare forming white MgO powder!', '2Mg + O₂ —t°→ 2MgO');
            } else if (jar.gasType === 'O2' && (iw.metal === 'Li' || iw.metal === 'Na' || iw.metal === 'K')) {
              sparkCol = iw.metal === 'Li' ? '#f43f5e' : (iw.metal === 'K' ? '#d946ef' : '#f59e0b');
              jar.smokeColor = 'rgba(248, 250, 252, 0.72)'; jar.smokeDensity = clamp(jar.smokeDensity + dt * 0.22, 0, 0.78);
              logReaction('alkali_o2_burn', `Kim loại ${iw.metal} cháy sáng mạnh trong khí O₂ với màu ngọn lửa đặc trưng tạo oxide/peroxide!`, `${iw.metal} burns vigorously in pure O₂ with characteristic flame emission!`, `${iw.metal} + O₂ —t°→ Oxide/Peroxide`);
            } else {
              logReaction('fe_o2_burn', 'Dây sắt nung đỏ cháy mãnh liệt trong khí O₂, bắn chùm tia lửa sáng chói và tạo hạt Fe₃O₄ rơi xuống lớp nước đáy bình.', 'Red-hot iron burns brilliantly in O₂ showering golden sparks and dropping molten Fe₃O₄ beads into water.', '3Fe + 2O₂ —t°→ Fe₃O₄');
              if (Math.random() < dt * 5.5 && jar.fe3o4Beads.length < 28) jar.fe3o4Beads.push({ x: tipX + (Math.random() - 0.5) * 18, y: tipY, vy: 40, r: 2.2 + Math.random() * 2, settled: false });
            }
            if (emitSparks) {
              const sparkCount = iw.metal === 'Fe' && jar.gasType === 'Cl2' ? Math.ceil(7 * (state.speed || 1)) : Math.ceil(5 * (state.speed || 1));
              for (let k = 0; k < sparkCount; k++) {
                const ang = Math.random() * Math.PI * 2;
                const spd = (jar.shape === 'erlenmeyer' ? 50 : 65) + Math.random() * (jar.shape === 'erlenmeyer' ? 115 : 140);
                const sx0 = clamp(tipX + (Math.random() - 0.5) * 6, jar.x - innerHW + 3, jar.x + innerHW - 3);
                const sy0 = clamp(tipY - 4, jar.y - jar.h + 18, jar.y - 10);
                state.sparks.push({
                  x: sx0, y: sy0, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 16,
                  life: 0.34 + Math.random() * 0.14, maxLife: 0.48, color: sparkCol, containJarUid: jar.uid
                });
              }
            }
            sfx('playSparkCrackle', iw.metal === 'Mg' ? 1.3 : 1.0);
          }
        }
      }
      if (!burning) iw.burningInO2 = false;
      if (!overLamp && !iw.burningInO2) iw.glowTemp = Math.max(0, iw.glowTemp - clampedReal * 0.14);
    }

    for (const jar of state.gasJars) {
      for (const bd of jar.fe3o4Beads) {
        if (!bd.settled) { bd.vy += 320 * clampedReal; bd.y += bd.vy * clampedReal; if (bd.y >= jar.y - 6) { bd.y = jar.y - 6 - Math.random() * 3; bd.settled = true; } }
      }
    }

    // 10. Porcelain dishes (combustion + saponification on tripod #081 + nitrocellulose flash burn #088) + Splints
    for (const tr of state.tripods) {
      const lampUnder = state.spiritLamps.some((lm) => lm.isLit && Math.abs(lm.x - tr.x) < 48 && lm.y >= tr.y - 30);
      tr.gauzeGlow = lerp(tr.gauzeGlow || 0, lampUnder ? 1 : 0, clampedReal * 2.2);
    }
    for (const d of state.dishes) {
      d.flareWarnTimer = Math.max(0, (d.flareWarnTimer || 0) - clampedReal);
      d.flashBurnTimer = Math.max(0, (d.flashBurnTimer || 0) - clampedReal);
      d.stirEnergy = Math.max(0, (d.stirEnergy || 0) - clampedReal * 0.45);
      // Heating dish on tripod or directly over lit spirit lamp!
      const heated = state.tripods.some((tr) => tr.gauzeGlow > 0.2 && Math.abs(d.x - tr.x) < 42 && Math.abs(d.y - (tr.y - tr.h)) < 16)
        || state.spiritLamps.some((lm) => lm.isLit && Math.abs(d.x - lm.x) < 40 && d.y <= lm.y - 68 && d.y >= lm.y - 144);
      d.temp = heated ? Math.min(102, (d.temp || 25) + 28 * dt) : lerp(d.temp || 25, 25, dt * 0.18);

      // Saponification in porcelain dish (#081)!
      const dr = d.reagents || {};
      if ((dr.VegetableOil || 0) >= 0.5 && sumNaOH(dr) >= 0.5 && d.temp >= 65) {
        const stirBoost = 1 + (d.stirEnergy || 0) * 1.8;
        d.sapoHeatTime = (d.sapoHeatTime || 0) + dt * stirBoost;
        d.sapoEmulsion = clamp(d.sapoHeatTime / 11, 0, 1);
        d.waterEvap = clamp((d.waterEvap || 0) + dt * 0.045, 0, 1);
        if (d.waterEvap > 0.55 && !d.evapWarned) {
          d.evapWarned = true;
          logReaction('sapo_evap_warn', 'Hỗn hợp đang bay hơi nước dần đặc sánh — hãy nhỏ thêm ít nước cất (H₂O) để giữ thể tích không đổi và tiếp tục khuấy đều!', 'Water is evaporating — add distilled H₂O to keep volume constant while stirring!', 'Thêm H₂O giữ thể tích khi đun xà phòng hóa');
        }
        if (d.sapoEmulsion >= 0.95 && !d.soapSeparated) {
          logReaction('sapo_emulsion_ready', 'Hỗn hợp dầu + NaOH 40% đã thành nhũ tương kem đặc đồng nhất! Hãy rót dung dịch NaCl bão hòa vào để tách lớp xà phòng rắn màu trắng ngà.', 'Oil + 40% NaOH formed a thick creamy emulsion! Now add saturated NaCl to salt out the solid white soap layer.', 'Đã xà phòng hóa xong → Thêm NaCl bão hòa tách xà phòng');
          if ((dr.NaCl_sat || 0) >= 0.5) {
            d.soapSeparated = true;
            logReaction('saponification', 'Rót dd NaCl bão hòa vào bát sứ: mảng xà phòng rắn màu trắng ngà kết vón nổi rõ lên trên bề mặt!', 'Saturated NaCl precipitates solid creamy-white soap floating on top!', '(RCOO)₃C₃H₅ + 3NaOH —t°→ 3RCOONa↓ + C₃H₅(OH)₃');
          }
        }
      }

      if (d.isBurning) {
        d.burnTimer += dt;
        d.liquidVol = Math.max(0, d.liquidVol - dt * 1.15);
        if (d.liquidVol <= 0.15) d.isBurning = false;
      }
    }

    for (const sp of state.splints) {
      const tipX = sp.x - 56, tipY = sp.y;
      // ~43px flame ignition zone
      for (const lm of state.spiritLamps) {
        if (lm.isLit && Math.abs(tipX - lm.x) < 30 && tipY >= lm.y - 134 && tipY <= lm.y - 70) {
          sp.state = 'burning'; sp.glowLife = 16;
        }
      }
      if (sp.state === 'glowing') { sp.glowLife -= clampedReal * 0.5; if (sp.glowLife <= 0) sp.state = 'extinguished'; }
      if (sp.state === 'burning') {
        for (const d of state.dishes) {
          if (dist(tipX, tipY, d.x, d.y - 14) < 44) {
            // Nitrocellulose flash burn (#088)!
            if (d.nitroCotton) {
              d.nitroCotton = false; d.flashBurnTimer = 0.65;
              sfx('playFlameIgnite', 1.4);
              logReaction('nitrocellulose_flash', '🔥 BÙNG CHÁY TỨC THÌ (~0,5 giây): Bông thuốc súng (Cellulose trinitrate) cháy ngọn lửa vàng cam sáng chói, KHÔNG khói và KHÔNG để lại tro!', '🔥 INSTANT FLASH (~0.5s): Cellulose trinitrate burns in a bright golden flash with ZERO smoke and ZERO ash!', 'Cellulose trinitrate cháy bùng không khói, không tro!');
            } else if (d.plainCotton) {
              d.plainCotton = false;
              state.smoke.push({ x: d.x, y: d.y - 18, vx: 0, vy: -26, r: 9, life: 1.5, maxLife: 1.5 });
              logReaction('plain_cotton_burn', 'Đối chứng: Bông thường cháy âm ỉ chậm hơn nhiều, tỏa khói xám và để lại tro than đen.', 'Control: Untreated cotton smolders slowly with grey smoke and black ash.', 'Bông thường: cháy chậm, có khói & tro');
            } else if (d.fuelType && d.liquidVol > 1) {
              if (!d.isBurning) sfx('playFlameIgnite', 1.15);
              d.isBurning = true;
              if (d.fuelType === 'Ethanol') logReaction('dish_ethanol_burn', 'Ethylic alcohol trong bát sứ cháy dễ dàng với ngọn lửa xanh lam trong suốt êm dịu (ΔrH = −1367 kJ/mol)!', 'Ethanol in the porcelain dish burns with a clean pale-blue exothermic flame (ΔrH = −1367 kJ/mol)!', 'C₂H₅OH + 3O₂ —t°→ 2CO₂ + 3H₂O (ΔrH = −1367 kJ/mol)');
              else if (d.fuelType === 'Hexane') logReaction('dish_hexane_burn', 'Hexane trong bát sứ bùng cháy ngọn lửa vàng sáng rực kèm ít muội khói mảnh!', 'Hexane burns with a bright luminous yellow flame and slight soot wisps!', '2C₆H₁₄ + 19O₂ —t°→ 12CO₂ + 14H₂O');
            }
          }
        }
      }
      // Test H2 & O2 directly at Hofmann electrolysis unit stopcocks (#111)!
      for (const el of state.electrolysisUnits) {
        if (el.mode !== 'H2O') continue;
        const cathTopX = el.x - 74, anodTopX = el.x - 8, topY = el.y - 202;
        if (el.h2ValveOpen && el.h2Vol > 2 && sp.state === 'burning' && dist(tipX, tipY, cathTopX, topY) < 38) {
          el.h2Vol = Math.max(0, el.h2Vol - 6);
          sfx('playPopExplosion', 0.9);
          state.sparks.push({ x: cathTopX, y: topY - 4, vx: 0, vy: -35, life: 0.35, maxLife: 0.35, color: '#60a5fa' });
          logReaction('hofmann_h2_pop', 'Thử khí cực âm (−) bằng que đóm cháy: nghe tiếng "BỤP" nhẹ kèm ngọn lửa xanh nhạt → khẳng định là khí H₂!', 'Testing cathode (−) gas with burning splint gives a characteristic "POP" and pale blue flame → H₂ confirmed!', '2H₂ + O₂ → 2H₂O (tiếng bụp nhẹ)');
        }
        if (el.o2ValveOpen && el.o2Vol > 1 && (sp.state === 'glowing' || sp.state === 'burning') && dist(tipX, tipY, anodTopX, topY) < 38) {
          el.o2Vol = Math.max(0, el.o2Vol - 3);
          if (sp.state === 'glowing') sfx('playFlameIgnite', 1.25);
          sp.state = 'burning'; sp.reignited = true;
          logReaction('hofmann_o2_reignite', 'Thử khí cực dương (+) bằng que đóm còn tàn đỏ: tàn đóm bùng cháy sáng rực → khẳng định là khí O₂!', 'Testing anode (+) gas with glowing splint immediately re-ignites it → O₂ confirmed!', 'O₂ duy trì sự cháy mạnh');
        }
      }
      for (const jar of state.gasJars) {
        if (!jar.isOpen) continue;
        if (Math.abs(tipX - jar.x) < jar.w * 0.42 && tipY > jar.y - jar.h - 10 && tipY < jar.y - 12) {
          if (jar.gasType === 'O2' && (sp.state === 'glowing' || sp.state === 'burning')) {
            if (sp.state === 'glowing') sfx('playFlameIgnite', 1.25);
            sp.state = 'burning'; sp.reignited = true;
            logReaction('splint_reignite', 'Que đóm còn tàn đỏ bùng cháy sáng rực trong môi trường khí O₂!', 'Glowing wooden splint bursts back into flame in O₂!', 'O₂ duy trì sự cháy mạnh');
          } else if (jar.gasType === 'CO2' && (sp.state === 'burning' || sp.state === 'glowing')) {
            sp.state = 'extinguished'; state.smoke.push({ x: tipX, y: tipY, vx: 0, vy: -24, r: 5, life: 0.8, maxLife: 0.8 });
            logReaction('co2_extinguish', 'Que đóm đang cháy tắt ngay lập tức trong khí CO₂ (CO₂ không duy trì sự cháy).', 'Burning splint immediately extinguishes in CO₂ gas.', 'CO₂ dập tắt ngọn lửa');
          }
        }
      }
      if (sp.state === 'glowing' || sp.state === 'burning') {
        for (const v of state.vessels) {
          if (v.kind === 'tube') {
            const mp = getVesselMouthPos(v);
            if (dist(tipX, tipY, mp.x, mp.y) < 46) {
              if (v.o2Stream > 0.12) {
                if (sp.state === 'glowing') sfx('playFlameIgnite', 1.25);
                sp.state = 'burning'; sp.reignited = true;
                logReaction('splint_reignite', 'Que đóm còn tàn đỏ bùng cháy sáng rực ở miệng ống nghiệm — khẳng định khí sinh ra là O₂!', 'Glowing splint bursts into flame at the tube mouth confirming O₂ gas!', 'O₂ làm bùng cháy tàn đóm đỏ');
              } else if (v.h2Stream > 0.15 && sp.state === 'burning') {
                sfx('playPopExplosion', 0.85);
                logReaction('h2_pop_test', 'Đưa que đóm cháy gần miệng ống sủi khí H₂: nghe tiếng "bụp" nhẹ đặc trưng của khí Hydrogen!', 'Burning splint near evolving H₂ produces the signature gentle "pop"!', '2H₂ + O₂ → 2H₂O');
              } else if (v.co2Stream > 0.15) {
                sp.state = 'extinguished';
                logReaction('co2_extinguish', 'Khí CO₂ thoát ra làm tắt ngay que đóm cháy ở miệng ống!', 'Evolved CO₂ extinguishes the burning splint at the tube mouth!', 'CO₂ không duy trì sự cháy');
              }
            }
          }
        }
      }
    }

    // 11. Electrolysis Units (H2O 2:1 Hofmann; CuSO4 graphite beaker; NaCl 1:1 with/without diaphragm!) (#095, #096, #111)
    for (const el of state.electrolysisUnits) {
      if (el.isOn) {
        const rateScale = (el.voltage === 12 ? 1.55 : (el.voltage === 9 ? 1.1 : 0.7)) * (el.mode === 'H2O' && !el.hasElectrolyte ? 0.04 : 1.0);
        if (el.mode === 'CuSO4') {
          el.copperPlate = clamp(el.copperPlate + 0.08 * rateScale * dt, 0, 1);
          el.cuso4Fade = clamp(el.cuso4Fade + 0.05 * rateScale * dt, 0, 0.78);
          el.solutionPH = clamp((el.solutionPH || 5.0) - 0.25 * rateScale * dt, 1.6, 5.0);
          el.o2Vol = Math.min(24, el.o2Vol + 0.9 * rateScale * dt);
          if (Math.random() < dt * 16 * rateScale) el.anodeBubbles.push({ rx: (Math.random() - 0.5) * 12, y: 0, r: 1.2, vy: 36 });
        } else if (el.mode === 'NaCl') {
          // FIXED CRITICAL BUG #096: Exact 1 : 1 molar ratio H2 : Cl2 (NOT 2 : 1)!
          const gasAdd = 1.05 * rateScale * dt;
          if (el.h2Vol < 30) {
            el.h2Vol = Math.min(30, el.h2Vol + gasAdd);
            if (el.diaphragm) {
              el.cl2Vol = el.h2Vol; // exact 1:1 H2 : Cl2!
              el.o2Vol = el.cl2Vol;
              el.cathodePink = clamp((el.cathodePink || 0) + 0.14 * rateScale * dt, 0, 0.92);
              if (el.h2Vol >= 8) {
                logReaction('elec_nacl_ratio', `Điện phân NaCl có màng ngăn thu khí H₂ và Cl₂ đúng tỉ lệ 1 : 1 (V(H₂) = V(Cl₂) = ${el.h2Vol.toFixed(1)} mL); ngăn cathode hóa hồng PP do NaOH!`, `Diaphragm NaCl electrolysis confirms exact 1:1 H₂:Cl₂ ratio (${el.h2Vol.toFixed(1)} mL each) with pink NaOH cathode!`, '2NaCl + 2H₂O —cmn→ 2NaOH + H₂↑ + Cl₂↑ (1:1)');
              }
            } else {
              // Without diaphragm: Cl2 reacts with NaOH in solution -> Javel bleach (NaClO)!
              el.cl2Vol = Math.min(8, el.h2Vol * 0.22);
              el.o2Vol = el.cl2Vol;
              el.javelStrength = clamp((el.javelStrength || 0) + 0.14 * rateScale * dt, 0, 1);
              if (el.hasPetal) {
                el.petalBleach = clamp((el.petalBleach || 0) + 0.11 * rateScale * dt, 0, 1);
                if (el.petalBleach > 0.55) {
                  logReaction('javel_bleach_petal', 'Không màng ngăn: Cl₂ phản ứng ngay với NaOH tạo nước Javel (NaCl + NaClO) tẩy trắng hoàn toàn cánh hoa hồng!', 'No diaphragm: Cl₂ + NaOH produces Javel bleach (NaClO), bleaching the rose petal completely white!', 'Cl₂ + 2NaOH → NaCl + NaClO + H₂O (nước Javel)');
                }
              }
            }
            if (Math.random() < dt * 22 * rateScale) el.cathodeBubbles.push({ rx: (Math.random() - 0.5) * 12, y: 0, r: 1.2, vy: 42 });
            if (Math.random() < dt * (el.diaphragm ? 22 : 10) * rateScale) el.anodeBubbles.push({ rx: (Math.random() - 0.5) * 12, y: 0, r: 1.2, vy: 36 });
          }
        } else {
          // H2O electrolysis: exact 2 : 1 ratio H2 : O2
          if (el.h2Vol < 48) {
            const o2Add = 1.05 * rateScale * dt;
            el.o2Vol = Math.min(24, el.o2Vol + o2Add);
            el.h2Vol = el.o2Vol * 2;
            if (el.hasElectrolyte && el.h2Vol >= 12) {
              logReaction('electrolysis_ratio', `Điện phân nước (có chất điện li) cho tỉ lệ thể tích chính xác V(H₂) : V(O₂) = ${el.h2Vol.toFixed(1)} mL : ${el.o2Vol.toFixed(1)} mL = 2 : 1.`, `Water electrolysis confirms exact V(H₂) : V(O₂) = 2 : 1.`, '2H₂O —đp→ 2H₂↑ + O₂↑');
            }
            if (Math.random() < dt * 26 * rateScale) el.cathodeBubbles.push({ rx: (Math.random() - 0.5) * 12, y: 0, r: 1.2, vy: 42 });
            if (Math.random() < dt * 13 * rateScale) el.anodeBubbles.push({ rx: (Math.random() - 0.5) * 12, y: 0, r: 1.2, vy: 38 });
          }
        }
      }
      const maxH2 = el.style === 'beaker_cell' ? 78 : (115 - el.h2Vol * 1.65);
      const maxO2 = el.style === 'beaker_cell' ? 78 : (115 - el.o2Vol * 1.65);
      for (let i = el.cathodeBubbles.length - 1; i >= 0; i--) { el.cathodeBubbles[i].y += el.cathodeBubbles[i].vy * clampedReal; if (el.cathodeBubbles[i].y > Math.max(12, maxH2)) el.cathodeBubbles.splice(i, 1); }
      for (let i = el.anodeBubbles.length - 1; i >= 0; i--) { el.anodeBubbles[i].y += el.anodeBubbles[i].vy * clampedReal; if (el.anodeBubbles[i].y > Math.max(12, maxO2)) el.anodeBubbles.splice(i, 1); }
    }

    // 11c. NEW 10 APPARATUS REAL-TIME STEPPING (Burette, SepFunnel, Calorimeter, Stopwatch, ButaneLighter, Thermometer)
    for (const bu of state.burettes) {
      if (bu.valveState !== 'closed' && bu.readingMl < bu.maxMl) {
        const rateMl = bu.valveState === 'stream' ? 1.85 : 0.35; // 0.05 mL/drop at ~7 drops/s or fast stream
        const addMl = Math.min(bu.maxMl - bu.readingMl, rateMl * dt);
        bu.readingMl = Math.min(bu.maxMl, bu.readingMl + addMl);
        bu.dropAccum = (bu.dropAccum || 0) + addMl;
        if (bu.dropAccum >= 0.05) {
          bu.dropAccum -= 0.05;
          const nozzleX = bu.x + 18, nozzleY = bu.y - 122;
          // Find Erlenmeyer flask beneath burette tip!
          const flask = state.vessels.find((v) => (v.kind === 'erlenmeyer' || v.kind === 'beaker') && Math.abs(v.x - nozzleX) < 52 && v.y > nozzleY);
          if (flask) {
            flask.titrationVolMl = (flask.titrationVolMl || 0) + 0.05;
            flask.liquidVol = clamp(flask.liquidVol + 0.12, 0, 92);
            flask.pinkFlash = 0.92; // Local pink swirl flash on every drop!
            const eqMl = bu.trueEquivMl || 10.0;
            if (bu.isKMnO4) {
              const ratio = flask.titrationVolMl / eqMl;
              if (ratio < 0.985) {
                flask.liquidRGBA = [242, 240, 218, 0.38];
              } else if (ratio <= 1.05) {
                flask.liquidRGBA = [244, 152, 206, 0.48];
                logReaction('fe2_kmno4_titration', `Chuẩn độ KMnO₄ 0,02 M đạt điểm tương đương tại V = ${bu.readingMl.toFixed(2)} mL: sắc hồng nhạt bền 20 giây! Hãy khóa burette và bấm "Ghi V".`, `KMnO₄ 0.02 M titration reached endpoint at V = ${bu.readingMl.toFixed(2)} mL: persistent pale pink! Close valve and click Record V.`, '10FeSO₄ + 2KMnO₄ + 8H₂SO₄ → 5Fe₂(SO₄)₃ + 2MnSO₄ + K₂SO₄ + 8H₂O');
              } else {
                flask.liquidRGBA = [168, 85, 247, 0.72]; // over-titrated purple!
              }
            } else {
              // Acid-base titration curve (sharp pH 3 -> 11 jump at 10.0 mL!)
              const ratio = flask.titrationVolMl / eqMl;
              if (ratio < 0.985) {
                flask.pinkIntensity = 0;
              } else if (ratio <= 1.04) {
                flask.pinkIntensity = 0.38; // Delicate persistent pale pink!
                logReaction('naoh_hcl_neutral', `Chuẩn độ đạt điểm tương đương tại V(NaOH) = ${bu.readingMl.toFixed(2)} mL (pH nhảy vọt 3 → 11): dung dịch chuyển hồng phấn nhạt bền 10 giây! Hãy đóng khóa và bấm "Ghi V".`, `Titration reached equivalence at V(NaOH) = ${bu.readingMl.toFixed(2)} mL (sharp pH 3 → 11 jump): persistent pale pink! Close stopcock and Record V.`, 'HCl + NaOH → NaCl + H₂O');
              } else {
                flask.pinkIntensity = 0.88; // over-titrated magenta!
              }
            }
          }
        }
      }
    }

    for (const sf of state.sepFunnels) {
      sf.streamColor = null;
      if (sf.shakeAnim > 0) sf.shakeAnim = Math.max(0, sf.shakeAnim - clampedReal * 1.4);
      if (sf.shaken && sf.emulsion > 0) {
        sf.emulsion = Math.max(0, sf.emulsion - dt * 0.28);
        // Transfer β-carotene pigment from lower aqueous carrot juice to upper hexane layer!
        const t = 1 - sf.emulsion;
        sf.upperRGBA = [lerp(238, 249, t), lerp(246, 115, t), lerp(254, 22, t), lerp(0.34, 0.88, t)];
        sf.lowerRGBA = [lerp(249, 248, t), lerp(115, 206, t), lerp(22, 168, t), lerp(0.78, 0.36, t)];
        if (sf.emulsion <= 0.05 && !sf.extracted) {
          sf.extracted = true;
          logReaction('carotene_extract', 'Tách pha hoàn chỉnh trong phễu chiết: lớp Hexane phía trên chuyển vàng cam rực rỡ chứa β-carotene, lớp nước dưới nhạt màu! Hãy tháo nút đỉnh và mở khóa rút lớp nước dưới vào bình (1).', 'Clean 2-phase separation in separatory funnel: bright orange β-carotene in upper hexane layer! Unstopper and drain lower aqueous phase into flask (1).', 'Chiết lỏng–lỏng β-carotene vào lớp Hexane');
        }
      }
      if (sf.valveOpen && !sf.stoppered) {
        const stemX = sf.x + 16, stemY = sf.y - 98;
        const recv = state.vessels.find((v) => (v.kind === 'erlenmeyer' || v.kind === 'beaker') && Math.abs(v.x - stemX) < 52 && v.y > stemY);
        const drainRate = 14 * dt;
        if (sf.lowerVol > 0.2) {
          const dv = Math.min(sf.lowerVol, drainRate);
          sf.lowerVol -= dv;
          sf.streamColor = `rgba(${Math.round(sf.lowerRGBA[0])},${Math.round(sf.lowerRGBA[1])},${Math.round(sf.lowerRGBA[2])},0.65)`;
          if (recv) {
            recv.liquidVol = clamp(recv.liquidVol + dv * 1.1, 0, 92);
            recv.liquidRGBA = sf.lowerRGBA.slice();
            if (sf.lowerVol <= 0.5) {
              sf.valveOpen = false; // auto-pause right at interface for clean separation!
              logReaction('sepf_lower_drained', 'Đã rút hết lớp nước dưới vào bình hứng (1) ngay tại mặt phân cách! Hãy đổi bình hứng (2) rồi mở khóa rút lớp dịch chiết β-carotene/Hexane.', 'Drained lower aqueous layer cleanly to the interface! Swap to flask (2) to collect the β-carotene/hexane extract.', 'Tách riêng pha nước (dưới)');
            }
          }
        } else if (sf.upperVol > 0.2) {
          const dv = Math.min(sf.upperVol, drainRate);
          sf.upperVol -= dv;
          sf.streamColor = `rgba(${Math.round(sf.upperRGBA[0])},${Math.round(sf.upperRGBA[1])},${Math.round(sf.upperRGBA[2])},0.85)`;
          if (recv) {
            recv.liquidVol = clamp(recv.liquidVol + dv * 1.1, 0, 92);
            recv.liquidRGBA = sf.upperRGBA.slice();
            if (sf.upperVol <= 0.5) {
              sf.valveOpen = false;
              logReaction('sepf_upper_collected', 'Đã thu trọn lớp dịch chiết β-carotene trong Hexane màu vàng cam vào bình (2) — hoàn thành thí nghiệm chiết lỏng–lỏng chuẩn SGK!', 'Collected the vibrant orange β-carotene/hexane extract into flask (2) — textbook liquid-liquid extraction complete!', 'Thu riêng dịch chiết β-carotene (lớp trên)');
            }
          }
        }
      }
    }

    for (const ca of state.calorimeters) {
      ca.stirEnergy = Math.max(0, (ca.stirEnergy || 0) - clampedReal * 0.4);
      const speedMix = 0.28 + (ca.stirEnergy || 0) * 0.65;
      ca.temp = lerp(ca.temp, ca.targetTemp, dt * speedMix);
      if (Math.abs(ca.temp - ca.targetTemp) < 0.08) ca.targetTemp = lerp(ca.targetTemp, 25.0, dt * 0.015);
      if (ca.temp > ca.peakTemp) ca.peakTemp = ca.temp;
    }

    for (const sw of state.stopwatches) {
      if (sw.running) sw.elapsed += dt;
    }

    for (const bl of state.butaneLighters) {
      if (bl.isLit) {
        bl.flamePhase += clampedReal * 12;
        const nozzleX = bl.x + 48, nozzleY = bl.y - 12;
        // Burn butane beneath inverted dry Erlenmeyer flask (#024)!
        for (const gj of state.gasJars) {
          if (gj.inverted && Math.abs(nozzleX - gj.x) < 42 && nozzleY >= gj.y - 24 && nozzleY <= gj.y + 42) {
            gj.condensation = clamp((gj.condensation || 0) + dt * 0.26, 0, 1);
            gj.co2Accum = clamp((gj.co2Accum || 0) + dt * 0.28, 0, 1);
            if (gj.condensation > 0.35) {
              logReaction('butane_condensation', 'Đốt cháy khí Butane (C₄H₁₀) dưới bình tam giác khô úp ngược: thành trong bình xuất hiện rõ các giọt hơi nước ngưng tụ mờ (sản phẩm H₂O) và tích tụ khí CO₂!', 'Burning butane under the inverted dry flask condenses visible H₂O mist droplets on inner walls and collects CO₂!', '2C₄H₁₀ + 13O₂ —t°→ 8CO₂ + 10H₂O');
            }
          }
        }
      }
    }

    for (const ac of state.accessories) {
      if (ac.type === 'thermometer') {
        const bulbX = ac.x, bulbY = ac.y - 4;
        let readT = 25.0;
        for (const v of state.vessels) {
          if (isLiquidContainer(v) && Math.abs(bulbX - v.x) < v.bounds.w * 0.5 && bulbY >= v.y - v.bounds.h && bulbY <= v.y + 6) {
            readT = v.temp; break;
          }
        }
        for (const wb of state.waterBaths) {
          if (Math.abs(bulbX - wb.x) < wb.w * 0.46 && bulbY >= wb.y - wb.h && bulbY <= wb.y + 4) {
            readT = wb.temp; break;
          }
        }
        ac.readingTemp = lerp(ac.readingTemp || 25, readT, clampedReal * 6);
      } else if (ac.type === 'glass_funnel') {
        ac.pourFlowAlpha = Math.max(0, (ac.pourFlowAlpha || 0) - clampedReal * 4.5);
        if (ac.seatedOnRigUid) {
          const rig = (state.acetyleneRigs || []).find((r) => r.uid === ac.seatedOnRigUid);
          if (rig && rig.topStopperOpen) {
            ac.x = rig.sepX;
            ac.y = rig.sepY - 64;
          } else {
            ac.seatedOnRigUid = null;
          }
        }
      }
    }

    // 11b. Integrated Ethylene Generation & Property Testing Rig (C2H5OH + H2SO4 conc -> C2H4)
    for (const rig of state.ethyleneRigs) {
      if (rig.heaterOn) {
        const diff = rig.targetTemp - rig.temp;
        if (Math.abs(diff) > 0.1) {
          const stepRate = diff > 0 ? Math.min(diff, (22 + Math.abs(diff) * 0.35) * dt) : Math.max(diff, -16 * dt);
          rig.temp = clamp(rig.temp + stepRate, 20, 205);
        }
      } else {
        rig.temp = Math.max(25, rig.temp - 14 * dt);
      }

      // Side-reaction warnings matching Ethylene Lab pedagogy
      if (rig.heaterOn && rig.targetTemp >= 132 && rig.targetTemp <= 148 && rig.temp >= 130) {
        logReaction('ethylene_ether_note', 'Gần 140°C: phản ứng tách nước liên phân tử ưu tiên tạo diethyl ether (C₂H₅OC₂H₅). Hãy tăng nhiệt độ lên ~170°C để điều chế ethylene!', 'Near 140°C: intermolecular dehydration favors diethyl ether. Raise temperature to ~170°C for ethylene!', '2C₂H₅OH —H₂SO₄ đặc, 140°C→ C₂H₅OC₂H₅ + H₂O');
      }
      if (rig.temp >= 190) {
        rig.carbonDarkness = clamp(rig.carbonDarkness + 0.08 * dt, 0, 0.72);
        logReaction('ethylene_carbonize', 'Nhiệt độ cao (≥ 190°C): tăng phản ứng phụ carbon hóa làm sẫm màu hỗn hợp và sinh khí tạp chất SO₂, CO₂!', 'High temperature (≥ 190°C): carbonization darkens the flask and generates SO₂/CO₂ impurities!', 'C₂H₅OH + H₂SO₄ đặc (nhiệt quá cao) → C + SO₂↑ + CO₂↑ + H₂O');
      }

      const activeGas = rig.gasFlowOn && rig.temp >= 138 && rig.ethanolLeft > 0.01;
      let rate = 0;
      if (activeGas) {
        const tempEff = clamp((rig.temp - 135) / 35, 0.12, 1.2);
        rate = tempEff * (rig.gasFlowPct / 65);
        const consumed = Math.min(rig.ethanolLeft, 0.24 * rate * dt);
        rig.ethanolLeft = Math.max(0, rig.ethanolLeft - consumed);
        rig.gasGenerated += consumed;
        rig.airPurged = clamp(rig.airPurged + 36 * rate * dt, 0, 100);

        // Flask bubbles
        if (Math.random() < dt * 24 * rate) {
          rig.flaskBubbles.push({ rx: (Math.random() - 0.5) * 44, y: 0, r: 1.1 + Math.random() * 1.5, vy: 36 + Math.random() * 22 });
        }
        // NaOH gas wash bottle bubbles
        if (rig.naohWash && Math.random() < dt * 20 * rate) {
          rig.washBubbles.push({ rx: -6 + (Math.random() - 0.5) * 14, y: 0, r: 1.1 + Math.random() * 1.3, vy: 38 + Math.random() * 20 });
        }
        if (rig.airPurged >= 85) {
          logReaction('ethylene_prep', 'Hỗn hợp C₂H₅OH + H₂SO₄ đặc ở ~170°C giải phóng khí ethylene C₂H₄ đi qua bình rửa khí NaOH (giữ SO₂, CO₂) và đẩy hết không khí!', 'Ethanol + conc. H₂SO₄ at ~170°C evolves C₂H₄ scrubbed through NaOH wash bottle, purging air completely!', 'C₂H₅OH —H₂SO₄ đặc, 170°C→ C₂H₄↑ + H₂O');
        }
        if (!rig.naohWash && rig.airPurged >= 35) {
          logReaction('ethylene_naoh_bypass', 'Đang bỏ qua bình rửa khí NaOH: tạp chất khí acid (SO₂) còn trong dòng khí có thể làm mất màu nước Br₂ gây nhiễu kết quả!', 'NaOH wash bottle bypassed: acidic SO₂ impurity may decolorize Br₂ and confound the test!', 'SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr');
        }

        // Property tests once air is mostly purged
        if (rig.airPurged >= 55) {
          if (rig.destination === 'br2') {
            if (Math.random() < dt * 22 * rate) {
              rig.testBubbles.push({ rx: (Math.random() - 0.5) * 11, y: 0, r: 1.0 + Math.random() * 1.3, vy: 42 + Math.random() * 18 });
            }
            if (rig.br2Remaining > 0) {
              const brRate = rig.naohWash ? 0.135 : 0.18;
              const delta = Math.min(rig.br2Remaining, brRate * rate * dt);
              rig.br2Remaining = Math.max(0, rig.br2Remaining - delta);
              rig.br2Reacted += delta;
              if (rig.br2Remaining <= 0.35) {
                logReaction('ethylene_br2', 'Khí ethylene C₂H₄ sục vào ống nghiệm làm mất màu vàng cam của nước bromine (Br₂) → dung dịch không màu (1,2-dibromoethane)!', 'Ethylene gas decolorizes orange-amber bromine water completely via addition across C=C!', 'CH₂=CH₂ + Br₂ (vàng cam) → CH₂Br–CH₂Br (không màu)');
              }
            }
          } else if (rig.destination === 'kmno4' && rig.showKMnO4) {
            if (Math.random() < dt * 22 * rate) {
              rig.testBubbles.push({ rx: (Math.random() - 0.5) * 11, y: 0, r: 1.0 + Math.random() * 1.3, vy: 42 + Math.random() * 18 });
            }
            if (rig.kmno4Remaining > 0) {
              const delta = Math.min(rig.kmno4Remaining, 0.13 * rate * dt);
              rig.kmno4Remaining = Math.max(0, rig.kmno4Remaining - delta);
              rig.mno2Amount = clamp(rig.mno2Amount + delta * 1.05, 0, 1);
              if (rig.kmno4Remaining <= 0.35) {
                logReaction('alkene_kmno4', 'Khí ethylene làm mất màu tím dung dịch KMnO₄ và xuất hiện kết tủa màu nâu đen MnO₂!', 'Ethylene decolorizes purple KMnO₄ solution while forming dark-brown MnO₂ precipitate!', '3C₂H₄ + 2KMnO₄ + 4H₂O → 3C₂H₄(OH)₂ + 2MnO₂↓ + 2KOH');
              }
            }
          } else if (rig.destination === 'burn') {
            const nozzleTipX = rig.x + (rig.showKMnO4 ? 196 : 168);
            const nozzleTipY = rig.y - 110;
            if (rig.nozzleAttached && !rig.nozzleLit && rig.airPurged >= 68) {
              const nearLitLamp = state.spiritLamps.some((lm) => lm.isLit && dist(lm.x, lm.y - 84, nozzleTipX, nozzleTipY) < 68);
              const nearLitMatch = state.matchsticks.some((ms) => ms.isLit && dist(ms.x - 28, ms.y - 4, nozzleTipX, nozzleTipY) < 42);
              if (nearLitLamp || nearLitMatch) {
                rig.nozzleLit = true;
                sfx('playFlameIgnite', 1.25);
                logReaction('ethylene_burn', 'Khí ethylene C₂H₄ cháy ở đầu ống thủy tinh vuốt nhọn với ngọn lửa vàng sáng (lõi xanh), tỏa nhiều nhiệt!', 'Ethylene ignites at the tapered glass nozzle with a bright luminous yellow-orange flame!', 'C₂H₄ + 3O₂ —t°→ 2CO₂ + 2H₂O');
              }
            }
          }
        }
      }

      if (!activeGas || rig.destination !== 'burn' || !rig.nozzleAttached || rig.airPurged < 55) {
        rig.nozzleLit = false;
      }
      if (rig.nozzleLit) {
        rig.flamePhase += clampedReal * 14;
      }

      for (let i = rig.flaskBubbles.length - 1; i >= 0; i--) { rig.flaskBubbles[i].y += rig.flaskBubbles[i].vy * clampedReal; if (rig.flaskBubbles[i].y > 32) rig.flaskBubbles.splice(i, 1); }
      for (let i = rig.washBubbles.length - 1; i >= 0; i--) { rig.washBubbles[i].y += rig.washBubbles[i].vy * clampedReal; if (rig.washBubbles[i].y > 48) rig.washBubbles.splice(i, 1); }
      for (let i = rig.testBubbles.length - 1; i >= 0; i--) { rig.testBubbles[i].y += rig.testBubbles[i].vy * clampedReal; if (rig.testBubbles[i].y > 68) rig.testBubbles.splice(i, 1); }
    }

    // 11c. Modular Detachable Acetylene Generation & Testing Rig (Hình 16.6)
    for (const rig of state.acetyleneRigs) {
      rig.naohWash = (rig.naohLevel || 0) > 0.08;

      // Sync docked right delivery outlet with real test tube (state.vessels)
      let dstTube = null;
      if (rig.targetVesselUid) {
        dstTube = state.vessels.find((v) => v.uid === rig.targetVesselUid && v.kind === 'tube');
        if (dstTube && !dstTube.clampedBy) {
          rig.outletX = dstTube.x;
          const offY = typeof rig.targetOffsetY === 'number' ? rig.targetOffsetY : -8;
          rig.outletY = clamp(dstTube.y + offY, dstTube.y - dstTube.bounds.h + 4, dstTube.y - 7);
        } else {
          rig.targetVesselUid = null;
          dstTube = null;
        }
      }

      // Auto-sync connected sleeve/stopper anchors
      const sideEndX = rig.flaskX + 78;
      const sideEndY = rig.flaskY - 121;
      if (!rig.topStopperOpen) {
        rig.topStopperX = rig.sepX;
        rig.topStopperY = rig.sepY - 77;
      }
      if (rig.washStopperSeated) {
        rig.washStopperX = rig.washX;
        rig.washStopperY = rig.washY - rig.washH;
      }
      if (rig.sleeve1Connected) {
        rig.sleeve1X = sideEndX + 10;
        rig.sleeve1Y = sideEndY + 1.6;
        // Auto-detach sleeve 1 if flask & wash stopper are pulled unrealistically far apart
        if (dist(rig.sleeve1X, rig.sleeve1Y, rig.washStopperX - 10, rig.washStopperY - 36) > 250) {
          rig.sleeve1Connected = false;
        }
      }
      if (rig.sleeve2Connected) {
        rig.sleeve2X = rig.washStopperX + 57;
        rig.sleeve2Y = rig.washStopperY - 58;
      }

      // 1. Water dripping from dropping funnel when red stopcock is open
      if (rig.valveMode > 0 && rig.waterLevel > 0.008) {
        const dropInterval = rig.valveMode === 2 ? 0.34 : 0.85;
        rig.dropTimer += dt;
        while (rig.dropTimer >= dropInterval && rig.waterLevel > 0.008) {
          rig.dropTimer -= dropInterval;
          const alignedFlask = rig.sepInFlask || (Math.abs(rig.sepX - rig.flaskX) < 16 && rig.sepY < rig.flaskY - 140 && rig.sepY > rig.flaskY - 245);
          rig.fallingDrops.push({
            x: rig.sepX,
            y: rig.sepY + 54,
            vy: 42,
            r: rig.valveMode === 2 ? 3.2 : 2.7,
            hitsFlask: alignedFlask
          });
          rig.waterLevel = Math.max(0, rig.waterLevel - (rig.valveMode === 2 ? 0.011 : 0.0075));
          if (Math.random() < 0.65) sfx('playLiquidDrop');
        }
      } else {
        rig.dropTimer = Math.min(rig.dropTimer, 0.25);
      }

      // 2. Advance falling water drops under gravity
      const flaskLiqH = 8 + (rig.flaskLiquid || 0.05) * 44;
      const flaskTargetY = rig.flaskY - 4 - flaskLiqH;
      for (let i = rig.fallingDrops.length - 1; i >= 0; i--) {
        const dr = rig.fallingDrops[i];
        dr.vy += 320 * clampedReal;
        dr.y += dr.vy * clampedReal;
        const stopY = dr.hitsFlask ? Math.max(flaskTargetY, rig.flaskY - 14) : getFloorY();
        if (dr.y >= stopY) {
          rig.fallingDrops.splice(i, 1);
          if (dr.hitsFlask) {
            rig.flaskLiquid = clamp(rig.flaskLiquid + 0.016, 0.05, 0.56);
            if (rig.cac2Left > 0.01) {
              const boost = rig.valveMode === 2 ? 0.42 : 0.30;
              rig.reactionActivity = clamp(rig.reactionActivity + boost, 0, 1.0);
              for (let k = 0; k < 3; k++) {
                rig.flaskBubbles.push({ rx: (Math.random() - 0.5) * 38, y: 0, r: 1.2 + Math.random() * 1.8, vy: 34 + Math.random() * 24 });
              }
            }
          }
        }
      }

      // 3. CaC2 + 2H2O -> Ca(OH)2 + C2H2 gas evolution & sealed-path propagation
      rig.gasToWash = false;
      rig.gasToOutlet = false;
      if (rig.cac2Left > 0.01 && rig.reactionActivity > 0.025) {
        const act = rig.reactionActivity;
        rig.cac2Left = Math.max(0, rig.cac2Left - 0.0085 * act * dt);
        rig.milkiness = clamp(rig.milkiness + 0.055 * act * dt, 0, 0.86);
        rig.gasGenerated += 1.5 * act * dt;

        // Vigorous effervescence in round-bottom Wurtz flask
        if (Math.random() < dt * (18 + act * 26)) {
          rig.flaskBubbles.push({ rx: (Math.random() - 0.5) * 44, y: 0, r: 1.1 + Math.random() * 1.9, vy: 36 + Math.random() * 24 });
        }

        if (rig.gasGenerated >= 0.65) {
          logReaction(
            'cac2_acetylene',
            'Nhỏ từng giọt nước từ phễu chiết xuống đất đèn CaC₂ trong bình cầu có nhánh: sủi bọt mạnh khí acetylene (C₂H₂) và tạo vẩn đục trắng Ca(OH)₂!',
            'Dripping water from the dropping funnel onto CaC₂ in the side-arm flask vigorously evolves C₂H₂ gas and cloudy Ca(OH)₂!',
            'CaC₂ + 2H₂O → Ca(OH)₂↓ + C₂H₂↑'
          );
        }

        // Gas only flows cleanly through tubing when flask stopper & sleeve #1 are connected!
        const sealedToWash = rig.sepInFlask && rig.sleeve1Connected && rig.washStopperSeated;
        rig.gasToWash = sealedToWash;
        if (sealedToWash) {
          if (rig.naohWash && Math.random() < dt * (14 + act * 22)) {
            rig.washBubbles.push({ rx: (Math.random() - 0.5) * 10, y: 0, r: 1.2 + Math.random() * 1.6, vy: 38 + Math.random() * 20 });
          }
          if (!rig.naohWash && rig.gasGenerated >= 1.1) {
            logReaction(
              'acetylene_naoh_bypass',
              '⚠️ Bình rửa khí chưa có dung dịch NaOH: tạp chất khí H₂S, PH₃ lẫn trong C₂H₂ thô chưa được hấp thụ — hãy tháo nút 2 lỗ và đổ dung dịch NaOH vào bình!',
              '⚠️ Gas washing bottle has no NaOH solution: H₂S/PH₃ impurities remain unscrubbed — unplug the 2-hole stopper and pour NaOH in!',
              'H₂S + 2NaOH → Na₂S + 2H₂O'
            );
          }

          rig.gasToOutlet = rig.sleeve2Connected;
          if (rig.gasToOutlet && rig.gasGenerated >= 0.5 && dstTube && dstTube.liquidVol > 1.5) {
            const surfY = getTubeSurfaceY(dstTube);
            const submerged = rig.outletY >= surfY - 5;
            if (submerged) {
              // Spawn realistic bubbles directly inside the real test tube vessel!
              if (Math.random() < dt * (18 + act * 20)) {
                spawnTubeBubble(dstTube, { rx: (Math.random() - 0.5) * 5, y: Math.max(surfY + 3, rig.outletY) }, surfY);
              }
              // Reaction A: Dilute Bromine Water (Br2_aq) -> smooth decolorization
              if ((dstTube.reagents.Br2_aq || 0) > 0.25) {
                const brRate = (rig.naohWash ? 0.145 : 0.185) * act;
                dstTube.br2ReactProg = clamp((dstTube.br2ReactProg || 0) + brRate * dt, 0, 1);
                const rem = 1 - dstTube.br2ReactProg;
                dstTube.liquidRGBA[0] = lerp(dstTube.liquidRGBA[0], 226 * (1 - rem) + 217 * rem, clampedReal * 6);
                dstTube.liquidRGBA[1] = lerp(dstTube.liquidRGBA[1], 242 * (1 - rem) + 119 * rem, clampedReal * 6);
                dstTube.liquidRGBA[2] = lerp(dstTube.liquidRGBA[2], 252 * (1 - rem) + 12 * rem, clampedReal * 6);
                dstTube.liquidRGBA[3] = lerp(dstTube.liquidRGBA[3], 0.28 + rem * 0.52, clampedReal * 6);
                if (dstTube.br2ReactProg >= 0.65) {
                  logReaction(
                    'acetylene_br2',
                    'Khí C₂H₂ sục sâu vào ống nghiệm làm mất màu vàng cam của nước Br₂ loãng thành dung dịch không màu!',
                    'C₂H₂ gas bubbled into the test tube decolorizes amber-orange dilute Br₂ water smoothly to colorless!',
                    'CH≡CH + 2Br₂ → CHBr₂–CHBr₂ (mất màu)'
                  );
                }
              }
              // Reaction B: Dilute KMnO4 (KMnO4_aq) -> decolorizes + brown-black MnO2 precipitate!
              if ((dstTube.reagents.KMnO4_aq || 0) > 0.25) {
                const kmRate = (rig.naohWash ? 0.14 : 0.175) * act;
                dstTube.kmno4ReactProg = clamp((dstTube.kmno4ReactProg || 0) + kmRate * dt, 0, 1);
                const rem = 1 - dstTube.kmno4ReactProg;
                dstTube.liquidRGBA[0] = lerp(dstTube.liquidRGBA[0], 226 * (1 - rem) + 147 * rem, clampedReal * 6);
                dstTube.liquidRGBA[1] = lerp(dstTube.liquidRGBA[1], 240 * (1 - rem) + 38 * rem, clampedReal * 6);
                dstTube.liquidRGBA[2] = lerp(dstTube.liquidRGBA[2], 252 * (1 - rem) + 216 * rem, clampedReal * 6);
                dstTube.liquidRGBA[3] = lerp(dstTube.liquidRGBA[3], 0.28 + rem * 0.54, clampedReal * 6);
                dstTube.precipitate = {
                  type: 'MnO2',
                  color: '#451a03',
                  amount: clamp(0.12 + dstTube.kmno4ReactProg * 0.72, 0.12, 0.85),
                  cloud: clamp(0.25 + dstTube.kmno4ReactProg * 0.65, 0.25, 0.90)
                };
                if (dstTube.kmno4ReactProg >= 0.65) {
                  logReaction(
                    'acetylene_kmno4',
                    'Khí C₂H₂ làm mất màu tím dung dịch KMnO₄ loãng và xuất hiện kết tủa màu nâu đen MnO₂↓!',
                    'Acetylene decolorizes dilute purple KMnO₄ solution while forming dark-brown MnO₂↓ precipitate!',
                    '3C₂H₂ + 8KMnO₄ → 3(COOK)₂ + 8MnO₂↓ (nâu đen) + 2KOH + 2H₂O'
                  );
                }
              }
              // Reaction C: Optional AgNO3 / NH3 -> pale-yellow Ag2C2 precipitate!
              if ((dstTube.reagents.AgNO3 || 0) > 0.2 && (dstTube.reagents.NH3 || 0) > 0.2) {
                dstTube.ag2c2Prog = clamp((dstTube.ag2c2Prog || 0) + 0.15 * act * dt, 0, 1);
                dstTube.precipitate = {
                  type: 'Ag2C2',
                  color: rig.naohWash ? '#facc15' : '#78716c',
                  amount: clamp(0.15 + dstTube.ag2c2Prog * 0.70, 0.15, 0.85),
                  cloud: clamp(0.25 + dstTube.ag2c2Prog * 0.65, 0.25, 0.90)
                };
                if (dstTube.ag2c2Prog >= 0.45) {
                  logReaction(
                    'acetylene_agno3',
                    'Khí C₂H₂ tác dụng với dung dịch AgNO₃/NH₃ tạo kết tủa màu vàng nhạt của silver acetylide (Ag₂C₂↓)!',
                    'Acetylene reacts with AgNO₃/NH₃ forming pale-yellow silver acetylide precipitate (Ag₂C₂↓)!',
                    'HC≡CH + 2[Ag(NH₃)₂]OH → Ag–C≡C–Ag↓ (vàng nhạt) + 4NH₃ + 2H₂O'
                  );
                }
              }
            }
          }
        }

        const decay = (rig.valveMode === 0 || rig.waterLevel <= 0.008) ? 0.18 : 0.06;
        rig.reactionActivity = Math.max(0, rig.reactionActivity - decay * dt);
      } else {
        rig.reactionActivity = Math.max(0, rig.reactionActivity - 0.42 * dt);
      }

      const maxFlaskB = 10 + (rig.flaskLiquid || 0.05) * 44;
      const maxWashB = Math.max(6, (rig.naohLevel || 0) * 70 - 6);
      for (let i = rig.flaskBubbles.length - 1; i >= 0; i--) { rig.flaskBubbles[i].y += rig.flaskBubbles[i].vy * clampedReal; if (rig.flaskBubbles[i].y > maxFlaskB) rig.flaskBubbles.splice(i, 1); }
      for (let i = rig.washBubbles.length - 1; i >= 0; i--) { rig.washBubbles[i].y += rig.washBubbles[i].vy * clampedReal; if (rig.washBubbles[i].y > maxWashB) rig.washBubbles.splice(i, 1); }
    }

    // 12. Sparks (strictly contained inside glass flask walls when containJarUid is set!), smoke, shards
    for (let i = state.sparks.length - 1; i >= 0; i--) {
      const s = state.sparks[i];
      s.vy += 260 * clampedReal; s.x += s.vx * clampedReal; s.y += s.vy * clampedReal;
      if (s.containJarUid) {
        const jar = state.gasJars.find((g) => g.uid === s.containJarUid);
        if (jar) {
          const minY = jar.y - jar.h + (jar.shape === 'erlenmeyer' ? 28 : 10);
          const maxY = jar.y - 6;
          if (s.y < minY) { s.y = minY; s.vy = Math.abs(s.vy) * 0.25; }
          if (s.y > maxY) { s.y = maxY; s.vy = -Math.abs(s.vy) * 0.28; s.vx *= 0.65; }
          const hw = Math.max(4, getJarInnerHalfWidthAtY(jar, s.y) - 1.5);
          if (s.x < jar.x - hw) { s.x = jar.x - hw; s.vx = Math.abs(s.vx) * 0.35; s.life *= 0.82; }
          if (s.x > jar.x + hw) { s.x = jar.x + hw; s.vx = -Math.abs(s.vx) * 0.35; s.life *= 0.82; }
        }
      }
      s.life -= clampedReal;
      if (s.life <= 0) state.sparks.splice(i, 1);
    }
    for (let i = state.smoke.length - 1; i >= 0; i--) {
      const s = state.smoke[i];
      if (s.tubeUid && s.inTube) {
        const tv = state.vessels.find((item) => item.uid === s.tubeUid);
        if (tv) {
          const mp = getVesselMouthPos(tv);
          const ang = getTubeAngle(tv);
          const ux = Math.sin(ang), uy = -Math.cos(ang); // upward along tube axis
          const spd = Math.abs(s.vy || 76);
          s.x += ux * spd * clampedReal + (Math.random() - 0.5) * 8 * clampedReal;
          s.y += uy * spd * clampedReal;
          // Clamp strictly within tube inner lumen while still inside the tube
          const distFromMouth = (s.x - mp.x) * (-ux) + (s.y - mp.y) * (-uy);
          if (distFromMouth < 2) {
            s.inTube = false;
            s.vx = ux * spd * 0.35 + (Math.random() - 0.5) * 20;
            s.vy = uy * spd * 0.92;
          } else {
            const perpX = Math.cos(ang), perpY = Math.sin(ang);
            const relX = s.x - mp.x, relY = s.y - mp.y;
            const along = relX * (-ux) + relY * (-uy);
            const lat = clamp(relX * perpX + relY * perpY, -(tv.bounds.w * 0.5 - 4), tv.bounds.w * 0.5 - 4);
            s.x = mp.x - ux * along + perpX * lat;
            s.y = mp.y - uy * along + perpY * lat;
          }
          s.r += 2.2 * clampedReal;
        } else {
          s.inTube = false;
        }
      } else {
        s.x += s.vx * clampedReal; s.y += s.vy * clampedReal; s.r += (s.isWhiteJet ? 7.5 : 5) * clampedReal;
      }
      s.life -= clampedReal;
      if (s.life <= 0) state.smoke.splice(i, 1);
    }
    for (let i = state.shards.length - 1; i >= 0; i--) {
      const sh = state.shards[i]; sh.vy += 520 * clampedReal; sh.x += sh.vx * clampedReal; sh.y += sh.vy * clampedReal; sh.rot += sh.vrot * clampedReal;
      if (sh.y > getFloorY()) { sh.y = getFloorY(); sh.vx *= 0.4; sh.vy = 0; sh.vrot = 0; }
    }

    // 13. Update continuous realistic gas-bubbling fizz ambience
    let fizzScore = 0;
    state.vessels.forEach((v) => { if (v.kind === 'tube' || v.kind === 'beaker') fizzScore += Math.min(0.65, v.bubbles.length * 0.045); });
    state.waterBaths.forEach((wb) => { fizzScore += wb.naPieces.length * 0.45; });
    state.electrolysisUnits.forEach((el) => { if (el.isOn) fizzScore += 0.32; });
    state.ethyleneRigs.forEach((rig) => {
      const bCount = rig.flaskBubbles.length + rig.washBubbles.length + rig.testBubbles.length;
      if (bCount > 0) fizzScore += Math.min(0.65, bCount * 0.032);
    });
    state.acetyleneRigs.forEach((rig) => {
      const bCount = rig.flaskBubbles.length + rig.washBubbles.length;
      if (bCount > 0) fizzScore += Math.min(0.68, bCount * 0.028);
    });
    sfx('updateFizzIntensity', clamp(fizzScore, 0, 1));
  }

  function updateInstruments(dt) {
    state.vessels.forEach((v) => { v.magnetPull = 0; v.magnetTarget = null; });

    for (const ins of state.instruments) {
      if (ins.type === 'ph_meter') {
        const tipX = ins.x, tipY = ins.y + 52;
        ins.readingPH = null;
        // Rinse probe in distilled water wash bottle (#001)!
        for (const ac of state.accessories) {
          if (ac.type === 'wash_bottle' && Math.abs(tipX - ac.x) < 30 && tipY >= ac.y - ac.h && tipY <= ac.y) {
            ins.dirty = false; ins.drift = 0; ins.readingPH = 7.00; ins.readingTemp = 25.0;
            logReaction('ph_probe_rinsed', 'Đã tráng rửa sạch đầu dò bút đo pH bằng bình tia nước cất (pH = 7,00)!', 'Rinsed pH probe cleanly with distilled water (pH 7.00)!', 'Tráng rửa đầu dò bằng H₂O cất');
            break;
          }
        }
        // Check dipping into stock bottles -> pedagogical safety warning (#001)!
        if (ins.readingPH === null) {
          for (const bot of state.bottles) {
            if (bot.state !== 'liquid' || !bot.isOpen) continue;
            if (Math.abs(tipX - bot.x) < 26 && tipY >= bot.y - bot.h + 12 && tipY <= bot.y) {
              if (!ins.stockWarned) {
                ins.stockWarned = true;
                logReaction('ph_stock_bottle_warn', '⚠️ Quy tắc an toàn PTN: KHÔNG nhúng đầu dò bút đo pH trực tiếp vào lọ hóa chất gốc để tránh nhiễm bẩn mẫu! Hãy đo trong các cốc mẫu A/B/C/D riêng.', '⚠️ Lab safety rule: Do NOT dip the pH meter directly into stock reagent bottles! Measure in separate sample beakers.', 'Không nhúng trực tiếp vào lọ gốc');
              }
              break;
            }
          }
        }
        // Read pH inside beakers, erlenmeyers, tubes, or CuSO4 electrolysis cell!
        if (ins.readingPH === null) {
          for (const v of state.vessels) {
            if (!isLiquidContainer(v) || v.liquidVol <= 1.5) continue;
            if (Math.abs(tipX - v.x) < Math.max(22, v.bounds.w * 0.45) && tipY >= v.y - v.bounds.h && tipY <= v.y) {
              const truePH = estimateTubePH(v);
              if (v.sampleId === 'H2O' || (Object.keys(v.reagents).length === 1 && v.reagents.H2O > 0.3)) {
                ins.dirty = false; ins.drift = 0;
              } else if (ins.lastSampleUid && ins.lastSampleUid !== v.uid && ins.dirty) {
                ins.drift = truePH > 7 ? -0.38 : 0.42;
                logReaction('ph_rinse_warn', '⚠️ Chưa tráng rửa đầu dò giữa 2 mẫu đo nên chỉ số pH bị lệch ~±0,4! Hãy nhúng đầu dò vào Bình tia nước cất trước khi chuyển cốc.', '⚠️ Probe not rinsed between samples causing ±0.4 pH drift! Rinse in distilled water first.', 'Tráng đầu dò giữa các mẫu đo');
              } else {
                ins.drift = 0;
              }
              ins.readingPH = clamp(truePH + (ins.drift || 0), 0.1, 13.9);
              ins.readingTemp = v.temp;
              ins.lastSampleUid = v.uid;
              if (v.sampleId !== 'H2O') ins.dirty = true;
              const sKey = v.sampleId || v.label || v.uid;
              ins.measuredSamples[sKey] = ins.readingPH;
              logReaction('ph_measured', `Bút đo pH đọc được mẫu ${v.label || sKey}: pH = ${ins.readingPH.toFixed(2)} (T = ${v.temp.toFixed(1)}°C).`, `pH meter reads ${v.label || sKey}: pH = ${ins.readingPH.toFixed(2)} (T = ${v.temp.toFixed(1)}°C).`, `pH = ${ins.readingPH.toFixed(2)}`);
              if (Object.keys(ins.measuredSamples).length >= 4) {
                logReaction('ph_all_4_measured', 'Đã hoàn thành đo đủ cả 4 mẫu thử (chanh ~2,40; mưa ~5,80; máy ~7,10; vôi trong ~12,20)!', 'Successfully measured all 4 samples with accurate digital pH readings!', 'Hoàn thành đủ 4 mẫu đo pH');
              }
              break;
            }
          }
        }
        // Check pH of CuSO4 electrolysis solution (#095)!
        if (ins.readingPH === null) {
          for (const el of state.electrolysisUnits) {
            if (el.mode === 'CuSO4' && Math.abs(tipX - (el.x - 42)) < 58 && tipY >= el.y - 120 && tipY <= el.y) {
              ins.readingPH = el.solutionPH || 5.0; ins.readingTemp = 25.0;
              if (ins.readingPH < 3.6) logReaction('elec_cuso4_ph_drop', `Đo pH bình điện phân CuSO₄ giảm xuống pH = ${ins.readingPH.toFixed(2)} — chứng tỏ quá trình điện phân sinh acid H₂SO₄!`, `CuSO₄ electrolysis pH dropped to ${ins.readingPH.toFixed(2)}, confirming H₂SO₄ formation!`, '2CuSO₄ + 2H₂O → 2Cu + O₂ + 2H₂SO₄ (pH giảm)');
            }
          }
        }
      } else if (ins.type === 'scale') {
        // High-precision 0.01 g analytical balance with TARE & exact 1.00 g/mL water mass (#006, #007)!
        let rawG = 0;
        const weighedUids = new Set();
        const panTopY = ins.y - ins.h;
        // 1. Watch glasses sitting on pan (e.g. weighing 0.90 g NaCl!)
        for (const v of state.vessels) {
          if (v.kind === 'watch_glass' && Math.abs(v.x - ins.x) < 58 && Math.abs(v.y - panTopY) < 22) {
            weighedUids.add(v.uid);
            const solidG = v.solids.reduce((acc, s) => acc + s.mass, 0);
            rawG += 22.50 + solidG;
          }
        }
        // 2. Beakers / Erlenmeyers / Graduated cylinders sitting on pan (+ tubes inside!)
        for (const v of state.vessels) {
          if ((v.kind === 'beaker' || v.kind === 'erlenmeyer' || v.kind === 'grad_cylinder') && Math.abs(v.x - ins.x) < 62 && Math.abs(v.y - panTopY) < 24) {
            weighedUids.add(v.uid);
            const tareGlass = v.kind === 'erlenmeyer' ? 54.00 : (v.kind === 'grad_cylinder' ? 42.00 : 68.00);
            const solidG = v.solids.reduce((acc, s) => acc + s.mass, 0) + (v.dissolvedNaCl || 0);
            const mlActual = (v.liquidVol / 100) * (v.maxMl || 250);
            const liqG = mlActual * 1.00; // exact water density 1.00 g/mL!
            rawG += tareGlass + liqG + solidG;
            // Check 0.9% physiological saline goal (#006)!
            if (state.experimentId === 'k8_b4_saline_09' && mlActual >= 95 && mlActual <= 102 && solidG >= 0.82 && solidG <= 0.98) {
              const totalSol = mlActual + solidG;
              const cPct = (solidG / totalSol) * 100;
              if (Math.abs(cPct - 0.9) <= 0.12) {
                logReaction('saline_09_accurate', `Chuẩn xác! Đã pha ${totalSol.toFixed(1)} g dung dịch NaCl nồng độ C% = ${cPct.toFixed(2)}% (nước muối sinh lí 0,9%)!`, `Spot-on! Prepared ${totalSol.toFixed(1)} g of ${cPct.toFixed(2)}% NaCl physiological saline!`, `C% = ${solidG.toFixed(2)} / ${totalSol.toFixed(1)} × 100% = ${cPct.toFixed(2)}%`);
              }
            }
            for (const sub of state.vessels) {
              if (sub.kind === 'tube' && sub.inBeakerUid === v.uid && !weighedUids.has(sub.uid)) {
                weighedUids.add(sub.uid);
                const sSolidG = sub.solids.reduce((acc, s) => acc + s.mass, 0);
                const sLiqG = (sub.liquidVol / 100) * 40.0; // exact 40 mL tube capacity -> 1:1 mass conservation when poured!
                rawG += 18.00 + sLiqG + sSolidG;
              }
            }
          }
        }
        // 3. Individual tubes sitting directly on pan
        for (const v of state.vessels) {
          if (v.kind === 'tube' && !weighedUids.has(v.uid) && Math.abs(v.x - ins.x) < 56 && Math.abs(v.y - panTopY) < 20) {
            weighedUids.add(v.uid);
            const solidG = v.solids.reduce((acc, s) => acc + s.mass, 0);
            const liqG = (v.liquidVol / 100) * 40.0;
            rawG += 18.00 + liqG + solidG;
          }
        }
        ins.rawGrams = rawG;
        ins.grams = Math.max(0, rawG - (ins.tareOffset || 0));
        if (rawG > 18.5) logReaction('scale_weighed', `Cân điện tử 0,01 g ghi nhận m = ${ins.grams.toFixed(2)} g.`, `Analytical balance reads m = ${ins.grams.toFixed(2)} g.`, `m = ${ins.grams.toFixed(2)} g`);
      } else if (ins.type === 'conductivity') {
        const tipX = ins.x, tipY = ins.y + 48;
        ins.isLit = false; ins.brightness = 0;
        const strongElectrolytes = new Set(['NaCl', 'NaCl_sat', 'HCl', 'HCl_05', 'HCl_01', 'HCl_conc', 'H2SO4', 'H2SO4_10', 'H2SO4_20', 'H2SO4_70', 'H2SO4_conc', 'HNO3', 'NaOH', 'NaOH_01', 'NaOH_30', 'NaOH_40', 'CaOH2', 'BaOH2', 'CuSO4', 'ZnSO4', 'BaCl2', 'Na2SO4', 'AgNO3', 'FeCl3', 'KCl', 'LiCl']);
        const weakElectrolytes = new Set(['CH3COOH', 'NH3', 'LemonJuice', 'SodaWater']);
        // Rinse/dry electrodes at wash bottle / filter paper
        for (const ac of state.accessories) {
          if (ac.type === 'filter_paper' && Math.abs(tipX - ac.x) < ac.w * 0.55 && Math.abs(tipY - ac.y) < 28) {
            ins.isWet = false;
          }
        }
        // Warn if dipping directly into stock bottles (#037)!
        for (const bot of state.bottles) {
          if (!bot.isOpen) continue;
          if (Math.abs(tipX - bot.x) < 28 && tipY >= bot.y - bot.h + 12 && tipY <= bot.y) {
            if (!ins.stockWarned) {
              ins.stockWarned = true;
              logReaction('cond_stock_warn', '⚠️ Không nhúng điện cực thử dẫn điện trực tiếp vào lọ hóa chất gốc! Hãy nhúng vào các cốc mẫu thử riêng.', '⚠️ Do NOT dip conductivity electrodes directly into stock bottles! Test in separate sample beakers.', 'Đo trong cốc mẫu, không nhúng lọ gốc');
            }
            break;
          }
        }
        // Measure conductivity in sample beakers / tubes!
        for (const v of state.vessels) {
          if (!isLiquidContainer(v)) continue;
          if (Math.abs(tipX - v.x) < Math.max(24, v.bounds.w * 0.45) && tipY >= v.y - v.bounds.h && tipY <= v.y) {
            const keys = Object.keys(v.reagents).filter((k) => v.reagents[k] > 0.25);
            const hasSolidNaClDry = v.liquidVol < 1.5 && v.solids.some((s) => s.chemId === 'NaCl_s');
            if (hasSolidNaClDry) {
              if (ins.isWet) {
                ins.isLit = true; ins.brightness = 0.16;
                logReaction('cond_wet_probe_warn', '⚠️ Điện cực còn ướt từ cốc dd NaCl nên khi chạm muối ăn khan bóng đèn sáng lờ mờ! Hãy lau khô điện cực trên giấy lọc để thấy muối ăn khan KHÔNG dẫn điện.', '⚠️ Wet electrodes from NaCl solution cause a faint glow on dry NaCl! Blot dry on filter paper to confirm dry NaCl does not conduct.', 'Lau khô điện cực trước khi thử chất rắn khan');
              } else {
                logReaction('cond_solid_nacl_off', 'Tinh thể muối ăn khan NaCl (rắn): các ion bị giữ chặt trong mạng tinh thể → bóng đèn TẮT hoàn toàn!', 'Dry NaCl crystals: ions are locked in crystal lattice → bulb stays OFF!', 'NaCl (rắn khan) → Không dẫn điện');
              }
            } else if (v.liquidVol > 1.5) {
              const hasStrong = keys.some((k) => strongElectrolytes.has(k)) || (v.dissolvedNaCl || 0) > 0.2;
              const hasWeak = keys.some((k) => weakElectrolytes.has(k));
              if (hasStrong) {
                ins.isLit = true; ins.brightness = 1.0; ins.isWet = true;
                logReaction('cond_light_on', 'Bóng đèn SÁNG RỰC trong dung dịch chất điện li mạnh (dd NaCl) nhờ mật độ ion tự do Na⁺, Cl⁻ lớn!', 'Filament glows BRIGHTLY in strong electrolyte (aq. NaCl) due to mobile Na⁺, Cl⁻ ions!', 'NaCl (dd) → Na⁺ + Cl⁻ (điện li mạnh, đèn sáng rực)');
              } else if (hasWeak) {
                ins.isLit = true; ins.brightness = 0.26; ins.isWet = true;
                logReaction('cond_weak_dim', 'Bóng đèn sáng RẤT MỜ trong dung dịch giấm ăn (CH₃COOH) — chứng tỏ CH₃COOH là chất điện li yếu!', 'Filament glows DIMLY in acetic acid (CH₃COOH) — proving it is a weak electrolyte!', 'CH₃COOH ⇌ CH₃COO⁻ + H⁺ (điện li yếu, đèn sáng mờ)');
              } else {
                ins.isWet = true;
                logReaction('cond_non_electrolyte', 'Nước cất / Dung dịch đường saccharose (hợp chất cộng hóa trị không phân li thành ion): bóng đèn TẮT!', 'Distilled water / aqueous sucrose (covalent non-electrolyte): bulb stays OFF!', 'Nước đường / H₂O cất → Không dẫn điện');
              }
            }
            break;
          }
        }
      } else if (ins.type === 'magnet') {
        for (const v of state.vessels) {
          if (v.kind !== 'tube') continue;
          const tubeTopY = v.y - v.bounds.h;
          const clampedY = clamp(ins.y, tubeTopY + 12, v.y - 6);
          const dN = dist(ins.x - 30, ins.y, v.x, clampedY);
          const dS = dist(ins.x + 30, ins.y, v.x, clampedY);
          const dCenter = dist(ins.x, ins.y, v.x, clampedY);
          const minD = Math.min(dN, dS, dCenter);
          if (minD < 105) {
            const hasUnreactedFe = !v.feSReacted && v.solids.some((s) => s.chemId === 'Fe' || s.chemId === 'Fe_nail');
            if (hasUnreactedFe) {
              const poleX = dN <= dS ? (ins.x - 30) : (ins.x + 30);
              const strength = clamp(1 - minD / 108, 0.25, 1.0);
              const relX = clamp((poleX - v.x) / 16, -1, 1);
              const targetUpY = clamp((v.y - 8) - ins.y, 0, v.bounds.h - 24);
              v.magnetPull = poleX < v.x ? -1 : 1;
              v.magnetTarget = { active: true, relX, targetUpY, strength };
              logReaction('magnet_fe_pull', 'Nam châm hút mạnh các hạt bột sắt (Fe) chưa phản ứng di chuyển bám theo đường sức từ dọc thành ống!', 'Magnet strongly pulls unreacted iron powder along the inner wall tracking the magnet!', 'Hỗn hợp Fe + S (chưa đun): Bột Fe bị nam châm hút');
            } else if (v.feSReacted && v.temp < 65) {
              logReaction('magnet_fes_nonmagnetic', 'Sau khi để nguội (< 60°C), đưa nam châm lại gần ống (2): khối rắn đen xám FeS KHÔNG CÒN bị nam châm hút — chứng minh đã sinh ra chất mới!', 'Cooled FeS (< 60°C) is NO LONGER attracted by the magnet — confirming a new chemical substance formed!', 'FeS (nguội) → Không còn tính từ');
            }
          }
        }
      }
    }
  }

  function updateTubeThermalAndKinetics(v, dt, realDt) {
    const bp = getVesselBottomPos(v);
    const botX = bp.x, botY = bp.y;

    // Smoothly track bar magnet in 2D (x & vertical climb along glass wall) for unreacted iron powder!
    if (v.magnetTarget && v.magnetTarget.active && !v.feSReacted) {
      const targetX = v.magnetTarget.relX * (v.bounds.w * 0.36) * v.magnetTarget.strength;
      const targetY = v.magnetTarget.targetUpY * v.magnetTarget.strength;
      v.feMagOffsetX = lerp(v.feMagOffsetX || 0, targetX, realDt * 9.5);
      v.feMagOffsetY = lerp(v.feMagOffsetY || 0, targetY, realDt * 8.5);
    } else {
      v.feMagOffsetX = lerp(v.feMagOffsetX || 0, 0, realDt * 5.0);
      v.feMagOffsetY = lerp(v.feMagOffsetY || 0, 0, realDt * 6.5);
    }

    // Smooth stirring decay, swirl rotation, local titration pink flash decay
    v.stirEnergy = Math.max(0, (v.stirEnergy || 0) - realDt * 0.42);
    if (v.stirEnergy > 0.01) v.stirPhase = (v.stirPhase || 0) + realDt * (3 + v.stirEnergy * 14);
    if ((v.pinkFlash || 0) > 0) v.pinkFlash = Math.max(0, v.pinkFlash - realDt * (1.2 + (v.stirEnergy || 0) * 3.5));
    if ((v.swirlTimer || 0) > 0) v.swirlTimer = Math.max(0, v.swirlTimer - realDt);

    // Smooth polyol + Cu(OH)2 dissolution over ~2.2 seconds (#071, #082, #084)
    if (v.cuohDissolving && v.precipitate && v.precipitate.type === 'CuOH2') {
      const rateD = (0.46 + (v.stirEnergy || 0) * 0.7) * dt;
      v.precipitate.amount = Math.max(0, v.precipitate.amount - rateD);
      v.liquidRGBA = [lerp(v.liquidRGBA[0], 22, rateD * 1.4), lerp(v.liquidRGBA[1], 68, rateD * 1.4), lerp(v.liquidRGBA[2], 216, rateD * 1.4), lerp(v.liquidRGBA[3], 0.85, rateD * 1.4)];
      if (v.precipitate.amount <= 0.03) {
        v.precipitate = null;
        v.cuohDissolving = false;
        logReaction('polyol_cu_complex', 'Kết tủa Cu(OH)₂ tan hoàn toàn tạo dung dịch phức xanh lam thẫm trong suốt như sapphire!', 'Cu(OH)₂ dissolves completely into a crystal-clear sapphire-blue polyol complex!', '2Polyol + Cu(OH)₂ → Phức xanh lam thẫm + 2H₂O');
      }
    }
    // Fe(OH)2 air oxidation -> Fe(OH)3 rust-brown (#107)
    if (v.precipitate && v.precipitate.type === 'FeOH2') {
      v.precipitate.oxidize = clamp((v.precipitate.oxidize || 0) + dt * 0.14, 0, 1);
      const ox = v.precipitate.oxidize;
      const rr = Math.round(lerp(187, 154, ox)), gg = Math.round(lerp(247, 52, ox)), bb = Math.round(lerp(208, 18, ox));
      v.precipitate.color = `rgb(${rr},${gg},${bb})`;
    }
    // Smooth xanthoproteic yellowing on protein + conc. HNO3 (#093)
    if (v.precipitate && v.precipitate.type === 'ProteinYellow' && (v.xanthoProgress || 0) < 1) {
      v.xanthoProgress = clamp((v.xanthoProgress || 0.25) + dt * (v.temp > 40 ? 0.35 : 0.18), 0, 1);
      const xp = v.xanthoProgress;
      v.precipitate.color = `rgb(${Math.round(lerp(248, 250, xp))},${Math.round(lerp(250, 204, xp))},${Math.round(lerp(240, 21, xp))})`;
    }

    let heatedByLamp = false;
    // Balanced spirit lamp heat zone (~43px flame + rising heat plume) & Tripod wire gauze heat conduction
    for (const lm of state.spiritLamps) {
      if (!lm.isLit) continue;
      const dx = botX - lm.x, dy = botY - (lm.y - 96);
      if (Math.abs(dx) < 38 && dy > -54 && dy < 30) {
        heatedByLamp = true;
        // Phase-change plateaus for Ice/Water (#002): hold 0°C while melting & 100°C while boiling!
        const hasIce = v.solids.some((s) => s.chemId === 'Ice');
        const hasWaterOnly = v.liquidVol > 2 && ((v.reagents.H2O || 0) > 0.3 || (v.reagents.TapWater || 0) > 0.3) && Object.keys(v.reagents).length <= 1;
        if (hasIce) {
          v.temp = clamp(v.temp + 6 * dt, 0, 0.4); // 0°C melting plateau!
        } else if (hasWaterOnly && v.temp >= 99.6) {
          v.temp = 100.0; // 100°C boiling plateau!
          if (v.watchGlassLid) v.condensation = clamp((v.condensation || 0) + dt * 0.22, 0, 1);
        } else {
          v.temp = Math.min(220, v.temp + 48 * dt);
        }
        if (v.clampedBy && !v.cracked) {
          const side = dx < -10 ? -1 : (dx > 10 ? 1 : 0);
          if (side !== 0 && v.lastFlameSide !== 0 && side !== v.lastFlameSide) v.preheatLevel = Math.min(1, v.preheatLevel + 0.42);
          if (side !== 0) v.lastFlameSide = side;
          if (v.preheatLevel < 0.72 && Math.abs(dx) < 22) {
            v.thermalStress = Math.min(1, v.thermalStress + realDt * 0.20);
            if (v.thermalStress >= 1) crackTestTube(v, botX, botY);
          }
        }
      }
    }
    // Tripod with glowing gauze conducts steady gentle heat to beaker above (#002)
    if (!heatedByLamp && v.kind === 'beaker') {
      for (const tr of state.tripods) {
        if (tr.gauzeGlow > 0.2 && Math.abs(v.x - tr.x) < 46 && Math.abs(v.y - (tr.y - tr.h)) < 16) {
          heatedByLamp = true;
          const hasIce = v.solids.some((s) => s.chemId === 'Ice');
          if (hasIce) v.temp = clamp(v.temp + 5 * dt, 0, 0.4);
          else if (v.temp >= 99.6) { v.temp = 100.0; if (v.watchGlassLid) v.condensation = clamp((v.condensation || 0) + dt * 0.22, 0, 1); }
          else v.temp = Math.min(100.0, v.temp + 32 * dt);
        }
      }
    }

    let inBath = false;
    for (const wb of state.waterBaths) {
      const inside = v.inWaterBathUid === wb.uid || (Math.abs(botX - wb.x) < wb.w * 0.44 && botY > wb.y - wb.h * 0.74 && botY <= wb.y + 4);
      if (inside) {
        inBath = true;
        v.temp = lerp(v.temp, wb.temp, dt * 1.15);
        v.preheatLevel = 1; v.thermalStress = 0;
      }
    }

    if (!heatedByLamp && !inBath) {
      v.temp = lerp(v.temp, 25, dt * 0.16);
      v.thermalStress = Math.max(0, v.thermalStress - realDt * 0.12);
    }

    if (v.cracked) return;
    v.glowFlash = Math.max(0, v.glowFlash - realDt * 0.6);
    v.o2Stream = Math.max(0, v.o2Stream - realDt * 0.8);
    v.co2Stream = Math.max(0, v.co2Stream - realDt * 0.8);
    v.h2Stream = Math.max(0, v.h2Stream - realDt * 0.8);
    v.nh3Stream = Math.max(0, v.nh3Stream - realDt * 0.8);
    v.hbrStream = Math.max(0, (v.hbrStream || 0) - realDt * 0.8);
    v.ethyleneStream = Math.max(0, v.ethyleneStream - realDt * 0.8);

    // 1. Sealed NO2 Equilibrium tube (2NO2 ⇌ N2O4) — sharper Kp(T) visual contrast (#049)!
    if (v.gasNO2) {
      const targetDepth = v.temp <= 25
        ? lerp(0.08, 0.48, clamp(v.temp / 25, 0, 1))
        : lerp(0.48, 0.98, clamp((v.temp - 25) / 47, 0, 1));
      v.no2Depth = lerp(v.no2Depth, targetDepth, dt * 1.35);
      if (v.temp < 10) logReaction('no2_cold_shift', 'Ngâm trong nước đá 0°C: khí nhạt hẳn sang vàng rơm gần như trong suốt (cân bằng chuyển sang N₂O₄)!', 'Cooled in 0°C ice bath: gas fades to very pale straw N₂O₄!', '2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu)');
      if (v.temp > 52) logReaction('no2_hot_shift', 'Ngâm trong nước nóng 72°C: khí chuyển nâu đỏ sậm đặc (#6e210e) do cân bằng chuyển mạnh sang NO₂!', 'Heated in 72°C water bath: gas deepens to rich dark reddish-brown NO₂!', '2NO₂ (nâu đỏ) ⇌ N₂O₄ (không màu)');
      return;
    }

    // 2. CH3COONa temperature equilibrium shift (#050: 0°C ~0.02, 25°C ~0.12, 72°C ~0.76!)
    if (v.hasPhenolphthalein && (v.reagents.CH3COONa_aq || 0) > 0.3 && (v.reagents.CH3COOH || 0) < 0.2) {
      const extraSalt = (v.dissolvedCH3COONa || 0) * 0.45;
      const baseP = v.temp <= 25 ? lerp(0.02, 0.12, clamp(v.temp / 25, 0, 1)) : lerp(0.12, 0.76, clamp((v.temp - 25) / 47, 0, 1));
      v.pinkIntensity = clamp(baseP + extraSalt, 0.02, 0.94);
      if (v.temp < 10) logReaction('ch3coona_equil_cold', 'Làm lạnh ở 0°C: dung dịch CH₃COONa mất màu hồng gần như trong suốt hoàn toàn!', 'Cooled to 0°C: CH₃COONa hydrolysis shifts left, turning nearly colorless!', 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (0°C → nhạt)');
      if (v.temp > 50) logReaction('ch3coona_equil_temp', 'Đun nóng ở 72°C: cân bằng thủy phân CH₃COONa (ΔH > 0) chuyển mạnh theo chiều thuận → hồng đậm rõ rệt!', 'Heated to 72°C: endothermic CH₃COONa hydrolysis shifts right → vivid pink!', 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ (ΔH > 0)');
    }

    // 3. Dry thermal reactions: KMnO4, Fe + S, Al + S, Ice melting (at 0°C plateau!) -> boiling (at 100°C plateau!)
    for (let i = v.solids.length - 1; i >= 0; i--) {
      const s = v.solids[i];
      if (s.chemId === 'KMnO4' && v.temp >= 145 && s.mass > 0.15) {
        s.mass = Math.max(0.15, s.mass - 0.042 * dt); s.color = '#2b2530'; v.o2Stream = 1.0;
        logReaction('kmno4_decomp', 'KMnO₄ nhiệt phân giải phóng khí O₂ không màu, tinh thể tím đen chuyển sang rắn xám đen.', 'KMnO₄ decomposes on heating to release colorless O₂.', '2KMnO₄ —t°→ K₂MnO₄ + MnO₂ + O₂↑');
      } else if (s.chemId === 'Ice' && (heatedByLamp || v.temp >= 0.1)) {
        const meltRate = heatedByLamp ? 0.16 : 0.03;
        s.mass -= meltRate * dt;
        v.liquidVol = clamp(v.liquidVol + meltRate * 11 * dt, 0, 82);
        v.reagents.H2O = (v.reagents.H2O || 0) + meltRate * 3 * dt;
        logReaction('ice_melt', 'Đường bình nhiệt 0°C: nhiệt độ giữ ổn định quanh 0°C trong suốt quá trình nước đá tan chảy thành nước lỏng!', '0°C melting plateau: temperature stays steady at 0°C while ice melts into liquid water!', 'H₂O (rắn, 0°C) → H₂O (lỏng, 0°C)');
        if (s.mass <= 0.04) v.solids.splice(i, 1);
      }
    }

    // Boiling water (100°C plateau) or Ethanol distillation (78.3°C)
    if (v.liquidVol > 4) {
      if (sumEthanol(v.reagents) > 0.8 && v.temp >= 76) {
        if (Math.random() < dt * 14) spawnTubeBubble(v, { rx: 0, y: v.y - 10 }, getTubeSurfaceY(v));
        if ((v.reagents.H2O || 0) > 0.5) logReaction('ethanol_distill', 'Ở ~78,3°C, Ethanol sôi và bay hơi trước nước giúp tách biệt bằng chưng cất!', 'At ~78.3°C, ethanol boils ahead of water for distillation!', 't_sôi(C₂H₅OH) = 78,3°C < t_sôi(H₂O) = 100°C');
      }
      if (((v.reagents.H2O || 0) > 0.4 || (v.reagents.TapWater || 0) > 0.4) && v.temp >= 95) {
        if (Math.random() < dt * (v.temp >= 99.5 ? 24 : 10)) spawnTubeBubble(v, { rx: 0, y: v.y - 8 }, getTubeSurfaceY(v));
        if (v.temp >= 99.2) {
          logReaction('water_boil', 'Đường bình nhiệt 100°C: nước sôi mạnh giữ ổn định ở 100°C chuyển thành hơi nước (ngưng tụ giọt nước trên mặt kính vẫn là H₂O)!', '100°C boiling plateau: water boils steadily at 100°C into steam (condensing back to liquid H₂O)!', 'H₂O (lỏng, 100°C) → H₂O (hơi)');
        }
      }
    }

    // Fe + S -> FeS (self-sustaining exothermic red-hot glow even after removing lamp! #003, #055) & Al + S -> Al2S3 (#097)
    if (!v.feSReacted && v.solids.some((s) => s.chemId === 'S')) {
      if (v.solids.some((s) => s.chemId === 'Fe')) {
        if (!v.feSIgnited && v.temp >= 112) {
          v.feSIgnited = true; v.feSProgress = 0.02; v.feSGlow = 0.48;
          sfx('playFlameIgnite', 0.45);
          logReaction('fe_s_ignited', 'Hỗn hợp Fe + S đã bén đỏ ở đáy ống — có thể rời/tắt đèn cồn mà phản ứng tỏa nhiệt vẫn tự lan hết khối bột!', 'Fe + S ignited at the bottom — even after removing the lamp, the exothermic glow self-propagates through the entire mixture!', 'Fe + S —t°→ FeS (tỏa nhiệt tự duy trì)');
        }
        if (v.feSIgnited) {
          v.feSProgress = clamp((v.feSProgress || 0) + dt * 0.22, 0, 1);
          v.feSGlow = clamp(Math.sin(v.feSProgress * Math.PI * 0.88) * 0.94 + 0.26, 0, 1);
          if (v.feSProgress >= 1) {
            v.feSReacted = true; v.feSCooling = 1.0;
            v.solids.forEach((s) => { s.color = '#1a1d23'; });
            logReaction('fe_s_reaction', 'Hỗn hợp bột Fe + S nóng đỏ lan đều hết khối rắn (không nổ) tạo chất mới FeS xám đen! Hãy tắt đèn cồn để nguội (< 60°C) rồi thử lại bằng nam châm.', 'Fe + S glows red-hot across the whole solid (no explosion) forming black FeS! Let cool (< 60°C) then retest with magnet.', 'Fe + S —t°→ FeS');
          }
        }
      } else if (v.solids.some((s) => s.chemId === 'Al')) {
        if (!v.alSIgnited && v.temp >= 120) {
          v.alSIgnited = true; v.feSProgress = 0.05; v.glowFlash = 1.0;
          sfx('playPopExplosion', 0.8); sfx('playSparkCrackle', 1.3);
        }
        if (v.alSIgnited) {
          v.feSProgress = clamp((v.feSProgress || 0) + dt * 0.35, 0, 1);
          v.feSGlow = clamp(Math.sin(v.feSProgress * Math.PI) * 1.0, 0, 1);
          if (v.feSProgress >= 1) {
            v.feSReacted = true;
            v.solids.forEach((s) => { s.color = '#94a3b8'; });
            logReaction('al_s_reaction', 'Hỗn hợp bột Al + S tỏa nhiệt rất mạnh (tự duy trì cháy đỏ dù rời đèn cồn) tạo chất rắn Al₂S₃!', 'Al + S reacts strongly exothermically (self-sustaining) forming Al₂S₃!', '2Al + 3S —t°→ Al₂S₃');
          }
        }
      }
    } else if (v.feSReacted && (v.feSCooling || 0) > 0) {
      v.feSCooling = Math.max(0, v.feSCooling - realDt * 0.32);
      v.feSGlow = v.feSCooling * 0.72;
    }

    // 4. Liquid-only Heated Kinetics
    const r = v.reagents;
    const surfY = getTubeSurfaceY(v);
    const naohAmt = sumNaOH(r);
    const h2so4Dil = sumH2SO4Dilute(r);

    // Esterification (#029, #079): Requires H2SO4_conc; heating forms hazy ester; sharp 2-layer separation requires NaCl_sat!
    if ((r.CH3COOH || 0) >= 0.7 && sumEthanol(r) >= 0.7 && v.temp >= 48) {
      if ((r.H2SO4_conc || 0) < 0.3) {
        if (!v.esterNoCatWarned) {
          v.esterNoCatWarned = true;
          logReaction('ester_need_catalyst', '⚠️ Thiếu xúc tác H₂SO₄ đặc: phản ứng ester hóa xảy ra cực chậm gần như không tạo lớp ester! Hãy thêm vài giọt H₂SO₄ đặc.', '⚠️ Missing conc. H₂SO₄ catalyst: esterification rate is virtually zero! Add conc. H₂SO₄.', 'Cần xúc tác H₂SO₄ đặc');
        }
      } else {
        v.esterHeatTime = (v.esterHeatTime || 0) + dt;
        if (v.esterHeatTime >= 12 && !v.esterReady) {
          v.esterReady = true;
          v.upperLayer = { color: 'rgba(244, 249, 255, 0.24)', ratio: 0.14, isColorlessEster: true };
          logReaction('ester_heated_ready', 'Đã đun cách thủy đủ thời gian tạo Ethyl acetate (có mùi thơm dịu) — hãy làm nguội và thêm dd NaCl bão hòa để tách 2 lớp trong suốt sắc nét!', 'Heated long enough to form fragrant Ethyl acetate — now cool and add saturated NaCl for crisp 2-layer separation!', 'Thêm NaCl bão hòa để tách lớp ester');
        }
        if ((r.NaCl_sat || 0) >= 0.5 && v.esterHeatTime >= 10) {
          v.esterSep = clamp((v.esterSep || 0) + dt * 0.35, 0, 1);
          v.upperLayer = { color: 'rgba(244, 249, 255, 0.46)', ratio: 0.34 * v.esterSep, isColorlessEster: true };
          if (v.esterSep >= 0.92) {
            logReaction('ester_2layer', 'Phản ứng Ester hóa hoàn tất + thêm NaCl bão hòa: tách 2 lớp chất lỏng trong suốt KHÔNG MÀU sắc nét, lớp trên là Ethyl acetate!', 'Esterification + NaCl salting-out complete: crystal-clear colorless Ethyl acetate upper layer!', 'CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O');
          }
        }
      }
    }

    // Ester Hydrolysis (#080): H2SO4 20% thins upper ester layer (0.34 -> 0.20, STILL 2 layers!), NaOH 30% dissolves to 1 homogeneous phase!
    if ((r.EthylAcetate || 0) >= 0.6 && v.temp >= 48 && v.upperLayer) {
      if (v.temp > 82 && !v.esterBoilWarned) {
        v.esterBoilWarned = true;
        logReaction('ester_overheat_warn', '⚠️ Cảnh báo: Ethyl acetate sôi ở 77°C! Không nên đun quá 80°C để tránh bay hơi thất thoát ester.', '⚠️ Warning: Ethyl acetate boils at 77°C! Avoid heating above 80°C.', 'ts(CH₃COOC₂H₅) = 77°C');
      }
      if (naohAmt >= 0.6) {
        v.upperLayer.ratio = Math.max(0, v.upperLayer.ratio - 0.055 * dt);
        if (v.upperLayer.ratio <= 0.02) {
          v.upperLayer = null;
          logReaction('ester_hydro_base', 'Thủy phân Ethyl acetate trong NaOH 30% (một chiều): lớp ester tan hết hoàn toàn thành dung dịch đồng nhất 1 pha!', 'Alkaline hydrolysis in 30% NaOH (irreversible): ester layer disappears into 1 homogeneous phase!', 'CH₃COOC₂H₅ + NaOH —t°→ CH₃COONa + C₂H₅OH');
        }
      } else if (h2so4Dil >= 0.6) {
        if (v.upperLayer.ratio > 0.20) {
          v.upperLayer.ratio = Math.max(0.20, v.upperLayer.ratio - 0.028 * dt);
        } else {
          logReaction('ester_hydro_acid', 'Thủy phân Ethyl acetate trong H₂SO₄ 20% (thuận nghịch): lớp ester mỏng bớt đi nhưng VẪN CÒN tách 2 lớp rõ rệt!', 'Acid hydrolysis in 20% H₂SO₄ (reversible): ester layer thins slightly yet REMAINS 2 distinct phases!', 'CH₃COOC₂H₅ + H₂O ⇌ CH₃COOH + C₂H₅OH (còn 2 lớp)');
        }
      }
    }

    // Saponification in tube/beaker (#081): ONLY separates solid soap layer after NaCl_sat is added!
    if ((r.VegetableOil || 0) >= 0.6 && naohAmt >= 0.6 && v.temp >= 52) {
      v.sapoHeatTime = (v.sapoHeatTime || 0) + dt;
      if (v.sapoHeatTime >= 6 && (r.NaCl_sat || 0) >= 0.5) {
        v.upperLayer = { color: 'rgba(248, 245, 232, 0.94)', ratio: 0.30, isColorlessEster: false };
        logReaction('saponification', 'Xà phòng hóa + thêm NaCl bão hòa: lớp xà phòng rắn màu trắng ngà kết vón nổi rõ trên bề mặt!', 'Saponification + saturated NaCl: solid creamy-white soap layer floats cleanly on top!', '(RCOO)₃C₃H₅ + 3NaOH —t°→ 3RCOONa↓ + C₃H₅(OH)₃');
      } else if (v.sapoHeatTime >= 6 && (r.NaCl_sat || 0) < 0.5) {
        v.milkiness = clamp(v.milkiness + dt * 0.2, 0, 0.68);
        logReaction('sapo_emulsion_ready', 'Hỗn hợp đã tạo nhũ tương kem đặc đồng nhất — hãy thêm dd NaCl bão hòa để tách lớp xà phòng rắn!', 'Creamy emulsion formed — add saturated NaCl to precipitate the solid soap layer!', 'Thêm NaCl bão hòa để tách xà phòng');
      }
    }

    // Silver Mirror (Tollens): requires tollensReady (NH3 excess) & NOT shaken in hot bath! (#030, #075, #083)
    if ((r.AgNO3 || 0) >= 0.5 && (r.NH3 || 0) >= 1.6 && ((r.Glucose || 0) >= 0.5 || (r.Fructose || 0) >= 0.5 || (r.CH3CHO || 0) >= 0.5) && v.temp >= 48) {
      if (v.shakenInHotBath) {
        v.precipitate = { type: 'AgBlack', color: '#27272a', amount: 0.55, cloud: 0.7 };
        logReaction('tollens_shaken_warn', '⚠️ Lắc mạnh ống nghiệm khi ngâm nóng làm bạc kết tủa vụn màu đen xám thay vì tráng gương sáng bóng! Hãy giữ yên ống nghiệm.', '⚠️ Shaking during heating caused dull black-grey Ag powder instead of a gleaming silver mirror! Keep the tube still.', 'Giữ yên ống để tạo gương bạc sáng');
      } else {
        v.silverMirror = clamp(v.silverMirror + 0.14 * dt, 0, 1);
        if (v.silverMirror >= 0.55) logReaction('silver_mirror', 'Xuất hiện lớp gương bạc (Ag) trắng sáng bóng bám đều đúng phần ngập dung dịch trên thành ống!', 'A gleaming metallic silver mirror coated the submerged inner glass wall!', 'RCHO + 2[Ag(NH₃)₂]OH —t°→ RCOONH₄ + 2Ag↓ + 3NH₃ + H₂O');
      }
    }

    // Brick-red Cu2O: 2-stage transition (blue Cu(OH)2 -> yellow-orange CuOH -> brick-red Cu2O) + MANDATORY neutralization gate for starch/cellulose! (#076, #083, #085, #087)
    const hasDirectAldehyde = (r.Glucose || 0) >= 0.5 || (r.CH3CHO || 0) >= 0.5;
    const hasHydroAldehyde = v.starchHydrolyzed || v.celluloseHydrolyzed;
    if ((hasDirectAldehyde || hasHydroAldehyde) && (r.CuSO4 || 0) >= 0.5 && naohAmt >= 0.6 && v.temp >= 50) {
      const acidStillExcess = hasHydroAldehyde && (!v.nahco3Added || sumStrongAcid(r) > naohAmt + 0.3);
      if (acidStillExcess) {
        v.liquidRGBA = [88, 178, 238, 0.52];
        logReaction('hydro_need_neutralize_warn', '⚠️ LỖI QUY TRÌNH: Chưa trung hòa hết acid bằng NaHCO₃ (ngừng sủi CO₂) và dư NaOH (pH ≥ 9) nên Cu(OH)₂ bị tan, KHÔNG tạo được Cu₂O đỏ gạch!', '⚠️ PROCEDURE ERROR: Must neutralize excess acid with NaHCO₃ until CO₂ stops and add excess NaOH (pH ≥ 9) before Cu₂O can form!', 'Bắt buộc trung hòa NaHCO₃ + dư NaOH trước!');
      } else {
        v.cuohStage = clamp((v.cuohStage || 0) + dt * (v.temp >= 62 ? 0.28 : 0.14), 0, 1);
        if (v.cuohStage < 0.45) {
          // Intermediate yellow-orange CuOH stage!
          v.precipitate = { type: 'Cu2O', color: '#ea9b1c', amount: clamp(0.15 + v.cuohStage * 0.8, 0.15, 0.55), cloud: 0.78 };
          v.liquidRGBA = [180, 168, 72, 0.55];
        } else {
          // Final brick-red Cu2O (#b83a14)
          v.precipitate = { type: 'Cu2O', color: '#b83a14', amount: clamp(0.45 + (v.cuohStage - 0.45) * 0.6, 0.45, 0.78), cloud: 0.65 };
          v.liquidRGBA = [214, 138, 86, 0.42];
          if (v.cuohStage >= 0.72) logReaction('cu2o_brick_red', 'Đun nóng chuyển mượt từ xanh lam Cu(OH)₂ → vàng cam CuOH → kết tủa đỏ gạch Copper(I) oxide (Cu₂O↓)!', 'Heating smoothly transitions blue Cu(OH)₂ → yellow-orange CuOH → brick-red Cu₂O↓!', 'RCHO + 2Cu(OH)₂ + NaOH —t°→ RCOONa + Cu₂O↓ (đỏ gạch) + 3H₂O');
        }
      }
    }

    // Starch + I2 REVERSIBLE THERMOCHROMISM (#031, #086)!
    if ((r.Starch || 0) >= 0.5 && ((r.I2_aq || 0) >= 0.35 || (r.I2_free || 0) >= 0.35) && !v.starchHydrolyzed) {
      const targetAlpha = clamp(1.0 - (v.temp - 32) / 36, 0.08, 1.0);
      v.starchBlueAlpha = lerp(v.starchBlueAlpha !== undefined ? v.starchBlueAlpha : 1.0, targetAlpha, dt * 0.9);
      const a = v.starchBlueAlpha;
      v.liquidRGBA = [lerp(238, 38, a), lerp(222, 32, a), lerp(168, 132, a), lerp(0.36, 0.90, a)];
      if (a < 0.25 && v.temp >= 58) {
        v.starchWasFaded = true;
        logReaction('starch_i2_heat_fade', 'Đun nóng: phức amylose–I₂ bị phá vỡ nên màu xanh tím phai mượt về không màu / vàng rất nhạt!', 'Heating disrupts the amylose–I₂ complex, smoothly fading the blue-violet color!', 'Đun nóng → Phai màu xanh tím');
      }
      if (a > 0.78 && v.starchWasFaded && v.temp <= 34) {
        logReaction('starch_i2_cool_return', 'Làm nguội / ngâm nước đá: màu xanh tím đậm hồi phục trở lại hoàn toàn (thuận nghịch 100% theo nhiệt độ)!', 'Cooling in ice water restores the deep blue-violet color completely (100% thermally reversible)!', 'Làm lạnh → Hồi màu xanh tím đậm');
      }
    }

    // Starch Hydrolysis (#032, #085): REQUIRES >= 10s heating at >= 62°C (NOT instant 0s!)
    if ((r.Starch || 0) >= 0.5 && ((r.HCl || 0) >= 0.5 || h2so4Dil >= 0.5) && v.temp >= 62 && !v.starchHydrolyzed) {
      v.starchHydroTime = (v.starchHydroTime || 0) + dt;
      v.liquidRGBA[3] = lerp(v.liquidRGBA[3], 0.32, dt * 0.15);
      if (v.starchHydroTime >= 10.0) {
        v.starchHydrolyzed = true;
        v.liquidRGBA = [232, 242, 252, 0.32];
        logReaction('starch_hydrolyzed', 'Sau thời gian đun cách thủy (~10–15 giây ở 72°C), hồ tinh bột đã thủy phân hoàn toàn thành Glucose! Hãy làm nguội trước khi thử I₂ hoặc trung hòa NaHCO₃ trước khi thử Cu(OH)₂.', 'After 10–15s at 72°C, starch completely hydrolyzed into Glucose! Cool before I₂ test or neutralize with NaHCO₃ before Cu(OH)₂.', '(C₆H₁₀O₅)ₙ + nH₂O —H⁺, t°→ nC₆H₁₂O₆');
      }
    }

    // Protein thermal coagulation (gradual 58°C -> 72°C; NEVER overwrites yellow xanthoproteic protein! #033, #093)
    if ((r.EggWhite || 0) >= 0.7 && v.temp >= 58 && (!v.precipitate || v.precipitate.type !== 'ProteinYellow')) {
      const coagT = clamp((v.temp - 58) / 14, 0.15, 1);
      v.precipitate = { type: 'ProteinCoag', color: '#f8fafc', amount: clamp((v.precipitate ? v.precipitate.amount : 0.1) + 0.25 * coagT * dt, 0.15, 0.80), cloud: 0.9 };
      v.milkiness = clamp((v.milkiness || 0) + 0.28 * coagT * dt, 0, 0.86);
      if (v.milkiness >= 0.45) logReaction('protein_coagulate', 'Lòng trắng trứng đông tụ dần từ 58°C → 72°C thành mảng sợi trắng đục không tan lại khi nguội!', 'Egg white protein gradually coagulates (58–72°C) into irreversible white curds!', 'Protein —t°→ Đông tụ trắng đục');
    }

    // Ethylene generation: Ethanol + H2SO4_conc (T >= 110C)
    if (sumEthanol(r) >= 0.8 && (r.H2SO4_conc || 0) >= 0.8 && v.temp >= 110) {
      v.ethyleneStream = 1.0;
      if (Math.random() < dt * 16) spawnTubeBubble(v, { rx: 0, y: v.y - 10 }, surfY);
    }

    // Thiosulfate X-mark clock reaction (#040): 0.05 M < 0.10 M < 0.30 M + auto-log time when X disappears (opacity >= 0.92)!
    const thioConc = (r.Na2S2O3_03 || 0) > 0.4 ? 0.32 : ((r.Na2S2O3_01 || 0) > 0.4 ? 0.12 : ((r.Na2S2O3_005 || 0) > 0.4 ? 0.045 : 0));
    if (thioConc > 0 && (h2so4Dil >= 0.4 || (r.HCl || 0) >= 0.4)) {
      v.thioElapsed = (v.thioElapsed || 0) + dt;
      v.thiosulfateCloud = clamp(v.thiosulfateCloud + thioConc * dt, 0, 1);
      v.liquidRGBA = [lerp(232, 245, v.thiosulfateCloud), lerp(242, 232, v.thiosulfateCloud), lerp(252, 138, v.thiosulfateCloud), lerp(0.35, 0.95, v.thiosulfateCloud)];
      if (v.thiosulfateCloud >= 0.92 && !v.xObscuredLogged) {
        v.xObscuredLogged = true;
        const cLbl = (r.Na2S2O3_03 || 0) > 0.4 ? '0,30 M' : ((r.Na2S2O3_01 || 0) > 0.4 ? '0,10 M' : '0,05 M');
        logReaction('thiosulfate_sulfur', `Bình Na₂S₂O₃ ${cLbl}: kết tủa lưu huỳnh vàng đục đã che khuất hoàn toàn chữ X sau t = ${v.thioElapsed.toFixed(1)} s (tốc độ 1/t = ${(1 / Math.max(0.1, v.thioElapsed)).toFixed(3)} s⁻¹)!`, `Flask ${cLbl}: yellow sulfur completely obscured the X mark at t = ${v.thioElapsed.toFixed(1)} s (rate 1/t = ${(1 / Math.max(0.1, v.thioElapsed)).toFixed(3)} s⁻¹)!`, `t(${cLbl}) = ${v.thioElapsed.toFixed(1)} s`);
      }
    }

    // Hexane + Br2 (#062): decolorizes upper hexane layer when warmed (>= 45°C) OR UV lamp ON + emits HBr!
    const uvActive = state.uvLamps.some((uv) => uv.uvOn);
    if ((r.Hexane || 0) >= 0.5 && (r.Br2_aq || 0) >= 0.5 && (v.temp >= 45 || uvActive)) {
      v.hexaneBrominated = true;
      v.hbrStream = 1.0;
      v.hexaneDecolor = clamp((v.hexaneDecolor || 0) + dt * 0.24, 0, 1);
      if (v.upperLayer) {
        const dc = v.hexaneDecolor;
        v.upperLayer.color = `rgba(${Math.round(lerp(217, 240, dc))}, ${Math.round(lerp(119, 246, dc))}, ${Math.round(lerp(6, 254, dc))}, ${lerp(0.86, 0.34, dc).toFixed(2)})`;
      }
      v.liquidRGBA = [lerp(v.liquidRGBA[0], 234, dt * 0.3), lerp(v.liquidRGBA[1], 242, dt * 0.3), lerp(v.liquidRGBA[2], 250, dt * 0.3), lerp(v.liquidRGBA[3], 0.34, dt * 0.3)];
      if (v.hexaneDecolor > 0.45) logReaction('hexane_br2_heat', 'Khi đun ấm (~50°C) hoặc chiếu sáng UV, lớp Hexane phía trên mất màu cam của Br₂ và thoát khí HBr làm đỏ giấy quỳ ẩm ở miệng ống!', 'Warmed (~50°C) or under UV light, the upper hexane layer loses orange Br₂ color and evolves acidic HBr!', 'C₆H₁₄ + Br₂ —t°/as→ C₆H₁₃Br + HBr↑');
    }

    // Toluene + KMnO4 (#068): 2 DISTINCT branches — WITH H2SO4 (clear + benzoic acid needles on cooling) vs WITHOUT H2SO4 (brown-black MnO2↓)!
    if ((r.Toluene || 0) >= 0.5 && (r.KMnO4_aq || 0) >= 0.5 && v.temp >= 48) {
      if (h2so4Dil >= 0.4) {
        v.tolueneAcidDone = true;
        v.liquidRGBA = [lerp(v.liquidRGBA[0], 232, dt * 0.28), lerp(v.liquidRGBA[1], 242, dt * 0.28), lerp(v.liquidRGBA[2], 250, dt * 0.28), lerp(v.liquidRGBA[3], 0.34, dt * 0.28)];
        logReaction('toluene_kmno4', 'Môi trường acid (có H₂SO₄): Toluene làm mất màu tím KMnO₄ hoàn toàn sang trong suốt (để nguội kết tinh tinh thể mảnh C₆H₅COOH)!', 'Acidic KMnO₄/H₂SO₄: Toluene decolorizes purple KMnO₄ cleanly to colorless (benzoic acid needles crystallize on cooling)!', '5C₆H₅CH₃ + 6KMnO₄ + 9H₂SO₄ → 5C₆H₅COOH + 6MnSO₄ + ...');
      } else {
        v.liquidRGBA = [lerp(v.liquidRGBA[0], 140, dt * 0.25), lerp(v.liquidRGBA[1], 106, dt * 0.25), lerp(v.liquidRGBA[2], 82, dt * 0.25), lerp(v.liquidRGBA[3], 0.62, dt * 0.25)];
        v.precipitate = { type: 'MnO2', color: '#451a03', amount: clamp((v.precipitate ? v.precipitate.amount : 0.1) + dt * 0.16, 0.1, 0.62), cloud: 0.85 };
        logReaction('toluene_kmno4_neutral', 'Môi trường trung tính (KHÔNG có H₂SO₄): Toluene làm mất màu tím KMnO₄ và tạo kết tủa nâu đen MnO₂↓ (chuẩn SGK KNTT)!', 'Neutral medium (no H₂SO₄): Toluene reduces KMnO₄ forming dark-brown MnO₂↓ precipitate!', 'C₆H₅CH₃ + 2KMnO₄ —t°→ C₆H₅COOK + 2MnO₂↓ + KOH + H₂O');
      }
    }
    // Cooling benzoic acid crystallization after acidic toluene oxidation!
    if (v.tolueneAcidDone && v.temp < 36 && !v.precipitate) {
      v.precipitate = { type: 'BenzoicCrystals', color: '#f8fafc', amount: 0.35, cloud: 0.4, fine: true };
    }

    // Benzene Nitration (#066): Dense pale-yellow Nitrobenzene oil layer sinking to bottom (d = 1.20) + overheat warning (>75°C)!
    if ((r.Benzene || 0) >= 0.5 && (r.HNO3_conc || 0) >= 0.5 && (r.H2SO4_conc || 0) >= 0.5 && v.temp >= 48) {
      if (v.temp > 75 && !v.nitroOverheatWarned) {
        v.nitroOverheatWarned = true;
        logReaction('nitro_overheat_warn', '⚠️ Nhiệt độ > 75°C quá cao! Dễ sinh sản phẩm phụ m-dinitrobenzene — chuẩn SGK giữ ổn định 55–60°C.', '⚠️ Temperature > 75°C favors unwanted m-dinitrobenzene! Hold at 55–60°C.', 'Giữ nhiệt độ nitro hóa 55–60°C');
      }
      v.nitroLayer = clamp((v.nitroLayer || 0) + dt * 0.25, 0, 1);
      v.bottomLayer = { color: 'rgba(242, 214, 78, 0.84)', ratio: 0.26 * v.nitroLayer };
      if (v.nitroLayer > 0.45) logReaction('benzene_nitration', 'Nitro hóa Benzene ở 55–60°C tạo lớp dầu Nitrobenzene màu vàng nhạt nặng hơn nước (d = 1,20 g/mL) lắng ở lớp dưới! Đổ sang cốc nước lạnh để thấy tách lớp rõ rệt.', 'Benzene nitration at 55–60°C forms dense pale-yellow Nitrobenzene oil (d = 1.20) at the bottom! Pour into cold water to see clean separation.', 'C₆H₆ + HNO₃ —H₂SO₄ đặc, 55–60°C→ C₆H₅NO₂↓ + H₂O');
    }

    // Picric Acid (#074): hot -> deep amber solution; cooled -> bright yellow needle crystals!
    if ((r.Phenol_aq || 0) >= 0.5 && (r.HNO3_conc || 0) >= 0.5 && (r.H2SO4_conc || 0) >= 0.5) {
      if (v.temp >= 50) {
        v.picricHotReady = true;
        v.liquidRGBA = [217, 119, 6, 0.78]; // deep amber-orange hot solution
        logReaction('picric_heated', 'Đun nóng ở 72°C: hỗn hợp phản ứng tạo dung dịch màu vàng cam đậm — hãy chuyển ống sang cốc nước lạnh để kết tinh tinh thể Picric acid!', 'Heated at 72°C: deep amber-orange solution formed — now cool in cold water to crystallize bright yellow Picric acid needles!', 'Đun nóng → Làm nguội để kết tinh Picric acid');
      } else if (v.picricHotReady && v.temp < 40) {
        v.precipitate = { type: 'Picric', color: '#facc15', amount: 0.68, cloud: 0.75 };
        v.liquidRGBA = [250, 215, 72, 0.52];
        logReaction('picric_yellow', 'Khi làm nguội, tách ra các tinh thể hình kim màu vàng tươi lấp lánh của Picric acid (cảnh báo: chất khô dễ nổ — chỉ mô phỏng)!', 'On cooling, sparkling bright yellow needle crystals of Picric acid precipitate (safety: explosive when dry)!', 'C₆H₅OH + 3HNO₃ → C₆H₂(NO₂)₃OH↓ (tinh thể vàng) + 3H₂O');
      }
    }

    // Bromoethane Hydrolysis (#069): dense bottom C2H5Br dissolves into homogeneous solution on heating!
    if ((r.Bromoethane || 0) >= 0.5 && naohAmt >= 0.5 && v.temp >= 48 && !v.bromoHydrolyzed) {
      v.bromoHydrolyzed = true;
      v.bottomLayer = null;
      logReaction('bromoethane_hydro', 'Bromoethane (ban đầu chìm lớp dưới) thủy phân trong NaOH nóng thành dung dịch đồng nhất chứa Br⁻ — BẮT BUỘC acid hóa bằng HNO₃ loãng trước khi nhỏ AgNO₃!', 'Dense bottom Bromoethane hydrolyzed in warm NaOH into a homogeneous Br⁻ solution — MUST acidify with dilute HNO₃ before AgNO₃!', 'C₂H₅Br + NaOH —t°→ C₂H₅OH + NaBr');
    }

    // 5. Solid-Liquid Reactions (Shallow-acid contact check: s.y + s.radius < surfY - 1!)
    const hasLiquid = v.liquidVol > 3;
    const hcl1 = r.HCl || 0, hcl05 = r.HCl_05 || 0, hcl01 = r.HCl_01 || 0, h2so4 = h2so4Dil, h2so4_70 = r.H2SO4_70 || 0, h2so4c = r.H2SO4_conc || 0, ac = r.CH3COOH || 0;
    const hasStrongAcid = hcl1 > 0.4 || hcl05 > 0.4 || h2so4 > 0.4 || hcl01 > 0.4 || (r.HNO3 || 0) > 0.4;
    const hasWeakAcid = ac > 0.4;
    const hasAnyAcid = hasStrongAcid || hasWeakAcid;

    if (hasLiquid) {
      // A. FIXED CRITICAL BUG (#011, #043): H2O2 (3% / 10%) + MnO2 catalyst -> VIGOROUS COLORLESS O2 BUBBLES + mild warmth (~40°C) + faint humidity mist (NO FAKE THICK WHITE SMOKE JET!), MnO2 NOT consumed!
      const h2o2Amt = (r.H2O2 || 0) + (r.H2O2_10 || 0);
      const mno2Solids = v.solids.filter((s) => s.chemId === 'MnO2' && s.y + s.radius >= surfY - 1);
      if (mno2Solids.length > 0 && h2o2Amt > 0.08) {
        if ((r.H2O2 || 0) > 0) r.H2O2 = Math.max(0, r.H2O2 - 0.30 * dt);
        if ((r.H2O2_10 || 0) > 0) r.H2O2_10 = Math.max(0, r.H2O2_10 - 0.30 * dt);
        const h2o2Int = clamp((h2o2Amt - 0.08) / 0.85, 0, 1);
        v.h2o2Vapor = lerp(v.h2o2Vapor || 0, h2o2Int * 0.28, realDt * 4.0); // subtle faint moisture mist only!
        v.o2Stream = h2o2Int;
        v.temp = Math.min((r.H2O2_10 || 0) > 0 ? 43 : 38, Math.max(v.temp, 25) + 4.5 * dt * h2o2Int);
        if (h2o2Int > 0.04) {
          const srcSolid = mno2Solids[Math.floor(Math.random() * mno2Solids.length)];
          if (Math.random() < dt * 58 * h2o2Int) spawnTubeBubble(v, srcSolid, surfY);
          if (Math.random() < dt * 28 * h2o2Int) spawnTubeBubble(v, srcSolid, surfY);
          logReaction('h2o2_mno2', 'Xúc tác MnO₂ làm H₂O₂ phân hủy cực nhanh: dòng bọt khí O₂ KHÔNG MÀU sủi dữ dội kèm tỏa nhiệt nhẹ (~38–42°C, làm bùng cháy tàn đóm đỏ); khối lượng bột đen MnO₂ giữ nguyên không đổi!', 'MnO₂ rapidly catalyzes H₂O₂ into dense colorless O₂ bubbles with gentle warming (~38–42°C, re-igniting glowing splint); black MnO₂ catalyst remains unconsumed!', '2H₂O₂ —MnO₂→ 2H₂O + O₂↑');
        }
        if (((r.H2O2 || 0) + (r.H2O2_10 || 0)) <= 0.08) {
          r.H2O2 = 0; r.H2O2_10 = 0; v.o2Stream = 0;
        }
      } else {
        v.h2o2Vapor = Math.max(0, (v.h2o2Vapor || 0) - realDt * 1.6);
      }

      const cuoCount = v.solids.filter((s) => s.chemId === 'CuO').length;
      const fe2o3Count = v.solids.filter((s) => s.chemId === 'Fe2O3').length;

      for (let i = v.solids.length - 1; i >= 0; i--) {
        const s = v.solids[i];
        if (s.y + s.radius < surfY - 1) continue;

        if (s.chemId === 'MnO2' || s.chemId === 'BoilingChips') continue;

        // B. Sucrose + H2SO4_conc -> 3-stage dehydration (yellow -> amber -> black porous sponge rising past rim!) (#058)
        if (s.chemId === 'Sucrose_s' && h2so4c > 0.5) {
          v.sugarStage = clamp((v.sugarStage || 0) + 0.14 * dt, 0, 1);
          v.temp = Math.min(96, Math.max(v.temp, 25) + 18 * dt);
          if (v.sugarStage < 0.30) {
            const ct = v.sugarStage / 0.30;
            s.color = ct < 0.5 ? '#eab308' : '#78350f';
            v.liquidRGBA = [lerp(245, 92, ct), lerp(200, 44, ct), lerp(80, 18, ct), 0.78];
          } else {
            s.color = '#111317';
            v.carbonFoam = clamp((v.sugarStage - 0.30) / 0.70, 0, 1);
            if (Math.random() < dt * 18) spawnTubeBubble(v, s, surfY);
            logReaction('sugar_carbon', 'H₂SO₄ đặc háo nước mạnh: đường trắng chuyển vàng → nâu cánh gián → đen đặc (tỏa nhiệt ~95°C) rồi đẩy cột than đen xốp gồ ghề trào vượt qua miệng dụng cụ!', 'Conc. H₂SO₄ turns white sugar yellow → brown → black (~95°C) before pushing a porous black carbon sponge above the rim!', 'C₁₂H₂₂O₁₁ —H₂SO₄ đặc→ 12C + 11H₂O');
          }
          continue;
        }

        // C. Cu + H2SO4_conc heated (>= 65°C) (#057)
        if (s.chemId === 'Cu' && h2so4c > 0.5 && v.temp >= 64) {
          s.mass -= 0.024 * dt; s.radius = Math.max(0.8, 3.6 * Math.cbrt(Math.max(0, s.mass / s.maxMass)));
          v.liquidRGBA = [lerp(v.liquidRGBA[0], 34, dt * 0.35), lerp(v.liquidRGBA[1], 154, dt * 0.35), lerp(v.liquidRGBA[2], 235, dt * 0.35), lerp(v.liquidRGBA[3], 0.74, dt * 0.35)];
          if (Math.random() < dt * 14) spawnTubeBubble(v, s, surfY);
          logReaction('cu_h2so4_conc', 'Đồng tan trong H₂SO₄ đặc nóng sinh khí SO₂ mùi hắc và dung dịch CuSO₄ màu xanh lam!', 'Copper dissolves in hot conc. H₂SO₄ forming blue CuSO₄ and SO₂ gas!', 'Cu + 2H₂SO₄ (đặc, t°) → CuSO₄ + SO₂↑ + 2H₂O');
          if (s.mass <= 0.02) v.solids.splice(i, 1);
          continue;
        }

        // D. Metals + Acid (Mg > Zn > Fe, Cu = 0, HCl 1M vs 0.5M vs 0.1M, exothermic warming +3–6°C!) (#004, #008, #022, #046, #098)
        const isIronSolid = s.chemId === 'Fe' || s.chemId === 'Fe_nail';
        if (hasAnyAcid && (s.chemId === 'Mg' || s.chemId === 'Zn' || isIronSolid)) {
          const chemKey = isIronSolid ? 'Fe' : s.chemId;
          const weakRates = { Mg: 0.026, Zn: 0.013, Fe: 0.0055 };
          const strongRates = { Mg: 0.052, Zn: 0.026, Fe: 0.013 };
          const concFactor = (hcl1 > 0.4 || h2so4 > 0.4 || (r.HNO3 || 0) > 0.4) ? 1.0 : (hcl05 > 0.4 ? 0.55 : (hcl01 > 0.4 ? 0.15 : 1.0));
          const rate = (hasStrongAcid ? strongRates[chemKey] * concFactor : weakRates[chemKey]);
          s.mass -= rate * dt;
          s.radius = Math.max(0.9, 3.8 * Math.cbrt(Math.max(0, s.mass / s.maxMass)));
          v.h2Stream = 1.0;
          v.temp = Math.min(31.5, Math.max(v.temp, 25) + 1.8 * concFactor * dt); // gentle exothermic warmth!
          if (isIronSolid) {
            v.liquidRGBA[0] = lerp(v.liquidRGBA[0], 195, dt * 0.18 * concFactor);
            v.liquidRGBA[1] = lerp(v.liquidRGBA[1], 238, dt * 0.18 * concFactor);
            v.liquidRGBA[2] = lerp(v.liquidRGBA[2], 212, dt * 0.18 * concFactor);
            v.liquidRGBA[3] = lerp(v.liquidRGBA[3], 0.46, dt * 0.18 * concFactor);
          }
          const bProb = (chemKey === 'Mg' ? 30 : (chemKey === 'Zn' ? 18 : 16)) * concFactor;
          if (Math.random() < dt * bProb) spawnTubeBubble(v, s, surfY);
          if (chemKey === 'Mg') logReaction('mg_acid', 'Dải Mg tan nhanh, sủi bọt khí H₂ không màu dữ dội (chậm hơn rõ rệt trong CH₃COOH yếu).', 'Mg dissolves with colorless H₂ bubbles.', 'Mg + 2H⁺ → Mg²⁺ + H₂↑');
          else if (chemKey === 'Zn') logReaction('zn_acid', 'Hạt Zn tan đều, giải phóng bọt khí H₂ không màu ổn định và làm ấm nhẹ dung dịch (25°C → ~30°C).', 'Zn dissolves steadily evolving H₂ bubbles and warming gently.', 'Zn + 2H⁺ → Zn²⁺ + H₂↑');
          else logReaction('fe_acid', 'Sắt (Fe) sủi bọt khí H₂ không màu (tốc độ ống HCl 1 M nhanh gấp ~6–7 lần ống 0,1 M) tạo dd lục nhạt Fe²⁺.', 'Iron evolves H₂ bubbles (6–7× faster in 1 M vs 0.1 M HCl) yielding pale-green Fe²⁺.', 'Fe + 2H⁺ → Fe²⁺ + H₂↑');
          if (s.mass <= 0.02) v.solids.splice(i, 1);
          continue;
        }

        // E. Carbonates & Bicarbonates + Acid (NaHCO3 endothermic -1.5°C! #010, #042, #047)
        if (hasAnyAcid && (s.chemId === 'CaCO3' || s.chemId === 'CaCO3_pwd' || s.chemId === 'NaHCO3')) {
          const ff = s.form === 'powder' ? 1.95 : (s.form === 'lump' ? 0.52 : 1.0);
          const isDilute01 = hcl01 > 0.4 && hcl1 <= 0.4 && hcl05 <= 0.4 && h2so4 <= 0.4 && (r.HNO3 || 0) <= 0.4;
          const isMid05 = hcl05 > 0.4 && hcl1 <= 0.4;
          const rate = (hasStrongAcid ? (isDilute01 ? 0.024 : (isMid05 ? 0.038 : 0.048)) : 0.028) * ff * (s.chemId === 'NaHCO3' ? 1.65 : 1);
          s.mass -= rate * dt;
          s.radius = Math.max(0.9, 3.6 * Math.cbrt(Math.max(0, s.mass / s.maxMass)));
          v.co2Stream = 1.0;
          if (s.chemId === 'NaHCO3') v.temp = Math.max(23.2, v.temp - 0.9 * dt); // endothermic cooling!
          if (Math.random() < dt * (hasStrongAcid ? 22 : 14) * ff) spawnTubeBubble(v, s, surfY);
          if (s.chemId === 'NaHCO3') logReaction('nahco3_hcl', 'Bột NaHCO₃ tan rất nhanh trong HCl kèm sủi bọt khí CO₂ mãnh liệt và thu nhiệt nhẹ (T giảm ~1–2°C)!', 'Solid NaHCO₃ dissolves briskly in HCl with intense CO₂ foaming and slight endothermic cooling!', 'NaHCO₃ + HCl → NaCl + H₂O + CO₂↑ (thu nhiệt nhẹ)');
          else logReaction('caco3_hcl', 'Đá vôi CaCO₃ tan dần và sủi bọt khí CO₂ không màu (dạng bột có diện tích bề mặt lớn nên tan nhanh vượt trội dạng viên!).', 'CaCO₃ dissolves with colorless CO₂ effervescence (powder reacts dramatically faster than chips!).', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑');
          if (s.mass <= 0.02) v.solids.splice(i, 1);
          continue;
        }

        // F. Heat-Gated Oxides (CuO, Fe2O3) + Acid (#016)
        if ((s.chemId === 'CuO' || s.chemId === 'Fe2O3') && hasAnyAcid) {
          if (v.temp < 44) continue;
          const heatFactor = clamp((v.temp - 40) / 28, 0.38, 2.2);
          if (s.chemId === 'CuO') {
            s.mass -= 0.0275 * heatFactor * dt;
            s.radius = Math.max(0.3, 2.6 * Math.cbrt(Math.max(0, s.mass / s.maxMass)));
            const cRate = (0.22 * heatFactor * dt) / Math.max(1, cuoCount);
            v.liquidRGBA = [lerp(v.liquidRGBA[0], 24, cRate), lerp(v.liquidRGBA[1], 148, cRate), lerp(v.liquidRGBA[2], 238, cRate), lerp(v.liquidRGBA[3], 0.74, cRate)];
            logReaction('cuo_heat_acid', 'Khi đun nóng trên đèn cồn, bột đen CuO tan dần tạo quầng xanh lam Cu²⁺ loang từ đáy lên thành dd CuSO₄ trong suốt!', 'When heated over the spirit lamp, black CuO dissolves into a clear sky-blue Cu²⁺ solution!', 'CuO + 2H⁺ —t°→ Cu²⁺ + H₂O');
          } else {
            s.mass -= 0.055 * heatFactor * dt;
            s.radius = Math.max(0.4, 2.6 * Math.cbrt(Math.max(0, s.mass / s.maxMass)));
            const cRate = (0.35 * heatFactor * dt) / Math.max(1, fe2o3Count);
            v.liquidRGBA = [lerp(v.liquidRGBA[0], 212, cRate), lerp(v.liquidRGBA[1], 132, cRate), lerp(v.liquidRGBA[2], 36, cRate), lerp(v.liquidRGBA[3], 0.72, cRate)];
            logReaction('fe2o3_heat_acid', 'Khi đun nóng, bột đỏ nâu Fe₂O₃ tan dần tạo dung dịch muối Fe³⁺ màu vàng hổ phách.', 'When heated, rust-red Fe₂O₃ dissolves into a warm amber Fe³⁺ solution.', 'Fe₂O₃ + 6H⁺ —t°→ 2Fe³⁺ + 3H₂O');
          }
          if (s.mass <= 0.006) v.solids.splice(i, 1);
          continue;
        }

        // G. Metal Displacement: Fe / Fe_nail + CuSO4 & Cu / Cu_wire + AgNO3 (#017, #023, #038, #099)
        if ((s.chemId === 'Fe' || s.chemId === 'Fe_nail') && (r.CuSO4 || 0) > 0.6) {
          s.coatingColor = '#c85a28'; s.coatingProgress = clamp(s.coatingProgress + 0.075 * dt, 0, 1);
          v.liquidRGBA = [lerp(v.liquidRGBA[0], 145, dt * 0.08), lerp(v.liquidRGBA[1], 222, dt * 0.08), lerp(v.liquidRGBA[2], 188, dt * 0.08), lerp(v.liquidRGBA[3], 0.56, dt * 0.08)];
          logReaction('fe_cuso4', 'Lớp kim loại đồng màu đỏ cam bám đều đúng phần ngập dưới mực dung dịch CuSO₄ của đinh sắt; dd chuyển xanh lam → lục nhạt FeSO₄!', 'Reddish copper plates strictly onto the submerged portion of the iron nail as CuSO₄ fades to pale-green FeSO₄!', 'Fe + CuSO₄ → FeSO₄ + Cu↓');
          continue;
        }
        if ((s.chemId === 'Cu' || s.chemId === 'Cu_wire') && (r.AgNO3 || 0) > 0.6) {
          s.coatingColor = '#eef4fa'; s.coatingProgress = clamp(s.coatingProgress + 0.065 * dt, 0, 1);
          v.liquidRGBA = [lerp(v.liquidRGBA[0], 42, dt * 0.09), lerp(v.liquidRGBA[1], 162, dt * 0.09), lerp(v.liquidRGBA[2], 238, dt * 0.09), lerp(v.liquidRGBA[3], 0.68, dt * 0.09)];
          logReaction('cu_agno3', 'Các nhánh kim tinh thể bạc trắng lấp lánh mọc tua tủa trên phần dây đồng ngập trong AgNO₃; dung dịch chuyển xanh lam Cu(NO₃)₂!', 'Sparkling dendritic silver needles grow on the submerged copper wire while solution turns sky blue!', 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag↓');
          continue;
        }

        // H. Na + Ethanol_abs/Ethanol (#027), Mg + Hot Water (#034, #041), CaC2 + H2O (#065)
        if (s.chemId === 'Na' && sumEthanol(r) > 0.5) {
          const isAbs = (r.Ethanol_abs || 0) >= 0.4;
          s.mass -= (isAbs ? 0.036 : 0.058) * dt;
          s.radius = Math.max(0.8, 3.8 * Math.cbrt(Math.max(0, s.mass / s.maxMass)));
          if (Math.random() < dt * (isAbs ? 14 : 22)) spawnTubeBubble(v, s, surfY);
          logReaction('ethanol_na', isAbs ? 'Mẩu Na chìm dưới đáy ống Ethanol tuyệt đối (d_Na = 0,97 > d_ethanol = 0,79), tan dần và sủi bọt khí H₂ êm dịu (chậm hơn rõ rệt so với nước)!' : 'Mẩu Na chìm trong cồn 96° sủi bọt H₂ (lưu ý: cồn 96° chứa 4% nước nên phản ứng nhanh hơn Ethanol khan)!', 'Sodium sinks to the bottom of absolute ethanol (d = 0.97 > 0.79) evolving gentle steady H₂ bubbles!', '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑');
          if (s.mass <= 0.02) v.solids.splice(i, 1);
          continue;
        }
        if (s.chemId === 'Mg' && ((r.H2O || 0) > 0.4 || (r.TapWater || 0) > 0.4) && v.temp >= 52) {
          if (Math.random() < dt * 11) spawnTubeBubble(v, s, surfY);
          if (v.hasPhenolphthalein) v.pinkIntensity = clamp(v.pinkIntensity + 0.14 * dt, 0, 0.78);
          logReaction('mg_hot_water', 'Khi đun nóng (≥ 52°C), dải Mg sủi bọt khí H₂ mịn và hóa hồng cánh sen nhạt Phenolphthalein (ở 25°C hầu như không phản ứng)!', 'At ≥ 52°C, Mg ribbon evolves fine H₂ bubbles and turns phenolphthalein soft pink (virtually zero reaction at 25°C)!', 'Mg + 2H₂O —t°→ Mg(OH)₂ + H₂↑');
          continue;
        }
        if (s.chemId === 'CaC2' && (r.H2O || 0) > 0.5) {
          s.mass -= 0.055 * dt; v.ethyleneStream = 1.0;
          v.milkiness = clamp((v.milkiness || 0) + dt * 0.25, 0, 0.78);
          if (!v.precipitate) v.precipitate = { type: 'CaOH2_ppt', color: '#f8fafc', amount: 0.42, cloud: 0.8 };
          if (Math.random() < dt * 28) spawnTubeBubble(v, s, surfY);
          logReaction('cac2_acetylene', 'Đất đèn CaC₂ phản ứng mạnh với nước tạo kết tủa đục trắng Ca(OH)₂ và giải phóng khí Acetylene (C₂H₂) đi qua ống dẫn kín!', 'Calcium carbide reacts vigorously with water forming milky Ca(OH)₂ and acetylene gas routed through the delivery tube!', 'CaC₂ + 2H₂O → Ca(OH)₂↓ + C₂H₂↑');
          if (s.mass <= 0.02) v.solids.splice(i, 1);
          continue;
        }

        // I. NH4Cl + NaOH heated -> NH3 stream! (#054)
        if (s.chemId === 'NH4Cl_s' && naohAmt > 0.5 && v.temp >= 45) {
          v.nh3Stream = 1.0;
          if (Math.random() < dt * 10) spawnTubeBubble(v, s, surfY);
          continue;
        }

        // I2. Smooth dissolution of CH3COONa_s crystal (#051)
        const stirBoost = 1 + (v.stirEnergy || 0) * 6.5;
        if (s.chemId === 'CH3COONa_s' && (r.CH3COONa_aq || 0) > 0.2) {
          const dm = Math.min(s.mass, 0.14 * stirBoost * dt);
          s.mass -= dm;
          v.dissolvedCH3COONa = (v.dissolvedCH3COONa || 0) + dm;
          s.radius = Math.max(0.6, 3.0 * Math.cbrt(Math.max(0, s.mass / s.maxMass)));
          if (v.hasPhenolphthalein) {
            v.pinkIntensity = clamp(v.pinkIntensity + dm * 0.48, 0.12, 0.96);
            if (v.dissolvedCH3COONa > 0.35) logReaction('ch3coona_equil_conc', 'Tinh thể CH₃COONa tan dần (khuấy nhanh hơn) làm cân bằng thủy phân chuyển thuận, màu hồng đậm rõ rệt!', 'Dissolving CH₃COONa crystals shifts hydrolysis right, deepening the pink color smoothly!', 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻');
          }
          if (s.mass <= 0.02) v.solids.splice(i, 1);
          continue;
        }

        // J. VitC effervescence (bobbing tablet in hot vs cold beaker #009!), NaCl realistic saturation 36g/100mL (#005), CuSO4_s, MilkPwd
        if (s.chemId === 'VitC' && ((r.H2O || 0) > 0.4 || (r.TapWater || 0) > 0.4)) {
          const tFactor = v.temp >= 50 ? 3.2 : 0.80;
          s.mass -= 0.052 * tFactor * dt; s.radius = Math.max(0.8, (v.kind === 'beaker' ? 7.2 : 3.8) * Math.cbrt(Math.max(0, s.mass / s.maxMass)));
          // Buoyant CO2 bobbing inside beaker!
          s.y = clamp(v.y - 8 - Math.abs(Math.sin(state.time * (v.temp >= 50 ? 6 : 2.2) + s.seed)) * Math.min(28, getTubeLiquidHeight(v) * 0.45), surfY + 6, v.y - 5);
          v.liquidRGBA = [lerp(v.liquidRGBA[0], 251, dt * 0.25 * tFactor * 0.5), lerp(v.liquidRGBA[1], 191, dt * 0.25 * tFactor * 0.5), lerp(v.liquidRGBA[2], 96, dt * 0.25 * tFactor * 0.5), lerp(v.liquidRGBA[3], 0.55, dt * 0.25)];
          if (Math.random() < dt * 20 * tFactor) spawnTubeBubble(v, s, surfY);
          logReaction('vitc_fizz', 'Viên C sủi trong nước nóng sủi bọt CO₂ và tan nhanh gấp 3–4 lần so với cốc nước lạnh!', 'Vitamin C tablet fizzes and dissolves 3–4× faster in hot water than cold water!', 'Nhiệt độ tăng → Tốc độ phản ứng tăng mạnh');
          if (s.mass <= 0.02) v.solids.splice(i, 1);
          continue;
        }
        if (s.chemId === 'NaCl_s' && ((r.H2O || 0) > 0.4 || (r.TapWater || 0) > 0.4)) {
          // Realistic solubility limit (~36 g / 100 mL at 25°C -> ~2.0 scoops saturate 100 mL water in demo scale, extra settles!) (#005)
          const waterMl = (v.liquidVol / 100) * (v.maxMl || 250);
          const maxSoluble = Math.max(1.8, (waterMl / 100) * 2.2);
          if ((v.dissolvedNaCl || 0) < maxSoluble) {
            const dm = Math.min(s.mass, 0.065 * stirBoost * dt);
            s.mass -= dm;
            v.dissolvedNaCl = (v.dissolvedNaCl || 0) + dm;
            s.radius = Math.max(0.7, 3.2 * Math.cbrt(Math.max(0, s.mass / s.maxMass)));
            logReaction('dissolve_nacl', 'Muối ăn NaCl tan hoàn toàn trong nước tạo dung dịch trong suốt đồng nhất (khuấy bằng đũa thủy tinh tan nhanh hơn).', 'Solid NaCl dissolves cleanly in water forming a homogeneous clear solution.', 'NaCl (r) → Na⁺ + Cl⁻');
            if (s.mass <= 0.02) v.solids.splice(i, 1);
          } else {
            logReaction('nacl_saturated', 'Dung dịch NaCl đã ĐẠT NGƯỠNG BÃO HÒA (~36 g / 100 mL ở 25°C): tinh thể muối dư không thể tan thêm nữa mà lắng xuống đáy cốc!', 'NaCl solution reached SATURATION (~36 g/100 mL at 25°C): excess crystals remain undissolved at the bottom!', 'Dung dịch NaCl bão hòa (còn tinh thể dư)');
          }
          continue;
        }
        if (s.chemId === 'CuSO4_s' && ((r.H2O || 0) > 0.4 || (r.TapWater || 0) > 0.4)) {
          const dm = Math.min(s.mass, 0.052 * stirBoost * dt);
          s.mass -= dm;
          s.radius = Math.max(0.7, 3.4 * Math.cbrt(Math.max(0, s.mass / s.maxMass)));
          v.reagents.CuSO4 = (v.reagents.CuSO4 || 0) + dm * 2.5;
          const cMix = clamp(dm * 2.4, 0, 1);
          v.liquidRGBA = [lerp(v.liquidRGBA[0], 26, cMix), lerp(v.liquidRGBA[1], 150, cMix), lerp(v.liquidRGBA[2], 238, cMix), lerp(v.liquidRGBA[3], 0.68, cMix)];
          logReaction('dissolve_cuso4', 'Hạt tinh thể CuSO₄ màu xanh tan đều khi khuấy bằng đũa thủy tinh tạo dung dịch xanh lam đồng nhất trong suốt!', 'Blue CuSO₄ granules dissolve on stirring into a uniform clear sky-blue solution!', 'CuSO₄ (rắn xanh) + H₂O → dd CuSO₄ (xanh lam)');
          if (s.mass <= 0.02) v.solids.splice(i, 1);
          continue;
        }
        if (s.chemId === 'MilkPwd' && ((r.H2O || 0) > 0.4 || (r.TapWater || 0) > 0.4)) {
          const dm = Math.min(s.mass, 0.048 * stirBoost * dt);
          s.mass -= dm;
          v.milkiness = clamp(Math.max(v.milkiness, 0.22) + dm * 0.68, 0, 0.82);
          logReaction('suspension_milk', 'Sữa bột phân tán trong nước tạo huyền phù đục (lắng đáy dần khi ngừng khuấy & có hiệu ứng Tyndall dương tính)!', 'Milk powder forms a cloudy suspension that settles on standing and shows Tyndall scattering!', 'Huyền phù ≠ Dung dịch đồng nhất');
          if (s.mass <= 0.02) v.solids.splice(i, 1);
          continue;
        }

        // K. Cellulose (Cotton) in Schweizer (premade OR in-situ CuSO4+NaOH+NH3 #089) / H2SO4_70 vs H2SO4_conc 98% (#087) / HNO3_conc (#088)
        if (s.chemId === 'Cotton') {
          if ((r.Schweizer || 0) > 0.5 || v.hasSchweizerInSitu) {
            s.mass -= 0.11 * stirBoost * dt;
            s.color = '#60a5fa';
            logReaction('cellulose_schweizer', 'Sợi bông (cellulose) ngấm xanh rồi tan hoàn toàn trong nước Schweizer [Cu(NH₃)₄](OH)₂ tạo dịch xanh đồng nhất!', 'Cotton cellulose dissolves completely in deep-blue Schweizer reagent!', 'Cellulose + [Cu(NH₃)₄](OH)₂ → Dung dịch tan');
            if (s.mass <= 0.02) v.solids.splice(i, 1);
            continue;
          }
          if (h2so4c > 0.5 && (r.HNO3_conc || 0) > 0.5 && v.temp >= 48) {
            s.color = '#fef3c7'; s.nitrated = true;
            logReaction('nitrocellulose', 'Bông đã được nitro hóa thành Cellulose trinitrate (vàng ngà)! Hãy dùng panh vớt bông rửa trong cốc nước cất, thấm khô trên giấy lọc rồi đặt lên bát sứ châm lửa thử cháy bùng!', 'Cotton nitrated into cellulose trinitrate! Use forceps to rinse in water beaker, blot dry on filter paper, then flash-burn on porcelain dish!', '[C₆H₇O₂(OH)₃]ₙ + 3nHNO₃ → [C₆H₇O₂(ONO₂)₃]ₙ + 3nH₂O');
            continue;
          }
          // CRITICAL #087: 98% H2SO4_conc CHARS cotton black! Must use H2SO4_70 (70%) for clean hydrolysis!
          if (h2so4c > 0.5 && (r.HNO3_conc || 0) < 0.3 && h2so4_70 < 0.4) {
            s.color = '#18181b';
            v.liquidRGBA = [46, 38, 32, 0.78];
            logReaction('cellulose_charred_warn', '⚠️ SAI NỒNG ĐỘ ACID: H₂SO₄ đặc 98% háo nước quá mạnh làm BÔNG BỊ THAN HÓA ĐEN! Phải dùng đúng H₂SO₄ 70% để thủy phân Cellulose thành Glucose.', '⚠️ WRONG ACID CONCENTRATION: 98% H₂SO₄ chars cotton black! Use 70% H₂SO₄ to hydrolyze cellulose cleanly.', 'H₂SO₄ 98% than hóa bông — hãy dùng H₂SO₄ 70%!');
            continue;
          }
          if (h2so4_70 > 0.5 && v.temp >= 56) {
            v.celluloseHydroTime = (v.celluloseHydroTime || 0) + dt * stirBoost;
            s.mass -= 0.075 * stirBoost * dt;
            if (v.celluloseHydroTime >= 6.0 || s.mass <= 0.05) {
              v.celluloseHydrolyzed = true;
              logReaction('cellulose_hydrolyzed', 'Sợi bông tan mượt trong H₂SO₄ 70% nóng thành dung dịch Glucose trong suốt! Hãy trung hòa acid bằng NaHCO₃ (sủi bọt CO₂) + NaOH dư trước khi thử Cu(OH)₂.', 'Cotton hydrolyzed smoothly in warm 70% H₂SO₄ to clear Glucose! Now neutralize with NaHCO₃ + excess NaOH before testing Cu(OH)₂.', '(C₆H₁₀O₅)ₙ + nH₂O —H₂SO₄ 70%, t°→ nC₆H₁₂O₆');
            }
            if (s.mass <= 0.02) v.solids.splice(i, 1);
            continue;
          }
        }

        // L. Iron electrochemical corrosion vs Zinc cathodic protection (#100, #101)
        const isElectrolyteWater = (r.TapWater || 0) > 0.4 || (r.NaCl || 0) > 0.4 || (r.NaCl_sat || 0) > 0.4 || (r.H2O || 0) > 0.4;
        if ((s.chemId === 'Fe' || s.chemId === 'Fe_nail' || s.chemId === 'Fe_Cu_nail' || s.chemId === 'Fe_Zn_nail') && isElectrolyteWater && !hasAnyAcid && !(r.CuSO4 || 0)) {
          if (v.isOilCovered) {
            logReaction('fe_oil_no_rust', 'Ống đối chứng nước đun sôi phủ lớp dầu ngăn O₂ không khí: đinh sắt KHÔNG bị gỉ (0% gỉ)!', 'Boiled water sealed under oil blocks O₂: iron nail shows ZERO rust!', 'Không có O₂ → Sắt không gỉ');
            continue;
          }
          if (s.chemId === 'Fe_Zn_nail') {
            // Direct electrical contact Fe-Zn -> Zn sacrifices itself, Fe stays 100% shiny! (#101)
            s.znSacrifice = clamp((s.znSacrifice || 0) + 0.055 * dt, 0, 1);
            logReaction('cathodic_protected', 'Đinh sắt quấn trực tiếp dây kẽm Zn trong dd NaCl: kẽm (E° thấp hơn) bị ăn mòn hy sinh thay cho sắt — thân đinh Fe sáng bóng hoàn toàn 0% gỉ!', 'Zinc wire wrapped directly on iron nail sacrifices itself in NaCl — iron nail stays 100% rust-free!', 'E°(Zn²⁺/Zn) < E°(Fe²⁺/Fe) → Zn hy sinh bảo vệ Fe');
          } else {
            // Fe_Cu_nail corrodes >= 3.5x faster than lone Fe! Separate non-touching Zn does NOT protect Fe (#100, #101)!
            const isGalvanicCu = s.chemId === 'Fe_Cu_nail';
            const speedMult = isGalvanicCu ? 3.8 : 0.85;
            v.rustProgress = clamp(v.rustProgress + 0.035 * speedMult * dt, 0, 1);
            if (isGalvanicCu && Math.random() < dt * 6) spawnTubeBubble(v, s, surfY);
            if (v.rustProgress > 0.14) {
              s.coatingColor = '#b45309'; s.coatingProgress = v.rustProgress;
              v.liquidRGBA = [lerp(v.liquidRGBA[0], 194, dt * 0.08 * speedMult), lerp(v.liquidRGBA[1], 124, dt * 0.08 * speedMult), lerp(v.liquidRGBA[2], 64, dt * 0.08 * speedMult), lerp(v.liquidRGBA[3], 0.60, dt * 0.08 * speedMult)];
              if ((r.K3FeCN6 || 0) > 0.3) {
                v.liquidRGBA = [24, 92, 198, 0.78]; // Turnbull blue confirming Fe2+!
                logReaction('turnbull_blue', 'Nhỏ K₃[Fe(CN)₆] xuất hiện màu xanh Turnbull đậm xác nhận ion Fe²⁺ sinh ra mạnh khi ăn mòn điện hóa Fe–Cu!', 'K₃[Fe(CN)₆] reveals deep Turnbull blue confirming rapid Fe²⁺ generation in Fe–Cu corrosion!', 'Fe²⁺ + K₃[Fe(CN)₆] → Xanh Turnbull');
              } else if (isGalvanicCu) {
                logReaction('fe_cu_fast_corrosion', 'Đinh Fe quấn dây đồng Cu trong dd NaCl: xảy ra ăn mòn điện hóa cực nhanh (gấp > 3 lần đinh Fe đơn độc!), gỉ nâu đỏ dày đặc quanh chỗ tiếp xúc!', 'Copper-wrapped iron nail in NaCl corrodes electrochemically > 3× faster than lone Fe nail!', 'Pin điện hóa Fe(−) – Cu(+) → Fe bị ăn mòn cực nhanh');
              } else {
                const separateZn = v.solids.some((o) => o.chemId === 'Zn');
                logReaction('fe_rusting', separateZn ? 'Lưu ý sư phạm: Hạt Zn đặt tách rời KHÔNG tiếp xúc trực tiếp với đinh Fe nên KHÔNG tạo pin bảo vệ — sắt vẫn bị gỉ bình thường!' : 'Đinh sắt đơn độc trong nước/NaCl bị gỉ chậm tạo lớp gỉ nâu đỏ Fe₂O₃·nH₂O.', separateZn ? 'Separate non-contacting Zn cannot protect Fe — iron still rusts!' : 'Lone iron nail corrodes slowly forming rust-brown Fe₂O₃·nH₂O.', 'Fe + O₂ + H₂O → Fe₂O₃·nH₂O');
              }
            }
          }
        }
      }
    }

    if (v.precipitate) {
      if (v.precipitate.cloud > 0.15) v.precipitate.cloud = Math.max(0.15, v.precipitate.cloud - realDt * 0.12);
      if (v.precipitate.swirl > 0.05) v.precipitate.swirl = Math.max(0.05, v.precipitate.swirl - realDt * 0.18);
    }

    for (let i = v.bubbles.length - 1; i >= 0; i--) {
      const bb = v.bubbles[i];
      bb.age += realDt;
      if (bb.clingTime && bb.age < bb.clingTime) continue; // brief realistic surface nucleation cling!
      bb.vy = Math.max(-96, bb.vy - (18 + bb.r * 14) * realDt); // buoyant acceleration
      bb.y += bb.vy * realDt;
      bb.rx = clamp(bb.rx + Math.sin(bb.age * (bb.wobbleFreq || 9) + bb.phase) * (bb.wobbleAmp || 5.5) * realDt, -(v.bounds.w * 0.40), v.bounds.w * 0.40);
      if (bb.y <= surfY + 1) {
        if (v.surfaceFoam.length < 36) {
          v.surfaceFoam.push({ rx: bb.rx, r: bb.r * (0.95 + Math.random() * 0.35), life: 0.35 + Math.random() * 0.45, maxLife: 0.8 });
        }
        v.bubbles.splice(i, 1);
      }
    }
    for (let i = v.surfaceFoam.length - 1; i >= 0; i--) { v.surfaceFoam[i].life -= realDt; if (v.surfaceFoam[i].life <= 0) v.surfaceFoam.splice(i, 1); }
  }

  function spawnTubeBubble(v, s, surfY) {
    if (v.bubbles.length >= 65) return;
    const roll = Math.random();
    const r = roll < 0.45 ? (0.55 + Math.random() * 0.55) : (roll < 0.85 ? (1.1 + Math.random() * 0.85) : (1.95 + Math.random() * 0.85));
    const rxSpread = v.kind === 'beaker' ? 14 : 7;
    v.bubbles.push({
      rx: clamp((s.rx || 0) + (Math.random() - 0.5) * rxSpread, -(v.bounds.w * 0.38), v.bounds.w * 0.38),
      y: Math.max(surfY + 1.5, (s.y || (v.y - 8)) - Math.random() * 3),
      r,
      vy: -(20 + r * 20 + Math.random() * 14),
      age: 0,
      clingTime: Math.random() < 0.35 ? (0.04 + Math.random() * 0.08) : 0,
      wobbleAmp: 3.5 + r * 2.4,
      wobbleFreq: 7.5 + Math.random() * 4.5,
      phase: Math.random() * 6.28
    });
  }

  function crackTestTube(v, botX, botY) {
    v.cracked = true;
    sfx('playGlassCrack');
    v.crackLines = [{ x1: -5, y1: -8, x2: 4, y2: -22 }, { x1: 4, y1: -22, x2: -3, y2: -38 }, { x1: 4, y1: -22, x2: 8, y2: -30 }];
    if (v.liquidVol > 2) {
      state.puddles.push({ x: botX, y: getFloorY(), r: 14, maxR: 38 + v.liquidVol * 0.4, color: `rgba(${Math.round(v.liquidRGBA[0])},${Math.round(v.liquidRGBA[1])},${Math.round(v.liquidRGBA[2])},0.48)` });
      v.liquidVol = 0;
    }
    for (let i = 0; i < 7; i++) state.shards.push({ x: botX + (Math.random() - 0.5) * 14, y: botY - 4, vx: (Math.random() - 0.5) * 110, vy: -40 - Math.random() * 70, size: 3 + Math.random() * 4, rot: Math.random() * 6, vrot: (Math.random() - 0.5) * 10 });
  }

  function getProgressInfo() {
    const exp = NS.EXPERIMENT_MAP && NS.EXPERIMENT_MAP[state.experimentId];
    const goals = (exp && exp.targetGoals) || [];
    if (!goals.length) {
      const n = state.reactionLog.length;
      return { done: n, total: Math.max(n, 1), pct: n > 0 ? 100 : 0, isOpenEnded: true };
    }
    let done = 0;
    goals.forEach((g) => { if (state.achievedGoals[g]) done += 1; });
    return { done, total: goals.length, pct: Math.round((done / goals.length) * 100), isOpenEnded: false };
  }

  // -------------------- ETHYLENE RIG CONTROLS --------------------

  function moveEthyleneRig(rig, nx, ny) {
    const b = getVisibleWorldBounds();
    rig.x = clamp(nx, b.minX + 190, b.maxX - 190);
    rig.y = clamp(ny, b.minY + 240, getFloorY());
  }
  function toggleEthyleneHeater(rig) {
    if (!rig) return;
    rig.heaterOn = !rig.heaterOn;
    sfx('playSwitchClick', rig.heaterOn);
  }
  function setEthyleneTargetTemp(rig, temp) {
    if (!rig) return;
    rig.targetTemp = clamp(Number(temp) || 170, 20, 200);
  }
  function setEthyleneGasFlow(rig, pct) {
    if (!rig) return;
    rig.gasFlowPct = clamp(Number(pct) || 65, 20, 100);
  }
  function toggleEthyleneGasFlow(rig) {
    if (!rig) return;
    rig.gasFlowOn = !rig.gasFlowOn;
    if (!rig.gasFlowOn) rig.nozzleLit = false;
    sfx('playSwitchClick', rig.gasFlowOn);
  }
  function toggleEthyleneNaOH(rig) {
    if (!rig) return;
    rig.naohWash = !rig.naohWash;
    sfx('playSwitchClick', rig.naohWash);
  }
  function setEthyleneDestination(rig, dest) {
    if (!rig) return;
    if (dest !== 'br2' && dest !== 'kmno4' && dest !== 'burn') return;
    if (dest === 'kmno4' && !rig.showKMnO4) return;
    rig.destination = dest;
    if (dest !== 'burn') rig.nozzleLit = false;
    sfx('playGlassClink', 0.7);
  }
  function replenishEthyleneBr2(rig) {
    if (!rig) return;
    rig.br2Remaining = 1.0;
    sfx('playLiquidDrop');
  }
  function replenishEthyleneKMnO4(rig) {
    if (!rig) return;
    rig.kmno4Remaining = 1.0;
    rig.mno2Amount = 0;
    sfx('playLiquidDrop');
  }
  function toggleEthyleneNozzle(rig) {
    if (!rig) return;
    rig.nozzleAttached = !rig.nozzleAttached;
    if (!rig.nozzleAttached) rig.nozzleLit = false;
    sfx('playGlassClink', 0.85);
  }
  function igniteEthyleneNozzle(rig) {
    if (!rig) return false;
    rig.destination = 'burn';
    rig.nozzleAttached = true;
    // Also light spirit lamp on bench if present & unlit so visual workflow is coherent
    if (state.spiritLamps.length > 0 && !state.spiritLamps[0].isLit) {
      const lm = state.spiritLamps[0];
      lm.isOpen = true; lm.capX = lm.x - 42; lm.capY = lm.y - 12; lm.isLit = true;
    }
    if (rig.gasFlowOn && rig.temp >= 138 && rig.ethanolLeft > 0.01 && rig.airPurged >= 55) {
      rig.nozzleLit = true;
      sfx('playFlameIgnite', 1.25);
      logReaction('ethylene_burn', 'Khí ethylene C₂H₄ cháy ở đầu ống thủy tinh vuốt nhọn với ngọn lửa vàng sáng (lõi xanh), tỏa nhiều nhiệt!', 'Ethylene ignites at the tapered glass nozzle with a bright luminous yellow-orange flame!', 'C₂H₄ + 3O₂ —t°→ 2CO₂ + 2H₂O');
      return true;
    }
    sfx('playMatchStrike', false);
    return false;
  }
  function emergencyStopEthylene(rig) {
    if (!rig) return;
    rig.heaterOn = false;
    rig.gasFlowOn = false;
    rig.nozzleLit = false;
    state.spiritLamps.forEach((lm) => { lm.isLit = false; });
    sfx('playSwitchClick', false);
  }
  function setEthyleneEthanolInit(rig, val) {
    if (!rig || rig.gasGenerated > 0.05) return;
    const v = clamp(Number(val) || 12, 4, 24);
    rig.ethanolInit = v;
    rig.ethanolLeft = v;
  }
  function saveEthyleneSnapshot(rig) {
    if (!rig) return;
    if (rig.snapshots.length >= 2) rig.snapshots.shift();
    rig.snapshots.push({
      id: rig.snapshots.length + 1,
      temp: rig.temp.toFixed(1),
      flow: rig.gasFlowPct,
      br2Pct: Math.round(rig.br2Remaining * 100),
      gas: rig.gasGenerated.toFixed(2),
      naoh: rig.naohWash
    });
    sfx('playSwitchClick', true);
  }
  function clearEthyleneSnapshots(rig) {
    if (!rig) return;
    rig.snapshots = [];
    sfx('playSwitchClick', false);
  }

  // -------------------- MODULAR ACETYLENE RIG CONTROLS (HÌNH 16.6) --------------------

  function moveAcetyleneStand(rig, nx, ny) {
    if (!rig) return;
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 34, b.maxX - 110);
    const cy = clamp(ny, b.minY + rig.rodH + 10, getFloorY());
    const dx = cx - rig.standX, dy = cy - rig.standY;
    rig.standX = cx; rig.standY = cy;
    rig.upperClampY += dy;
    rig.lowerClampY += dy;
    if (rig.flaskOnLowerClamp) { rig.flaskX += dx; rig.flaskY += dy; rig.flaskOnJack = Math.abs(rig.flaskX - rig.jackX) < 34 && Math.abs(rig.flaskY - (rig.jackY - rig.jackH)) < 12; }
    if (rig.sepOnUpperClamp) { rig.sepX += dx; rig.sepY += dy; if (!rig.topStopperOpen) { rig.topStopperX = rig.sepX; rig.topStopperY = rig.sepY - 77; } }
    rig.x = rig.standX + 196;
    rig.y = rig.standY;
  }

  function adjustAcetyleneUpperClamp(rig, targetX, targetY) {
    if (!rig) return;
    const minY = rig.standY - rig.rodH + 22;
    const maxY = rig.standY - 165;
    rig.upperArmLen = clamp(targetX - rig.standX, 46, 162);
    rig.upperClampY = clamp(targetY, minY, maxY);
    if (rig.sepOnUpperClamp) {
      rig.sepX = rig.standX + rig.upperArmLen;
      rig.sepY = rig.upperClampY + 22;
      if (!rig.topStopperOpen) { rig.topStopperX = rig.sepX; rig.topStopperY = rig.sepY - 77; }
      rig.sepInFlask = Math.abs(rig.sepX - rig.flaskX) < 16 && Math.abs(rig.sepY - (rig.flaskY - 179)) < 18;
    }
  }

  function adjustAcetyleneLowerClamp(rig, targetX, targetY) {
    if (!rig) return;
    const minY = rig.standY - rig.rodH + 78;
    const maxY = rig.standY - 102;
    rig.lowerArmLen = clamp(targetX - rig.standX, 46, 162);
    rig.lowerClampY = clamp(targetY, minY, maxY);
    if (rig.flaskOnLowerClamp) {
      const oldFX = rig.flaskX, oldFY = rig.flaskY;
      rig.flaskX = rig.standX + rig.lowerArmLen;
      let nextFY = rig.lowerClampY + 110;
      // Don't crush through jack platform when positioned over jack
      if (Math.abs(rig.flaskX - rig.jackX) < 42 && nextFY > rig.jackY - rig.jackH) {
        nextFY = rig.jackY - rig.jackH;
        rig.lowerClampY = nextFY - 110;
      }
      rig.flaskY = Math.min(getFloorY() - 2, nextFY);
      rig.flaskOnJack = Math.abs(rig.flaskX - rig.jackX) < 36 && Math.abs(rig.flaskY - (rig.jackY - rig.jackH)) < 8;
      if (rig.sepInFlask && !rig.sepOnUpperClamp) {
        rig.sepX += (rig.flaskX - oldFX);
        rig.sepY += (rig.flaskY - oldFY);
      } else {
        rig.sepInFlask = Math.abs(rig.sepX - rig.flaskX) < 16 && Math.abs(rig.sepY - (rig.flaskY - 179)) < 18;
      }
    }
  }

  function moveAcetyleneJackBody(rig, nx, ny) {
    if (!rig) return;
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 46, b.maxX - 46);
    const overStandBase = cx >= rig.standX - 18 && cx <= rig.standX + 146;
    const baseSurfaceY = overStandBase ? (rig.standY - 7) : getFloorY();
    const cy = Math.abs(ny - baseSurfaceY) < 26 ? baseSurfaceY : clamp(ny, b.minY + 120, getFloorY());
    const dx = cx - rig.jackX, dy = cy - rig.jackY;
    rig.jackX = cx; rig.jackY = cy;
    // Moving jack horizontally slides out cleanly from under a clamped flask; if unclamped & resting on jack, flask rides with jack!
    if (rig.flaskOnJack) {
      if (rig.flaskOnLowerClamp) {
        if (Math.abs(rig.jackX - rig.flaskX) > 38) {
          rig.flaskOnJack = false;
        } else {
          // Gently keep flask flush if jack lifted/moved vertically
          if (Math.abs(rig.flaskY - (rig.jackY - rig.jackH)) > 10) rig.flaskOnJack = false;
        }
      } else {
        rig.flaskX += dx;
        rig.flaskY = rig.jackY - rig.jackH;
        if (rig.sepInFlask && !rig.sepOnUpperClamp) { rig.sepX += dx; rig.sepY += dy; }
      }
    } else if (!rig.flaskOnLowerClamp && Math.abs(rig.jackX - rig.flaskX) < 34 && Math.abs((rig.jackY - rig.jackH) - rig.flaskY) < 18) {
      rig.flaskOnJack = true;
      rig.flaskY = rig.jackY - rig.jackH;
      sfx('playGlassClink', 0.85);
    }
  }

  function adjustAcetyleneJackHeight(rig, targetTopY) {
    if (!rig) return;
    const prevH = rig.jackH;
    const nextH = clamp(rig.jackY - targetTopY, 24, 92);
    const dH = nextH - prevH;
    rig.jackH = nextH;
    rig.jackKnobAngle = (rig.jackKnobAngle || 0) + dH * 0.24;
    const newTopY = rig.jackY - rig.jackH;
    // Check if jack rises up to support the flask
    if (!rig.flaskOnJack && Math.abs(rig.flaskX - rig.jackX) < 38 && newTopY <= rig.flaskY + 4 && newTopY >= rig.flaskY - 16) {
      rig.flaskOnJack = true;
      sfx('playGlassClink', 0.88);
    }
    if (rig.flaskOnJack) {
      if (Math.abs(rig.flaskX - rig.jackX) < 40) {
        const oldFY = rig.flaskY;
        rig.flaskY = newTopY;
        const dy = rig.flaskY - oldFY;
        if (rig.flaskOnLowerClamp) {
          rig.lowerClampY = clamp(rig.flaskY - 110, rig.standY - rig.rodH + 78, rig.standY - 102);
        }
        if (rig.sepInFlask) {
          rig.sepY += dy;
          if (rig.sepOnUpperClamp) {
            rig.upperClampY = clamp(rig.sepY - 22, rig.standY - rig.rodH + 22, rig.standY - 165);
          }
        }
      } else {
        rig.flaskOnJack = false;
      }
    }
  }

  function moveAcetyleneFlask(rig, nx, ny) {
    if (!rig) return;
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 54, b.maxX - 54);
    const cy = clamp(ny, b.minY + 180, getFloorY() - 2);
    const clampJawX = rig.standX + rig.lowerArmLen;
    const clampJawY = rig.lowerClampY;
    const oldFX = rig.flaskX, oldFY = rig.flaskY;

    // Detach or snap to lower clamp jaws
    if (rig.flaskOnLowerClamp) {
      if (Math.abs(cx - clampJawX) > 26 || Math.abs((cy - 110) - clampJawY) > 28) {
        rig.flaskOnLowerClamp = false;
        sfx('playGlassClink', 0.82);
      }
    } else if (dist(cx, cy - 110, clampJawX, clampJawY) < 28) {
      rig.flaskOnLowerClamp = true;
      rig.flaskX = clampJawX;
      rig.flaskY = clampJawY + 110;
      sfx('playGlassClink', 1.05);
    }

    if (!rig.flaskOnLowerClamp) {
      rig.flaskX = cx;
      rig.flaskY = cy;
    }

    // Snap onto Scissor Lab Jack top pad
    const jackTopY = rig.jackY - rig.jackH;
    if (Math.abs(rig.flaskX - rig.jackX) < 34 && Math.abs(rig.flaskY - jackTopY) < 20) {
      rig.flaskOnJack = true;
      rig.flaskY = jackTopY;
      if (rig.flaskOnLowerClamp) rig.lowerClampY = rig.flaskY - 110;
    } else {
      rig.flaskOnJack = false;
    }

    // Keep dropping funnel attached if it was seated in flask and not separately pinned elsewhere
    if (rig.sepInFlask && !rig.sepOnUpperClamp) {
      rig.sepX += (rig.flaskX - oldFX);
      rig.sepY += (rig.flaskY - oldFY);
    } else {
      rig.sepInFlask = Math.abs(rig.sepX - rig.flaskX) < 16 && Math.abs(rig.sepY - (rig.flaskY - 179)) < 18;
    }
  }

  function moveAcetyleneSepFunnel(rig, nx, ny) {
    if (!rig) return;
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 38, b.maxX - 38);
    const cy = clamp(ny, b.minY + 95, getFloorY() - 56);
    const ringX = rig.standX + rig.upperArmLen;
    const ringY = rig.upperClampY;

    // Detach or snap to upper ring clamp
    if (rig.sepOnUpperClamp) {
      if (dist(cx, cy - 22, ringX, ringY) > 28) {
        rig.sepOnUpperClamp = false;
        sfx('playGlassClink', 0.8);
      }
    } else if (dist(cx, cy - 22, ringX, ringY) < 28) {
      rig.sepOnUpperClamp = true;
      rig.sepX = ringX;
      rig.sepY = ringY + 22;
      sfx('playGlassClink', 1.08);
    }

    if (!rig.sepOnUpperClamp) {
      rig.sepX = cx;
      rig.sepY = cy;
    }
    if (!rig.topStopperOpen) { rig.topStopperX = rig.sepX; rig.topStopperY = rig.sepY - 77; }

    // Snap snugly into Wurtz flask top neck rubber stopper
    const flaskStopY = rig.flaskY - 179;
    if (dist(rig.sepX, rig.sepY, rig.flaskX, flaskStopY) < 26) {
      rig.sepX = rig.flaskX;
      rig.sepY = flaskStopY;
      if (!rig.sepInFlask) sfx('playBottleClose');
      rig.sepInFlask = true;
    } else {
      if (rig.sepInFlask) sfx('playBottleOpen');
      rig.sepInFlask = false;
    }
  }

  function moveAcetyleneWashBottle(rig, nx, ny) {
    if (!rig) return;
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 46, b.maxX - 46);
    const cy = Math.abs(ny - getFloorY()) < 26 ? getFloorY() : clamp(ny, b.minY + 145, getFloorY());
    const dx = cx - rig.washX, dy = cy - rig.washY;
    rig.washX = cx; rig.washY = cy;
    if (rig.washStopperSeated) {
      rig.washStopperX += dx;
      rig.washStopperY += dy;
    }
  }

  function moveAcetyleneWashStopper(rig, nx, ny) {
    if (!rig) return;
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 36, b.maxX - 36);
    const cy = clamp(ny, b.minY + 62, getFloorY() - 40);
    const mouthX = rig.washX, mouthY = rig.washY - rig.washH;
    const d = dist(cx, cy, mouthX, mouthY);
    if (rig.washStopperSeated) {
      if (d > 24) {
        rig.washStopperSeated = false;
        rig.washStopperX = cx;
        rig.washStopperY = cy;
        sfx('playBottleOpen');
      }
    } else {
      rig.washStopperX = cx;
      rig.washStopperY = cy;
      if (d < 30) {
        rig.washStopperSeated = true;
        rig.washStopperX = mouthX;
        rig.washStopperY = mouthY;
        sfx('playBottleClose');
      }
    }
  }

  function moveAcetyleneSleeve1(rig, nx, ny) {
    if (!rig) return;
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 24, b.maxX - 24);
    const cy = clamp(ny, b.minY + 34, getFloorY() - 24);
    const sideEndX = rig.flaskX + 88, sideEndY = rig.flaskY - 119.4;
    const d = dist(cx, cy, sideEndX, sideEndY);
    if (rig.sleeve1Connected) {
      if (d > 24) {
        rig.sleeve1Connected = false;
        rig.sleeve1X = cx; rig.sleeve1Y = cy;
        sfx('playBottleOpen');
      }
    } else {
      rig.sleeve1X = cx; rig.sleeve1Y = cy;
      if (d < 30) {
        rig.sleeve1Connected = true;
        rig.sleeve1X = sideEndX; rig.sleeve1Y = sideEndY;
        sfx('playBottleClose');
      }
    }
  }

  function moveAcetyleneSleeve2(rig, nx, ny) {
    if (!rig) return;
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 24, b.maxX - 24);
    const cy = clamp(ny, b.minY + 34, getFloorY() - 24);
    const joinX = rig.washStopperX + 57, joinY = rig.washStopperY - 58;
    const d = dist(cx, cy, joinX, joinY);
    if (rig.sleeve2Connected) {
      if (d > 24) {
        rig.sleeve2Connected = false;
        rig.sleeve2X = cx; rig.sleeve2Y = cy;
        sfx('playBottleOpen');
      }
    } else {
      rig.sleeve2X = cx; rig.sleeve2Y = cy;
      if (d < 30) {
        rig.sleeve2Connected = true;
        rig.sleeve2X = joinX; rig.sleeve2Y = joinY;
        sfx('playBottleClose');
      }
    }
  }

  function moveAcetyleneOutlet(rig, nx, ny) {
    if (!rig) return;
    const b = getVisibleWorldBounds();
    const cx = clamp(nx, b.minX + 24, b.maxX - 24);
    const cy = clamp(ny, b.minY + 36, getFloorY() - 8);
    // Check if sliding inside currently docked test tube or pulling out
    if (rig.targetVesselUid) {
      const dst = state.vessels.find((v) => v.uid === rig.targetVesselUid && v.kind === 'tube');
      if (dst) {
        const mouthY = dst.y - dst.bounds.h;
        if (cy < mouthY - 8 || Math.abs(cx - dst.x) > 32) {
          rig.targetVesselUid = null;
          rig.outletX = cx; rig.outletY = cy;
          return;
        }
        rig.outletX = dst.x;
        rig.outletY = clamp(cy, mouthY + 4, dst.y - 7);
        rig.targetOffsetY = rig.outletY - dst.y;
        return;
      }
      rig.targetVesselUid = null;
    }
    // Try snapping into any open upright test tube on the bench!
    for (const v of state.vessels) {
      if (v.kind !== 'tube' || v.clampedBy || v.stoppered) continue;
      const mouthY = v.y - v.bounds.h;
      if (Math.abs(cx - v.x) <= 22 && cy >= mouthY - 8 && cy <= v.y - 4) {
        rig.targetVesselUid = v.uid;
        rig.outletX = v.x;
        rig.outletY = clamp(cy, mouthY + 6, v.y - 7);
        rig.targetOffsetY = rig.outletY - v.y;
        sfx('playGlassClink', 0.92);
        return;
      }
    }
    rig.outletX = cx;
    rig.outletY = cy;
  }

  function beginVesselBottomLift(v) {
    if (!v || !v.pourReady) return;
    v.isLiftingBottom = true;
  }

  function liftVesselBottom(v, liftPx) {
    if (!v || !v.pourReady) return;
    v.isLiftingBottom = true;
    const side = v.pourSide || 1;
    const nextAbs = clamp(BEAKER_READY_TILT + (liftPx || 0) / 54, BEAKER_READY_TILT, BEAKER_MAX_TILT);
    v.pourTargetTilt = side * nextAbs;
    v.pourTilt = lerp(v.pourTilt || (side * BEAKER_READY_TILT), v.pourTargetTilt, 0.58);
  }

  function releaseVesselBottom(v) {
    if (!v) return;
    v.isLiftingBottom = false;
    v.pouringStream = null;
    if (v.pourReady) {
      v.pourTargetTilt = (v.pourSide || 1) * BEAKER_READY_TILT;
    } else {
      v.pourTargetTilt = 0;
    }
  }

  function moveAcetyleneTopStopper(rig, nx, ny) {
    if (!rig) return;
    const b = getVisibleWorldBounds();
    const wasOpen = !!rig.topStopperOpen;
    rig.topStopperX = clamp(nx, b.minX + 14, b.maxX - 14);
    rig.topStopperY = clamp(ny, b.minY + 14, b.maxY - 10);
    const mouthX = rig.sepX;
    const mouthY = rig.sepY - 77;
    const d = dist(rig.topStopperX, rig.topStopperY, mouthX, mouthY);
    const hasFunnel = (state.accessories || []).some((ac) => ac.type === 'glass_funnel' && ac.seatedOnRigUid === rig.uid);
    if (d > 22) {
      rig.topStopperOpen = true;
      if (!wasOpen) sfx('playBottleOpen');
    } else if (d < 34) {
      if (hasFunnel && wasOpen) {
        logReaction('ac_remove_funnel_first', '⚠️ Hãy nhấc phễu thủy tinh ra khỏi miệng phễu chiết trước khi đậy nút thủy tinh lại!', '⚠️ Lift the glass funnel off the separatory funnel before replacing the glass stopper!', 'Nhấc phễu thủy tinh → Đậy nút phễu chiết');
      } else {
        rig.topStopperOpen = false;
        rig.topStopperX = mouthX;
        rig.topStopperY = mouthY;
        if (wasOpen) sfx('playBottleClose');
      }
    }
  }

  function releaseAcetyleneTopStopper(rig) {
    if (!rig) return;
    const mouthX = rig.sepX;
    const mouthY = rig.sepY - 77;
    const wasOpen = !!rig.topStopperOpen;
    const hasFunnel = (state.accessories || []).some((ac) => ac.type === 'glass_funnel' && ac.seatedOnRigUid === rig.uid);
    if (dist(rig.topStopperX, rig.topStopperY, mouthX, mouthY) < 38 && !hasFunnel) {
      rig.topStopperOpen = false;
      rig.topStopperX = mouthX;
      rig.topStopperY = mouthY;
      if (wasOpen) sfx('playBottleClose');
    } else if (rig.topStopperOpen) {
      const fy = getFloorY();
      if (Math.abs(rig.topStopperY - (fy - 6)) < 28) rig.topStopperY = fy - 6;
    }
  }

  function releaseAcetylenePart(rig, kind) {
    if (!rig) return;
    if (kind === 'ac_stopper') {
      releaseAcetyleneTopStopper(rig);
      return;
    }
    const fy = getFloorY();
    if (kind === 'ac_wash_body' && Math.abs(rig.washY - fy) < 34) {
      const dy = fy - rig.washY;
      rig.washY = fy;
      if (rig.washStopperSeated) rig.washStopperY += dy;
    } else if (kind === 'ac_jack_body') {
      const overStandBase = rig.jackX >= rig.standX - 18 && rig.jackX <= rig.standX + 146;
      const targetY = overStandBase ? (rig.standY - 7) : fy;
      if (Math.abs(rig.jackY - targetY) < 34) moveAcetyleneJackBody(rig, rig.jackX, targetY);
    } else if (kind === 'ac_stand' && Math.abs(rig.standY - fy) < 34) {
      moveAcetyleneStand(rig, rig.standX, fy);
    }
  }

  function reassembleAcetyleneRig(rig) {
    if (!rig) return;
    const fy = getFloorY();
    rig.standY = fy;
    rig.upperArmLen = 82;
    rig.lowerArmLen = 82;
    rig.jackH = 48;
    rig.jackX = rig.standX + 82;
    rig.jackY = fy - 7;
    rig.flaskX = rig.standX + 82;
    rig.flaskY = rig.jackY - rig.jackH;
    rig.lowerClampY = rig.flaskY - 110;
    rig.upperClampY = rig.flaskY - 201;
    rig.flaskOnLowerClamp = true;
    rig.flaskOnJack = true;
    rig.sepX = rig.flaskX;
    rig.sepY = rig.flaskY - 179;
    rig.sepOnUpperClamp = true;
    rig.sepInFlask = true;
    rig.topStopperOpen = false;
    rig.topStopperX = rig.sepX;
    rig.topStopperY = rig.sepY - 77;
    rig.washX = rig.standX + 224;
    rig.washY = fy;
    rig.washStopperSeated = true;
    rig.washStopperX = rig.washX;
    rig.washStopperY = rig.washY - rig.washH;
    rig.sleeve1Connected = true;
    rig.sleeve2Connected = true;
    (state.accessories || []).forEach((ac) => {
      if (ac.type === 'glass_funnel' && ac.seatedOnRigUid === rig.uid) {
        ac.seatedOnRigUid = null;
        ac.x = rig.washX + 392;
        ac.y = fy;
      }
    });
    // Dock outlet to first available test tube on bench
    const firstTube = state.vessels.find((v) => v.kind === 'tube');
    if (firstTube) {
      rig.targetVesselUid = firstTube.uid;
      rig.outletX = firstTube.x;
      rig.outletY = firstTube.y - 8;
      rig.targetOffsetY = -8;
    }
    sfx('playGlassClink', 1.0);
  }

  function quickFillAcetyleneLab(rig) {
    if (!rig) return;
    rig.waterLevel = 0.82;
    rig.cac2Left = 1.0;
    rig.naohLevel = 0.48;
    rig.naohWash = true;
    rig.topStopperOpen = false;
    rig.topStopperX = rig.sepX;
    rig.topStopperY = rig.sepY - 77;
    (state.accessories || []).forEach((ac) => {
      if (ac.type === 'glass_funnel' && ac.seatedOnRigUid === rig.uid) {
        ac.seatedOnRigUid = null;
        ac.x = rig.washX + 392;
        ac.y = getFloorY();
      }
    });
    rig.washStopperSeated = true;
    rig.sleeve1Connected = true;
    rig.sleeve2Connected = true;
    // Fill Tube 1 with Br2_aq and Tube 2 with KMnO4_aq (if present)
    const tubes = state.vessels.filter((v) => v.kind === 'tube');
    if (tubes[0]) {
      tubes[0].liquidVol = 46;
      tubes[0].reagents = { Br2_aq: 6 };
      tubes[0].liquidRGBA = [217, 119, 12, 0.76];
      tubes[0].br2ReactProg = 0;
      tubes[0].kmno4ReactProg = 0;
      tubes[0].precipitate = null;
      rig.targetVesselUid = tubes[0].uid;
      rig.outletX = tubes[0].x;
      rig.outletY = tubes[0].y - 8;
      rig.targetOffsetY = -8;
    }
    if (tubes[1]) {
      tubes[1].liquidVol = 46;
      tubes[1].reagents = { KMnO4_aq: 6 };
      tubes[1].liquidRGBA = [147, 42, 216, 0.80];
      tubes[1].br2ReactProg = 0;
      tubes[1].kmno4ReactProg = 0;
      tubes[1].precipitate = null;
    }
    sfx('playLiquidDrop');
  }

  function setAcetyleneValve(rig, mode) {
    if (!rig) return;
    const m = clamp(Number(mode) || 0, 0, 2);
    rig.valveMode = m;
    if (m > 0) rig.dropTimer = m === 2 ? 0.28 : 0.72;
    sfx('playSwitchClick', m > 0);
  }
  function cycleAcetyleneValve(rig) {
    if (!rig) return;
    setAcetyleneValve(rig, (rig.valveMode + 1) % 3);
  }
  function toggleAcetyleneTopStopper(rig) {
    if (!rig) return;
    rig.topStopperOpen = !rig.topStopperOpen;
    if (rig.topStopperOpen) {
      rig.topStopperX = rig.sepX + 34;
      rig.topStopperY = rig.sepY - 82;
    } else {
      rig.topStopperX = rig.sepX;
      rig.topStopperY = rig.sepY - 77;
      // Unseat any glass funnel if user closes the top glass stopper
      (state.accessories || []).forEach((ac) => {
        if (ac.type === 'glass_funnel' && ac.seatedOnRigUid === rig.uid) {
          ac.seatedOnRigUid = null;
          ac.x = rig.sepX + 54;
          ac.y = getFloorY();
        }
      });
    }
    sfx(rig.topStopperOpen ? 'playBottleOpen' : 'playBottleClose');
  }
  function toggleAcetyleneNaOH(rig) {
    if (!rig) return;
    if ((rig.naohLevel || 0) > 0.08) {
      rig.naohLevel = 0;
      rig.naohWash = false;
      rig.washBubbles = [];
    } else {
      rig.naohLevel = 0.48;
      rig.naohWash = true;
    }
    sfx('playSwitchClick', rig.naohWash);
  }
  function refillAcetyleneWater(rig) {
    if (!rig) return;
    rig.waterLevel = 0.82;
    sfx('playLiquidDrop');
  }
  function refillAcetyleneCaC2(rig) {
    if (!rig) return;
    rig.cac2Left = 1.0;
    rig.flaskLiquid = Math.min(rig.flaskLiquid, 0.14);
    rig.milkiness = rig.milkiness * 0.35;
    sfx('playPowderPour');
  }
  function toggleAcetyleneLabels(rig) {
    if (!rig) return;
    rig.showLabels = !rig.showLabels;
    sfx('playSwitchClick', rig.showLabels);
  }

  NS.Engine = {
    CONST: { TUBE_W, TUBE_H, BEAKER_W, BEAKER_H, FULL_DRAW_TUBE_VOL, RACK_SLOTS, RACK_SPACING, RACK_PAD_X, IRON_ARM_LEN, IRON_ARM_MIN, IRON_ARM_MAX, CLAMP_TILT },
    state, getVisibleWorldBounds, getFloorY, getTubeLiquidHeight, getTubeSurfaceY,
    getTubeAngle, getVesselPivot, getVesselMouthPos, getVesselBottomPos, getBottlePourGeom, getBeakerPourGeom,
    getJarInnerHalfWidthAtY, getWireActiveTip, universalPHColor, anthocyaninColor,
    loadExperiment, clearBench, exportSnapshot, spawnItem, stowEntity, step, logReaction,
    moveBottle, releaseBottle, beginBottleBottomLift, liftBottleBottom, releaseBottleBottom,
    moveBottleCap, releaseBottleCap, setPourUIVolume, startBottlePour, cancelBottlePourUI,
    moveSpiritLamp, moveLampCap, releaseLampCap,
    moveMatchbox, moveMatchstick, moveTubeRack, moveWaterBath,
    moveIronStandBody, slideIronStandClamp, adjustIronStandClamp, rotateIronStandClamp,
    moveVessel, tryDockTubeToRackOrBath, beginVesselBottomLift, liftVesselBottom, releaseVesselBottom, toggleTyndallBeam,
    moveWoodenClamp, releaseWoodenClamp, releaseIronClamp,
    moveDropper, squeezeDropper, movePipette, squeezePipette, moveSpatula, moveForceps, moveStirRod,
    moveDeliveryTubeStopper, moveDeliveryTubeOutlet, moveDeliveryTubeBody, releaseDeliveryTube,
    moveGasJar, moveGasJarLid, releaseGasJarLid, flipGasJar, shakeGasJar,
    moveIronWire, movePtWire, moveSplint,
    moveElectrolysisUnit, toggleElectrolysisPower, cycleElectrolysisVoltage,
    toggleElectrolysisDiaphragm, toggleElectrolysisElectrolyte, toggleElectrolysisValve,
    moveLemonCell, toggleLemonCell, cycleLemonPair, toggleCellMode, toggleSaltBridge, toggleCellPolarity, toggleLemonSeries,
    moveEthyleneRig, toggleEthyleneHeater, setEthyleneTargetTemp, setEthyleneGasFlow,
    toggleEthyleneGasFlow, toggleEthyleneNaOH, setEthyleneDestination,
    replenishEthyleneBr2, replenishEthyleneKMnO4, toggleEthyleneNozzle, igniteEthyleneNozzle,
    emergencyStopEthylene, setEthyleneEthanolInit, saveEthyleneSnapshot, clearEthyleneSnapshots,
    moveAcetyleneStand, adjustAcetyleneUpperClamp, adjustAcetyleneLowerClamp,
    moveAcetyleneJackBody, adjustAcetyleneJackHeight,
    moveAcetyleneFlask, moveAcetyleneSepFunnel, moveAcetyleneWashBottle,
    moveAcetyleneWashStopper, moveAcetyleneTopStopper, releaseAcetyleneTopStopper,
    moveAcetyleneSleeve1, moveAcetyleneSleeve2, moveAcetyleneOutlet,
    releaseAcetylenePart, reassembleAcetyleneRig, quickFillAcetyleneLab,
    setAcetyleneValve, cycleAcetyleneValve, toggleAcetyleneTopStopper,
    toggleAcetyleneNaOH, refillAcetyleneWater, refillAcetyleneCaC2, toggleAcetyleneLabels,
    moveDish, moveInstrument, tareScale, recordScaleM1, recordScaleM2,
    moveBurette, cycleBuretteValve, refillBurette, recordBuretteTrial,
    moveSepFunnel, shakeSepFunnel, ventSepFunnel, toggleSepFunnelStopper, toggleSepFunnelValve,
    moveTripod, moveCalorimeter, addLiquidToCalorimeter, addSolidToCalorimeter,
    moveStopwatch, toggleStopwatch, resetStopwatch, lapStopwatch,
    moveButaneLighter, toggleButaneLighter,
    moveUVLamp, toggleUVLamp,
    moveAccessory,
    movePaperStrip, pullStripFromBooklet, applyDropToPaperStrip,
    addLiquidToVessel, addSolidToVessel, getProgressInfo
  };
})(window);
