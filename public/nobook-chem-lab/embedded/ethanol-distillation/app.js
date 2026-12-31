/* ==========================================================================
   Chưng cất ethanol • KHTN Thầy Hoàng (Upgraded Interactive 2.5D Controller v3)
   Upgrades:
   - Chemical bottle (`Ethanol 50°`) pinned at TOP of Warehouse with reliable
     cross-device Pointer-Event drag-into-bench & drag-back-to-warehouse stow
   - Mouth-pivoted bottle pouring: bringing bottle near flask mouth tilts it down
     (-77°) and keeps it tilted; touching bottle bottom (`đáy lọ`) and moving UP
     tips the bottle (-107°) to pour colorless ethanol without EVER snapping upright!
   - Visible high-contrast detached bottle cap on bench (tap/drag to open or close)
   - Realistic nucleation boiling + surface bubble domes & capillary rings
   - Exact 100.00% mathematical volume conservation: flaskVol + recvVol === loadedVol
   ========================================================================== */
(function () {
  'use strict';

  const AudioFX = window.DistillAudio;
  const Renderer = window.DistillRenderer;
  const { WORLD_W, WORLD_H, FLOOR_Y, FLASK_R } = Renderer;
  // Realistic hydrous ethanol distillate drop volume from a glass takeoff tip (~25 drops = 1,00 mL; lower than water's 0,05 mL due to lower surface tension)
  const ETHANOL_DROP_VOL = 0.04;

  // Put Chemical (`Ethanol 50°`) & Boiling Chips (`Đá bọt`) FIRST so students immediately see & drag them!
  const CATALOG = [
    { key: 'bottle', kind: 'chem', name: 'Lọ dung dịch Ethanol 50° (100 mL)', sub: 'Rót 60 mL vào bình cầu · kéo về kho để cất' },
    { key: 'chips', kind: 'chem', name: 'Đá bọt (Điều hòa sôi)', sub: 'Thả vào bình cầu chống sôi giật cục' },
    { key: 'stand1', kind: 'tool', name: 'Giá đỡ & Kẹp bình cầu', sub: 'Trượt khớp ⇅ chỉnh độ cao bình cầu' },
    { key: 'stand2', kind: 'tool', name: 'Giá đỡ & Kẹp sinh hàn', sub: 'Trượt khớp ⇅ đỡ ống sinh hàn' },
    { key: 'labjack', kind: 'tool', name: 'Bàn nâng bếp điện (Lab Jack)', sub: 'Nâng hạ chiều cao bếp điện 16–84 mm' },
    { key: 'hotplate', kind: 'tool', name: 'Bếp điện núm xoay', sub: 'Kéo núm sang phải tăng · sang trái giảm °C' },
    { key: 'flask', kind: 'tool', name: 'Bình cầu có nhánh 250 mL', sub: 'Đưa gần kẹp trái để tự động kẹp' },
    { key: 'stopper', kind: 'tool', name: 'Nút cao su & Nhiệt kế', sub: 'Bầu nhiệt kế đặt đúng ngang nhánh bình cầu' },
    { key: 'condenser', kind: 'tool', name: 'Ống sinh hàn thẳng Liebig (SGK)', sub: 'Nước lạnh vào cổng thấp – ra cổng cao (đổi Graham ở thanh trái)' },
    { key: 'outlet', kind: 'tool', name: 'Ống thủy tinh dẫn dịch cất', sub: 'Đầu ống cắm vào trong lòng bình tam giác' },
    { key: 'erlenmeyer', kind: 'tool', name: 'Bình tam giác hứng 100 mL', sub: 'Hứng dịch cất trong suốt dưới đầu ống dẫn' },
    { key: 'basin', kind: 'tool', name: 'Chậu thủy tinh chứa nước', sub: 'Nguồn nước làm lạnh tuần hoàn' },
    { key: 'pump', kind: 'tool', name: 'Máy bơm nước tuần hoàn', sub: 'Thả chìm vào chậu nước để bơm lạnh' },
    { key: 'hoseLow', kind: 'tool', name: 'Ống nước cấp (Cổng thấp)', sub: 'Ống mềm uốn lượn sau bình tam giác' },
    { key: 'hoseHigh', kind: 'tool', name: 'Ống nước ra (Cổng cao)', sub: 'Ống mềm nhúng chìm trong lòng chậu nước' }
  ];

  const GUIDE_STEPS = [
    { title: 'Kéo lọ Ethanol từ kho ra bàn', desc: 'Kéo thả lọ dung dịch Ethanol 50° (ở đầu kho bên phải) vào khu vực thí nghiệm.', cta: 'Hỗ trợ thao tác tiếp theo →' },
    { title: 'Rút nút bình và mở nắp lọ', desc: 'Kéo nút cao su (kèm nhiệt kế) ra khỏi cổ bình cầu và nhấn/kéo mở nắp lọ Ethanol đặt ra bàn.', cta: 'Hỗ trợ thao tác tiếp theo →' },
    { title: 'Đưa lọ lại gần miệng bình cầu', desc: 'Kéo lọ Ethanol lại gần miệng bình cầu — lọ sẽ nghiêng xuống ở tư thế sẵn sàng rót.', cta: 'Hỗ trợ thao tác tiếp theo →' },
    { title: 'Chạm đáy lọ và nâng lên để rót', desc: 'Chạm vào đáy lọ đang nghiêng và di chuyển lên trên để hỗn hợp chảy vào bình cầu; thả tay ra để ngừng rót.', cta: 'Hỗ trợ rót mẫu chuẩn →' },
    { title: 'Đậy kín nút cổ bình & cất lọ', desc: 'Kéo nút cao su & nhiệt kế đậy kín cổ bình cầu (có thể kéo lọ Ethanol thả lại vào kho bên phải để cất).', cta: 'Hỗ trợ thao tác tiếp theo →' },
    { title: 'Bật máy bơm tuần hoàn', desc: 'Bật công tắc Bơm tuần hoàn (hoặc nhấn vào máy bơm trong chậu) để dòng nước lạnh chảy qua ống sinh hàn.', cta: 'Hỗ trợ thao tác tiếp theo →' },
    { title: 'Xoay núm nhiệt độ & bật bếp điện', desc: 'Chạm núm xoay trên bếp kéo sang phải (~90 °C), kiểm tra bàn nâng Lab Jack rồi bật ⏻ để chưng cất!', cta: 'Bật bếp & quan sát →' }
  ];

  const QUIZ_ITEMS = [
    {
      q: 'Vì sao chưng cất thường tách được ethanol ra khỏi hỗn hợp ethanol – nước?',
      opts: [
        'Vì ethanol có nhiệt độ sôi thấp hơn (78,3 °C) so với nước (100 °C)',
        'Vì ethanol không tan trong nước và tách lớp ngay',
        'Vì nước sôi trước ở 50 °C',
        'Vì cả hai chất đều không bay hơi khi đun nóng'
      ],
      ans: 0
    },
    {
      q: 'Màu sắc thực tế của hơi ethanol và dịch cất thu được ở bình tam giác là gì?',
      opts: [
        'Hơi màu vàng, dịch cất màu xanh lá',
        'Cả hơi ethanol và chất lỏng ngưng tụ đều trong suốt, không màu',
        'Hơi màu tím, dịch cất màu đỏ',
        'Đục như sữa'
      ],
      ans: 1
    },
    {
      q: 'Tại sao nhiệt độ bếp điện nên chỉnh khoảng 85–92 °C thay vì 100 °C ngay từ đầu?',
      opts: [
        'Để nước sôi thật mạnh cuốn theo hơi ethanol',
        'Để ưu tiên hóa hơi ethanol (78,3 °C) và hạn chế hơi nước bay sang quá nhiều',
        'Vì bếp điện không thể nóng hơn 92 °C',
        'Để ethanol đóng băng trong ống xoắn'
      ],
      ans: 1
    },
    {
      q: 'Đầu ống thủy tinh dẫn dịch cất và bình tam giác hứng cần bố trí như thế nào?',
      opts: [
        'Đầu ống dẫn nằm bên trong cổ bình tam giác hở miệng (không nút kín)',
        'Nút thật kín miệng bình tam giác để tăng áp suất',
        'Đặt đầu ống dẫn bên ngoài cách xa bình tam giác',
        'Nhúng đầu ống dẫn dịch cất vào chậu nước làm lạnh'
      ],
      ans: 0
    },
    {
      q: 'Tại sao phải cho thêm vài viên đá bọt vào bình cầu chưng cất trước khi đun nóng?',
      opts: [
        'Để làm tăng nhiệt độ sôi của ethanol lên 100 °C',
        'Để điều hòa quá trình sôi, tạo tâm tạo bọt mịn tránh sôi giật cục (bumping)',
        'Để hút toàn bộ nước có trong hỗn hợp',
        'Để đổi màu dung dịch sang xanh lam dễ quan sát'
      ],
      ans: 1
    }
  ];

  function round2(v) { return Math.round(Number(v || 0) * 100) / 100; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function createAssembledItems() {
    return {
      stand1: { onBench: true, x: 238, y: FLOOR_Y, clampY: 154 },
      stand2: { onBench: true, x: 416, y: FLOOR_Y, clampY: 231 },
      labjack: { onBench: true, x: 172, y: FLOOR_Y, liftH: 72 },
      hotplate: { onBench: true, x: 172, y: FLOOR_Y - 72, onJack: true },
      flask: { onBench: true, x: 172, y: 222, clamped: true },
      stopper: { onBench: true, x: 172, y: 118, inserted: true },
      condenser: { onBench: true, x: 351, y: 219, clamped: true, joinedFlask: true },
      outlet: { onBench: true, x: 474, y: 288, joinedCondenser: true },
      erlenmeyer: { onBench: true, x: 490, y: FLOOR_Y },
      basin: { onBench: true, x: 656, y: FLOOR_Y },
      pump: { onBench: true, x: 636, y: FLOOR_Y - 24, inBasin: true },
      hoseLow: { onBench: true, x: 545, y: 332, attached: true },
      hoseHigh: { onBench: true, x: 485, y: 170, attached: true },
      chips: { onBench: false, x: 106, y: FLOOR_Y - 12, inFlask: false },
      bottle: { onBench: false, x: 62, y: FLOOR_Y - 36, open: false, atFlask: false, tiltExtra: 0, capX: 98, capY: FLOOR_Y - 5 }
    };
  }

  function createEmptyPracticeItems() {
    const it = createAssembledItems();
    Object.keys(it).forEach((k) => {
      it[k].onBench = false;
      if ('clamped' in it[k]) it[k].clamped = false;
      if ('inserted' in it[k]) it[k].inserted = false;
      if ('joinedFlask' in it[k]) it[k].joinedFlask = false;
      if ('joinedCondenser' in it[k]) it[k].joinedCondenser = false;
      if ('inBasin' in it[k]) it[k].inBasin = false;
      if ('inFlask' in it[k]) it[k].inFlask = false;
      if ('attached' in it[k]) it[k].attached = false;
      if ('open' in it[k]) it[k].open = false;
      if ('atFlask' in it[k]) it[k].atFlask = false;
      if ('onJack' in it[k]) it[k].onJack = false;
      if ('tiltExtra' in it[k]) it[k].tiltExtra = 0;
    });
    return it;
  }

  const state = {
    mode: 'guide',
    theme: 'dark',
    condenserType: 'liebig', // 'liebig' (SGK Hình 11.2) | 'graham'
    parentNotifiedDone: false,
    audioOn: true,
    paused: false,
    speed: 2,
    zoom: 1,
    panX: 0,
    panY: 0,
    modelTime: 0,
    initialEthanolPct: 50,
    targetTemp: 90,
    plateTemp: 25.0,
    liquidTemp: 25.0,
    vaporTemp: 25.0,
    heaterOn: false,
    pumpOn: false,
    pouring: false,
    pourAccum: 0,
    bottleVol: 100.0,
    loadedVol: 0.0,
    flaskVol: 0.0,
    recvVol: 0.0,
    dropsCount: 0,
    dropPhase: 'idle',
    dropGrow: 0,
    dropFallY: 0,
    fallingDrops: [],
    impactTimer: 0,
    batchDone: false,
    insetOpen: false,
    invFilter: 'all',
    invSearch: '',
    vaporIntensity: 0,
    condenserVaporLevel: 0,
    waterInCondenser: 0,
    pumpRunningEffective: false,
    pumpAngle: 0,
    waterFlowPhase: 0,
    flaskBubbles: [],
    flaskSurfacePops: [],
    flaskVaporPlumes: [],
    sideArmWisps: [],
    coilPackets: [],
    ripples: [],
    tempHistory: [{ t: 0, v: 25 }],
    lastChartSample: 0,
    hoverKind: null,
    draggingKind: null,
    items: createAssembledItems(),
    undoStack: [],
    quizAnswers: {},
    _view: null
  };

  // Enforce exact mathematical conservation: flaskVol + recvVol === loadedVol
  function enforceConservation() {
    state.loadedVol = round2(clamp(state.loadedVol, 0, 100));
    state.bottleVol = round2(clamp(100 - state.loadedVol, 0, 100));
    state.recvVol = round2(clamp(state.recvVol, 0, state.loadedVol));
    state.flaskVol = round2(state.loadedVol - state.recvVol);
  }

  // -------------------- DOM CACHE --------------------

  const $ = (id) => document.getElementById(id);
  const dom = {};

  function cacheDom() {
    [
      'modePills', 'btnUndo', 'btnAudio', 'btnReset', 'btnFullscreen', 'stageBar', 'mainGrid',
      'leftPanel', 'rightPanel', 'btnCollapseLeft', 'btnCollapseRight',
      'btnFsControls', 'btnFsInventory', 'btnFsReset', 'btnBenchFullscreen',
      'guideKicker', 'guideTitle', 'guideDesc', 'btnStepAssist',
      'sliderEthanol', 'lblEthanolPct', 'lblTargetTemp', 'tempDial', 'dialKnob',
      'btnTempMinus', 'inputTargetTemp', 'btnTempPlus', 'lblPlateTemp',
      'sliderJack', 'lblJackHeight',
      'pumpDot', 'btnPumpToggle', 'btnHeaterToggle', 'btnPlayPause', 'btnStopNow', 'selectSpeed',
      'btnActFlaskCap', 'btnActBottleCap', 'btnActMoveBottle', 'btnActPour', 'btnActBoilingChips', 'btnActCondenserType', 'btnActAutoSetup',
      'checkCount', 'setupChecklist', 'benchDot', 'benchStatusText', 'lblModelClock',
      'canvasWrap', 'benchCanvas', 'insetBox', 'btnToggleInset', 'insetArrow', 'insetBody',
      'insetCanvas', 'insetPhaseLbl', 'insetStatsLbl', 'btnZoomOut', 'lblZoom', 'btnZoomIn', 'btnZoomReset',
      'lblFlaskVol', 'barFlaskVol', 'lblFlaskDrop', 'lblRecvVol', 'barRecvVol', 'lblRecvGain', 'lblConservationEq',
      'closeupCanvas', 'dropStatusHeading', 'pillPhase1', 'pillPhase2', 'pillPhase3',
      'lblVaporTemp', 'lblDistillVol', 'lblDistillPurity',
      'procEvap', 'procCond', 'procDrop', 'procCool', 'liveNarrative',
      'chartCanvas', 'btnOpenQuiz', 'invSearch', 'invTabs', 'invList',
      'stowOverlay', 'dragGhost', 'quizModal', 'btnCloseQuiz', 'quizBody'
    ].forEach((id) => { dom[id] = $(id); });
  }

  function fmt(v, d) { return Number(v || 0).toFixed(d !== undefined ? d : 2).replace('.', ','); }
  function fmtClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
  function cloneItems(it) { return JSON.parse(JSON.stringify(it)); }

  function screenToWorld(clientX, clientY) {
    const rect = dom.benchCanvas.getBoundingClientRect();
    const v = state._view || { baseScale: 1, scale: 1, ox: 0, oy: 0 };
    return {
      x: (clientX - rect.left - v.ox) / v.scale,
      y: (clientY - rect.top - v.oy) / v.scale
    };
  }

  // -------------------- CHECKLIST & ASSEMBLY VALIDATION --------------------

  function isFlaskHeatedGeometry(g) {
    const it = state.items;
    if (!it.flask.onBench || !it.hotplate.onBench) return false;
    const dx = Math.abs(g.fx - g.hpX);
    const gap = g.hpTopY - (g.fy + FLASK_R);
    return dx < 48 && gap >= -20 && gap <= 34;
  }

  function isOutletInsideErlenmeyer(g) {
    const it = state.items;
    if (!it.outlet.onBench || !it.erlenmeyer.onBench) return false;
    return Math.abs(g.outTip.x - it.erlenmeyer.x) <= 32 &&
      g.outTip.y >= g.erlTopY - 12 &&
      g.outTip.y <= g.erlBotY - 8;
  }

  function getAssemblyChecks() {
    const it = state.items;
    const g = Renderer.getGeometry(state);
    const flaskOverStove = isFlaskHeatedGeometry(g);
    const tipInsideRecv = isOutletInsideErlenmeyer(g);
    return [
      { ok: it.flask.onBench && it.condenser.onBench && it.condenser.joinedFlask, label: 'Nhánh bình cầu → khớp nhám sinh hàn' },
      { ok: it.condenser.onBench && it.outlet.onBench && it.outlet.joinedCondenser, label: 'Sinh hàn → ống thủy tinh dẫn dịch cất' },
      { ok: tipInsideRecv, label: 'Đầu ống dẫn nằm trong cổ bình tam giác' },
      { ok: it.hoseLow.onBench && it.hoseLow.attached && it.pump.onBench && it.condenser.onBench, label: 'Ống nước cấp nối Máy bơm → Cổng thấp' },
      { ok: it.hoseHigh.onBench && it.hoseHigh.attached && it.condenser.onBench && it.basin.onBench, label: 'Ống nước ra từ Cổng cao → nhúng lòng chậu' },
      { ok: it.stand1.onBench && it.flask.clamped && it.stand2.onBench && it.condenser.clamped, label: 'Hai giá đỡ & kẹp giữ bình cầu, sinh hàn' },
      { ok: it.stopper.onBench && it.stopper.inserted && it.flask.onBench, label: 'Nút cao su & nhiệt kế đậy kín cổ bình' },
      { ok: it.basin.onBench && it.pump.onBench && it.pump.inBasin, label: 'Máy bơm đặt chìm trong chậu nước' },
      { ok: flaskOverStove, label: 'Bếp điện (trên bàn nâng) áp dưới đáy bình cầu' },
      { ok: !!(it.chips && it.chips.inFlask), label: 'Đá bọt đã thả vào đáy bình cầu (chống sôi giật)' }
    ];
  }

  function getTargetDistillate() {
    return round2(state.loadedVol * (state.initialEthanolPct / 100));
  }
  function getDistillatePurity() {
    if (state.recvVol <= 0.001) return null;
    const target = Math.max(0.1, getTargetDistillate());
    const frac = clamp(state.recvVol / target, 0, 1);
    // Raoult VLE curve approximation for Ethanol-Water (capped at 95.6% azeotrope)
    const xFeed = clamp(state.initialEthanolPct / 100, 0.05, 0.85);
    const early = clamp((xFeed * 2.55) / (1 + xFeed * 1.65) * 100, 52, 92.5);
    const late = clamp(early - 14.5, 42, 82);
    return early - (early - late) * frac;
  }

  function notifyParentGoalOnce() {
    if (state.parentNotifiedDone) return;
    if (!(window.parent && window.parent !== window)) return;
    state.parentNotifiedDone = true;
    const pur = getDistillatePurity();
    try {
      window.parent.postMessage({
        source: 'chemlab_embedded',
        experimentId: 'h11_b11_distillation',
        goalId: 'ethanol_distill',
        status: 'done',
        logText: `Chưng cất thành công dịch ethanol trong suốt (${fmt(state.recvVol, 1)} mL, ~${pur ? pur.toFixed(1) : '75,0'}% C₂H₅OH) bằng ống sinh hàn ${state.condenserType === 'graham' ? 'Graham' : 'thẳng Liebig'} ở ~78,3 °C.`,
        timestamp: Date.now()
      }, '*');
    } catch (_) {}
  }

  // -------------------- UNDO & MODE RESET --------------------

  function pushUndo() {
    state.undoStack.push({
      items: cloneItems(state.items),
      pumpOn: state.pumpOn,
      heaterOn: state.heaterOn,
      targetTemp: state.targetTemp,
      bottleVol: state.bottleVol,
      loadedVol: state.loadedVol,
      flaskVol: state.flaskVol,
      recvVol: state.recvVol,
      dropsCount: state.dropsCount
    });
    if (state.undoStack.length > 25) state.undoStack.shift();
  }

  function undo() {
    const prev = state.undoStack.pop();
    if (!prev) return;
    state.items = prev.items;
    state.pumpOn = prev.pumpOn;
    state.heaterOn = prev.heaterOn;
    state.targetTemp = prev.targetTemp;
    state.bottleVol = prev.bottleVol;
    state.loadedVol = prev.loadedVol;
    state.flaskVol = prev.flaskVol;
    state.recvVol = prev.recvVol;
    state.dropsCount = prev.dropsCount;
    enforceConservation();
    state.pouring = false;
    state.fallingDrops = [];
    state.dropGrow = 0;
    state.dropPhase = 'idle';
    state.batchDone = false;
    AudioFX.click(false);
    syncAllUI();
  }

  function resetAll(keepMode) {
    const m = keepMode ? state.mode : 'guide';
    state.mode = m;
    state.paused = false;
    state.zoom = 1;
    state.panX = 0;
    state.panY = 0;
    state.modelTime = 0;
    state.plateTemp = 25.0;
    state.liquidTemp = 25.0;
    state.vaporTemp = 25.0;
    state.heaterOn = false;
    state.pumpOn = false;
    state.pouring = false;
    state.pourAccum = 0;
    state.bottleVol = 100.0;
    state.loadedVol = 0.0;
    state.flaskVol = 0.0;
    state.recvVol = 0.0;
    state.dropsCount = 0;
    state.dropPhase = 'idle';
    state.dropGrow = 0;
    state.dropFallY = 0;
    state.fallingDrops = [];
    state.impactTimer = 0;
    state.batchDone = false;
    state.parentNotifiedDone = false;
    state.vaporIntensity = 0;
    state.condenserVaporLevel = 0;
    state.waterInCondenser = 0;
    state.flaskBubbles = [];
    state.flaskSurfacePops = [];
    state.flaskVaporPlumes = [];
    state.sideArmWisps = [];
    state.coilPackets = [];
    state.ripples = [];
    state.tempHistory = [{ t: 0, v: 25 }];
    state.lastChartSample = 0;
    state.undoStack = [];
    AudioFX.setSimmerIntensity(0);

    if (m === 'practice') {
      state.items = createEmptyPracticeItems();
    } else if (m === 'explore') {
      state.items = createAssembledItems();
      state.loadedVol = 60.0;
      state.items.chips.onBench = true;
      state.items.chips.inFlask = true;
      enforceConservation();
      state.pumpOn = true;
      state.waterInCondenser = 1;
    } else {
      state.items = createAssembledItems();
    }
    syncAllUI();
  }

  // -------------------- LAB JACK, BOTTLE CAP & TEMPERATURE SETTERS --------------------

  let lastJackTick = 72;
  function setLabJackHeight(val, playTick) {
    const it = state.items;
    if (!it.labjack) return;
    const next = clamp(Math.round(Number(val) || 72), 16, 86);
    it.labjack.liftH = next;
    if (it.hotplate.onJack && it.labjack.onBench) {
      it.hotplate.y = it.labjack.y - next;
    }
    if (playTick && Math.abs(next - lastJackTick) >= 3) {
      lastJackTick = next;
      AudioFX.knobTick(45 + next * 0.6);
    }
    if (dom.sliderJack) dom.sliderJack.value = String(next);
    if (dom.lblJackHeight) dom.lblJackHeight.textContent = `${next} mm`;
  }

  function openBottleCap(customX, customY) {
    const b = state.items.bottle;
    b.open = true;
    b.capX = customX !== undefined ? clamp(customX, 26, WORLD_W - 26) : clamp((b.atFlask ? 96 : b.x + 36), 28, WORLD_W - 34);
    b.capY = customY !== undefined ? clamp(customY, 48, FLOOR_Y - 4) : (FLOOR_Y - 5);
  }

  let lastKnobTickTemp = 90;
  function setTargetTemp(v, playTick) {
    const next = clamp(Math.round(Number(v) || 90), 25, 100);
    if (playTick && Math.abs(next - lastKnobTickTemp) >= 2) {
      lastKnobTickTemp = next;
      AudioFX.knobTick(next);
    }
    state.targetTemp = next;
    syncDialVisual();
  }

  function syncDialVisual() {
    const ratio = (state.targetTemp - 25) / 75;
    const angle = -215 + ratio * 250;
    if (dom.dialKnob) dom.dialKnob.style.transform = `rotate(${angle}deg)`;
    if (dom.lblTargetTemp) dom.lblTargetTemp.textContent = `${Math.round(state.targetTemp)} °C`;
    if (dom.inputTargetTemp && document.activeElement !== dom.inputTargetTemp) {
      dom.inputTargetTemp.value = String(Math.round(state.targetTemp));
    }
    if (dom.tempDial) dom.tempDial.setAttribute('aria-valuenow', String(Math.round(state.targetTemp)));
  }

  // -------------------- SMART MAGNETIC AUTO-SNAPPING --------------------

  function tryAutoSnap(key) {
    const it = state.items;
    let snapped = false;
    let g = Renderer.getGeometry(state);

    if (['stand1', 'stand2', 'labjack', 'erlenmeyer', 'basin'].includes(key) && it[key] && it[key].onBench) {
      if (Math.abs(it[key].y - FLOOR_Y) <= 18) {
        it[key].y = FLOOR_Y;
      }
    }

    if (key === 'flask' && it.flask.onBench) {
      if (it.stand1.onBench && Math.hypot(it.flask.x - g.s1JawX, it.flask.y - (g.s1JawY + 68)) < 64) {
        it.flask.clamped = true;
        it.flask.x = g.s1JawX;
        it.flask.y = g.s1JawY + 68;
        snapped = true;
      }
      g = Renderer.getGeometry(state);
      if (it.condenser.onBench && Math.hypot(g.flaskSideTip.x - g.condInlet.x, g.flaskSideTip.y - g.condInlet.y) < 52) {
        it.condenser.joinedFlask = true;
        if (it.stand2.onBench && it.condenser.clamped) {
          g = Renderer.getGeometry(state);
          it.stand2.clampY = clamp(FLOOR_Y - (g.s2BotY - (g.cy + 30 * g.sinA)), 140, 292);
        }
        snapped = true;
      }
    }

    if (key === 'condenser' && it.condenser.onBench) {
      if (it.flask.onBench) {
        const predInX = it.condenser.x - Math.cos(0.405) * 120;
        const predInY = it.condenser.y - Math.sin(0.405) * 120;
        if (Math.hypot(predInX - g.flaskSideTip.x, predInY - g.flaskSideTip.y) < 62) {
          it.condenser.joinedFlask = true;
          g = Renderer.getGeometry(state);
          if (it.stand2.onBench && Math.abs(it.stand2.x - (g.cx + 30 * g.cosA + 38)) < 92) {
            it.stand2.x = Math.round(g.cx + 30 * g.cosA + 38);
            it.stand2.clampY = clamp(FLOOR_Y - (g.s2BotY - (g.cy + 30 * g.sinA)), 140, 292);
            it.condenser.clamped = true;
          }
          snapped = true;
        }
      }
      if (!it.condenser.joinedFlask && it.stand2.onBench && Math.hypot(it.condenser.x - (g.s2JawX - 30 * g.cosA), it.condenser.y - (g.s2JawY - 30 * g.sinA)) < 68) {
        it.condenser.clamped = true;
        it.condenser.x = g.s2JawX - 30 * g.cosA;
        it.condenser.y = g.s2JawY - 30 * g.sinA;
        g = Renderer.getGeometry(state);
        if (it.flask.onBench && Math.hypot(g.condInlet.x - g.flaskSideTip.x, g.condInlet.y - g.flaskSideTip.y) < 52) {
          it.condenser.joinedFlask = true;
        }
        snapped = true;
      }
      g = Renderer.getGeometry(state);
      if (it.outlet.onBench && Math.hypot((it.outlet.x - 17) - g.condOutlet.x, (it.outlet.y - 24) - g.condOutlet.y) < 58) {
        it.outlet.joinedCondenser = true;
        snapped = true;
      }
    }

    if (key === 'stand1' && it.stand1.onBench && it.flask.onBench && !it.flask.clamped) {
      g = Renderer.getGeometry(state);
      if (Math.hypot(it.flask.x - g.s1JawX, it.flask.y - (g.s1JawY + 68)) < 58) {
        it.flask.clamped = true;
        snapped = true;
      }
    }

    if (key === 'stand2' && it.stand2.onBench && it.condenser.onBench && !it.condenser.clamped) {
      g = Renderer.getGeometry(state);
      const targetJawX = g.cx + 30 * g.cosA, targetJawY = g.cy + 30 * g.sinA;
      if (Math.hypot(targetJawX - g.s2JawX, targetJawY - g.s2JawY) < 68) {
        it.stand2.x = Math.round(targetJawX + 38);
        it.stand2.clampY = clamp(FLOOR_Y - (g.s2BotY - targetJawY), 140, 292);
        it.condenser.clamped = true;
        snapped = true;
      }
    }

    if (key === 'outlet' && it.outlet.onBench && it.condenser.onBench) {
      g = Renderer.getGeometry(state);
      if (Math.hypot((it.outlet.x - 17) - g.condOutlet.x, (it.outlet.y - 24) - g.condOutlet.y) < 64) {
        it.outlet.joinedCondenser = true;
        snapped = true;
      }
    }

    if (key === 'stopper' && it.stopper.onBench && it.flask.onBench) {
      g = Renderer.getGeometry(state);
      if (Math.hypot(it.stopper.x - g.flaskMouth.x, it.stopper.y - g.flaskMouth.y) < 56) {
        it.stopper.inserted = true;
        snapped = true;
      }
    }

    if (key === 'pump' && it.pump.onBench && it.basin.onBench) {
      g = Renderer.getGeometry(state);
      if (Math.abs(it.pump.x - it.basin.x) < 78 && Math.abs(it.pump.y - (g.basinBotY - 28)) < 76) {
        it.pump.inBasin = true;
        snapped = true;
      }
    }

    if (key === 'basin' && it.basin.onBench && it.pump.onBench && !it.pump.inBasin) {
      g = Renderer.getGeometry(state);
      if (Math.abs(it.pump.x - it.basin.x) < 78 && Math.abs(it.pump.y - (g.basinBotY - 28)) < 76) {
        it.pump.inBasin = true;
        snapped = true;
      }
    }

    if (key === 'hoseLow' && it.hoseLow.onBench && it.condenser.onBench && it.pump.onBench) {
      g = Renderer.getGeometry(state);
      if (Math.hypot(it.hoseLow.x - g.portLow.tipX, it.hoseLow.y - g.portLow.tipY) < 92 ||
          Math.hypot(it.hoseLow.x - g.pumpBarb.x, it.hoseLow.y - g.pumpBarb.y) < 92 ||
          Math.hypot(it.hoseLow.x - (g.pumpBarb.x + g.portLow.tipX) * 0.5, it.hoseLow.y - (g.pumpBarb.y + g.portLow.tipY) * 0.5) < 75) {
        it.hoseLow.attached = true;
        snapped = true;
      }
    }

    if (key === 'hoseHigh' && it.hoseHigh.onBench && it.condenser.onBench && it.basin.onBench) {
      g = Renderer.getGeometry(state);
      if (Math.hypot(it.hoseHigh.x - g.portHigh.tipX, it.hoseHigh.y - g.portHigh.tipY) < 92 ||
          Math.hypot(it.hoseHigh.x - g.basinReturn.x, it.hoseHigh.y - g.basinReturn.y) < 96 ||
          Math.hypot(it.hoseHigh.x - g.basinReturn.rimX, it.hoseHigh.y - g.basinReturn.rimY) < 84) {
        it.hoseHigh.attached = true;
        snapped = true;
      }
    }

    if (key === 'erlenmeyer' && it.erlenmeyer.onBench && it.outlet.onBench) {
      g = Renderer.getGeometry(state);
      if (Math.abs(it.erlenmeyer.x - g.outTip.x) < 38 && Math.abs(g.erlTopY - (g.outTip.y - 28)) < 58) {
        it.erlenmeyer.x = Math.round(g.outTip.x);
        snapped = true;
      }
    }

    if (key === 'labjack' && it.labjack.onBench) {
      g = Renderer.getGeometry(state);
      if (it.flask.onBench && Math.abs(it.labjack.x - g.fx) < 42 && Math.abs(it.labjack.y - FLOOR_Y) < 28) {
        it.labjack.x = g.fx;
        snapped = true;
      }
      g = Renderer.getGeometry(state);
      if (it.hotplate.onBench && !it.hotplate.onJack &&
          Math.abs(it.hotplate.x - it.labjack.x) < 58 &&
          Math.abs(it.hotplate.y - g.ljTopY) < 42) {
        it.hotplate.onJack = true;
        it.hotplate.x = it.labjack.x;
        it.hotplate.y = g.ljTopY;
        snapped = true;
      }
    }

    if (key === 'hotplate' && it.hotplate.onBench) {
      g = Renderer.getGeometry(state);
      if (it.labjack && it.labjack.onBench &&
          Math.abs(it.hotplate.x - it.labjack.x) < 62 &&
          Math.abs(it.hotplate.y - g.ljTopY) < 48) {
        it.hotplate.onJack = true;
        it.hotplate.x = it.labjack.x;
        it.hotplate.y = g.ljTopY;
        snapped = true;
      } else {
        if (Math.abs(it.hotplate.y - FLOOR_Y) <= 18) it.hotplate.y = FLOOR_Y;
        if (it.flask.onBench && Math.abs(it.hotplate.x - g.fx) < 42 && Math.abs(it.hotplate.y - FLOOR_Y) <= 20) {
          it.hotplate.x = g.fx;
          snapped = true;
        }
      }
    }

    // Dropping Boiling Chips (Đá bọt) into open distillation flask!
    if (key === 'chips' && it.chips && it.chips.onBench && it.flask.onBench) {
      g = Renderer.getGeometry(state);
      if (!it.stopper.inserted && (Math.hypot(it.chips.x - g.flaskMouth.x, it.chips.y - g.flaskMouth.y) < 62 || Math.hypot(it.chips.x - g.fx, it.chips.y - g.fy) < 68)) {
        it.chips.inFlask = true;
        snapped = true;
      } else if (Math.abs(it.chips.y - (FLOOR_Y - 12)) <= 20) {
        it.chips.y = FLOOR_Y - 12;
      }
    }

    // Bringing Ethanol bottle near flask mouth tilts it down into pouring position!
    if (key === 'bottle' && it.bottle.onBench && it.flask.onBench) {
      g = Renderer.getGeometry(state);
      if (Math.hypot(it.bottle.x - (g.flaskMouth.x + 28), it.bottle.y - g.flaskMouth.y) < 82 ||
          Math.hypot(it.bottle.x - g.flaskMouth.x, it.bottle.y - g.flaskMouth.y) < 84) {
        it.bottle.atFlask = true;
        it.bottle.tiltExtra = 0;
        snapped = true;
      } else if (Math.abs(it.bottle.y - (FLOOR_Y - 36)) <= 18) {
        it.bottle.y = FLOOR_Y - 36;
      }
    }

    if (snapped) AudioFX.snapJoint();
    return snapped;
  }

  function spawnOrPlaceFromWarehouse(key, wx, wy) {
    pushUndo();
    const defaults = createAssembledItems();
    const item = state.items[key];
    if (!item) return;
    item.onBench = true;
    if ('onJack' in item) item.onJack = false;
    if ('atFlask' in item) { item.atFlask = false; item.tiltExtra = 0; }

    if (wx !== undefined && wy !== undefined) {
      item.x = clamp(wx, 42, WORLD_W - 42);
      if (['stand1', 'stand2', 'labjack', 'hotplate', 'erlenmeyer', 'basin'].includes(key)) {
        item.y = wy >= FLOOR_Y - 36 ? FLOOR_Y : clamp(wy + 20, 90, FLOOR_Y);
      } else if (key === 'bottle') {
        item.y = wy >= FLOOR_Y - 56 ? (FLOOR_Y - 36) : clamp(wy, 62, FLOOR_Y - 36);
        item.capX = clamp(item.x + 42, 34, WORLD_W - 34);
        item.capY = FLOOR_Y - 5;
      } else {
        item.y = clamp(wy, 62, FLOOR_Y - 16);
      }
    } else {
      item.x = defaults[key].x;
      item.y = defaults[key].y;
      if (key === 'bottle') {
        item.capX = 126;
        item.capY = FLOOR_Y - 5;
      }
      if (key === 'hotplate' && state.items.labjack && state.items.labjack.onBench) {
        item.x = state.items.labjack.x;
        item.y = state.items.labjack.y - state.items.labjack.liftH;
        item.onJack = true;
      }
    }
    if (!tryAutoSnap(key)) AudioFX.clink(1180);
    syncAllUI();
  }

  function stowToWarehouse(key) {
    const it = state.items;
    if (!it[key] || !it[key].onBench) return;
    pushUndo();
    it[key].onBench = false;
    if (key === 'stand1') it.flask.clamped = false;
    if (key === 'stand2') it.condenser.clamped = false;
    if (key === 'labjack' && it.hotplate.onJack) {
      it.hotplate.onJack = false;
      it.hotplate.y = FLOOR_Y;
    }
    if (key === 'flask') { it.flask.clamped = false; it.stopper.inserted = false; it.condenser.joinedFlask = false; it.bottle.atFlask = false; it.bottle.tiltExtra = 0; }
    if (key === 'condenser') { it.condenser.clamped = false; it.condenser.joinedFlask = false; it.outlet.joinedCondenser = false; it.hoseLow.attached = false; it.hoseHigh.attached = false; }
    if (key === 'outlet') it.outlet.joinedCondenser = false;
    if (key === 'stopper') it.stopper.inserted = false;
    if (key === 'basin') { it.pump.inBasin = false; it.hoseHigh.attached = false; }
    if (key === 'pump') { it.pump.inBasin = false; it.hoseLow.attached = false; state.pumpOn = false; }
    if (key === 'hoseLow') it.hoseLow.attached = false;
    if (key === 'hoseHigh') it.hoseHigh.attached = false;
    if (key === 'hotplate') { it.hotplate.onJack = false; state.heaterOn = false; }
    if (key === 'bottle') { it.bottle.atFlask = false; it.bottle.tiltExtra = 0; it.bottle.open = false; state.pouring = false; }
    if (key === 'chips' && it.chips) { it.chips.inFlask = false; }
    AudioFX.clink(860);
    syncAllUI();
  }

  // -------------------- STEP GUIDE LOGIC --------------------

  function getCurrentStepIndex() {
    const it = state.items;
    if (state.loadedVol < 8) {
      if (!it.bottle.onBench) return 0;
      if (it.stopper.inserted || !it.bottle.open) return 1;
      if (!it.bottle.atFlask) return 2;
      return 3;
    }
    if (!it.stopper.inserted) return 4;
    if (!state.pumpOn) return 5;
    return 6;
  }

  function performStepAssist() {
    pushUndo();
    const checks = getAssemblyChecks();
    const allAssembled = checks.filter((_, idx) => idx !== 6).every((c) => c.ok);
    if (!allAssembled) {
      const bottleState = Object.assign({}, state.items.bottle);
      state.items = createAssembledItems();
      state.items.bottle = bottleState;
      if (state.loadedVol > 0 && !bottleState.atFlask) state.items.stopper.inserted = true;
      AudioFX.snapJoint();
      syncAllUI();
      return;
    }

    const idx = getCurrentStepIndex();
    const it = state.items;
    if (idx === 0) {
      it.bottle.onBench = true; it.bottle.x = 82; it.bottle.y = FLOOR_Y - 36;
      AudioFX.clink(1150);
    } else if (idx === 1) {
      it.stopper.inserted = false; it.stopper.x = 84; it.stopper.y = 220;
      openBottleCap();
      AudioFX.clink(1480);
    } else if (idx === 2) {
      it.bottle.atFlask = true;
      it.bottle.tiltExtra = 0;
      AudioFX.snapJoint();
    } else if (idx === 3) {
      const pourAmt = round2(Math.min(state.bottleVol, Math.max(0, 60.0 - state.loadedVol)));
      state.loadedVol = round2(state.loadedVol + pourAmt);
      if (it.chips) { it.chips.onBench = true; it.chips.inFlask = true; }
      enforceConservation();
      AudioFX.pourBlip();
    } else if (idx === 4) {
      it.stopper.inserted = true;
      it.bottle.atFlask = false; it.bottle.tiltExtra = 0; it.bottle.open = false; it.bottle.onBench = false;
      AudioFX.snapJoint();
    } else if (idx === 5) {
      state.pumpOn = true;
      AudioFX.click(true);
    } else {
      if (!state.heaterOn) {
        state.heaterOn = true; state.paused = false; state.insetOpen = true;
        AudioFX.click(true);
      } else {
        state.speed = 10;
        if (dom.selectSpeed) dom.selectSpeed.value = '10';
        state.paused = false;
        AudioFX.click(true);
      }
    }
    syncAllUI();
  }

  // -------------------- CANVAS HIT-TESTING --------------------

  function distToPolyline(wx, wy, pts) {
    let best = Infinity;
    for (let i = 0; i < pts.length; i++) {
      const d = Math.hypot(wx - pts[i].x, wy - pts[i].y);
      if (d < best) best = d;
    }
    return best;
  }

  function hitTestBench(wx, wy) {
    const it = state.items;
    const g = Renderer.getGeometry(state);

    // 1. Stove rotary knob & stove power switch
    if (it.hotplate.onBench) {
      if (Math.hypot(wx - g.hpKnob.x, wy - g.hpKnob.y) <= 22) return { kind: 'stove_knob' };
      if (Math.hypot(wx - g.hpSwitch.x, wy - g.hpSwitch.y) <= 18) return { kind: 'stove_switch' };
    }

    // 2. Lab Jack rotary height handwheel (⇅)
    if (it.labjack && it.labjack.onBench) {
      if (Math.hypot(wx - (g.ljKnob.x + 3), wy - g.ljKnob.y) <= 22) return { kind: 'labjack_knob' };
    }

    // 3. Height-adjustable clamp bossheads (⇅)
    if (it.stand1.onBench && Math.hypot(wx - it.stand1.x, wy - g.s1JawY) <= 22) return { kind: 'clamp1' };
    if (it.stand2.onBench && Math.hypot(wx - it.stand2.x, wy - g.s2JawY) <= 22) return { kind: 'clamp2' };

    // 4. Chemical Bottle & High-Contrast Bottle Cap (both attached & detached on bench!)
    if (it.bottle.onBench) {
      if (it.bottle.open && Math.hypot(wx - g.capX, wy - g.capY) <= 18) {
        return { kind: 'bottle_cap_loose' };
      }
      if (it.bottle.atFlask && it.flask.onBench) {
        if (!it.bottle.open && Math.hypot(wx - g.bottlePivot.x, wy - g.bottlePivot.y) <= 18) {
          return { kind: 'bottle_cap' };
        }
        if (Math.hypot(wx - g.bottleTiltedBottom.x, wy - g.bottleTiltedBottom.y) <= 32 ||
            Math.hypot(wx - g.bottleTiltedCenter.x, wy - g.bottleTiltedCenter.y) <= 36) {
          return {
            kind: 'bottle_tilted',
            atBottom: Math.hypot(wx - g.bottleTiltedBottom.x, wy - g.bottleTiltedBottom.y) <= 34
          };
        }
      } else {
        if (!it.bottle.open && Math.hypot(wx - it.bottle.x, wy - (it.bottle.y - 37.5)) <= 18) {
          return { kind: 'bottle_cap' };
        }
        if (Math.abs(wx - it.bottle.x) <= 28 && wy >= it.bottle.y - 40 && wy <= it.bottle.y + 40) {
          return { kind: 'bottle' };
        }
      }
    }

    // 4b. Boiling Chips dish on bench
    if (it.chips && it.chips.onBench && !it.chips.inFlask) {
      if (Math.hypot(wx - it.chips.x, wy - it.chips.y) <= 24) return { kind: 'chips' };
    }

    // 5. Stopper & Thermometer
    if (it.stopper.onBench) {
      const sx = (it.stopper.inserted && it.flask.onBench) ? g.flaskMouth.x : it.stopper.x;
      const sy = (it.stopper.inserted && it.flask.onBench) ? g.flaskMouth.y : it.stopper.y;
      if (Math.abs(wx - sx) <= 20 && wy >= sy - 92 && wy <= sy + 22) return { kind: 'stopper' };
    }

    // 6. Curved Glass Outlet Adapter (grab upper elbow/joint cleanly even when tip is inside Erlenmeyer!)
    if (it.outlet.onBench) {
      if (Math.hypot(wx - g.outInX, wy - g.outInY) <= 20 ||
          Math.hypot(wx - g.outStemX, wy - g.outBendY) <= 24 ||
          (!it.erlenmeyer.onBench && Math.hypot(wx - g.outTip.x, wy - g.outTip.y) <= 20)) {
        return { kind: 'outlet' };
      }
    }

    // 7. Undulating Silicone Hoses
    if (it.hoseHigh.onBench) {
      const ptsH = Renderer.sampleHosePoints(state, g, 'hoseHigh');
      if (distToPolyline(wx, wy, ptsH) <= 14) return { kind: 'hoseHigh' };
    }
    if (it.hoseLow.onBench) {
      const ptsL = Renderer.sampleHosePoints(state, g, 'hoseLow');
      const dLow = distToPolyline(wx, wy, ptsL);
      const insideErlenmeyerFront = it.erlenmeyer.onBench &&
        Math.abs(wx - it.erlenmeyer.x) <= 28 &&
        wy >= g.erlTopY + 10 && wy <= g.erlBotY;
      if (dLow <= 14 && !insideErlenmeyerFront) return { kind: 'hoseLow' };
    }

    // 8. Submersible Water Pump
    if (it.pump.onBench && Math.abs(wx - g.pumpX) <= 28 && Math.abs(wy - g.pumpY) <= 24) return { kind: 'pump' };

    // 9. Graham Spiral Condenser (+25% length, -15% diameter)
    if (it.condenser.onBench) {
      const dx = wx - g.cx, dy = wy - g.cy;
      const lx = dx * g.cosA + dy * g.sinA;
      const ly = -dx * g.sinA + dy * g.cosA;
      if (Math.abs(lx) <= 116 && Math.abs(ly) <= 21) return { kind: 'condenser' };
    }

    // 10. Round-Bottom Flask
    if (it.flask.onBench && (Math.hypot(wx - g.fx, wy - g.fy) <= FLASK_R + 6 || (Math.abs(wx - g.fx) <= 16 && wy >= g.fy - 104 && wy <= g.fy))) {
      return { kind: 'flask' };
    }

    // 11. Erlenmeyer, Hotplate, Lab Jack, Stands, Basin
    if (it.erlenmeyer.onBench && Math.abs(wx - it.erlenmeyer.x) <= 35 && wy >= g.erlTopY - 4 && wy <= g.erlBotY + 6) {
      return { kind: 'erlenmeyer' };
    }
    if (it.hotplate.onBench && Math.abs(wx - g.hpX) <= 66 && wy >= g.hpTopY - 4 && wy <= g.hpBotY + 4) {
      return { kind: 'hotplate' };
    }
    if (it.labjack && it.labjack.onBench && Math.abs(wx - it.labjack.x) <= 66 && wy >= g.ljTopY - 4 && wy <= g.ljBotY + 6) {
      return { kind: 'labjack' };
    }
    if (it.stand1.onBench && ((Math.abs(wx - it.stand1.x) <= 14 && wy >= g.s1BotY - 266 && wy <= g.s1BotY) || (Math.abs(wx - (it.stand1.x - 6)) <= 42 && wy >= g.s1BotY - 16 && wy <= g.s1BotY + 4))) {
      return { kind: 'stand1' };
    }
    if (it.stand2.onBench && ((Math.abs(wx - it.stand2.x) <= 14 && wy >= g.s2BotY - 266 && wy <= g.s2BotY) || (Math.abs(wx - (it.stand2.x - 6)) <= 36 && wy >= g.s2BotY - 16 && wy <= g.s2BotY + 4))) {
      return { kind: 'stand2' };
    }
    if (it.basin.onBench && Math.abs(wx - it.basin.x) <= 72 && wy >= g.basinTopY - 4 && wy <= g.basinBotY + 4) {
      return { kind: 'basin' };
    }

    if (it.hoseLow.onBench) {
      const ptsL = Renderer.sampleHosePoints(state, g, 'hoseLow');
      if (distToPolyline(wx, wy, ptsL) <= 16) return { kind: 'hoseLow' };
    }

    return null;
  }

  // -------------------- SIMULATION PHYSICS STEP (REALISTIC BOIL & EXACT CONSERVATION) --------------------

  let pourBlipTimer = 0;
  let dropPlinkCooldown = 0;
  const STONE_XS = [-9, -2, 6, 12];

  function stepSim(realDt) {
    if (state.paused) { AudioFX.setSimmerIntensity(0); return; }
    const dt = realDt * state.speed;
    const it = state.items;
    const g = Renderer.getGeometry(state);

    // 1. Pouring colorless Ethanol into open flask (exact 0.01 mL conservation steps!)
    if (state.pouring && it.bottle.onBench && it.bottle.open && it.bottle.atFlask && it.flask.onBench && !it.stopper.inserted && state.bottleVol > 0.01 && state.loadedVol < 85) {
      state.pourAccum += 15 * realDt;
      const stepAdd = Math.min(state.bottleVol, round2(85 - state.loadedVol), Math.floor(state.pourAccum * 100) / 100);
      if (stepAdd >= 0.01) {
        state.pourAccum -= stepAdd;
        state.loadedVol = round2(state.loadedVol + stepAdd);
        state.batchDone = false;
        enforceConservation();
      }
      pourBlipTimer -= realDt;
      if (pourBlipTimer <= 0) { AudioFX.pourBlip(); pourBlipTimer = 0.11; }
    } else if (!state.pouring && it.bottle.tiltExtra > 0) {
      it.bottle.tiltExtra = Math.max(0, it.bottle.tiltExtra - realDt * 4.5);
    }

    // 2. Water Pump & Counter-Current Cooling Jacket
    const hosesComplete = it.basin.onBench && it.pump.onBench && it.pump.inBasin && it.condenser.onBench && it.hoseLow.onBench && it.hoseLow.attached;
    state.pumpRunningEffective = state.pumpOn && hosesComplete;
    if (state.pumpOn && it.pump.onBench && it.pump.inBasin && it.basin.onBench) {
      state.pumpAngle += realDt * 11;
    }
    if (state.pumpRunningEffective) {
      state.waterFlowPhase = (state.waterFlowPhase + realDt * 0.68) % 1;
      state.waterInCondenser = clamp(state.waterInCondenser + realDt * 1.6, 0, 1);
    } else {
      state.waterInCondenser = clamp(state.waterInCondenser - realDt * 0.5, 0, 1);
    }

    // 3. Stove Heating & Flask Thermal Transfer
    const flaskHeated = state.heaterOn && isFlaskHeatedGeometry(g);
    const targetDist = getTargetDistillate();

    if (state.heaterOn && it.hotplate.onBench && !state.batchDone) {
      state.modelTime += dt;
      const pDiff = state.targetTemp - state.plateTemp;
      state.plateTemp += clamp(pDiff, -14, 18) * dt * 0.55;
    } else {
      state.plateTemp = Math.max(25, state.plateTemp - 8 * realDt);
    }

    if (flaskHeated && state.flaskVol > 0.05 && !state.batchDone) {
      const prog = targetDist > 0 ? clamp(state.recvVol / targetDist, 0, 1) : 0;
      const boilPt = 78.3 + prog * 4.5;
      const eqLiq = Math.min(state.plateTemp, boilPt + Math.max(0, (state.plateTemp - boilPt) * 0.18));
      state.liquidTemp += (eqLiq - state.liquidTemp) * clamp(dt * 0.34, 0, 1);
      const eqVap = state.liquidTemp > 52 ? state.liquidTemp - 0.8 : 25 + (state.liquidTemp - 25) * 0.45;
      state.vaporTemp += (eqVap - state.vaporTemp) * clamp(dt * 0.38, 0, 1);
    } else {
      state.liquidTemp = Math.max(25, state.liquidTemp - 5 * realDt);
      state.vaporTemp = Math.max(25, state.vaporTemp - 6 * realDt);
    }

    if (state.modelTime - state.lastChartSample >= 1.2) {
      state.lastChartSample = state.modelTime;
      state.tempHistory.push({ t: state.modelTime, v: state.vaporTemp });
      if (state.tempHistory.length > 260) state.tempHistory.shift();
    }

    // 4. Realistic Nucleation Boiling from Pumice Stones & Colorless Vapor Flow
    const hasChips = !!(it.chips && it.chips.inFlask);
    const activeBoiling = flaskHeated && !state.batchDone && state.flaskVol > 0.05 && state.liquidTemp >= 71;
    AudioFX.setSimmerIntensity(activeBoiling ? clamp((state.liquidTemp - 70) / 14, 0.15, 1) : 0);

    const targetVap = (activeBoiling && state.vaporTemp >= 73 && state.recvVol < targetDist) ? clamp((state.vaporTemp - 72) / 6.5, 0.2, 1) : 0;
    state.vaporIntensity += (targetVap - state.vaporIntensity) * clamp(realDt * 3.5, 0, 1);

    const vaporReachesCondenser = state.vaporIntensity > 0.1 && it.stopper.onBench && it.stopper.inserted && it.condenser.onBench && it.condenser.joinedFlask;
    state.condenserVaporLevel += ((vaporReachesCondenser ? state.vaporIntensity : 0) - state.condenserVaporLevel) * clamp(realDt * 3.2, 0, 1);

    if (activeBoiling) {
      const boilvig = clamp((state.liquidTemp - 71) / 10, 0.25, 1.3);
      if (Math.random() < realDt * (hasChips ? (16 + state.speed * 2.8) : (9 + state.speed * 1.8)) * boilvig) {
        const stoneX = hasChips ? STONE_XS[Math.floor(Math.random() * STONE_XS.length)] : ((Math.random() - 0.5) * 24);
        state.flaskBubbles.push({
          rx: stoneX + (Math.random() - 0.5) * 6.5,
          y: 0,
          r: hasChips ? (0.75 + Math.random() * 0.95) : (2.2 + Math.random() * 2.4),
          vy: hasChips ? (26 + Math.random() * 20) : (48 + Math.random() * 28),
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    if (state.vaporIntensity > 0.08 && Math.random() < realDt * 3.2) {
      state.flaskVaporPlumes.push({ u: 0, seed: Math.random() * 10 });
    }
    if (state.vaporIntensity > 0.12 && Math.random() < realDt * 2.4) {
      state.sideArmWisps.push({ u: 0 });
    }
    // Gentle, calm spacing of vapor & condensate beads inside the Graham spiral!
    if (state.condenserVaporLevel > 0.12 && state.coilPackets.length < 14 &&
        Math.random() < realDt * (1.25 + Math.min(state.speed, 5) * 0.22)) {
      state.coilPackets.push({ u: 0 });
    }

    // 5. Realistic Ethanol Droplet Condensation (0,04 mL/giọt ≈ 25 giọt/mL) & Exact Conservation!
    const tipInsideRecv = isOutletInsideErlenmeyer(g);
    const canCondenseDrops = vaporReachesCondenser && state.waterInCondenser > 0.55 && it.outlet.onBench && it.outlet.joinedCondenser;
    dropPlinkCooldown = Math.max(0, dropPlinkCooldown - realDt);
    if (state.impactTimer > 0) state.impactTimer = Math.max(0, state.impactTimer - realDt);

    const pendingInAir = state.fallingDrops.reduce((acc, d) => acc + d.vol, 0);
    const remainingTarget = round2(Math.max(0, targetDist - state.recvVol - pendingInAir));
    const remainingFlask = round2(Math.max(0, state.flaskVol - pendingInAir));

    if (canCondenseDrops && remainingTarget >= 0.01 && remainingFlask >= 0.01 && !state.batchDone) {
      const rateScale = clamp((state.plateTemp - 75) / 15, 0.55, 1.55);
      state.dropGrow += dt * 1.15 * rateScale;

      let spawned = 0;
      let remT = remainingTarget;
      let remF = remainingFlask;
      while (state.dropGrow >= 1 && spawned < 3 && remT >= 0.01 && remF >= 0.01) {
        const dropVol = round2(Math.min(remT, remF, ETHANOL_DROP_VOL));
        if (dropVol < 0.01) break;
        state.fallingDrops.push({ u: 0, vol: dropVol });
        state.dropGrow -= 1;
        remT = round2(remT - dropVol);
        remF = round2(remF - dropVol);
        spawned += 1;
      }
      if (remT < 0.01 || remF < 0.01) state.dropGrow = 0;
    } else if (state.dropGrow > 0) {
      state.dropGrow = Math.max(0, state.dropGrow - realDt * 0.7);
    }

    // Advance all falling small ethanol droplets through the Erlenmeyer air column
    const fallRate = 3.2 + Math.min(state.speed, 10) * 0.18;
    for (let i = state.fallingDrops.length - 1; i >= 0; i--) {
      const d = state.fallingDrops[i];
      d.u += realDt * fallRate;
      if (d.u >= 1) {
        state.fallingDrops.splice(i, 1);
        const rem = round2(Math.max(0, targetDist - state.recvVol));
        const actualDrop = round2(Math.min(d.vol, rem, state.flaskVol));
        if (actualDrop >= 0.01 && tipInsideRecv) {
          state.recvVol = round2(state.recvVol + actualDrop);
          enforceConservation(); // Simultaneously decreases state.flaskVol by exact dropVol!
          state.dropsCount += 1;
          if (state.ripples.length < 6) state.ripples.push({ r: 1.6, alpha: 0.90 });
          if (dropPlinkCooldown <= 0) {
            AudioFX.dropPlink();
            dropPlinkCooldown = 0.14;
          }
          if (state.dropsCount >= 3) notifyParentGoalOnce();
        }
        state.impactTimer = 0.16;
        if (state.recvVol >= targetDist - 0.005 && targetDist > 0) {
          state.recvVol = targetDist;
          state.fallingDrops = [];
          state.dropGrow = 0;
          enforceConservation();
          state.batchDone = true;
          state.heaterOn = false;
          notifyParentGoalOnce();
          syncAllUI();
          break;
        }
      }
    }

    state.dropFallY = state.fallingDrops.length ? state.fallingDrops[0].u : 0;
    if (state.impactTimer > 0) state.dropPhase = 'impact';
    else if (state.fallingDrops.length > 0) state.dropPhase = 'falling';
    else if (canCondenseDrops && state.dropGrow > 0.04) state.dropPhase = 'growing';
    else state.dropPhase = 'idle';

    // Advance rising bubbles & trigger meniscus surface pops at exact dynamic liquid surface!
    const fillFrac = clamp(Math.pow(clamp(state.flaskVol / 85, 0, 1), 0.78), 0.06, 0.86);
    const liqDepth = Math.max(7, fillFrac * (FLASK_R * 1.72) - 6);
    for (let i = state.flaskBubbles.length - 1; i >= 0; i--) {
      const b = state.flaskBubbles[i];
      b.vy += 48 * realDt;
      b.y += b.vy * realDt;
      if (b.y >= liqDepth) {
        if (state.flaskSurfacePops.length < 18) {
          state.flaskSurfacePops.push({ rx: b.rx, u: 0 });
        }
        state.flaskBubbles.splice(i, 1);
      }
    }
    for (let i = state.flaskSurfacePops.length - 1; i >= 0; i--) {
      state.flaskSurfacePops[i].u += realDt * 3.0;
      if (state.flaskSurfacePops[i].u >= 1) state.flaskSurfacePops.splice(i, 1);
    }
    // Slow, realistic vapor drift in flask, side-arm, and hollow Graham spiral (~6.5-8s across spiral!)
    const vSpd = Math.min(state.speed, 5);
    for (let i = state.flaskVaporPlumes.length - 1; i >= 0; i--) {
      state.flaskVaporPlumes[i].u += realDt * (0.26 + vSpd * 0.035);
      if (state.flaskVaporPlumes[i].u >= 1) state.flaskVaporPlumes.splice(i, 1);
    }
    for (let i = state.sideArmWisps.length - 1; i >= 0; i--) {
      state.sideArmWisps[i].u += realDt * (0.34 + vSpd * 0.05);
      if (state.sideArmWisps[i].u >= 1) state.sideArmWisps.splice(i, 1);
    }
    for (let i = state.coilPackets.length - 1; i >= 0; i--) {
      state.coilPackets[i].u += realDt * (0.11 + vSpd * 0.016);
      if (state.coilPackets[i].u >= 1) state.coilPackets.splice(i, 1);
    }
    for (let i = state.ripples.length - 1; i >= 0; i--) {
      state.ripples[i].r += realDt * 34;
      state.ripples[i].alpha -= realDt * 1.4;
      if (state.ripples[i].alpha <= 0) state.ripples.splice(i, 1);
    }
  }

  // -------------------- RELIABLE WAREHOUSE DRAG-AND-DROP (CHEMICALS & TOOLS) --------------------

  let whDrag = null;
  function renderInventory() {
    if (!dom.invList) return;
    const q = (state.invSearch || '').trim().toLowerCase();
    dom.invList.innerHTML = '';

    CATALOG.forEach((cat) => {
      if (state.invFilter === 'tools' && cat.kind !== 'tool') return;
      if (state.invFilter === 'chem' && cat.kind !== 'chem') return;
      if (q && !(cat.name + ' ' + cat.sub).toLowerCase().includes(q)) return;

      const item = state.items[cat.key];
      const onBench = !!(item && item.onBench);
      const card = document.createElement('div');
      card.className = 'inv-card' + (cat.kind === 'chem' ? ' chem-card' : '');
      card.dataset.key = cat.key;
      card.setAttribute('draggable', 'false');

      const titleTxt = cat.key === 'bottle' ? `Lọ Ethanol ${state.initialEthanolPct}°` : cat.name;
      const subTxt = cat.key === 'bottle'
        ? (onBench
            ? `✓ Đang trên bàn (${fmt(state.bottleVol, 1)} mL) · kéo về đây để cất`
            : `Trong lọ: ${fmt(state.bottleVol, 1)} mL · Kéo thả vào bàn thí nghiệm`)
        : (cat.key === 'chips'
            ? (item && item.inFlask ? '✓ Đã thả vào đáy bình cầu (điều hòa sôi)' : (onBench ? '✓ Đang trên bàn · kéo vào miệng bình cầu' : cat.sub))
            : (onBench ? `✓ Đang trên bàn · kéo về đây để cất` : cat.sub));

      card.innerHTML = `
        <div class="inv-ico"><canvas width="92" height="92"></canvas></div>
        <div class="inv-meta">
          <div class="inv-name">${titleTxt}</div>
          <div class="inv-sub">${subTxt}</div>
        </div>
        <button type="button" class="inv-act-btn ${onBench ? 'on-bench' : ''}">${onBench ? 'Cất' : '+ Lấy'}</button>
      `;

      const icoCv = card.querySelector('canvas');
      Renderer.drawMiniIcon(icoCv, cat.key, state.initialEthanolPct);

      const actBtn = card.querySelector('button');
      actBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      actBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        AudioFX.unlock();
        if (onBench) stowToWarehouse(cat.key);
        else spawnOrPlaceFromWarehouse(cat.key);
      });

      card.addEventListener('dragstart', (e) => e.preventDefault());

      // Battle-tested cross-device Pointer Gesture (works on Mouse, Touchpad & Touchscreen without pointercancel!)
      card.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        e.preventDefault();
        AudioFX.unlock();
        try { card.setPointerCapture(e.pointerId); } catch (_) {}
        whDrag = {
          pointerId: e.pointerId,
          pointerType: e.pointerType,
          cardEl: card,
          key: cat.key,
          label: titleTxt,
          startX: e.clientX,
          startY: e.clientY,
          startScrollTop: dom.invList.scrollTop,
          mode: 'pending' // 'pending' | 'scroll' | 'drag'
        };
      }, { passive: false });

      dom.invList.appendChild(card);
    });
  }

  function showDragGhost(key, label, clientX, clientY) {
    if (!dom.dragGhost) return;
    dom.dragGhost.innerHTML = `<canvas width="56" height="56" style="width:28px;height:28px;vertical-align:middle;margin-right:6px;"></canvas><span>${label}</span>`;
    const cv = dom.dragGhost.querySelector('canvas');
    Renderer.drawMiniIcon(cv, key, state.initialEthanolPct);
    dom.dragGhost.hidden = false;
    dom.dragGhost.style.left = `${clientX}px`;
    dom.dragGhost.style.top = `${clientY}px`;
  }

  function renderChecklist() {
    if (!dom.setupChecklist) return;
    const checks = getAssemblyChecks();
    const okCount = checks.filter((c) => c.ok).length;
    dom.setupChecklist.innerHTML = checks.map((c) => `<li class="${c.ok ? 'ok' : ''}">${c.ok ? '✓' : '○'} ${c.label}</li>`).join('');
    if (dom.checkCount) dom.checkCount.textContent = `${okCount}/${checks.length}`;
  }

  function syncAllUI() {
    syncDialVisual();
    if (state.items.labjack) {
      if (dom.sliderJack) dom.sliderJack.value = String(Math.round(state.items.labjack.liftH));
      if (dom.lblJackHeight) dom.lblJackHeight.textContent = `${Math.round(state.items.labjack.liftH)} mm`;
    }
    if (dom.lblEthanolPct) dom.lblEthanolPct.textContent = `${state.initialEthanolPct}%`;
    if (dom.sliderEthanol) dom.sliderEthanol.value = String(state.initialEthanolPct);
    if (dom.btnAudio) dom.btnAudio.textContent = state.audioOn ? 'Âm thanh: bật' : 'Âm thanh: tắt';

    document.querySelectorAll('.mode-pill').forEach((b) => b.classList.toggle('active', b.dataset.mode === state.mode));

    const checks = getAssemblyChecks();
    const okNoStopper = checks.filter((_, i) => i !== 6 && i !== 9).every((c) => c.ok);
    const stepIdx = getCurrentStepIndex();
    const stInfo = GUIDE_STEPS[stepIdx];

    if (!okNoStopper) {
      const okTotal = checks.filter((c) => c.ok).length;
      if (dom.guideKicker) dom.guideKicker.textContent = state.mode === 'practice' ? `TỰ LẮP RÁP (${okTotal}/${checks.length})` : `LẮP ĐẶT HỆ THỐNG (${okTotal}/${checks.length})`;
      if (dom.guideTitle) dom.guideTitle.textContent = 'Kéo dụng cụ & hóa chất từ kho ra bàn';
      if (dom.guideDesc) dom.guideDesc.textContent = 'Kéo lọ Ethanol 50° và từng dụng cụ từ kho bên phải ra bàn — đưa gần kẹp/mối nối sẽ tự động bắt khớp!';
      if (dom.btnStepAssist) dom.btnStepAssist.textContent = 'Hỗ trợ lắp bộ mẫu chuẩn →';
    } else {
      if (dom.guideKicker) dom.guideKicker.textContent = `THAO TÁC ${stepIdx + 1} / 7`;
      if (dom.guideTitle) dom.guideTitle.textContent = (stepIdx === 6 && state.heaterOn) ? 'Quan sát ngưng tụ' : stInfo.title;
      if (dom.guideDesc) dom.guideDesc.textContent = stInfo.desc;
      if (dom.btnStepAssist) dom.btnStepAssist.textContent = (stepIdx === 6 && state.heaterOn) ? 'Quan sát nhanh 10× →' : stInfo.cta;
    }

    let activeStage = 1;
    if (state.heaterOn || state.liquidTemp > 35) activeStage = 2;
    if (state.condenserVaporLevel > 0.1 && state.waterInCondenser > 0.5) activeStage = 3;
    if (state.dropsCount > 0 || state.dropPhase !== 'idle') activeStage = 4;
    document.querySelectorAll('.stage-step').forEach((node) => {
      const s = Number(node.dataset.stage);
      node.classList.toggle('active', s === activeStage);
      node.classList.toggle('done', s < activeStage);
    });

    if (dom.btnPumpToggle) {
      dom.btnPumpToggle.classList.toggle('on', state.pumpOn);
      dom.btnPumpToggle.setAttribute('aria-pressed', String(state.pumpOn));
    }
    if (dom.pumpDot) dom.pumpDot.classList.toggle('on', state.pumpRunningEffective);
    if (dom.btnHeaterToggle) {
      dom.btnHeaterToggle.classList.toggle('hot-on', state.heaterOn);
      dom.btnHeaterToggle.textContent = state.heaterOn ? '⏻ Tắt bếp điện' : '⏻ Bật bếp điện';
    }
    if (dom.btnPlayPause) dom.btnPlayPause.textContent = state.paused ? '▶ Tiếp tục' : 'Ⅱ Tạm dừng';

    const it = state.items;
    if (dom.btnActFlaskCap) dom.btnActFlaskCap.textContent = it.stopper.inserted ? 'Rút nút cổ bình' : 'Đậy nút cổ bình';
    if (dom.btnActBottleCap) dom.btnActBottleCap.textContent = it.bottle.open ? 'Đậy nắp lọ' : 'Mở nắp lọ';
    if (dom.btnActMoveBottle) dom.btnActMoveBottle.textContent = it.bottle.atFlask ? 'Đặt lọ xuống bàn' : 'Đưa lọ gần bình';
    if (dom.btnActBoilingChips) {
      const hasCh = !!(it.chips && it.chips.inFlask);
      dom.btnActBoilingChips.textContent = hasCh ? '✓ Đã có đá bọt' : '🪨 Thả đá bọt';
      dom.btnActBoilingChips.classList.toggle('mint', hasCh);
    }
    if (dom.btnActCondenserType) {
      dom.btnActCondenserType.textContent = state.condenserType === 'graham' ? '🌀 Sinh hàn: Graham' : '📏 Sinh hàn: Liebig';
    }
    if (dom.procCond) {
      dom.procCond.textContent = state.condenserType === 'graham'
        ? '→ Đi qua ống sinh hàn xoắn Graham'
        : '→ Đi qua ống sinh hàn thẳng Liebig';
    }

    if (dom.insetBody) dom.insetBody.hidden = !state.insetOpen;
    if (dom.insetArrow) dom.insetArrow.textContent = state.insetOpen ? '⌃' : '⌄';
    if (dom.lblZoom) dom.lblZoom.textContent = `${Math.round(state.zoom * 100)}%`;

    renderChecklist();
    renderInventory();
    syncLiveMetrics();
  }

  function syncLiveMetrics() {
    enforceConservation();
    if (dom.lblPlateTemp) dom.lblPlateTemp.textContent = `${state.plateTemp.toFixed(1)} °C`;
    if (dom.lblModelClock) dom.lblModelClock.textContent = fmtClock(state.modelTime);
    if (dom.lblVaporTemp) dom.lblVaporTemp.textContent = `${state.vaporTemp.toFixed(1)} °C`;
    if (dom.lblDistillVol) dom.lblDistillVol.textContent = `${fmt(state.recvVol, 2)} mL`;
    const pur = getDistillatePurity();
    if (dom.lblDistillPurity) dom.lblDistillPurity.textContent = pur !== null ? `${pur.toFixed(1)} %` : '—';

    const dropped = round2(state.loadedVol - state.flaskVol); // identically equals state.recvVol!
    if (dom.lblFlaskVol) dom.lblFlaskVol.innerHTML = `${fmt(state.flaskVol, 2)} <small>mL</small>`;
    if (dom.barFlaskVol) dom.barFlaskVol.style.width = `${clamp(state.flaskVol, 0, 100)}%`;
    if (dom.lblFlaskDrop) dom.lblFlaskDrop.textContent = `-${fmt(dropped, 2)} mL`;

    if (dom.lblRecvVol) dom.lblRecvVol.innerHTML = `${fmt(state.recvVol, 2)} <small>mL</small>`;
    if (dom.barRecvVol) dom.barRecvVol.style.width = `${clamp(state.recvVol, 0, 100)}%`;
    if (dom.lblRecvGain) dom.lblRecvGain.textContent = `+${fmt(state.recvVol, 2)} mL`;

    if (dom.lblConservationEq) {
      dom.lblConservationEq.textContent =
        `Bảo toàn thể tích: Ban đầu cho vào (${fmt(state.loadedVol, 2)} mL) = Còn lại trong bình cầu (${fmt(state.flaskVol, 2)} mL) + Ngưng tụ ở bình tam giác (${fmt(state.recvVol, 2)} mL)`;
    }

    let statusTxt = 'Chờ chuẩn bị';
    let isCollecting = false;
    if (state.batchDone) { statusTxt = 'Hoàn tất mẻ chưng cất'; isCollecting = true; }
    else if (state.dropsCount > 0 || state.dropPhase !== 'idle') { statusTxt = 'Đang thu dịch cất trong suốt'; isCollecting = true; }
    else if (state.vaporIntensity > 0.1) { statusTxt = state.pumpRunningEffective ? `Hơi không màu qua ống sinh hàn ${state.condenserType === 'graham' ? 'Graham' : 'Liebig'} & ngưng tụ` : 'Hơi đang bay lên (Chưa có nước làm lạnh!)'; }
    else if (state.heaterOn) { statusTxt = (state.items.chips && state.items.chips.inFlask) ? 'Đang gia nhiệt hỗn hợp' : '⚠️ Đun không có đá bọt (dễ sôi giật cục!)'; }
    else if (state.loadedVol > 0) { statusTxt = 'Sẵn sàng gia nhiệt'; }
    if (dom.benchStatusText) dom.benchStatusText.textContent = statusTxt;
    if (dom.benchDot) dom.benchDot.classList.toggle('mint', isCollecting);

    const p1 = state.dropPhase === 'growing';
    const p2 = state.dropPhase === 'falling';
    const p3 = state.dropPhase === 'impact';
    if (dom.pillPhase1) dom.pillPhase1.classList.toggle('active', p1);
    if (dom.pillPhase2) dom.pillPhase2.classList.toggle('active', p2);
    if (dom.pillPhase3) dom.pillPhase3.classList.toggle('active', p3);

    let headTxt = 'Chưa có giọt ngưng tụ';
    let insetPhase = 'Chưa có giọt';
    if (state.batchDone) { headTxt = 'Mẻ chưng cất đã kết thúc'; insetPhase = 'Hoàn tất'; }
    else if (p1) { headTxt = 'Giọt trong suốt đang lớn dần ở đầu ống'; insetPhase = 'Đọng giọt'; }
    else if (p2) { headTxt = 'Giọt đang rơi trong lòng bình tam giác'; insetPhase = 'Tách & rơi'; }
    else if (p3) { headTxt = 'Giọt vừa chạm mặt dịch cất'; insetPhase = 'Chạm mặt dịch'; }
    if (dom.dropStatusHeading) dom.dropStatusHeading.textContent = headTxt;
    if (dom.insetPhaseLbl) dom.insetPhaseLbl.textContent = insetPhase;
    if (dom.insetStatsLbl) dom.insetStatsLbl.textContent = `${state.dropsCount} giọt đã rơi · ${fmt(state.recvVol, 2)} mL đã thu (~0,04 mL/giọt)`;

    if (dom.procEvap) dom.procEvap.classList.toggle('on', state.vaporIntensity > 0.1);
    if (dom.procCond) dom.procCond.classList.toggle('on', state.condenserVaporLevel > 0.1);
    if (dom.procDrop) dom.procDrop.classList.toggle('on', state.dropPhase !== 'idle' || state.dropsCount > 0);
    if (dom.procCool) dom.procCool.classList.toggle('on', state.pumpRunningEffective);

    if (dom.liveNarrative) {
      const it = state.items;
      const hasCh = !!(it.chips && it.chips.inFlask);
      if (state.batchDone) {
        dom.liveNarrative.textContent = `Hoàn tất mẻ chưng cất! Đã cho vào ${fmt(state.loadedVol, 2)} mL = Còn lại trong bình cầu ${fmt(state.flaskVol, 2)} mL + Dịch cất trong suốt thu được ${fmt(state.recvVol, 2)} mL (~${pur ? pur.toFixed(1) : '75'}% ethanol).`;
      } else if (it.bottle.onBench && it.bottle.atFlask && !state.heaterOn && state.loadedVol < 8) {
        dom.liveNarrative.textContent = !it.bottle.open
          ? 'Lọ đã nghiêng ở miệng bình cầu — hãy chạm/kéo mở nắp lọ màu trắng-cam trước khi rót!'
          : (it.stopper.inserted
              ? 'Hãy kéo rút nút cao su & nhiệt kế ra khỏi cổ bình cầu trước khi rót!'
              : 'Chạm vào đáy lọ (phía có mũi tên ↑) và di chuyển lên trên để rót dung dịch vào bình cầu (~60 mL); dừng chạm để ngừng rót.');
      } else if (state.heaterOn && state.liquidTemp >= 71 && !hasCh) {
        dom.liveNarrative.textContent = '⚠️ CẢNH BÁO SÔI GIẬT CỤC (Bumping): Bình cầu chưa có đá bọt nên tạo bọt khí lớn bắn mạnh! Hãy nhấn "🪨 Thả đá bọt" hoặc kéo Đá bọt từ kho thả vào bình cầu.';
      } else if (state.condenserVaporLevel > 0.1 && state.waterInCondenser > 0.5) {
        dom.liveNarrative.textContent = `Hơi ethanol trong suốt (~${state.vaporTemp.toFixed(1)} °C, bầu nhiệt kế ngang nhánh bình) đi qua ống sinh hàn ${state.condenserType === 'graham' ? 'xoắn Graham' : 'thẳng Liebig'} ngược chiều nước lạnh và ngưng tụ thành từng giọt chảy vào bình tam giác.`;
      } else if (state.vaporIntensity > 0.1 && !state.pumpRunningEffective) {
        dom.liveNarrative.textContent = 'Hơi ethanol đang bay lên nhưng chưa có dòng nước lạnh tuần hoàn — hãy kiểm tra nối 2 dây nước và bật Bơm tuần hoàn!';
      } else if (state.heaterOn) {
        const g = Renderer.getGeometry(state);
        if (!isFlaskHeatedGeometry(g)) {
          dom.liveNarrative.textContent = 'Bếp điện đang bật nhưng mặt bếp chưa áp sát đáy bình cầu — hãy nâng Bàn nâng bếp điện (Lab Jack) hoặc hạ kẹp bình cầu!';
        } else {
          dom.liveNarrative.textContent = `Mặt bếp đang gia nhiệt (${state.plateTemp.toFixed(1)} °C), bọt khí mịn tách đều từ đá bọt điều hòa sôi tiến tới điểm sôi của ethanol (~78,3 °C).`;
        }
      }
    }
  }

  function renderChart() {
    const cv = dom.chartCanvas;
    if (!cv) return;
    const c = cv.getContext('2d');
    const w = cv.width, h = cv.height;
    c.clearRect(0, 0, w, h);

    const padL = 42, padR = 16, padT = 14, padB = 26;
    const pw = w - padL - padR, ph = h - padT - padB;
    const yOf = (temp) => padT + ph * (1 - clamp((temp - 20) / 85, 0, 1));

    c.strokeStyle = 'rgba(148, 185, 224, 0.12)'; c.lineWidth = 1;
    c.fillStyle = '#8ea3be'; c.font = '600 10px ui-monospace, monospace'; c.textAlign = 'right'; c.textBaseline = 'middle';
    [25, 50, 75, 100].forEach((t) => {
      const yy = yOf(t);
      c.beginPath(); c.moveTo(padL, yy); c.lineTo(w - padR, yy); c.stroke();
      c.fillText(`${t}°`, padL - 6, yy);
    });

    const yBoil = yOf(78.3);
    c.save(); c.setLineDash([5, 4]); c.strokeStyle = 'rgba(52, 211, 153, 0.55)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(padL, yBoil); c.lineTo(w - padR, yBoil); c.stroke();
    c.restore();
    c.fillStyle = '#34d399'; c.textAlign = 'left'; c.fillText('78,3°C', padL + 6, yBoil - 8);

    const pts = state.tempHistory;
    const maxT = Math.max(60, pts.length ? pts[pts.length - 1].t : 60);
    if (pts.length >= 2) {
      c.strokeStyle = '#f59e0b'; c.lineWidth = 2.4;
      c.beginPath();
      pts.forEach((p, idx) => {
        const xx = padL + (p.t / maxT) * pw;
        const yy = yOf(p.v);
        if (idx === 0) c.moveTo(xx, yy); else c.lineTo(xx, yy);
      });
      c.stroke();
    }
    c.fillStyle = '#8ea3be'; c.textAlign = 'center';
    [0, 0.25, 0.5, 0.75, 1].forEach((f) => {
      c.fillText(`${Math.round(maxT * f)}s`, padL + f * pw, h - 10);
    });
  }

  // -------------------- BENCH POINTER, BOTTLE POUR & DRAG GESTURES --------------------

  const activePointers = new Map();
  let pinchState = null;
  let canvasDrag = null;

  function isOverRightWarehouse(clientX, clientY) {
    if (!dom.rightPanel || dom.rightPanel.classList.contains('collapsed')) return false;
    const rp = dom.rightPanel.getBoundingClientRect();
    return clientX >= rp.left - 24 && clientX <= rp.right + 20 && clientY >= rp.top - 20 && clientY <= rp.bottom + 20;
  }

  function setupBenchGestures() {
    const cv = dom.benchCanvas;

    cv.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') e.preventDefault();
      AudioFX.unlock();
      try { cv.setPointerCapture(e.pointerId); } catch (_) {}

      const rect = cv.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      activePointers.set(e.pointerId, { x: sx, y: sy });

      if (activePointers.size === 2) {
        canvasDrag = null;
        state.draggingKind = null;
        state.pouring = false;
        dom.stowOverlay.classList.remove('visible');
        const pts = Array.from(activePointers.values());
        const midSX = (pts[0].x + pts[1].x) * 0.5;
        const midSY = (pts[0].y + pts[1].y) * 0.5;
        const v = state._view || { baseScale: 1, scale: 1, ox: 0, oy: 0 };
        pinchState = {
          startDist: Math.max(12, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)),
          startZoom: state.zoom,
          worldMidX: (midSX - v.ox) / v.scale,
          worldMidY: (midSY - v.oy) / v.scale
        };
        return;
      }

      const wpt = screenToWorld(e.clientX, e.clientY);
      const hit = hitTestBench(wpt.x, wpt.y);
      const it = state.items;
      const g = Renderer.getGeometry(state);

      if (!hit) {
        canvasDrag = { pointerId: e.pointerId, kind: 'pan_bg', startClientX: e.clientX, startClientY: e.clientY, startPanX: state.panX, startPanY: state.panY, moved: 0 };
        return;
      }

      if (hit.kind === 'stove_switch') {
        pushUndo();
        state.heaterOn = !state.heaterOn;
        if (state.heaterOn) state.paused = false;
        AudioFX.click(state.heaterOn);
        syncAllUI();
        return;
      }

      if (hit.kind === 'stove_knob') {
        pushUndo();
        state.draggingKind = 'stove_knob';
        canvasDrag = { pointerId: e.pointerId, kind: 'stove_knob', startClientX: e.clientX, startClientY: e.clientY, startTemp: state.targetTemp, moved: 0 };
        return;
      }

      if (hit.kind === 'labjack_knob') {
        pushUndo();
        state.draggingKind = 'labjack_knob';
        canvasDrag = { pointerId: e.pointerId, kind: 'labjack_knob', startClientX: e.clientX, startClientY: e.clientY, startLift: it.labjack.liftH, moved: 0 };
        return;
      }

      if (hit.kind === 'clamp1' || hit.kind === 'clamp2') {
        pushUndo();
        const curJawY = hit.kind === 'clamp1' ? g.s1JawY : g.s2JawY;
        state.draggingKind = hit.kind;
        canvasDrag = { pointerId: e.pointerId, kind: hit.kind, offsetY: wpt.y - curJawY, startClientX: e.clientX, startClientY: e.clientY, moved: 0 };
        return;
      }

      // Attached cap on bottle: tap or drag off onto bench!
      if (hit.kind === 'bottle_cap') {
        pushUndo();
        openBottleCap();
        AudioFX.clink(1520);
        state.draggingKind = 'bottle_cap_loose';
        canvasDrag = {
          pointerId: e.pointerId,
          kind: 'bottle_cap_loose',
          justOpened: true,
          offsetX: 0,
          offsetY: 0,
          startClientX: e.clientX,
          startClientY: e.clientY,
          moved: 0
        };
        syncAllUI();
        return;
      }

      // Detached cap on bench: drag around or tap/drag back onto bottle!
      if (hit.kind === 'bottle_cap_loose') {
        pushUndo();
        state.draggingKind = 'bottle_cap_loose';
        canvasDrag = {
          pointerId: e.pointerId,
          kind: 'bottle_cap_loose',
          justOpened: false,
          offsetX: wpt.x - g.capX,
          offsetY: wpt.y - g.capY,
          startClientX: e.clientX,
          startClientY: e.clientY,
          moved: 0
        };
        return;
      }

      // Tilted bottle at flask mouth:
      // Touching & moving UPWARD lifts the bottom of the bottle to pour;
      // NEVER auto-stands upright! Stopping touch simply stops pouring!
      if (hit.kind === 'bottle_tilted') {
        pushUndo();
        canvasDrag = {
          pointerId: e.pointerId,
          kind: 'bottle_tilted',
          atBottom: !!hit.atBottom,
          pourSession: false,
          startClientX: e.clientX,
          startClientY: e.clientY,
          moved: 0
        };
        syncAllUI();
        return;
      }

      pushUndo();
      const k = hit.kind;
      state.draggingKind = k;
      let refX = it[k] ? it[k].x : wpt.x;
      let refY = it[k] ? it[k].y : wpt.y;
      if (k === 'flask') { refX = g.fx; refY = g.fy; }
      else if (k === 'condenser') { refX = g.cx; refY = g.cy; }
      else if (k === 'outlet') { refX = g.outInX + 17; refY = g.outInY + 24; }
      else if (k === 'stopper') { refX = (it.stopper.inserted && it.flask.onBench) ? g.flaskMouth.x : it.stopper.x; refY = (it.stopper.inserted && it.flask.onBench) ? g.flaskMouth.y : it.stopper.y; }
      else if (k === 'pump') { refX = g.pumpX; refY = g.pumpY; }
      else if (k === 'hotplate') { refX = g.hpX; refY = g.hpBotY; }
      else if (k === 'hoseLow' && it.hoseLow.attached) { refX = wpt.x; refY = wpt.y; }
      else if (k === 'hoseHigh' && it.hoseHigh.attached) { refX = wpt.x; refY = wpt.y; }

      canvasDrag = {
        pointerId: e.pointerId,
        kind: k,
        offsetX: wpt.x - refX,
        offsetY: wpt.y - refY,
        startClientX: e.clientX,
        startClientY: e.clientY,
        moved: 0
      };
    }, { passive: false });

    cv.addEventListener('pointermove', (e) => {
      const rect = cv.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      if (activePointers.has(e.pointerId)) activePointers.set(e.pointerId, { x: sx, y: sy });

      if (pinchState && activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        const dist = Math.max(12, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
        const midSX = (pts[0].x + pts[1].x) * 0.5;
        const midSY = (pts[0].y + pts[1].y) * 0.5;
        const v = state._view || { cw: rect.width, ch: rect.height, baseScale: 1 };
        const nextZoom = clamp(pinchState.startZoom * (dist / pinchState.startDist), 0.6, 2.4);
        state.zoom = nextZoom;
        const nextScale = v.baseScale * nextZoom;
        const baseOX = (v.cw - WORLD_W * v.baseScale) * 0.5;
        const baseOY = (v.ch - WORLD_H * v.baseScale) * 0.5;
        state.panX = midSX - pinchState.worldMidX * nextScale - baseOX;
        state.panY = midSY - pinchState.worldMidY * nextScale - baseOY;
        if (dom.lblZoom) dom.lblZoom.textContent = `${Math.round(nextZoom * 100)}%`;
        return;
      }

      const wpt = screenToWorld(e.clientX, e.clientY);
      if (!canvasDrag) {
        const hov = hitTestBench(wpt.x, wpt.y);
        state.hoverKind = hov ? hov.kind : null;
        if (hov && (hov.kind === 'clamp1' || hov.kind === 'clamp2' || hov.kind === 'labjack_knob' || hov.kind === 'bottle_tilted')) cv.style.cursor = 'ns-resize';
        else if (hov && hov.kind === 'stove_knob') cv.style.cursor = 'ew-resize';
        else if (hov && (hov.kind === 'stove_switch' || hov.kind === 'bottle_cap' || hov.kind === 'bottle_cap_loose')) cv.style.cursor = 'pointer';
        else if (hov) cv.style.cursor = 'grab';
        else cv.style.cursor = 'default';
        return;
      }

      if (e.pointerId !== canvasDrag.pointerId) return;
      canvasDrag.moved = Math.hypot(e.clientX - canvasDrag.startClientX, e.clientY - canvasDrag.startClientY);

      if (canvasDrag.kind === 'pan_bg') {
        state.panX = canvasDrag.startPanX + (e.clientX - canvasDrag.startClientX);
        state.panY = canvasDrag.startPanY + (e.clientY - canvasDrag.startClientY);
        return;
      }

      if (canvasDrag.kind === 'stove_knob') {
        const dx = e.clientX - canvasDrag.startClientX;
        setTargetTemp(canvasDrag.startTemp + dx * 0.65, true);
        return;
      }

      if (canvasDrag.kind === 'labjack_knob') {
        const dy = canvasDrag.startClientY - e.clientY;
        const dx = (e.clientX - canvasDrag.startClientX) * 0.5;
        setLabJackHeight(canvasDrag.startLift + (dy + dx) * 0.55, true);
        return;
      }

      const it = state.items;
      const g = Renderer.getGeometry(state);

      if (canvasDrag.kind === 'clamp1') {
        const desiredJawY = wpt.y - canvasDrag.offsetY;
        const ny = clamp(FLOOR_Y - (g.s1BotY - desiredJawY), 132, 256);
        const dy = ny - it.stand1.clampY;
        it.stand1.clampY = ny;
        if (it.flask.clamped && it.condenser.joinedFlask && it.condenser.clamped && it.stand2.onBench) {
          it.stand2.clampY = clamp(it.stand2.clampY + dy, 140, 292);
        }
        return;
      }

      if (canvasDrag.kind === 'clamp2') {
        const desiredJawY = wpt.y - canvasDrag.offsetY;
        const ny = clamp(FLOOR_Y - (g.s2BotY - desiredJawY), 140, 292);
        const dy = ny - it.stand2.clampY;
        it.stand2.clampY = ny;
        if (it.condenser.clamped && it.condenser.joinedFlask && it.flask.clamped && it.stand1.onBench) {
          it.stand1.clampY = clamp(it.stand1.clampY + dy, 132, 256);
        }
        return;
      }

      if (canvasDrag.kind === 'bottle_cap_loose') {
        if (canvasDrag.moved > 6) {
          it.bottle.capX = clamp(wpt.x - canvasDrag.offsetX, 26, WORLD_W - 26);
          it.bottle.capY = clamp(wpt.y - canvasDrag.offsetY, 48, FLOOR_Y - 4);
        }
        return;
      }

      // TILTED BOTTLE POURING MECHANIC:
      // Touching bottle bottom & moving UPWARD (`liftUpPx > 4`) tips bottle steeper to pour,
      // and NEVER stands the bottle upright!
      if (canvasDrag.kind === 'bottle_tilted') {
        const liftUpPx = canvasDrag.startClientY - e.clientY;
        const pullRightPx = e.clientX - canvasDrag.startClientX;
        const pullDownPx = e.clientY - canvasDrag.startClientY;

        if (liftUpPx > 4 || canvasDrag.pourSession) {
          canvasDrag.pourSession = true;
          it.bottle.atFlask = true; // Strictly stay tilted at flask mouth!
          it.bottle.tiltExtra = clamp(liftUpPx / 46, 0, 1.0);
          state.pouring = (liftUpPx >= 5) && it.bottle.open && !it.stopper.inserted && state.bottleVol > 0.01;
          return;
        }

        // Only if user explicitly pulls the bottle AWAY right/downward (NOT lifting up!) do we undock it
        if (!canvasDrag.pourSession && (pullRightPx > 46 || pullDownPx > 46)) {
          state.pouring = false;
          it.bottle.atFlask = false;
          it.bottle.tiltExtra = 0;
          canvasDrag.kind = 'bottle';
          state.draggingKind = 'bottle';
          canvasDrag.offsetX = 0;
          canvasDrag.offsetY = 0;
        } else {
          return;
        }
      }

      // Free 2D movement of any item across the workspace!
      const k = canvasDrag.kind;
      const nx = clamp(wpt.x - canvasDrag.offsetX, 34, WORLD_W - 34);
      const ny = clamp(wpt.y - canvasDrag.offsetY, 46, FLOOR_Y + 14);

      if (canvasDrag.moved > 7) {
        if (k === 'flask') {
          it.flask.clamped = false;
          it.condenser.joinedFlask = false;
          it.flask.x = nx;
          it.flask.y = clamp(ny, 56, FLOOR_Y - FLASK_R + 4);
        } else if (k === 'condenser') {
          it.condenser.clamped = false;
          it.condenser.joinedFlask = false;
          it.outlet.joinedCondenser = false;
          it.condenser.x = nx;
          it.condenser.y = clamp(ny, 56, FLOOR_Y - 18);
        } else if (k === 'outlet') {
          it.outlet.joinedCondenser = false;
          it.outlet.x = nx;
          it.outlet.y = clamp(ny, 52, FLOOR_Y - 16);
        } else if (k === 'stopper') {
          it.stopper.inserted = false;
          it.stopper.x = nx;
          it.stopper.y = clamp(ny, 56, FLOOR_Y - 14);
        } else if (k === 'pump') {
          it.pump.inBasin = false;
          it.pump.x = nx;
          it.pump.y = clamp(ny, 56, FLOOR_Y - 16);
        } else if (k === 'hoseLow') {
          it.hoseLow.attached = false;
          it.hoseLow.x = nx;
          it.hoseLow.y = clamp(ny, 50, FLOOR_Y - 10);
        } else if (k === 'hoseHigh') {
          it.hoseHigh.attached = false;
          it.hoseHigh.x = nx;
          it.hoseHigh.y = clamp(ny, 50, FLOOR_Y - 10);
        } else if (k === 'bottle') {
          it.bottle.x = nx;
          it.bottle.y = clamp(ny, 56, FLOOR_Y - 34);
          // Live tilt-down preview as soon as bottle approaches flask mouth!
          if (it.flask.onBench && !isOverRightWarehouse(e.clientX, e.clientY) &&
              Math.hypot(nx - (g.flaskMouth.x + 26), ny - g.flaskMouth.y) < 58) {
            it.bottle.atFlask = true;
            it.bottle.tiltExtra = 0;
          } else {
            it.bottle.atFlask = false;
          }
        } else if (k === 'chips' && it.chips) {
          it.chips.inFlask = false;
          it.chips.x = nx;
          it.chips.y = clamp(ny, 56, FLOOR_Y - 8);
        } else if (k === 'hotplate') {
          it.hotplate.onJack = false;
          it.hotplate.x = nx;
          it.hotplate.y = clamp(ny, 82, FLOOR_Y + 4);
        } else if (k === 'labjack') {
          it.labjack.x = nx;
          it.labjack.y = clamp(ny, 96, FLOOR_Y + 4);
          if (it.hotplate.onJack && it.hotplate.onBench) {
            it.hotplate.x = it.labjack.x;
            it.hotplate.y = it.labjack.y - it.labjack.liftH;
          }
        } else if (['stand1', 'stand2', 'erlenmeyer', 'basin'].includes(k)) {
          it[k].x = nx;
          it[k].y = clamp(ny, 110, FLOOR_Y + 4);
          if (k === 'stand1' && it.flask.clamped) it.condenser.joinedFlask = false;
          if (k === 'stand2' && it.condenser.clamped) it.condenser.joinedFlask = false;
        }
      }

      if (CATALOG.some((c) => c.key === k)) {
        dom.stowOverlay.classList.toggle('visible', isOverRightWarehouse(e.clientX, e.clientY));
      }
    });

    function endBenchPointer(e) {
      activePointers.delete(e.pointerId);
      if (activePointers.size < 2) pinchState = null;
      if (!canvasDrag || e.pointerId !== canvasDrag.pointerId) return;

      const ds = canvasDrag;
      canvasDrag = null;
      state.draggingKind = null;
      state.pouring = false;
      dom.stowOverlay.classList.remove('visible');

      const k = ds.kind;

      // Ending a tilted-bottle pour: stop pouring, keep bottle tilted (`atFlask = true`)!
      if (k === 'bottle_tilted') {
        state.items.bottle.tiltExtra = 0;
        syncAllUI();
        return;
      }

      // Detached cap release: tap or drop near bottle neck closes the cap!
      if (k === 'bottle_cap_loose') {
        const b = state.items.bottle;
        const g = Renderer.getGeometry(state);
        const targetCapX = b.atFlask ? g.bottlePivot.x : b.x;
        const targetCapY = b.atFlask ? g.bottlePivot.y : (b.y - 37.5);
        if ((!ds.justOpened && ds.moved <= 7) || Math.hypot(b.capX - targetCapX, b.capY - targetCapY) < 42) {
          b.open = false;
          AudioFX.clink(960);
        } else if (Math.abs(b.capY - (FLOOR_Y - 5)) <= 20) {
          b.capY = FLOOR_Y - 5;
        }
        syncAllUI();
        return;
      }

      if (ds.moved <= 7) {
        if (k === 'pump' && state.items.pump.inBasin) {
          state.pumpOn = !state.pumpOn;
          AudioFX.click(state.pumpOn);
          syncAllUI();
          return;
        }
        if (k === 'stopper' && state.items.flask.onBench) {
          state.items.stopper.inserted = !state.items.stopper.inserted;
          if (!state.items.stopper.inserted) { state.items.stopper.x = 84; state.items.stopper.y = 220; }
          AudioFX.clink(state.items.stopper.inserted ? 980 : 1480);
          syncAllUI();
          return;
        }
      }

      // Dragged over Right Warehouse -> Stow item (chemical or tool) back to warehouse!
      if (CATALOG.some((c) => c.key === k) && isOverRightWarehouse(e.clientX, e.clientY)) {
        stowToWarehouse(k);
        return;
      }

      if (CATALOG.some((c) => c.key === k)) {
        tryAutoSnap(k);
        syncAllUI();
      }
    }

    cv.addEventListener('pointerup', endBenchPointer);
    cv.addEventListener('pointercancel', endBenchPointer);

    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      const rect = cv.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      const v = state._view || { cw: rect.width, ch: rect.height, baseScale: 1, scale: 1, ox: 0, oy: 0 };
      const wx = (sx - v.ox) / v.scale;
      const wy = (sy - v.oy) / v.scale;
      const nextZoom = clamp(state.zoom * (e.deltaY < 0 ? 1.1 : 0.91), 0.6, 2.4);
      state.zoom = nextZoom;
      const nextScale = v.baseScale * nextZoom;
      const baseOX = (v.cw - WORLD_W * v.baseScale) * 0.5;
      const baseOY = (v.ch - WORLD_H * v.baseScale) * 0.5;
      state.panX = sx - wx * nextScale - baseOX;
      state.panY = sy - wy * nextScale - baseOY;
      if (dom.lblZoom) dom.lblZoom.textContent = `${Math.round(nextZoom * 100)}%`;
    }, { passive: false });
  }

  // Global Warehouse -> Bench drag move/release (handles scroll vs drag with zero pointercancel!)
  window.addEventListener('pointermove', (e) => {
    if (!whDrag || e.pointerId !== whDrag.pointerId) return;
    const dx = e.clientX - whDrag.startX;
    const dy = e.clientY - whDrag.startY;
    const dist = Math.hypot(dx, dy);

    if (whDrag.mode === 'pending') {
      if (whDrag.pointerType === 'touch' && Math.abs(dy) > 9 && Math.abs(dy) > Math.abs(dx) * 1.25) {
        whDrag.mode = 'scroll';
      } else if (dx < -6 || dist > 8) {
        whDrag.mode = 'drag';
        showDragGhost(whDrag.key, whDrag.label, e.clientX, e.clientY);
        state.draggingKind = whDrag.key;
      }
    }

    if (whDrag.mode === 'scroll') {
      if (dom.invList) dom.invList.scrollTop = whDrag.startScrollTop - dy;
    } else if (whDrag.mode === 'drag') {
      if (e.cancelable) e.preventDefault();
      dom.dragGhost.style.left = `${e.clientX}px`;
      dom.dragGhost.style.top = `${e.clientY}px`;
    }
  }, { passive: false });

  function finishWarehouseDrag(e) {
    if (!whDrag || e.pointerId !== whDrag.pointerId) return;
    const d = whDrag;
    whDrag = null;
    if (dom.dragGhost) dom.dragGhost.hidden = true;
    state.draggingKind = null;

    if (d.mode === 'drag') {
      const wrapRect = (dom.canvasWrap || dom.benchCanvas).getBoundingClientRect();
      const rpRect = dom.rightPanel ? dom.rightPanel.getBoundingClientRect() : null;
      const inBenchBounds = (e.clientX >= wrapRect.left - 24 && e.clientX <= wrapRect.right + 24 &&
        e.clientY >= wrapRect.top - 40 && e.clientY <= wrapRect.bottom + 60) ||
        (rpRect && e.clientX < rpRect.left - 8 && e.clientX >= wrapRect.left - 30);

      if (inBenchBounds) {
        const wpt = screenToWorld(
          clamp(e.clientX, wrapRect.left + 28, wrapRect.right - 28),
          clamp(e.clientY, wrapRect.top + 28, wrapRect.bottom - 24)
        );
        spawnOrPlaceFromWarehouse(d.key, wpt.x, wpt.y);
      }
    }
  }
  window.addEventListener('pointerup', finishWarehouseDrag);
  window.addEventListener('pointercancel', finishWarehouseDrag);

  // -------------------- QUIZ MODAL & SIDEBAR CONTROLS --------------------

  function renderQuiz() {
    if (!dom.quizBody) return;
    let score = 0;
    QUIZ_ITEMS.forEach((it, idx) => { if (state.quizAnswers[idx] === it.ans) score++; });
    dom.quizBody.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="color:#4ade80;">Điểm số: ${score} / ${QUIZ_ITEMS.length}</strong>
        <button type="button" id="btnRetryQuiz" class="pill-btn">Làm lại</button>
      </div>
      ${QUIZ_ITEMS.map((it, qi) => `
        <div class="q-item">
          <div class="q-stem">${qi + 1}. ${it.q}</div>
          <div class="q-opts">
            ${it.opts.map((op, oi) => {
              const picked = state.quizAnswers[qi];
              let cls = 'q-opt';
              if (picked !== undefined) {
                if (oi === it.ans) cls += ' correct';
                else if (oi === picked) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" data-qi="${qi}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${op}</button>`;
            }).join('')}
          </div>
        </div>
      `).join('')}
    `;
    dom.quizBody.querySelectorAll('.q-opt').forEach((b) => {
      b.addEventListener('click', () => {
        state.quizAnswers[Number(b.dataset.qi)] = Number(b.dataset.oi);
        renderQuiz();
      });
    });
    const r = dom.quizBody.querySelector('#btnRetryQuiz');
    if (r) r.addEventListener('click', () => { state.quizAnswers = {}; renderQuiz(); });
  }

  function bindEvents() {
    document.querySelectorAll('.mode-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        resetAll(true);
      });
    });

    dom.btnUndo.addEventListener('click', undo);
    dom.btnAudio.addEventListener('click', () => {
      state.audioOn = !state.audioOn;
      AudioFX.setEnabled(state.audioOn);
      if (state.audioOn) AudioFX.click(true);
      syncAllUI();
    });
    dom.btnReset.addEventListener('click', () => { AudioFX.click(false); resetAll(true); });
    dom.btnStepAssist.addEventListener('click', performStepAssist);

    dom.btnCollapseLeft.addEventListener('click', () => {
      dom.leftPanel.classList.toggle('collapsed');
      dom.mainGrid.classList.toggle('left-collapsed', dom.leftPanel.classList.contains('collapsed'));
      dom.btnCollapseLeft.textContent = dom.leftPanel.classList.contains('collapsed') ? '›' : '‹';
    });
    dom.btnCollapseRight.addEventListener('click', () => {
      dom.rightPanel.classList.toggle('collapsed');
      dom.mainGrid.classList.toggle('right-collapsed', dom.rightPanel.classList.contains('collapsed'));
      dom.btnCollapseRight.textContent = dom.rightPanel.classList.contains('collapsed') ? '‹' : '›';
    });

    dom.sliderEthanol.addEventListener('input', (e) => {
      state.initialEthanolPct = Number(e.target.value) || 50;
      resetAll(true);
    });

    if (dom.sliderJack) {
      dom.sliderJack.addEventListener('input', (e) => {
        AudioFX.unlock();
        if (state.items.labjack && !state.items.labjack.onBench) state.items.labjack.onBench = true;
        setLabJackHeight(e.target.value, true);
        renderChecklist();
      });
    }

    dom.btnTempMinus.addEventListener('click', () => { setTargetTemp(state.targetTemp - 1, true); });
    dom.btnTempPlus.addEventListener('click', () => { setTargetTemp(state.targetTemp + 1, true); });
    dom.inputTargetTemp.addEventListener('change', (e) => setTargetTemp(e.target.value, true));
    dom.tempDial.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setTargetTemp(state.targetTemp - 1, true); }
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setTargetTemp(state.targetTemp + 1, true); }
    });

    let dialDrag = null;
    dom.tempDial.addEventListener('pointerdown', (e) => {
      AudioFX.unlock();
      dialDrag = { startX: e.clientX, startVal: state.targetTemp };
      try { dom.tempDial.setPointerCapture(e.pointerId); } catch (_) {}
    });
    dom.tempDial.addEventListener('pointermove', (e) => {
      if (!dialDrag) return;
      const dx = e.clientX - dialDrag.startX;
      setTargetTemp(dialDrag.startVal + dx * 0.65, true);
    });
    dom.tempDial.addEventListener('pointerup', () => { dialDrag = null; });
    dom.tempDial.addEventListener('pointercancel', () => { dialDrag = null; });

    dom.btnPumpToggle.addEventListener('click', () => {
      pushUndo();
      state.pumpOn = !state.pumpOn;
      AudioFX.click(state.pumpOn);
      syncAllUI();
    });
    dom.btnHeaterToggle.addEventListener('click', () => {
      pushUndo();
      state.heaterOn = !state.heaterOn;
      if (state.heaterOn) state.paused = false;
      AudioFX.click(state.heaterOn);
      syncAllUI();
    });
    dom.btnPlayPause.addEventListener('click', () => { state.paused = !state.paused; AudioFX.click(!state.paused); syncAllUI(); });
    dom.btnStopNow.addEventListener('click', () => {
      pushUndo();
      state.heaterOn = false; state.pumpOn = false; state.pouring = false;
      AudioFX.setSimmerIntensity(0);
      AudioFX.click(false); syncAllUI();
    });
    dom.selectSpeed.addEventListener('change', (e) => { state.speed = Number(e.target.value) || 2; });

    dom.btnActFlaskCap.addEventListener('click', () => {
      pushUndo();
      state.items.stopper.onBench = true;
      state.items.stopper.inserted = !state.items.stopper.inserted;
      if (!state.items.stopper.inserted) { state.items.stopper.x = 84; state.items.stopper.y = 220; }
      AudioFX.clink(state.items.stopper.inserted ? 980 : 1480);
      syncAllUI();
    });
    dom.btnActBottleCap.addEventListener('click', () => {
      pushUndo();
      state.items.bottle.onBench = true;
      if (!state.items.bottle.open) openBottleCap();
      else state.items.bottle.open = false;
      AudioFX.clink(state.items.bottle.open ? 1520 : 940);
      syncAllUI();
    });
    dom.btnActMoveBottle.addEventListener('click', () => {
      pushUndo();
      const b = state.items.bottle;
      b.onBench = true;
      b.atFlask = !b.atFlask;
      b.tiltExtra = 0;
      if (!b.atFlask) {
        b.x = 66;
        b.y = FLOOR_Y - 36;
      }
      AudioFX.snapJoint();
      syncAllUI();
    });

    const startPourBtn = () => {
      AudioFX.unlock();
      state.items.flask.onBench = true;
      state.items.bottle.onBench = true;
      state.items.stopper.inserted = false;
      if (!state.items.bottle.open) openBottleCap();
      state.items.bottle.atFlask = true;
      state.items.bottle.tiltExtra = 0.85;
      state.pouring = true;
      syncAllUI();
    };
    const stopPourBtn = () => {
      if (state.pouring) {
        state.pouring = false;
        state.items.bottle.tiltExtra = 0; // Stays tilted at flask mouth (`atFlask = true`)!
        syncAllUI();
      }
    };
    dom.btnActPour.addEventListener('pointerdown', startPourBtn);
    window.addEventListener('pointerup', stopPourBtn);
    window.addEventListener('pointercancel', stopPourBtn);

    if (dom.btnActBoilingChips) {
      dom.btnActBoilingChips.addEventListener('click', () => {
        pushUndo();
        if (!state.items.chips) state.items.chips = { onBench: true, x: 106, y: FLOOR_Y - 12, inFlask: false };
        state.items.chips.onBench = true;
        state.items.chips.inFlask = !state.items.chips.inFlask;
        AudioFX.clink(state.items.chips.inFlask ? 1320 : 920);
        syncAllUI();
      });
    }
    if (dom.btnActCondenserType) {
      dom.btnActCondenserType.addEventListener('click', () => {
        state.condenserType = state.condenserType === 'graham' ? 'liebig' : 'graham';
        AudioFX.click(true);
        syncAllUI();
      });
    }

    dom.btnActAutoSetup.addEventListener('click', () => {
      pushUndo();
      state.items = createAssembledItems();
      state.items.chips.onBench = true;
      state.items.chips.inFlask = true;
      if (state.loadedVol < 10) {
        state.loadedVol = 60.0;
        enforceConservation();
      }
      state.pumpOn = true;
      AudioFX.snapJoint();
      syncAllUI();
    });

    dom.btnToggleInset.addEventListener('click', () => { state.insetOpen = !state.insetOpen; syncAllUI(); });
    dom.btnZoomIn.addEventListener('click', () => { state.zoom = clamp(state.zoom + 0.15, 0.6, 2.4); syncAllUI(); });
    dom.btnZoomOut.addEventListener('click', () => { state.zoom = clamp(state.zoom - 0.15, 0.6, 2.4); syncAllUI(); });
    dom.btnZoomReset.addEventListener('click', () => { state.zoom = 1; state.panX = 0; state.panY = 0; syncAllUI(); });

    dom.invSearch.addEventListener('input', (e) => { state.invSearch = e.target.value; renderInventory(); });
    dom.invTabs.querySelectorAll('.inv-tab').forEach((t) => {
      t.addEventListener('click', () => {
        state.invFilter = t.dataset.tab;
        dom.invTabs.querySelectorAll('.inv-tab').forEach((x) => x.classList.toggle('active', x === t));
        renderInventory();
      });
    });

    dom.btnOpenQuiz.addEventListener('click', () => { renderQuiz(); dom.quizModal.hidden = false; });
    dom.btnCloseQuiz.addEventListener('click', () => { dom.quizModal.hidden = true; });
    dom.quizModal.addEventListener('click', (e) => { if (e.target === dom.quizModal) dom.quizModal.hidden = true; });

    // Fullscreen Focus Mode (standalone + embedded parent sync)
    let isFullscreen = false;
    let leftCollapsedBeforeFs = false;
    let rightCollapsedBeforeFs = false;

    function updateFsButtons() {
      const label = isFullscreen ? '✕ Thoát toàn màn hình' : '⛶ Toàn màn hình';
      if (dom.btnFullscreen) dom.btnFullscreen.textContent = label;
      if (dom.btnBenchFullscreen) dom.btnBenchFullscreen.textContent = label;
    }

    function setFullscreenMode(active, fromParent) {
      const next = !!active;
      if (next === isFullscreen) return;
      isFullscreen = next;
      document.documentElement.classList.toggle('is-fullscreen', isFullscreen);
      document.body.classList.toggle('is-fullscreen', isFullscreen);
      if (isFullscreen) {
        leftCollapsedBeforeFs = dom.leftPanel.classList.contains('collapsed');
        rightCollapsedBeforeFs = dom.rightPanel.classList.contains('collapsed');
        dom.leftPanel.classList.add('collapsed');
        dom.rightPanel.classList.add('collapsed');
        dom.mainGrid.classList.add('left-collapsed', 'right-collapsed');
        dom.btnCollapseLeft.textContent = '›';
        dom.btnCollapseRight.textContent = '‹';
        state.zoom = 1; state.panX = 0; state.panY = 0;
      } else {
        dom.leftPanel.classList.toggle('collapsed', leftCollapsedBeforeFs);
        dom.rightPanel.classList.toggle('collapsed', rightCollapsedBeforeFs);
        dom.mainGrid.classList.toggle('left-collapsed', leftCollapsedBeforeFs);
        dom.mainGrid.classList.toggle('right-collapsed', rightCollapsedBeforeFs);
        dom.btnCollapseLeft.textContent = leftCollapsedBeforeFs ? '›' : '‹';
        dom.btnCollapseRight.textContent = rightCollapsedBeforeFs ? '‹' : '›';
      }
      updateFsButtons();
      syncAllUI();
      if (!fromParent) {
        if (window.parent && window.parent !== window) {
          try {
            window.parent.postMessage({ type: isFullscreen ? 'chemlab-enter-fullscreen' : 'chemlab-exit-fullscreen' }, '*');
          } catch (_) {}
        } else if (isFullscreen && document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else if (!isFullscreen && document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      }
    }

    const toggleFs = () => setFullscreenMode(!isFullscreen, false);
    if (dom.btnFullscreen) dom.btnFullscreen.addEventListener('click', toggleFs);
    if (dom.btnBenchFullscreen) dom.btnBenchFullscreen.addEventListener('click', toggleFs);
    if (dom.btnFsControls) dom.btnFsControls.addEventListener('click', () => dom.btnCollapseLeft.click());
    if (dom.btnFsInventory) dom.btnFsInventory.addEventListener('click', () => dom.btnCollapseRight.click());
    if (dom.btnFsReset) dom.btnFsReset.addEventListener('click', () => dom.btnReset.click());

    window.addEventListener('message', (ev) => {
      const msg = ev && ev.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'chemlab-fullscreen') setFullscreenMode(!!msg.active, true);
      else if (msg.type === 'theme_change') {
        state.theme = msg.theme === 'light' ? 'light' : 'dark';
        document.body.classList.toggle('theme-light', state.theme === 'light');
      }
    });
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && isFullscreen && window.parent === window) setFullscreenMode(false, true);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isFullscreen) setFullscreenMode(false, false);
    });
    if (window.parent && window.parent !== window) {
      try { window.parent.postMessage({ type: 'chemlab-iframe-ready' }, '*'); } catch (_) {}
    }

    setupBenchGestures();
  }

  // -------------------- ANIMATION LOOP & BOOT --------------------

  let lastFrameTs = performance.now();
  let uiSyncAccum = 0;

  function tick(now) {
    const rawDt = Math.min(0.05, Math.max(0.001, (now - lastFrameTs) / 1000));
    lastFrameTs = now;

    stepSim(rawDt);
    Renderer.renderBench(dom.benchCanvas, dom.canvasWrap, state);
    Renderer.renderCloseup(dom.closeupCanvas, state);
    if (state.insetOpen) Renderer.renderCloseup(dom.insetCanvas, state);

    uiSyncAccum += rawDt;
    if (uiSyncAccum >= 0.12) {
      uiSyncAccum = 0;
      syncLiveMetrics();
      renderChart();
    }
    requestAnimationFrame(tick);
  }

  function init() {
    cacheDom();
    bindEvents();
    resetAll(true);
    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.DistillApp = {
    state,
    resetAll,
    spawnOrPlaceFromWarehouse,
    stowToWarehouse,
    setTargetTemp,
    setLabJackHeight,
    openBottleCap,
    enforceConservation
  };
})();
