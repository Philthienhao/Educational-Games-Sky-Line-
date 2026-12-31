/* ==========================================================================
   ChemLab Studio 2.5D — Application Controller
   1) NOBOOK-style Catalog Hub (112 KNTT GDPT 2018 Labs + My Experiments + Sandbox)
   2) 2.5D Lab Workbench (touch/pointer drag, pinch-zoom, warehouse gestures,
      Classroom Daylight / Studio Dark theme, JSON export/import, embedded iframe
      goal sync, fullscreen, bilingual VI/EN, Notebook/Safety/Save modals)
   ========================================================================== */
(function (global) {
  'use strict';
  const NS = (global.NobookLab = global.NobookLab || {});
  const I18n = NS.I18n;
  const Engine = NS.Engine;
  const Renderer = NS.Renderer25D;

  const STORAGE_MY_EXP = 'nobookChemLab_myExperiments_v1';
  const STORAGE_NOTES = 'nobookChemLab_studentNotes_v1';
  const STORAGE_THEME = 'nobookChemLab_theme_v1';

  const ui = {
    view: 'catalog',
    catalogTab: 'premium',
    topicFilter: 'all',
    gradeFilter: 'all',
    wbGradeFilter: 'all',
    catalogSearch: '',
    warehouseTab: 'chemicals',
    warehouseSearch: '',
    showAllWarehouse: false,
    notebookTab: 'theory',
    isFullscreen: false,
    leftCollapsedBeforeFs: false,
    rightCollapsedBeforeFs: false,
    myExperiments: [],
    quizAnswers: {},
    activeCustomExp: null
  };

  const TOOLS_CATALOG = [
    { id: 'test_tube', cat: 'glassware', icon: '🧪' },
    { id: 'beaker', cat: 'glassware', icon: '🥛' },
    { id: 'erlenmeyer', cat: 'glassware', icon: '⚗️' },
    { id: 'erlenmeyer_x', cat: 'glassware', icon: '❎' },
    { id: 'grad_cylinder', cat: 'glassware', icon: '📏' },
    { id: 'burette', cat: 'glassware', icon: '💉' },
    { id: 'pipette', cat: 'glassware', icon: '🧪' },
    { id: 'sep_funnel', cat: 'glassware', icon: '⏳' },
    { id: 'glass_funnel', cat: 'glassware', icon: '🔻' },
    { id: 'tube_rack', cat: 'glassware', icon: '🪵' },
    { id: 'dropper', cat: 'glassware', icon: '💧' },
    { id: 'spatula', cat: 'glassware', icon: '🥄' },
    { id: 'stir_rod', cat: 'glassware', icon: '🥢' },
    { id: 'delivery_tube', cat: 'glassware', icon: '🔌' },
    { id: 'watch_glass', cat: 'glassware', icon: '🥣' },
    { id: 'porcelain_dish', cat: 'glassware', icon: '🍲' },
    { id: 'wooden_clamp', cat: 'heating', icon: '🗜️' },
    { id: 'iron_stand', cat: 'heating', icon: '🗼' },
    { id: 'tripod', cat: 'heating', icon: '🔥' },
    { id: 'spirit_lamp', cat: 'heating', icon: '🔥' },
    { id: 'butane_lighter', cat: 'heating', icon: '🔥' },
    { id: 'matchbox', cat: 'heating', icon: '🧨' },
    { id: 'uv_lamp', cat: 'heating', icon: '🟣' },
    { id: 'water_bath', cat: 'heating', icon: '♨️' },
    { id: 'ice_bath', cat: 'heating', icon: '🧊' },
    { id: 'cold_trough', cat: 'special', icon: '🌊' },
    { id: 'o2_jar', cat: 'special', icon: '🫧' },
    { id: 'co2_jar', cat: 'special', icon: '☁️' },
    { id: 'cl2_jar', cat: 'special', icon: '☣️' },
    { id: 'iron_wire', cat: 'special', icon: '🌀' },
    { id: 'combustion_spoon', cat: 'special', icon: '🥄' },
    { id: 'pt_wire', cat: 'special', icon: '🎇' },
    { id: 'glowing_splint', cat: 'special', icon: '🪵' },
    { id: 'forceps', cat: 'special', icon: '✂️' },
    { id: 'magnet', cat: 'special', icon: '🧲' },
    { id: 'ph_meter', cat: 'special', icon: '📟' },
    { id: 'scale', cat: 'special', icon: '⚖️' },
    { id: 'calorimeter', cat: 'special', icon: '🌡️' },
    { id: 'stopwatch', cat: 'special', icon: '⏱️' },
    { id: 'thermometer', cat: 'special', icon: '🌡️' },
    { id: 'conductivity', cat: 'special', icon: '💡' },
    { id: 'lemon_cell', cat: 'special', icon: '🍋' },
    { id: 'electrolysis', cat: 'special', icon: '⚡' },
    { id: 'ethylene_rig', cat: 'special', icon: '⚗️' },
    { id: 'acetylene_rig', cat: 'special', icon: '🧪' },
    { id: 'filter_paper', cat: 'special', icon: '📄' },
    { id: 'cobalt_glass', cat: 'special', icon: '🔷' },
    { id: 'wash_bottle', cat: 'special', icon: '🧴' },
    { id: 'ph_chart', cat: 'special', icon: '🌈' }
  ];

  const el = {};

  function cacheDom() {
    const ids = [
      'catalogView', 'labApp', 'catLogoHome', 'myExpBadge', 'btnSidebarSandbox',
      'btnCatalogLang', 'catLangText', 'catalogSubLabel', 'catalogCountLabel',
      'catalogSearch', 'catalogTopicFilter', 'btnCatalogImportJson', 'importJsonInput', 'btnCatalogNewExp', 'catalogGradeBar',
      'catalogGrid', 'btnBackCatalog', 'wbHeaderTitle', 'wbHeaderSubtitle',
      'modeSegmented', 'speedSegmented', 'btnNotebook', 'btnSafety', 'btnSaveExp',
      'btnClearBench', 'btnReset', 'btnThemeToggle', 'btnGridToggle', 'btnSoundToggle', 'btnWbLang', 'btnFullscreen', 'leftPanel', 'rightPanel',
      'btnCollapseLeft', 'btnCollapseRight', 'btnToggleLeft', 'btnToggleRight',
      'btnFsLeft', 'btnFsRight', 'btnFsReset', 'btnFsSound', 'btnFsNotebook', 'btnBenchFullscreen',
      'wbGradeFilter', 'experimentList', 'quickGuideBox', 'ethyleneDeck', 'benchExpTag', 'canvasStage',
      'workbenchMain', 'embeddedLabWrap', 'embeddedLabFrame',
      'labCanvas', 'benchToolStrip', 'btnZoomReset', 'progressText', 'progressFill',
      'pourVolumeBar', 'pourVolLabel', 'pourVolSlider', 'btnPourConfirm', 'btnPourCancel',
      'warehouseSearch', 'warehouseScopeBar', 'warehouseScopeLabel', 'btnToggleWarehouseScope',
      'chemicalShelfBody', 'toolShelfBody', 'stowOverlay',
      'dragGhost', 'toastBanner', 'notebookModal', 'notebookTabs', 'notebookBody',
      'safetyModal', 'safetyBody', 'saveModal', 'saveExpName', 'saveExpDesc', 'btnExportJson', 'btnConfirmSave'
    ];
    ids.forEach((id) => { el[id] = document.getElementById(id); });
  }

  function loadLocalData() {
    try { const raw = global.localStorage && global.localStorage.getItem(STORAGE_MY_EXP); if (raw) ui.myExperiments = JSON.parse(raw) || []; } catch (_) { ui.myExperiments = []; }
    try { const rawNotes = global.localStorage && global.localStorage.getItem(STORAGE_NOTES); if (rawNotes) Engine.state.notesByExp = JSON.parse(rawNotes) || {}; } catch (_) {}
    try {
      const savedTheme = global.localStorage && global.localStorage.getItem(STORAGE_THEME);
      if (savedTheme === 'light' || savedTheme === 'dark') Engine.state.theme = savedTheme;
    } catch (_) {}
    applyTheme(Engine.state.theme || 'dark');
  }

  function applyTheme(themeName) {
    const t = themeName === 'light' ? 'light' : 'dark';
    Engine.state.theme = t;
    document.body.classList.toggle('theme-light', t === 'light');
    try { if (global.localStorage) global.localStorage.setItem(STORAGE_THEME, t); } catch (_) {}
    syncThemeButton();
    if (el.labApp && !el.labApp.hidden) {
      renderWarehouse();
      if (el.benchToolStrip && NS.WarehouseIcons) {
        el.benchToolStrip.querySelectorAll('.quick-tool-btn').forEach((btn) => {
          if (btn.dataset.toolId) NS.WarehouseIcons.drawToolIcon(btn.querySelector('canvas'), btn.dataset.toolId);
        });
      }
    }
    if (el.embeddedLabFrame && el.embeddedLabFrame.contentWindow) {
      try { el.embeddedLabFrame.contentWindow.postMessage({ type: 'theme_change', theme: t }, '*'); } catch (_) {}
    }
  }

  function syncThemeButton() {
    if (!el.btnThemeToggle) return;
    const isLight = Engine.state.theme === 'light';
    el.btnThemeToggle.textContent = isLight ? I18n.t('btnThemeDark') : I18n.t('btnThemeLight');
    el.btnThemeToggle.classList.toggle('btn-toggle-active', isLight);
  }

  function syncGridButton() {
    if (!el.btnGridToggle) return;
    el.btnGridToggle.classList.toggle('btn-toggle-active', !!Engine.state.showGrid);
  }

  function saveMyExperiments() {
    try { if (global.localStorage) global.localStorage.setItem(STORAGE_MY_EXP, JSON.stringify(ui.myExperiments)); } catch (_) {}
    updateMyExpBadge();
  }

  function saveStudentNotes() {
    try { if (global.localStorage) global.localStorage.setItem(STORAGE_NOTES, JSON.stringify(Engine.state.notesByExp)); } catch (_) {}
  }

  function updateMyExpBadge() {
    if (!el.myExpBadge) return;
    if (ui.myExperiments.length > 0) { el.myExpBadge.hidden = false; el.myExpBadge.textContent = String(ui.myExperiments.length); }
    else el.myExpBadge.hidden = true;
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!el.toastBanner) return;
    el.toastBanner.textContent = msg; el.toastBanner.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.toastBanner.hidden = true; }, 2400);
  }

  function applyI18n() {
    document.documentElement.lang = I18n.getLang();
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key) node.textContent = I18n.t(key);
    });
    if (el.catLangText) el.catLangText.textContent = I18n.t('langLabel');
    if (el.btnWbLang) el.btnWbLang.textContent = I18n.getLang().toUpperCase();
    if (el.catalogSearch) el.catalogSearch.placeholder = I18n.t('searchPlaceholder');
    if (el.warehouseSearch) el.warehouseSearch.placeholder = I18n.t('whSearchPlaceholder');
    if (el.saveExpName) el.saveExpName.placeholder = I18n.t('saveNamePlaceholder');
    if (el.saveExpDesc) el.saveExpDesc.placeholder = I18n.t('saveDescPlaceholder');

    updateFullscreenLabels();
    syncSoundButtons();
    syncThemeButton();
    syncGridButton();
    renderCatalog();
    if (ui.view === 'workbench') {
      renderWorkbenchChrome();
      renderWarehouse();
      if (!el.notebookModal.hidden) renderNotebookModal();
      if (!el.safetyModal.hidden) renderSafetyModal();
    }
  }

  // =========================================================================
  // CATALOG HUB
  // =========================================================================

  function showCatalog(tab) {
    if (tab) ui.catalogTab = tab;
    if (NS.Sound) NS.Sound.updateFizzIntensity(0);
    if (ui.isFullscreen) exitFullscreen();
    if (el.embeddedLabFrame) el.embeddedLabFrame.src = 'about:blank';
    if (el.embeddedLabWrap) el.embeddedLabWrap.hidden = true;
    if (el.labApp) el.labApp.classList.remove('is-embedded');
    ui.view = 'catalog';
    el.catalogView.hidden = false;
    el.labApp.hidden = true;
    document.querySelectorAll('.cat-nav-btn[data-cat-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-cat-tab') === ui.catalogTab);
    });
    renderCatalog();
  }

  // Shared offscreen canvas & cache for catalog thumbnails — avoids mounting 111
  // simultaneous GPU <canvas> backing stores in Chromium (which drops tiles/badges).
  const thumbDataUrlCache = new Map();
  let sharedThumbCanvas = null;
  let thumbObserver = null;

  function getThumbDataUrl(thumbType, expObj) {
    if (!NS.ThumbRenderer) return '';
    const cacheKey = `${thumbType || 'default'}|${expObj ? expObj.id : 'custom'}|${expObj && Array.isArray(expObj.reagents) ? expObj.reagents.join(',') : ''}`;
    if (thumbDataUrlCache.has(cacheKey)) return thumbDataUrlCache.get(cacheKey);
    if (!sharedThumbCanvas) {
      sharedThumbCanvas = document.createElement('canvas');
      sharedThumbCanvas.width = 560;
      sharedThumbCanvas.height = 350;
    }
    try {
      NS.ThumbRenderer.drawThumb(sharedThumbCanvas, thumbType, expObj);
      let dataUrl = '';
      try {
        dataUrl = sharedThumbCanvas.toDataURL('image/webp', 0.86);
        if (!dataUrl || !dataUrl.startsWith('data:image/webp')) {
          dataUrl = sharedThumbCanvas.toDataURL('image/jpeg', 0.88);
        }
      } catch (e) {
        dataUrl = sharedThumbCanvas.toDataURL('image/png');
      }
      thumbDataUrlCache.set(cacheKey, dataUrl);
      return dataUrl;
    } catch (e) {
      return '';
    }
  }

  function applyThumbToImg(imgEl, thumbType, expObj) {
    if (!imgEl || imgEl.dataset.rendered === '1') return;
    const url = getThumbDataUrl(thumbType, expObj);
    if (url) {
      imgEl.src = url;
      imgEl.dataset.rendered = '1';
    }
  }

  function renderCatalog() {
    if (!el.catalogGrid) return;
    const isMy = ui.catalogTab === 'my';
    el.catalogSubLabel.textContent = isMy ? I18n.t('catalogSubMy') : I18n.t('catalogSubPremium');
    el.catalogGradeBar.hidden = isMy;
    el.catalogTopicFilter.hidden = isMy;

    if (thumbObserver) {
      thumbObserver.disconnect();
      thumbObserver = null;
    }

    const q = (ui.catalogSearch || '').trim().toLowerCase();
    let items = [];

    if (isMy) {
      items = ui.myExperiments.filter((ex) => !q || (ex.name || '').toLowerCase().includes(q) || (ex.desc || '').toLowerCase().includes(q));
    } else {
      items = NS.EXPERIMENTS.filter((ex) => {
        if (ex.isSandbox) return false;
        if (ui.topicFilter !== 'all' && ex.topic !== ui.topicFilter) return false;
        if (ui.gradeFilter !== 'all' && ex.grade !== ui.gradeFilter) return false;
        if (q) {
          const hay = (I18n.pick(ex.title) + ' ' + I18n.pick(ex.summary) + ' ' + I18n.pick(ex.badge) + ' ' + (ex.lesson || '') + ' ' + (ex.reagents || []).join(' ')).toLowerCase();
          return hay.includes(q);
        }
        return true;
      });
    }

    el.catalogCountLabel.textContent = `${items.length} ${I18n.t('itemCountSuffix')}`;
    el.catalogGrid.innerHTML = '';

    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'catalog-empty';
      empty.innerHTML = `
        <h3>${isMy ? I18n.t('emptyMyExpTitle') : I18n.t('emptySearchTitle')}</h3>
        <p>${isMy ? I18n.t('emptyMyExpDesc') : I18n.t('emptySearchDesc')}</p>
        ${isMy ? `<button type="button" class="btn-primary-nobook" id="btnEmptySandbox">${I18n.t('btnNewExperiment')}</button>` : ''}
      `;
      el.catalogGrid.appendChild(empty);
      const emptyBtn = empty.querySelector('#btnEmptySandbox');
      if (emptyBtn) emptyBtn.addEventListener('click', () => openExperiment('sandbox'));
      return;
    }

    const pendingThumbs = new Map();
    if ('IntersectionObserver' in global) {
      thumbObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const img = entry.target;
            const meta = pendingThumbs.get(img);
            if (meta) {
              applyThumbToImg(img, meta.thumbType, meta.expObj);
              pendingThumbs.delete(img);
            }
            thumbObserver.unobserve(img);
          });
        },
        { root: el.catalogGridWrap || null, rootMargin: '420px 0px' }
      );
    }

    items.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'exp-card';
      const title = isMy ? item.name : I18n.pick(item.title);
      const desc = isMy ? (item.desc || I18n.t('exploreCardDesc')) : I18n.pick(item.summary);
      const badge = isMy ? 'MY LAB' : I18n.pick(item.badge);
      const thumbType = isMy ? (item.thumbType || 'sandbox') : item.thumbType;
      const modeTag = (!isMy && item.embeddedUrl) ? 'LAB 2.5D CHUYÊN SÂU' : '2.5D TƯƠNG TÁC';
      const reagentChipsHtml = (!isMy && Array.isArray(item.reagents) && item.reagents.length)
        ? `<div class="exp-reagent-row">${item.reagents.slice(0, 4).map((rid) => {
            const ch = NS.CHEMICALS && NS.CHEMICALS[rid];
            if (!ch) return '';
            const dotCol = ch.accent || '#38bdf8';
            return `<span class="exp-reagent-chip"><span class="exp-reagent-dot" style="background:${dotCol};"></span>${escapeHtml(ch.formula)}</span>`;
          }).join('')}</div>`
        : '';

      card.innerHTML = `
        <div class="exp-card-thumb">
          <img class="exp-card-thumb-img" alt="${escapeHtml(title)}" decoding="async" />
          <span class="exp-card-mode-tag">${modeTag}</span>
          <span class="exp-card-badge ${isMy ? 'badge-sandbox' : ''}">${escapeHtml(badge)}</span>
        </div>
        <div class="exp-card-body">
          <h3 class="exp-card-title">${escapeHtml(title)}</h3>
          <p class="exp-card-desc">${escapeHtml(desc)}</p>
          ${reagentChipsHtml}
          <div class="exp-card-foot">
            <span class="exp-card-open">${I18n.t('cardOpen')} →</span>
            ${isMy ? `<button type="button" class="exp-card-del" data-del="${item.id}">${I18n.t('cardDelete')}</button>` : ''}
          </div>
        </div>
      `;

      const thumbImg = card.querySelector('img.exp-card-thumb-img');
      const expObjForThumb = isMy ? null : item;
      if (index < 12 || !thumbObserver) {
        applyThumbToImg(thumbImg, thumbType, expObjForThumb);
      } else {
        pendingThumbs.set(thumbImg, { thumbType, expObj: expObjForThumb });
        thumbObserver.observe(thumbImg);
      }

      card.addEventListener('click', (e) => {
        const delBtn = e.target.closest('.exp-card-del');
        if (delBtn) {
          e.stopPropagation();
          ui.myExperiments = ui.myExperiments.filter((x) => x.id !== item.id);
          saveMyExperiments();
          renderCatalog();
          return;
        }
        if (isMy) openExperiment('sandbox', item);
        else openExperiment(item.id);
      });

      el.catalogGrid.appendChild(card);
    });
  }

  // =========================================================================
  // WORKBENCH CHROME
  // =========================================================================

  function openExperiment(expId, customExpObj) {
    if (NS.Sound) NS.Sound.updateFizzIntensity(0);
    ui.view = 'workbench';
    ui.activeCustomExp = customExpObj || null;
    el.catalogView.hidden = true;
    el.labApp.hidden = false;

    const expObj = (!customExpObj) ? NS.EXPERIMENT_MAP[expId] : null;
    const isEmbedded = !!(expObj && expObj.embeddedUrl);
    el.labApp.classList.toggle('is-embedded', isEmbedded);
    if (el.embeddedLabWrap) el.embeddedLabWrap.hidden = !isEmbedded;

    if (isEmbedded) {
      Engine.loadExperiment(expId);
      if (el.embeddedLabFrame) el.embeddedLabFrame.src = expObj.embeddedUrl;
      el.wbHeaderTitle.textContent = I18n.t('appBrand');
      el.wbHeaderSubtitle.textContent = I18n.pick(expObj.title);
      return;
    } else if (el.embeddedLabFrame && el.embeddedLabFrame.src !== 'about:blank') {
      el.embeddedLabFrame.src = 'about:blank';
    }

    Renderer.init(el.labCanvas);
    Renderer.syncCanvasSize();

    if (customExpObj && customExpObj.snapshot) {
      Engine.loadExperiment('sandbox', customExpObj.snapshot);
      Engine.state.mode = 'explore';
      ui.showAllWarehouse = true;
    } else {
      Engine.loadExperiment(expId);
      const exp = NS.EXPERIMENT_MAP[expId];
      if (exp && exp.grade && exp.grade !== 'all') {
        ui.wbGradeFilter = exp.grade;
        if (el.wbGradeFilter) el.wbGradeFilter.value = exp.grade;
      }
      if (expId === 'sandbox') {
        Engine.state.mode = 'explore';
        ui.showAllWarehouse = true;
      } else {
        if (Engine.state.mode === 'explore') Engine.state.mode = 'guide';
        if (Engine.state.mode === 'practice') {
          Engine.clearBench();
          if (el.rightPanel && !ui.isFullscreen) el.rightPanel.classList.remove('collapsed');
        }
        ui.showAllWarehouse = false;
      }
    }
    ui.warehouseSearch = '';
    if (el.warehouseSearch) el.warehouseSearch.value = '';

    syncModeButtons();
    syncSoundButtons();
    renderWorkbenchChrome();
    renderWarehouse();
    scheduleResize(() => (ui.isFullscreen ? fitCameraForFullscreen(true) : autoFitIntegratedRig()));
  }

  function renderWorkbenchChrome() {
    const exp = NS.EXPERIMENT_MAP[Engine.state.experimentId] || NS.EXPERIMENTS[0];
    const title = ui.activeCustomExp ? ui.activeCustomExp.name : I18n.pick(exp.title);
    const shortTitle = ui.activeCustomExp ? ui.activeCustomExp.name : I18n.pick(exp.shortTitle);

    el.wbHeaderTitle.textContent = I18n.t('appBrand');
    el.wbHeaderSubtitle.textContent = title;
    el.benchExpTag.textContent = shortTitle;

    // Quick guide box at top of left panel so procedure is always visible without scrolling 100 items!
    if (Engine.state.mode === 'practice') {
      el.quickGuideBox.innerHTML = `<h4>🔒 ${I18n.t('practiceLockTitle')}</h4><p style="margin:0;">${I18n.t('practiceLockDesc')}</p>`;
    } else if (Engine.state.mode === 'explore' || exp.isSandbox) {
      el.quickGuideBox.innerHTML = `
        <h4>✨ ${I18n.t('exploreCardTitle')}</h4>
        <p style="margin:0 0 8px;">${I18n.t('exploreCardDesc')}</p>
        <div class="guide-actions"><button type="button" class="btn btn-xs btn-accent" id="btnGuideNotebook">${I18n.t('guideOpenNotebook')}</button></div>
      `;
    } else {
      const steps = I18n.pick(exp.steps) || [];
      el.quickGuideBox.innerHTML = `
        <h4>${I18n.t('guideStepsHeading')} ${exp.lesson ? '· ' + escapeHtml(exp.lesson) : ''}</h4>
        <ol>${steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol>
        <div class="guide-actions">
          <button type="button" class="btn btn-xs" id="btnPlaceSampleReagents">${I18n.t('guidePlaceReagents')}</button>
          <button type="button" class="btn btn-xs btn-accent" id="btnGuideNotebook">${I18n.t('guideOpenNotebook')}</button>
        </div>
      `;
    }

    const nbBtn = el.quickGuideBox.querySelector('#btnGuideNotebook');
    if (nbBtn) nbBtn.addEventListener('click', () => openNotebookModal('theory'));
    const placeBtn = el.quickGuideBox.querySelector('#btnPlaceSampleReagents');
    if (placeBtn) {
      placeBtn.addEventListener('click', () => {
        (exp.reagents || []).forEach((chemId, idx) => {
          if (!Engine.state.bottles.some((b) => b.chemId === chemId)) {
            Engine.spawnItem('chemical', chemId, 380 + idx * 62, Engine.getFloorY());
          }
        });
      });
    }

    // Filtered experiment list by selected grade
    el.experimentList.innerHTML = '';
    NS.EXPERIMENTS.filter((item) => ui.wbGradeFilter === 'all' || item.grade === ui.wbGradeFilter || item.isSandbox).forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'exp-mini-btn' + (item.id === Engine.state.experimentId && !ui.activeCustomExp ? ' active' : '');
      btn.innerHTML = `
        <span class="exp-mini-badge">${escapeHtml(I18n.pick(item.badge))}</span>
        <span class="exp-mini-name">${escapeHtml(I18n.pick(item.shortTitle))}</span>
      `;
      btn.addEventListener('click', () => openExperiment(item.id));
      el.experimentList.appendChild(btn);
    });

    // Bottom quick-spawn tool strip (hidden in Self-Practice so students fetch apparatus from Warehouse)
    const isPracticeMode = Engine.state.mode === 'practice';
    el.benchToolStrip.innerHTML = '';
    el.benchToolStrip.style.display = isPracticeMode ? 'none' : '';
    if (!isPracticeMode) {
      const quickIds = (exp.quickTools && exp.quickTools.length)
        ? exp.quickTools
        : ['test_tube', 'tube_rack', 'dropper', 'spatula', 'wooden_clamp', 'spirit_lamp', 'matchbox', 'water_bath'];
      quickIds.forEach((tid) => {
        const toolMeta = TOOLS_CATALOG.find((t) => t.id === tid);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quick-tool-btn';
        btn.dataset.toolId = tid;
        const shortKey = `short_${tid}`;
        const label = I18n.t(shortKey) !== shortKey ? I18n.t(shortKey) : I18n.t(`tool_${tid}`);
        if (NS.WarehouseIcons) {
          btn.innerHTML = `<canvas></canvas><span>${escapeHtml(label)}</span>`;
          NS.WarehouseIcons.drawToolIcon(btn.querySelector('canvas'), tid);
        } else {
          btn.textContent = `${toolMeta ? toolMeta.icon + ' ' : ''}${label}`;
        }
        btn.addEventListener('click', () => Engine.spawnItem('tool', tid));
        el.benchToolStrip.appendChild(btn);
      });
    }

    updateProgressUI();
    renderEthyleneDeck();
  }

  function renderEthyleneDeck() {
    if (!el.ethyleneDeck) return;
    const ethRig = Engine.state.ethyleneRigs && Engine.state.ethyleneRigs[0];
    const acRig = Engine.state.acetyleneRigs && Engine.state.acetyleneRigs[0];
    if (acRig && !ethRig) {
      renderAcetyleneDeck(acRig);
      return;
    }
    const rig = ethRig;
    if (!rig) {
      el.ethyleneDeck.hidden = true;
      el.ethyleneDeck.dataset.deckType = '';
      el.ethyleneDeck.innerHTML = '';
      return;
    }
    el.ethyleneDeck.dataset.deckType = 'ethylene';
    el.ethyleneDeck.hidden = false;
    const isVi = I18n.getLang() === 'vi';
    el.ethyleneDeck.innerHTML = `
      <div class="eth-head">
        <span class="eth-title">⚗️ ETHYLENE LAB · C₂H₄</span>
        <span id="ethStepPill" class="eth-step-pill">01/04</span>
      </div>
      <div class="eth-metrics">
        <div class="eth-metric"><div class="eth-metric-lbl">${isVi ? 'Nhiệt độ' : 'Temp'}</div><div id="ethValTemp" class="eth-metric-val">25.0°C</div></div>
        <div class="eth-metric"><div class="eth-metric-lbl">${isVi ? 'Ethanol còn' : 'Ethanol'}</div><div id="ethValEth" class="eth-metric-val">12.0 mL</div></div>
        <div class="eth-metric"><div class="eth-metric-lbl">${isVi ? 'Khí C₂H₄' : 'Gas C₂H₄'}</div><div id="ethValGas" class="eth-metric-val">0.0 mL</div></div>
        <div class="eth-metric"><div class="eth-metric-lbl">${isVi ? 'Đuổi khí' : 'Air Purge'}</div><div id="ethValPurge" class="eth-metric-val">0%</div></div>
      </div>
      <div class="eth-row">
        <button type="button" id="ethBtnHeater" class="eth-btn">⚡ ${isVi ? 'Bếp điện: TẮT' : 'Heater: OFF'}</button>
        <button type="button" id="ethBtnStop" class="eth-btn danger">⛔ ${isVi ? 'Dừng' : 'Stop'}</button>
      </div>
      <div class="eth-slider-block">
        <div class="eth-slider-top">
          <span>${isVi ? 'Nhiệt độ mục tiêu (170°C tối ưu)' : 'Target Temp (170°C optimal)'}</span>
          <strong id="ethTargetLbl">${rig.targetTemp}°C</strong>
        </div>
        <input id="ethSliderTemp" type="range" min="20" max="200" step="5" value="${rig.targetTemp}" />
      </div>
      <div class="eth-slider-block">
        <div class="eth-slider-top">
          <span>${isVi ? 'Lưu lượng dẫn khí' : 'Gas Flow Rate'}</span>
          <strong id="ethFlowLbl">${rig.gasFlowPct}%</strong>
        </div>
        <input id="ethSliderFlow" type="range" min="20" max="100" step="5" value="${rig.gasFlowPct}" />
      </div>
      <div class="eth-row">
        <button type="button" id="ethBtnFlow" class="eth-btn active">${isVi ? '💨 Dòng khí: MỞ' : '💨 Flow: ON'}</button>
        <button type="button" id="ethBtnNaOH" class="eth-btn active">${isVi ? '🫧 Rửa NaOH: BẬT' : '🫧 NaOH: ON'}</button>
      </div>
      <div id="ethWarnBox" class="eth-warn" hidden></div>
      <div id="ethGasInfo" class="eth-gas-info"></div>
      <div class="eth-row">
        <button type="button" id="ethDestBr2" class="eth-btn active">🧪 ${isVi ? 'Nước Br₂' : 'Br₂ Water'}</button>
        ${rig.showKMnO4 ? `<button type="button" id="ethDestKMnO4" class="eth-btn">🟣 KMnO₄</button>` : ''}
        <button type="button" id="ethDestBurn" class="eth-btn">🔥 ${isVi ? 'Đốt cháy' : 'Burn C₂H₄'}</button>
      </div>
      <div id="ethMonitorBox" class="eth-monitor"></div>
      <div class="eth-row">
        <button type="button" id="ethBtnSnap" class="eth-btn">📊 ${isVi ? 'Lưu lần đo' : 'Save Run'} (<span id="ethSnapCount">0</span>/2)</button>
        <button type="button" id="ethBtnClearSnap" class="eth-btn" style="flex:0 0 auto;min-width:48px;">${isVi ? 'Xóa' : 'Clear'}</button>
      </div>
      <div id="ethSnapList" class="eth-snap-list"></div>
    `;

    el.ethyleneDeck.querySelector('#ethBtnHeater').addEventListener('click', () => { Engine.toggleEthyleneHeater(rig); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#ethBtnStop').addEventListener('click', () => { Engine.emergencyStopEthylene(rig); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#ethSliderTemp').addEventListener('input', (e) => {
      Engine.setEthyleneTargetTemp(rig, e.target.value);
      syncEthyleneDeckLive();
    });
    el.ethyleneDeck.querySelector('#ethSliderFlow').addEventListener('input', (e) => {
      Engine.setEthyleneGasFlow(rig, e.target.value);
      syncEthyleneDeckLive();
    });
    el.ethyleneDeck.querySelector('#ethBtnFlow').addEventListener('click', () => { Engine.toggleEthyleneGasFlow(rig); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#ethBtnNaOH').addEventListener('click', () => { Engine.toggleEthyleneNaOH(rig); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#ethDestBr2').addEventListener('click', () => { Engine.setEthyleneDestination(rig, 'br2'); syncEthyleneDeckLive(); });
    const kmBtn = el.ethyleneDeck.querySelector('#ethDestKMnO4');
    if (kmBtn) kmBtn.addEventListener('click', () => { Engine.setEthyleneDestination(rig, 'kmno4'); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#ethDestBurn').addEventListener('click', () => { Engine.setEthyleneDestination(rig, 'burn'); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#ethBtnSnap').addEventListener('click', () => { Engine.saveEthyleneSnapshot(rig); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#ethBtnClearSnap').addEventListener('click', () => { Engine.clearEthyleneSnapshots(rig); syncEthyleneDeckLive(); });

    syncEthyleneDeckLive();
  }

  function renderAcetyleneDeck(rig) {
    if (!el.ethyleneDeck || !rig) return;
    el.ethyleneDeck.dataset.deckType = 'acetylene';
    el.ethyleneDeck.hidden = false;
    const isVi = I18n.getLang() === 'vi';
    el.ethyleneDeck.innerHTML = `
      <div class="eth-head">
        <span class="eth-title">⚗️ ${isVi ? 'ACETYLENE · C₂H₂ (HÌNH 16.6)' : 'ACETYLENE · C₂H₂ (FIG. 16.6)'}</span>
        <span id="acStepPill" class="eth-step-pill">01/03</span>
      </div>
      <div class="eth-metrics">
        <div class="eth-metric"><div class="eth-metric-lbl">${isVi ? 'H₂O (Phễu chiết)' : 'Funnel H₂O'}</div><div id="acValWater" class="eth-metric-val">18%</div></div>
        <div class="eth-metric"><div class="eth-metric-lbl">${isVi ? 'Đất đèn CaC₂' : 'CaC₂ Solid'}</div><div id="acValCaC2" class="eth-metric-val">100%</div></div>
        <div class="eth-metric"><div class="eth-metric-lbl">${isVi ? 'Bình rửa NaOH' : 'NaOH Wash'}</div><div id="acValNaOH" class="eth-metric-val">0%</div></div>
        <div class="eth-metric"><div class="eth-metric-lbl">${isVi ? 'Khí C₂H₂ sinh' : 'C₂H₂ Gas'}</div><div id="acValGas" class="eth-metric-val">0.0 mL</div></div>
      </div>
      <div class="eth-row">
        <button type="button" id="acValve0" class="eth-btn">⏹ ${isVi ? 'Đóng khóa' : 'Close'}</button>
        <button type="button" id="acValve1" class="eth-btn">💧 ${isVi ? 'Nhỏ chậm' : 'Slow Drip'}</button>
        <button type="button" id="acValve2" class="eth-btn">💧💧 ${isVi ? 'Nhỏ nhanh' : 'Fast'}</button>
      </div>
      <div class="eth-row">
        <button type="button" id="acBtnReassemble" class="eth-btn">🔄 ${isVi ? 'Lắp lại chuẩn' : 'Reassemble'}</button>
        <button type="button" id="acBtnLabels" class="eth-btn active">🏷️ ${isVi ? 'Chú thích: BẬT' : 'Labels: ON'}</button>
      </div>
      <div id="acWarnBox" class="eth-warn" hidden></div>
      <div id="acGasInfo" class="eth-gas-info"></div>
      <div id="acMonitorBox" class="eth-monitor"></div>
      <div class="eth-row">
        <button type="button" id="acBtnQuickFill" class="eth-btn active">⚡ ${isVi ? 'Nạp nhanh hóa chất' : 'Quick Fill All'}</button>
        <button type="button" id="acBtnRefillCaC2" class="eth-btn" style="flex:0 0 auto;">+ CaC₂</button>
      </div>
    `;

    el.ethyleneDeck.querySelector('#acValve0').addEventListener('click', () => { Engine.setAcetyleneValve(rig, 0); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#acValve1').addEventListener('click', () => { Engine.setAcetyleneValve(rig, 1); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#acValve2').addEventListener('click', () => { Engine.setAcetyleneValve(rig, 2); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#acBtnReassemble').addEventListener('click', () => { Engine.reassembleAcetyleneRig(rig); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#acBtnLabels').addEventListener('click', () => { Engine.toggleAcetyleneLabels(rig); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#acBtnQuickFill').addEventListener('click', () => { Engine.quickFillAcetyleneLab(rig); syncEthyleneDeckLive(); });
    el.ethyleneDeck.querySelector('#acBtnRefillCaC2').addEventListener('click', () => { Engine.refillAcetyleneCaC2(rig); syncEthyleneDeckLive(); });

    syncAcetyleneDeckLive(rig);
  }

  function syncAcetyleneDeckLive(rig) {
    if (!el.ethyleneDeck || !rig) return;
    const isVi = I18n.getLang() === 'vi';
    const q = (id) => el.ethyleneDeck.querySelector('#' + id);

    const goals = Engine.state.achievedGoals || {};
    let stepNum = 1;
    if (rig.waterLevel > 0.35 || rig.naohWash || rig.valveMode > 0) stepNum = 2;
    if (goals.acetylene_br2 || goals.acetylene_kmno4 || goals.acetylene_agno3) stepNum = 3;
    const sp = q('acStepPill'); if (sp) sp.textContent = `0${stepNum}/03`;

    const vw = q('acValWater'); if (vw) vw.textContent = `${Math.round(rig.waterLevel * 100)}%`;
    const vc = q('acValCaC2'); if (vc) vc.textContent = `${Math.round(rig.cac2Left * 100)}%`;
    const vn = q('acValNaOH'); if (vn) vn.textContent = rig.naohWash ? `${Math.round(rig.naohLevel * 100)}% ✓` : (isVi ? 'Trống' : 'Empty');
    const vg = q('acValGas'); if (vg) vg.textContent = `${rig.gasGenerated.toFixed(1)} mL`;

    [0, 1, 2].forEach((m) => {
      const b = q(`acValve${m}`);
      if (!b) return;
      b.classList.toggle('active', rig.valveMode === m && m === 1);
      b.classList.toggle('hot-on', rig.valveMode === m && m === 2);
      b.classList.toggle('danger', rig.valveMode === m && m === 0);
    });

    const bl = q('acBtnLabels');
    if (bl) {
      bl.classList.toggle('active', rig.showLabels !== false);
      bl.textContent = rig.showLabels !== false ? (isVi ? '🏷️ Chú thích: BẬT' : '🏷️ Labels: ON') : (isVi ? '🏷️ Chú thích: TẮT' : '🏷️ Labels: OFF');
    }

    const warnEl = q('acWarnBox');
    if (warnEl) {
      const warns = [];
      if (!rig.sepInFlask) warns.push(isVi ? '🔓 Phễu chiết đang tháo rời khỏi cổ bình cầu.' : '🔓 Dropping funnel detached from flask.');
      if (!rig.sleeve1Connected || !rig.sleeve2Connected) warns.push(isVi ? '🔌 Có khớp nối ống cao su đang tháo rời — khí chưa thông kín!' : '🔌 A rubber tubing sleeve is disconnected!');
      if (!rig.washStopperSeated) warns.push(isVi ? '🧴 Nút 2 lỗ bình rửa đang mở — mở nắp lọ NaOH, đưa sát miệng bình để nghiêng rồi kéo đáy lọ lên để rót!' : '🧴 Wash bottle open — uncap NaOH bottle, hold near mouth to tilt, then lift bottle bottom up to pour!');
      else if (!rig.naohWash) warns.push(isVi ? '⚠️ Bình rửa khí chưa có dd NaOH (tháo nút 2 lỗ, mở nắp lọ NaOH → đưa sát miệng → kéo đáy lọ lên để rót).' : '⚠️ Wash bottle empty (unplug 2-hole stopper, uncap NaOH → tilt near mouth → lift bottom to pour).');
      if (rig.waterLevel <= 0.02) warns.push(isVi ? '💧 Phễu chiết hết nước — kéo mở nút đỉnh phễu, đặt phễu thủy tinh, đưa cốc H₂O lại gần rồi kéo đáy cốc lên để rót.' : '💧 Dropping funnel empty — drag off top stopper, seat glass funnel, tilt H₂O beaker near rim & lift bottom.');
      if (rig.cac2Left <= 0.02) warns.push(isVi ? '🪨 Bình cầu hết CaC₂ — nhấn "+ CaC₂" hoặc tháo phễu để xúc thêm.' : '🪨 CaC₂ depleted — click "+ CaC₂".');
      warnEl.hidden = warns.length === 0;
      warnEl.innerHTML = warns.join('<br/>');
    }

    const gasEl = q('acGasInfo');
    if (gasEl) {
      gasEl.innerHTML = isVi
        ? `<strong>Cách rót &amp; tháo lắp:</strong> Kéo tháo nút phễu/nắp lọ như nhau; đưa lọ/cốc sát miệng để nghiêng sẵn rồi <strong>chạm đáy kéo lên</strong> để rót, thả tay để ngừng, kéo thân ra &amp; đậy lại.`
        : `<strong>Pour &amp; modular tips:</strong> Drag stoppers off like bottle caps; hold bottle/beaker near mouth to tilt, then <strong>lift bottom up</strong> to pour, release to stop, drag body away &amp; recap.`;
    }

    // Live monitor for the currently docked real test tube!
    const mon = q('acMonitorBox');
    if (mon) {
      const dst = rig.targetVesselUid ? Engine.state.vessels.find((v) => v.uid === rig.targetVesselUid && v.kind === 'tube') : null;
      if (!dst) {
        mon.innerHTML = `<div class="eth-mon-head"><span>${isVi ? 'Đầu ống dẫn khí' : 'Delivery Outlet'}</span><span style="opacity:0.75;">${isVi ? 'Chưa cắm vào ống nghiệm' : 'Not in a test tube'}</span></div>`;
      } else if (dst.liquidVol < 1.5) {
        mon.innerHTML = `<div class="eth-mon-head"><span>${isVi ? 'Ống nghiệm đang cắm' : 'Docked Test Tube'}</span><span style="opacity:0.75;">${isVi ? 'Đang trống (nhỏ Br₂/KMnO₄)' : 'Empty (add Br₂/KMnO₄)'}</span></div>`;
      } else if ((dst.reagents.Br2_aq || 0) > 0.25) {
        const rem = Math.max(0, Math.min(1, 1 - (dst.br2ReactProg || 0)));
        const pct = Math.round(rem * 100);
        const colLbl = pct > 55 ? (isVi ? 'Vàng cam' : 'Orange') : (pct > 15 ? (isVi ? 'Vàng nhạt' : 'Pale') : (isVi ? 'Mất màu' : 'Colorless'));
        const dotCol = `rgba(${Math.round(dst.liquidRGBA[0])},${Math.round(dst.liquidRGBA[1])},${Math.round(dst.liquidRGBA[2])},${Math.max(0.45, dst.liquidRGBA[3])})`;
        mon.innerHTML = `<div class="eth-mon-head"><span>${isVi ? 'Ống thử Nước Br₂' : 'Br₂ Test Tube'}: ${pct}%</span><span class="eth-swatch-pill"><span class="eth-swatch-dot" style="background:${dotCol};"></span>${colLbl}</span></div>`;
      } else if ((dst.reagents.KMnO4_aq || 0) > 0.25) {
        const rem = Math.max(0, Math.min(1, 1 - (dst.kmno4ReactProg || 0)));
        const pct = Math.round(rem * 100);
        const colLbl = pct > 55 ? (isVi ? 'Tím đậm' : 'Purple') : (pct > 15 ? (isVi ? 'Nhạt + MnO₂↓' : 'Fading + MnO₂↓') : (isVi ? 'Mất màu + MnO₂↓' : 'Clear + MnO₂↓'));
        const dotCol = `rgba(${Math.round(dst.liquidRGBA[0])},${Math.round(dst.liquidRGBA[1])},${Math.round(dst.liquidRGBA[2])},${Math.max(0.45, dst.liquidRGBA[3])})`;
        mon.innerHTML = `<div class="eth-mon-head"><span>${isVi ? 'Ống thử KMnO₄' : 'KMnO₄ Test Tube'}: ${pct}%</span><span class="eth-swatch-pill"><span class="eth-swatch-dot" style="background:${dotCol};"></span>${colLbl}</span></div>`;
      } else {
        mon.innerHTML = `<div class="eth-mon-head"><span>${isVi ? 'Ống nghiệm đang cắm' : 'Docked Test Tube'}</span><span>${Math.round(dst.liquidVol)}% ${isVi ? 'dung dịch' : 'filled'}</span></div>`;
      }
    }
  }

  function syncEthyleneDeckLive() {
    if (!el.ethyleneDeck) return;
    const ethRig = Engine.state.ethyleneRigs && Engine.state.ethyleneRigs[0];
    const acRig = Engine.state.acetyleneRigs && Engine.state.acetyleneRigs[0];
    if (acRig && !ethRig) {
      if (el.ethyleneDeck.hidden || el.ethyleneDeck.dataset.deckType !== 'acetylene') {
        renderAcetyleneDeck(acRig);
      } else {
        syncAcetyleneDeckLive(acRig);
      }
      return;
    }
    if (!ethRig) {
      if (!el.ethyleneDeck.hidden) {
        el.ethyleneDeck.hidden = true;
        el.ethyleneDeck.dataset.deckType = '';
        el.ethyleneDeck.innerHTML = '';
      }
      return;
    }
    if (el.ethyleneDeck.hidden || el.ethyleneDeck.dataset.deckType !== 'ethylene') {
      renderEthyleneDeck();
      return;
    }
    const rig = ethRig;
    const isVi = I18n.getLang() === 'vi';
    const q = (id) => el.ethyleneDeck.querySelector('#' + id);

    // 4-step indicator matching Ethylene Lab
    let stepNum = 1;
    if (rig.heaterOn || rig.temp > 35) stepNum = 2;
    if (rig.airPurged >= 20) stepNum = 3;
    if (rig.airPurged >= 75) stepNum = 4;
    const stepPill = q('ethStepPill');
    if (stepPill) stepPill.textContent = `0${stepNum}/04`;

    const vt = q('ethValTemp'); if (vt) vt.textContent = `${rig.temp.toFixed(1)}°C`;
    const ve = q('ethValEth'); if (ve) ve.textContent = `${rig.ethanolLeft.toFixed(1)} mL`;
    const vg = q('ethValGas'); if (vg) vg.textContent = `${rig.gasGenerated.toFixed(1)} mL`;
    const vp = q('ethValPurge'); if (vp) vp.textContent = `${Math.round(rig.airPurged)}%`;

    const tl = q('ethTargetLbl'); if (tl) tl.textContent = `${Math.round(rig.targetTemp)}°C`;
    const fl = q('ethFlowLbl'); if (fl) fl.textContent = `${Math.round(rig.gasFlowPct)}%`;

    const bh = q('ethBtnHeater');
    if (bh) {
      bh.classList.toggle('hot-on', rig.heaterOn);
      bh.textContent = rig.heaterOn ? (isVi ? '🔥 Bếp điện: BẬT' : '🔥 Heater: ON') : (isVi ? '⚡ Bếp điện: TẮT' : '⚡ Heater: OFF');
    }
    const bf = q('ethBtnFlow');
    if (bf) {
      bf.classList.toggle('active', rig.gasFlowOn);
      bf.textContent = rig.gasFlowOn ? (isVi ? '💨 Dòng khí: MỞ' : '💨 Flow: ON') : (isVi ? '💨 Dòng khí: ĐÓNG' : '💨 Flow: OFF');
    }
    const bn = q('ethBtnNaOH');
    if (bn) {
      bn.classList.toggle('active', rig.naohWash);
      bn.textContent = rig.naohWash ? (isVi ? '🫧 Rửa NaOH: BẬT' : '🫧 NaOH: ON') : (isVi ? '⚠️ Rửa NaOH: TẮT' : '⚠️ NaOH: OFF');
    }

    // Dynamic pedagogical warnings
    const warnEl = q('ethWarnBox');
    if (warnEl) {
      const warns = [];
      if (!rig.naohWash) warns.push(isVi ? '⚠️ Bỏ qua NaOH: khí SO₂ có thể làm mất màu Br₂ gây nhiễu kết quả!' : '⚠️ NaOH bypassed: SO₂ impurity may decolorize Br₂!');
      if (rig.targetTemp >= 132 && rig.targetTemp <= 148) warns.push(isVi ? 'ℹ️ Gần 140°C: ưu tiên tạo diethyl ether (C₂H₅OC₂H₅). Hãy tăng lên ~170°C.' : 'ℹ️ Near 140°C: favors diethyl ether. Increase to ~170°C.');
      if (rig.targetTemp >= 190 || rig.temp >= 190) warns.push(isVi ? '🔥 Nhiệt độ cao (≥190°C): tăng phản ứng phụ carbon hóa & sinh SO₂, CO₂!' : '🔥 High temp (≥190°C): carbonization & SO₂/CO₂ side reactions!');
      warnEl.hidden = warns.length === 0;
      warnEl.innerHTML = warns.join('<br/>');
    }

    // Qualitative gas composition before/after NaOH scrubber
    const gasEl = q('ethGasInfo');
    if (gasEl) {
      gasEl.innerHTML = isVi
        ? `<strong>Trước bình NaOH:</strong> C₂H₄, hơi H₂O, tạp khí SO₂/CO₂.<br/><strong>Sau bình NaOH:</strong> ${rig.naohWash ? 'C₂H₄ tinh khiết đi tiếp (NaOH giữ SO₂, CO₂).' : 'Đang bỏ qua bình rửa — tạp khí acid còn nguyên!'}`
        : `<strong>Before NaOH:</strong> C₂H₄, H₂O vapor, SO₂/CO₂ traces.<br/><strong>After NaOH:</strong> ${rig.naohWash ? 'Purified C₂H₄ (NaOH scrubs SO₂/CO₂).' : 'Bypassed — acidic impurities remain!'}`;
    }

    const db = q('ethDestBr2'); if (db) db.classList.toggle('active', rig.destination === 'br2');
    const dk = q('ethDestKMnO4'); if (dk) dk.classList.toggle('active', rig.destination === 'kmno4');
    const du = q('ethDestBurn'); if (du) du.classList.toggle('active', rig.destination === 'burn');

    // Monitor box per active destination
    const mon = q('ethMonitorBox');
    if (mon) {
      if (rig.destination === 'br2') {
        const pct = Math.round(rig.br2Remaining * 100);
        const colLbl = pct > 55 ? (isVi ? 'Vàng cam' : 'Orange-amber') : (pct > 12 ? (isVi ? 'Vàng nhạt' : 'Pale yellow') : (isVi ? 'Không màu' : 'Colorless'));
        const dotCol = `rgba(${Math.round(224 * (1 - rig.br2Remaining) + 217 * rig.br2Remaining)},${Math.round(242 * (1 - rig.br2Remaining) + 119 * rig.br2Remaining)},${Math.round(252 * (1 - rig.br2Remaining) + 12 * rig.br2Remaining)},${0.35 + rig.br2Remaining * 0.65})`;
        mon.innerHTML = `
          <div class="eth-mon-head">
            <span>${isVi ? 'Theo dõi Nước Br₂' : 'Bromine Monitor'}: ${pct}%</span>
            <span class="eth-swatch-pill"><span class="eth-swatch-dot" style="background:${dotCol};"></span>${colLbl}</span>
          </div>
          <div class="eth-row" style="align-items:center;">
            <span style="font-size:10.5px;color:#94a9c4;flex:1;">${isVi ? 'Đã phản ứng' : 'Reacted'}: ${rig.br2Reacted.toFixed(1)} mL</span>
            <button type="button" id="ethBtnAddBr2" class="eth-btn" style="flex:0 0 auto;">+ ${isVi ? 'Thêm Br₂' : 'Refill Br₂'}</button>
          </div>
        `;
        const ab = mon.querySelector('#ethBtnAddBr2');
        if (ab) ab.addEventListener('click', () => { Engine.replenishEthyleneBr2(rig); syncEthyleneDeckLive(); });
      } else if (rig.destination === 'kmno4') {
        const pct = Math.round(rig.kmno4Remaining * 100);
        const colLbl = pct > 55 ? (isVi ? 'Tím đậm' : 'Deep purple') : (pct > 12 ? (isVi ? 'Tím nhạt + MnO₂' : 'Fading + MnO₂') : (isVi ? 'Mất màu + MnO₂↓' : 'Decolorized + MnO₂↓'));
        const dotCol = `rgba(${Math.round(224 * (1 - rig.kmno4Remaining) + 147 * rig.kmno4Remaining)},${Math.round(240 * (1 - rig.kmno4Remaining) + 42 * rig.kmno4Remaining)},${Math.round(252 * (1 - rig.kmno4Remaining) + 216 * rig.kmno4Remaining)},${0.35 + rig.kmno4Remaining * 0.65})`;
        mon.innerHTML = `
          <div class="eth-mon-head">
            <span>${isVi ? 'Theo dõi KMnO₄' : 'KMnO₄ Monitor'}: ${pct}%</span>
            <span class="eth-swatch-pill"><span class="eth-swatch-dot" style="background:${dotCol};"></span>${colLbl}</span>
          </div>
          <div class="eth-row" style="align-items:center;">
            <span style="font-size:10.5px;color:#94a9c4;flex:1;">MnO₂↓: ${Math.round(rig.mno2Amount * 100)}%</span>
            <button type="button" id="ethBtnAddKMnO4" class="eth-btn" style="flex:0 0 auto;">+ ${isVi ? 'Thêm KMnO₄' : 'Refill KMnO₄'}</button>
          </div>
        `;
        const ak = mon.querySelector('#ethBtnAddKMnO4');
        if (ak) ak.addEventListener('click', () => { Engine.replenishEthyleneKMnO4(rig); syncEthyleneDeckLive(); });
      } else {
        const ready = rig.gasFlowOn && rig.temp >= 138 && rig.airPurged >= 55 && rig.ethanolLeft > 0.01;
        mon.innerHTML = `
          <div class="eth-mon-head">
            <span>${isVi ? 'Đốt cháy khí C₂H₄' : 'Ethylene Combustion'}</span>
            <span style="font-size:10.5px;color:${rig.nozzleLit ? '#fde047' : '#94a9c4'};">${rig.nozzleLit ? (isVi ? '🔥 Đang cháy sáng' : '🔥 Burning') : (ready ? (isVi ? 'Sẵn sàng châm lửa' : 'Ready to ignite') : (isVi ? 'Chờ đủ khí (≥140°C)' : 'Wait for gas'))}</span>
          </div>
          <div class="eth-row">
            <button type="button" id="ethBtnNozzle" class="eth-btn ${rig.nozzleAttached ? 'active' : ''}">${rig.nozzleAttached ? (isVi ? '✓ Đã gắn đầu vuốt nhọn' : '✓ Nozzle attached') : (isVi ? 'Gắn đầu vuốt nhọn' : 'Attach nozzle')}</button>
            <button type="button" id="ethBtnIgnite" class="eth-btn ${rig.nozzleLit ? 'hot-on' : ''}">🔥 ${isVi ? 'Châm lửa C₂H₄' : 'Ignite C₂H₄'}</button>
          </div>
        `;
        const nz = mon.querySelector('#ethBtnNozzle');
        if (nz) nz.addEventListener('click', () => { Engine.toggleEthyleneNozzle(rig); syncEthyleneDeckLive(); });
        const ig = mon.querySelector('#ethBtnIgnite');
        if (ig) ig.addEventListener('click', () => { Engine.igniteEthyleneNozzle(rig); syncEthyleneDeckLive(); });
      }
    }

    const sc = q('ethSnapCount'); if (sc) sc.textContent = String(rig.snapshots.length);
    const sl = q('ethSnapList');
    if (sl) {
      sl.innerHTML = rig.snapshots.map((s, i) => `
        <div class="eth-snap-row">
          <span>#${i + 1} · ${s.temp}°C · ${s.flow}%</span>
          <span>Br₂:${s.br2Pct}% · C₂H₄:${s.gas} · ${s.naoh ? 'NaOH✓' : 'No-NaOH'}</span>
        </div>
      `).join('');
    }
  }

  function updateProgressUI() {
    const info = Engine.getProgressInfo();
    el.progressText.textContent = info.isOpenEnded ? `${info.done}` : `${info.done}/${info.total}`;
    el.progressFill.style.width = `${info.pct}%`;
  }

  function syncModeButtons() {
    el.modeSegmented.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-mode') === Engine.state.mode);
    });
  }

  // =========================================================================
  // RIGHT WAREHOUSE (PER-EXPERIMENT SCOPING) & GESTURES
  // =========================================================================

  function getAllowedWarehouseSets(exp) {
    if (!exp || exp.isSandbox) return null;
    const chemicals = new Set();
    const tools = new Set();

    (exp.reagents || []).forEach((id) => { if (id) chemicals.add(id); });
    (exp.quickTools || []).forEach((id) => { if (id) tools.add(id); });

    const p = exp.preset || {};
    (p.bottles || []).forEach((b) => { if (b && b.chemId) chemicals.add(b.chemId); });
    (p.racks || []).forEach((rk) => {
      tools.add('tube_rack');
      tools.add('test_tube');
      (rk.tubePresets || []).forEach((tp) => {
        if (!tp) return;
        (tp.solids || []).forEach((sid) => { if (sid) chemicals.add(sid); });
        if (tp.liquids) Object.keys(tp.liquids).forEach((lid) => { if (lid) chemicals.add(lid); });
      });
    });
    (p.beakers || []).forEach((bk) => {
      if (bk.kind === 'erlenmeyer') tools.add(bk.hasXMark ? 'erlenmeyer_x' : 'erlenmeyer');
      else if (bk.kind === 'grad_cylinder') tools.add('grad_cylinder');
      else tools.add('beaker');
      if ((bk.tubes || []).some(Boolean)) tools.add('test_tube');
      (bk.tubePresets || []).forEach((tp) => {
        if (!tp) return;
        (tp.solids || []).forEach((sid) => { if (sid) chemicals.add(sid); });
        if (tp.liquids) Object.keys(tp.liquids).forEach((lid) => { if (lid) chemicals.add(lid); });
      });
      (bk.solids || []).forEach((sid) => { if (sid) chemicals.add(sid); });
      if (bk.liquids) Object.keys(bk.liquids).forEach((lid) => { if (lid) chemicals.add(lid); });
    });
    (p.freeTubes || []).forEach((ft) => {
      tools.add('test_tube');
      (ft.solids || []).forEach((sid) => { if (sid) chemicals.add(sid); });
      if (ft.liquids) Object.keys(ft.liquids).forEach((lid) => { if (lid) chemicals.add(lid); });
    });
    (p.paperStrips || []).forEach((ps) => {
      chemicals.add(ps && ps.paperType === 'ph' ? 'pHBook' : 'LitmusBook');
    });
    if ((p.deliveryTubes || []).length) tools.add('delivery_tube');
    if ((p.burettes || []).length) {
      tools.add('burette');
      p.burettes.forEach((b) => { if (b.titrant) chemicals.add(b.titrant); });
    }
    if ((p.sepFunnels || []).length) {
      tools.add('sep_funnel');
      p.sepFunnels.forEach((sf) => { if (sf.topChem) chemicals.add(sf.topChem); if (sf.bottomChem) chemicals.add(sf.bottomChem); });
    }
    if ((p.tripods || []).length) tools.add('tripod');
    if ((p.calorimeters || []).length) tools.add('calorimeter');
    if ((p.stopwatches || []).length) tools.add('stopwatch');
    if ((p.butaneLighters || []).length) tools.add('butane_lighter');
    if ((p.uvLamps || []).length) tools.add('uv_lamp');
    (p.accessories || []).forEach((ac) => { if (ac && ac.type) tools.add(ac.type); });
    (p.ironStands || []).forEach((st) => {
      tools.add('iron_stand');
      tools.add('test_tube');
      if (st.tubeSolid) chemicals.add(st.tubeSolid);
      (st.tubeSolids || []).forEach((sid) => { if (sid) chemicals.add(sid); });
    });
    (p.waterBaths || []).forEach((wb) => {
      if (wb.mode === 'ice') tools.add('ice_bath');
      else if (wb.mode === 'cold') tools.add('cold_trough');
      else tools.add('water_bath');
    });
    if ((p.watchGlasses || []).length) tools.add('watch_glass');
    (p.gasJars || []).forEach((g) => {
      if (g.gasType === 'Cl2') tools.add('cl2_jar');
      else if (g.gasType === 'CO2') tools.add('co2_jar');
      else tools.add('o2_jar');
    });
    if ((p.spiritLamps || []).length) tools.add('spirit_lamp');
    if ((p.matchboxes || []).length) tools.add('matchbox');
    if ((p.ironWires || []).length) tools.add('iron_wire');
    if ((p.combustionSpoons || []).length) tools.add('combustion_spoon');
    if ((p.ptWires || []).length) tools.add('pt_wire');
    if ((p.splints || []).length) tools.add('glowing_splint');
    if ((p.electrolysisUnits || []).length) tools.add('electrolysis');
    if ((p.lemonCells || []).length) tools.add('lemon_cell');
    if ((p.ethyleneRigs || []).length) tools.add('ethylene_rig');
    if ((p.acetyleneRigs || []).length) tools.add('acetylene_rig');
    if ((p.dishes || []).length) tools.add('porcelain_dish');
    (p.instruments || []).forEach((ins) => { if (ins && ins.type) tools.add(ins.type); });
    (p.tools || []).forEach((t) => { if (t && t.type) tools.add(t.type); });

    return { chemicals, tools };
  }
  NS.getAllowedWarehouseSets = getAllowedWarehouseSets;

  function syncSoundButtons() {
    const on = !NS.Sound || NS.Sound.isEnabled();
    const icon = on ? '🔊' : '🔇';
    const title = on ? I18n.t('btnSoundOn') : I18n.t('btnSoundOff');
    [el.btnSoundToggle, el.btnFsSound].forEach((btn) => {
      if (!btn) return;
      btn.textContent = icon;
      btn.title = title;
      btn.classList.toggle('btn-sound-muted', !on);
    });
  }

  function renderWarehouse() {
    const q = (ui.warehouseSearch || '').trim().toLowerCase();
    const exp = NS.EXPERIMENT_MAP[Engine.state.experimentId];
    const isCurated = !!(exp && !exp.isSandbox && !ui.activeCustomExp && Engine.state.mode !== 'explore');
    const scoped = (isCurated && !ui.showAllWarehouse) ? getAllowedWarehouseSets(exp) : null;

    if (el.warehouseScopeBar) {
      el.warehouseScopeBar.hidden = !isCurated;
      if (isCurated) {
        el.warehouseScopeLabel.textContent = ui.showAllWarehouse ? I18n.t('whScopeAllMode') : I18n.t('whScopeExpOnly');
        el.btnToggleWarehouseScope.textContent = ui.showAllWarehouse ? I18n.t('whScopeBackExp') : I18n.t('whScopeShowAll');
      }
    }

    el.chemicalShelfBody.innerHTML = '';
    const chemGroups = [
      { key: 'solids', label: I18n.t('catSolids') },
      { key: 'liquids', label: I18n.t('catLiquids') },
      { key: 'organics', label: I18n.t('catOrganics') },
      { key: 'indicators', label: I18n.t('catIndicators') }
    ];
    let chemCount = 0;
    chemGroups.forEach((grp) => {
      const list = NS.CHEMICAL_LIST.filter((c) => {
        if (c.category !== grp.key) return false;
        if (scoped && !scoped.chemicals.has(c.id)) return false;
        if (!q) return true;
        return `${c.id} ${c.formula} ${I18n.pick(c.name)} ${I18n.pick(c.desc)}`.toLowerCase().includes(q);
      });
      if (!list.length) return;
      chemCount += list.length;
      const h = document.createElement('div'); h.className = 'wh-group-title'; h.textContent = grp.label;
      el.chemicalShelfBody.appendChild(h);

      list.forEach((c) => {
        const card = document.createElement('div'); card.className = 'wh-card';
        card.innerHTML = `
          <div class="wh-swatch wh-canvas-swatch" style="border-color:${c.accent || '#334155'};"><canvas></canvas></div>
          <div class="wh-info">
            <div class="wh-name">${escapeHtml(I18n.pick(c.name))}</div>
            <div class="wh-sub">${escapeHtml(I18n.pick(c.desc))}</div>
          </div>
        `;
        if (NS.WarehouseIcons) NS.WarehouseIcons.drawChemicalIcon(card.querySelector('canvas'), c);
        attachWarehouseCardGesture(card, el.chemicalShelfBody, 'chemical', c.id, `${c.formula} · ${I18n.pick(c.name)}`);
        el.chemicalShelfBody.appendChild(card);
      });
    });
    if (chemCount === 0) {
      const note = document.createElement('div');
      note.className = 'wh-empty-note';
      note.textContent = I18n.t('whEmptyChemForExp');
      el.chemicalShelfBody.appendChild(note);
    }

    el.toolShelfBody.innerHTML = '';
    const toolGroups = [
      { key: 'glassware', label: I18n.t('catGlassware') },
      { key: 'heating', label: I18n.t('catHeating') },
      { key: 'special', label: I18n.t('catSpecial') }
    ];
    let toolCount = 0;
    toolGroups.forEach((grp) => {
      const list = TOOLS_CATALOG.filter((t) => {
        if (t.cat !== grp.key) return false;
        if (scoped && !scoped.tools.has(t.id)) return false;
        if (!q) return true;
        return `${t.id} ${I18n.t('tool_' + t.id)} ${I18n.t('toolDesc_' + t.id)}`.toLowerCase().includes(q);
      });
      if (!list.length) return;
      toolCount += list.length;
      const h = document.createElement('div'); h.className = 'wh-group-title'; h.textContent = grp.label;
      el.toolShelfBody.appendChild(h);

      list.forEach((t) => {
        const card = document.createElement('div'); card.className = 'wh-card';
        card.innerHTML = `
          <div class="wh-swatch wh-canvas-swatch"><canvas></canvas></div>
          <div class="wh-info">
            <div class="wh-name">${escapeHtml(I18n.t('tool_' + t.id))}</div>
            <div class="wh-sub">${escapeHtml(I18n.t('toolDesc_' + t.id))}</div>
          </div>
        `;
        if (NS.WarehouseIcons) NS.WarehouseIcons.drawToolIcon(card.querySelector('canvas'), t.id);
        attachWarehouseCardGesture(card, el.toolShelfBody, 'tool', t.id, I18n.t('tool_' + t.id));
        el.toolShelfBody.appendChild(card);
      });
    });
    if (toolCount === 0) {
      const note = document.createElement('div');
      note.className = 'wh-empty-note';
      note.textContent = I18n.t('whEmptyToolForExp');
      el.toolShelfBody.appendChild(note);
    }

    // Update tab labels with exact item counts for clarity
    const chemTab = document.querySelector('.wh-tab[data-tab="chemicals"]');
    const toolTab = document.querySelector('.wh-tab[data-tab="tools"]');
    if (chemTab) chemTab.textContent = `${I18n.t('tabChemicals')} (${chemCount})`;
    if (toolTab) toolTab.textContent = `${I18n.t('tabTools')} (${toolCount})`;
  }

  let whGesture = null;
  function attachWarehouseCardGesture(card, scrollEl, kind, id, label) {
    card.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      e.preventDefault();
      whGesture = {
        mode: 'pending', pointerId: e.pointerId, startX: e.clientX, startY: e.clientY,
        startScrollTop: scrollEl.scrollTop, scrollEl, kind, id, label,
        timer: setTimeout(() => { if (whGesture && whGesture.mode === 'pending') startWarehouseDrag(whGesture, whGesture.startX, whGesture.startY); }, 220)
      };
    }, { passive: false });
  }
  function startWarehouseDrag(g, cx, cy) {
    g.mode = 'drag';
    if (NS.WarehouseIcons) {
      el.dragGhost.innerHTML = `<canvas style="width:28px;height:30px;vertical-align:middle;margin-right:6px;"></canvas><span>${escapeHtml(g.label)}</span>`;
      const gcv = el.dragGhost.querySelector('canvas');
      if (g.kind === 'chemical' && NS.CHEMICALS && NS.CHEMICALS[g.id]) NS.WarehouseIcons.drawChemicalIcon(gcv, NS.CHEMICALS[g.id]);
      else NS.WarehouseIcons.drawToolIcon(gcv, g.id);
    } else {
      el.dragGhost.textContent = g.label;
    }
    el.dragGhost.style.left = `${cx}px`; el.dragGhost.style.top = `${cy}px`; el.dragGhost.hidden = false;
  }
  global.addEventListener('pointermove', (e) => {
    if (!whGesture || e.pointerId !== whGesture.pointerId) return;
    const dx = e.clientX - whGesture.startX, dy = e.clientY - whGesture.startY;
    if (whGesture.mode === 'pending') {
      if (Math.abs(dy) > 7 && Math.abs(dy) > Math.abs(dx) * 1.15) { clearTimeout(whGesture.timer); whGesture.mode = 'scroll'; }
      else if (dx < -8 || Math.abs(dx) > 10) { clearTimeout(whGesture.timer); startWarehouseDrag(whGesture, e.clientX, e.clientY); }
    }
    if (whGesture.mode === 'scroll') whGesture.scrollEl.scrollTop = whGesture.startScrollTop - dy;
    else if (whGesture.mode === 'drag') { el.dragGhost.style.left = `${e.clientX}px`; el.dragGhost.style.top = `${e.clientY}px`; }
  });
  global.addEventListener('pointerup', (e) => {
    if (!whGesture || e.pointerId !== whGesture.pointerId) return;
    clearTimeout(whGesture.timer); const g = whGesture; whGesture = null; el.dragGhost.hidden = true;
    if (g.mode === 'pending') Engine.spawnItem(g.kind, g.id);
    else if (g.mode === 'drag') {
      const rect = el.labCanvas.getBoundingClientRect();
      if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
        const wpt = Renderer.screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
        Engine.spawnItem(g.kind, g.id, wpt.x, wpt.y);
      }
    }
  });

  // =========================================================================
  // CANVAS POINTER / TOUCH GESTURES
  // =========================================================================

  const activePointers = new Map();
  let pinchState = null, dragState = null, lastClickTime = 0, lastClickUid = null;

  function setupCanvasGestures() {
    el.labCanvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') e.preventDefault();
      try { el.labCanvas.setPointerCapture(e.pointerId); } catch (_) {}

      const rect = el.labCanvas.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      activePointers.set(e.pointerId, { x: sx, y: sy });

      if (activePointers.size === 2) {
        dragState = null;
        const pts = Array.from(activePointers.values());
        pinchState = {
          startDist: Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)),
          startZoom: Engine.state.camera.zoom,
          midWorld: Renderer.screenToWorld((pts[0].x + pts[1].x) * 0.5, (pts[0].y + pts[1].y) * 0.5)
        };
        return;
      }

      const wpt = Renderer.screenToWorld(sx, sy);
      const hit = Renderer.hitTest(wpt.x, wpt.y);
      if (!hit) return;

      if (hit.kind === 'elec_power') { Engine.toggleElectrolysisPower(hit.entity); return; }
      if (hit.kind === 'elec_voltage') { Engine.cycleElectrolysisVoltage(hit.entity); return; }
      if (hit.kind === 'elec_diaphragm') { Engine.toggleElectrolysisDiaphragm(hit.entity); return; }
      if (hit.kind === 'elec_elec_toggle') { Engine.toggleElectrolysisElectrolyte(hit.entity); return; }
      if (hit.kind === 'elec_h2_valve') { Engine.toggleElectrolysisValve(hit.entity, 'h2'); return; }
      if (hit.kind === 'elec_o2_valve') { Engine.toggleElectrolysisValve(hit.entity, 'o2'); return; }
      if (hit.kind === 'lemon_toggle') { Engine.toggleLemonCell(hit.entity); return; }
      if (hit.kind === 'lemon_pair') { Engine.cycleLemonPair(hit.entity); return; }
      if (hit.kind === 'lemon_mode') { Engine.toggleCellMode(hit.entity); return; }
      if (hit.kind === 'lemon_bridge') { Engine.toggleSaltBridge(hit.entity); return; }
      if (hit.kind === 'lemon_reverse') { Engine.toggleCellPolarity(hit.entity); return; }
      if (hit.kind === 'lemon_series') { Engine.toggleLemonSeries(hit.entity); return; }
      if (hit.kind === 'bur_valve') { Engine.cycleBuretteValve(hit.entity); return; }
      if (hit.kind === 'bur_refill') { Engine.refillBurette(hit.entity); return; }
      if (hit.kind === 'bur_record') { Engine.recordBuretteTrial(hit.entity); return; }
      if (hit.kind === 'sepf_stopper') { Engine.toggleSepFunnelStopper(hit.entity); return; }
      if (hit.kind === 'sepf_valve') { Engine.toggleSepFunnelValve(hit.entity); return; }
      if (hit.kind === 'sepf_shake') { Engine.shakeSepFunnel(hit.entity); return; }
      if (hit.kind === 'sepf_vent') { Engine.ventSepFunnel(hit.entity); return; }
      if (hit.kind === 'sw_toggle') { Engine.toggleStopwatch(hit.entity); return; }
      if (hit.kind === 'sw_lap') { Engine.lapStopwatch(hit.entity); return; }
      if (hit.kind === 'sw_reset') { Engine.resetStopwatch(hit.entity); return; }
      if (hit.kind === 'bl_toggle') { Engine.toggleButaneLighter(hit.entity); return; }
      if (hit.kind === 'uv_toggle') { Engine.toggleUVLamp(hit.entity); return; }
      if (hit.kind === 'scale_tare') { Engine.tareScale(hit.entity); return; }
      if (hit.kind === 'scale_m1') { Engine.recordScaleM1(hit.entity); return; }
      if (hit.kind === 'scale_m2') { Engine.recordScaleM2(hit.entity); return; }
      if (hit.kind === 'jar_flip') { Engine.flipGasJar(hit.entity); return; }
      if (hit.kind === 'jar_shake') { Engine.shakeGasJar(hit.entity); return; }
      if (hit.kind === 'beaker_tyndall') { Engine.toggleTyndallBeam(hit.entity); return; }
      if (hit.kind === 'eth_heater') { Engine.toggleEthyleneHeater(hit.entity); syncEthyleneDeckLive(); return; }
      if (hit.kind === 'eth_naoh') { Engine.toggleEthyleneNaOH(hit.entity); syncEthyleneDeckLive(); return; }
      if (hit.kind === 'eth_dest_br2') { Engine.setEthyleneDestination(hit.entity, 'br2'); syncEthyleneDeckLive(); return; }
      if (hit.kind === 'eth_dest_kmno4') { Engine.setEthyleneDestination(hit.entity, 'kmno4'); syncEthyleneDeckLive(); return; }
      if (hit.kind === 'eth_nozzle') {
        if (!hit.entity.nozzleAttached) { Engine.setEthyleneDestination(hit.entity, 'burn'); Engine.toggleEthyleneNozzle(hit.entity); }
        else Engine.toggleEthyleneNozzle(hit.entity);
        syncEthyleneDeckLive();
        return;
      }
      if (hit.kind === 'ac_valve') { Engine.cycleAcetyleneValve(hit.entity); syncEthyleneDeckLive(); return; }

      const now = performance.now();
      if (hit.entity && hit.entity.uid === lastClickUid && now - lastClickTime < 340) {
        if (hit.kind === 'tool' && hit.entity.type === 'wooden_clamp' && hit.entity.clampedVesselUid) { Engine.releaseWoodenClamp(hit.entity); lastClickUid = null; return; }
        if (hit.kind === 'vessel' && hit.entity.ironStandUid) { Engine.releaseIronClamp(hit.entity); lastClickUid = null; return; }
      }
      lastClickTime = now; lastClickUid = hit.entity ? hit.entity.uid : null;

      if (hit.kind === 'booklet_pull') {
        const strip = Engine.pullStripFromBooklet(hit.entity, wpt.x, wpt.y);
        dragState = { pointerId: e.pointerId, kind: 'paper_strip', entity: strip, offsetX: 0, offsetY: 0, startClientX: e.clientX, startClientY: e.clientY, movedDist: 0 };
        return;
      }

      const ent = hit.entity;
      let refX = ent.x || 0, refY = ent.y || 0;
      if (hit.kind === 'bottle_cap' || hit.kind === 'lamp_cap') { refX = ent.capX; refY = ent.capY; }
      else if (hit.kind === 'gas_jar_lid') { refX = ent.lidX; refY = ent.lidY; }
      else if (hit.kind === 'iron_stand_clamp') { refX = ent.x + ent.armLength; refY = ent.clampY; }
      else if (hit.kind === 'iron_stand_tilt') { refX = wpt.x; refY = wpt.y; }
      else if (hit.kind === 'delivery_stopper' || hit.kind === 'delivery_body') { refX = ent.x; refY = ent.y; }
      else if (hit.kind === 'delivery_outlet') { refX = ent.outletX; refY = ent.outletY; }
      else if (hit.kind === 'ac_stand') { refX = ent.standX; refY = ent.standY; }
      else if (hit.kind === 'ac_upper_clamp') { refX = ent.standX + ent.upperArmLen; refY = ent.upperClampY; }
      else if (hit.kind === 'ac_lower_clamp') { refX = ent.standX + ent.lowerArmLen; refY = ent.lowerClampY; }
      else if (hit.kind === 'ac_jack_body') { refX = ent.jackX; refY = ent.jackY; }
      else if (hit.kind === 'ac_jack_lift') { refX = ent.jackX; refY = ent.jackY - ent.jackH; }
      else if (hit.kind === 'ac_flask_body') { refX = ent.flaskX; refY = ent.flaskY; }
      else if (hit.kind === 'ac_sep_body') { refX = ent.sepX; refY = ent.sepY; }
      else if (hit.kind === 'ac_wash_body') { refX = ent.washX; refY = ent.washY; }
      else if (hit.kind === 'ac_wash_stopper') { refX = ent.washStopperX; refY = ent.washStopperY; }
      else if (hit.kind === 'ac_stopper') { refX = ent.topStopperX !== undefined ? ent.topStopperX : ent.sepX; refY = ent.topStopperY !== undefined ? ent.topStopperY : (ent.sepY - 77); }
      else if (hit.kind === 'ac_sleeve1') { refX = ent.sleeve1X; refY = ent.sleeve1Y; }
      else if (hit.kind === 'ac_sleeve2') { refX = ent.sleeve2X; refY = ent.sleeve2Y; }
      else if (hit.kind === 'ac_outlet') { refX = ent.outletX; refY = ent.outletY; }
      else if (hit.kind === 'bottle_pour_bottom') { Engine.beginBottleBottomLift(ent); refX = wpt.x; refY = wpt.y; }
      else if (hit.kind === 'vessel_pour_bottom') { Engine.beginVesselBottomLift(ent); refX = wpt.x; refY = wpt.y; }
      else if (hit.kind === 'tool' && ent.type === 'wooden_clamp' && ent.clampedVesselUid) {
        const v = Engine.state.vessels.find((item) => item.uid === ent.clampedVesselUid);
        if (v) { refX = v.heldX; refY = v.heldY; }
      }
      dragState = { pointerId: e.pointerId, kind: hit.kind, entity: ent, offsetX: wpt.x - refX, offsetY: wpt.y - refY, startClientX: e.clientX, startClientY: e.clientY, startWorldY: wpt.y, movedDist: 0 };
      Engine.state.dragTarget = { kind: hit.kind, uid: ent && ent.uid };
    }, { passive: false });

    el.labCanvas.addEventListener('pointermove', (e) => {
      const rect = el.labCanvas.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      if (activePointers.has(e.pointerId)) activePointers.set(e.pointerId, { x: sx, y: sy });

      if (pinchState && activePointers.size === 2) {
        const pts = Array.from(activePointers.values());
        const d = Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
        const midX = (pts[0].x + pts[1].x) * 0.5, midY = (pts[0].y + pts[1].y) * 0.5;
        const nextZoom = Math.max(0.6, Math.min(2.3, pinchState.startZoom * (d / pinchState.startDist)));
        Engine.state.camera.zoom = nextZoom;
        Engine.state.camera.panX = midX - pinchState.midWorld.x * nextZoom;
        Engine.state.camera.panY = midY - pinchState.midWorld.y * nextZoom;
        el.btnZoomReset.textContent = `${Math.round(nextZoom * 100)}%`;
        return;
      }

      const wpt = Renderer.screenToWorld(sx, sy);
      if (!dragState) {
        const hov = Renderer.hitTest(wpt.x, wpt.y);
        Engine.state.hoverTarget = hov ? { kind: hov.kind, uid: hov.entity && hov.entity.uid } : null;
        if (hov && (hov.kind === 'iron_stand_clamp' || hov.kind === 'ac_upper_clamp' || hov.kind === 'ac_lower_clamp')) el.labCanvas.style.cursor = 'move';
        else if (hov && (hov.kind === 'ac_jack_lift' || hov.kind === 'bottle_pour_bottom' || hov.kind === 'vessel_pour_bottom')) el.labCanvas.style.cursor = 'ns-resize';
        else if (hov && hov.kind === 'iron_stand_tilt') el.labCanvas.style.cursor = 'grab';
        else if (hov && [
          'elec_power', 'elec_voltage', 'elec_diaphragm', 'elec_elec_toggle', 'elec_h2_valve', 'elec_o2_valve',
          'lemon_toggle', 'lemon_pair', 'lemon_mode', 'lemon_bridge', 'lemon_reverse', 'lemon_series',
          'dropper_bulb', 'pipette_bulb', 'bur_valve', 'bur_refill', 'bur_record',
          'sepf_stopper', 'sepf_valve', 'sepf_shake', 'sepf_vent',
          'sw_toggle', 'sw_lap', 'sw_reset', 'bl_toggle', 'uv_toggle',
          'scale_tare', 'scale_m1', 'scale_m2', 'jar_flip', 'jar_shake', 'beaker_tyndall',
          'eth_heater', 'eth_naoh', 'eth_dest_br2', 'eth_dest_kmno4', 'eth_nozzle',
          'ac_valve'
        ].includes(hov.kind)) el.labCanvas.style.cursor = 'pointer';
        else if (hov) el.labCanvas.style.cursor = 'grab';
        else el.labCanvas.style.cursor = 'default';
        return;
      }
      if (e.pointerId !== dragState.pointerId) return;

      dragState.movedDist = Math.hypot(e.clientX - dragState.startClientX, e.clientY - dragState.startClientY);
      if (dragState.kind === 'dropper_bulb' || dragState.kind === 'pipette_bulb') {
        if (dragState.movedDist <= 14) return;
        dragState.kind = 'tool'; dragState.offsetX = wpt.x - dragState.entity.x; dragState.offsetY = wpt.y - dragState.entity.y;
      }

      const nx = wpt.x - dragState.offsetX, ny = wpt.y - dragState.offsetY;
      let res = 'moved';
      switch (dragState.kind) {
        case 'matchstick': Engine.moveMatchstick(dragState.entity, nx, ny); break;
        case 'bottle_cap': Engine.moveBottleCap(dragState.entity, nx, ny); break;
        case 'lamp_cap': Engine.moveLampCap(dragState.entity, nx, ny); break;
        case 'gas_jar_lid': Engine.moveGasJarLid(dragState.entity, nx, ny); break;
        case 'bottle': Engine.moveBottle(dragState.entity, nx, ny); break;
        case 'bottle_pour_bottom': Engine.liftBottleBottom(dragState.entity, (dragState.startWorldY || wpt.y) - wpt.y); break;
        case 'vessel_pour_bottom': Engine.liftVesselBottom(dragState.entity, (dragState.startWorldY || wpt.y) - wpt.y); break;
        case 'spirit_lamp': Engine.moveSpiritLamp(dragState.entity, nx, ny); break;
        case 'matchbox': Engine.moveMatchbox(dragState.entity, nx, ny); break;
        case 'rack': Engine.moveTubeRack(dragState.entity, nx, ny); break;
        case 'water_bath': Engine.moveWaterBath(dragState.entity, nx, ny); break;
        case 'iron_stand': Engine.moveIronStandBody(dragState.entity, nx, ny); break;
        case 'iron_stand_clamp': Engine.adjustIronStandClamp(dragState.entity, nx, ny); break;
        case 'iron_stand_tilt': Engine.rotateIronStandClamp(dragState.entity, wpt.x, wpt.y); break;
        case 'delivery_stopper': Engine.moveDeliveryTubeStopper(dragState.entity, nx, ny); break;
        case 'delivery_outlet': Engine.moveDeliveryTubeOutlet(dragState.entity, nx, ny); break;
        case 'delivery_body': Engine.moveDeliveryTubeBody(dragState.entity, nx, ny); break;
        case 'vessel': res = Engine.moveVessel(dragState.entity, nx, ny); break;
        case 'gas_jar': Engine.moveGasJar(dragState.entity, nx, ny); break;
        case 'iron_wire': Engine.moveIronWire(dragState.entity, nx, ny); break;
        case 'pt_wire': Engine.movePtWire(dragState.entity, nx, ny); break;
        case 'splint': Engine.moveSplint(dragState.entity, nx, ny); break;
        case 'electrolysis': Engine.moveElectrolysisUnit(dragState.entity, nx, ny); break;
        case 'lemon_cell': Engine.moveLemonCell(dragState.entity, nx, ny); break;
        case 'ethylene_rig': Engine.moveEthyleneRig(dragState.entity, nx, ny); break;
        case 'ac_stand': Engine.moveAcetyleneStand(dragState.entity, nx, ny); break;
        case 'ac_upper_clamp': Engine.adjustAcetyleneUpperClamp(dragState.entity, nx, ny); break;
        case 'ac_lower_clamp': Engine.adjustAcetyleneLowerClamp(dragState.entity, nx, ny); break;
        case 'ac_jack_body': Engine.moveAcetyleneJackBody(dragState.entity, nx, ny); break;
        case 'ac_jack_lift': Engine.adjustAcetyleneJackHeight(dragState.entity, ny); break;
        case 'ac_flask_body': Engine.moveAcetyleneFlask(dragState.entity, nx, ny); break;
        case 'ac_sep_body': Engine.moveAcetyleneSepFunnel(dragState.entity, nx, ny); break;
        case 'ac_wash_body': Engine.moveAcetyleneWashBottle(dragState.entity, nx, ny); break;
        case 'ac_wash_stopper': Engine.moveAcetyleneWashStopper(dragState.entity, nx, ny); break;
        case 'ac_stopper': Engine.moveAcetyleneTopStopper(dragState.entity, nx, ny); break;
        case 'ac_sleeve1': Engine.moveAcetyleneSleeve1(dragState.entity, nx, ny); break;
        case 'ac_sleeve2': Engine.moveAcetyleneSleeve2(dragState.entity, nx, ny); break;
        case 'ac_outlet': Engine.moveAcetyleneOutlet(dragState.entity, nx, ny); break;
        case 'dish': Engine.moveDish(dragState.entity, nx, ny); break;
        case 'instrument': Engine.moveInstrument(dragState.entity, nx, ny); break;
        case 'paper_strip': Engine.movePaperStrip(dragState.entity, nx, ny); break;
        case 'burette': Engine.moveBurette(dragState.entity, nx, ny); break;
        case 'sep_funnel': Engine.moveSepFunnel(dragState.entity, nx, ny); break;
        case 'tripod': Engine.moveTripod(dragState.entity, nx, ny); break;
        case 'calorimeter': Engine.moveCalorimeter(dragState.entity, nx, ny); break;
        case 'stopwatch': Engine.moveStopwatch(dragState.entity, nx, ny); break;
        case 'butane_lighter': Engine.moveButaneLighter(dragState.entity, nx, ny); break;
        case 'uv_lamp': Engine.moveUVLamp(dragState.entity, nx, ny); break;
        case 'accessory': Engine.moveAccessory(dragState.entity, nx, ny); break;
        case 'tool':
          if (dragState.entity.type === 'dropper') Engine.moveDropper(dragState.entity, nx, ny);
          else if (dragState.entity.type === 'pipette') Engine.movePipette(dragState.entity, nx, ny);
          else if (dragState.entity.type === 'spatula') Engine.moveSpatula(dragState.entity, nx, ny);
          else if (dragState.entity.type === 'forceps') Engine.moveForceps(dragState.entity, nx, ny);
          else if (dragState.entity.type === 'stir_rod') Engine.moveStirRod(dragState.entity, nx, ny);
          else if (dragState.entity.type === 'wooden_clamp') res = Engine.moveWoodenClamp(dragState.entity, nx, ny);
          break;
      }

      if (res === 'snapped' || res === 'snapped_iron') { dragState = null; Engine.state.dragTarget = null; el.stowOverlay.classList.remove('visible'); return; }

      if (isStowableKind(dragState.kind) && !el.rightPanel.classList.contains('collapsed')) {
        const rpRect = el.rightPanel.getBoundingClientRect();
        el.stowOverlay.classList.toggle('visible', e.clientX >= rpRect.left - 12 && e.clientY >= rpRect.top && e.clientY <= rpRect.bottom);
      } else el.stowOverlay.classList.remove('visible');
    });

    function endCanvasPointer(e) {
      activePointers.delete(e.pointerId);
      if (activePointers.size < 2) pinchState = null;
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const ds = dragState; dragState = null; Engine.state.dragTarget = null; el.stowOverlay.classList.remove('visible');
      if (ds.kind === 'dropper_bulb') { Engine.squeezeDropper(ds.entity); return; }
      if (ds.kind === 'pipette_bulb') { Engine.squeezePipette(ds.entity); return; }
      if (isStowableKind(ds.kind) && !el.rightPanel.classList.contains('collapsed')) {
        const rpRect = el.rightPanel.getBoundingClientRect();
        if (e.clientX >= rpRect.left - 12 && e.clientY >= rpRect.top && e.clientY <= rpRect.bottom) {
          const stowKey = (ds.kind === 'delivery_stopper' || ds.kind === 'delivery_body') ? 'delivery_tube' : (ds.kind === 'ac_stand' ? 'acetylene_rig' : ds.kind);
          Engine.stowEntity(stowKey, ds.entity.uid);
          return;
        }
      }
      if (ds.kind === 'bottle_pour_bottom') { Engine.releaseBottleBottom(ds.entity); return; }
      if (ds.kind === 'vessel_pour_bottom') { Engine.releaseVesselBottom(ds.entity); return; }
      if (ds.kind === 'bottle_cap') Engine.releaseBottleCap(ds.entity);
      else if (ds.kind === 'bottle') Engine.releaseBottle(ds.entity);
      else if (ds.kind === 'lamp_cap') Engine.releaseLampCap(ds.entity);
      else if (ds.kind === 'gas_jar_lid') Engine.releaseGasJarLid(ds.entity);
      else if (ds.kind === 'delivery_stopper' || ds.kind === 'delivery_body' || ds.kind === 'delivery_outlet') Engine.releaseDeliveryTube(ds.entity);
      else if (ds.kind === 'vessel') Engine.tryDockTubeToRackOrBath(ds.entity);
      else if (ds.kind && ds.kind.startsWith('ac_')) Engine.releaseAcetylenePart(ds.entity, ds.kind);
    }

    el.labCanvas.addEventListener('pointerup', endCanvasPointer);
    el.labCanvas.addEventListener('pointercancel', endCanvasPointer);

    el.labCanvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const rect = el.labCanvas.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      const before = Renderer.screenToWorld(sx, sy);
      const nextZoom = Math.max(0.6, Math.min(2.3, Engine.state.camera.zoom * (e.deltaY < 0 ? 1.09 : 0.92)));
      Engine.state.camera.zoom = nextZoom;
      Engine.state.camera.panX = sx - before.x * nextZoom;
      Engine.state.camera.panY = sy - before.y * nextZoom;
      el.btnZoomReset.textContent = `${Math.round(nextZoom * 100)}%`;
    }, { passive: false });
  }

  function isStowableKind(kind) {
    return [
      'vessel', 'rack', 'bottle', 'tool', 'iron_stand', 'spirit_lamp', 'matchbox', 'matchstick',
      'water_bath', 'gas_jar', 'iron_wire', 'pt_wire', 'splint', 'electrolysis', 'lemon_cell',
      'ethylene_rig', 'ac_stand', 'dish', 'instrument', 'paper_strip', 'delivery_stopper', 'delivery_body',
      'burette', 'sep_funnel', 'tripod', 'calorimeter', 'stopwatch', 'butane_lighter', 'uv_lamp', 'accessory'
    ].includes(kind);
  }

  function syncPourVolumeBar() {
    if (!el.pourVolumeBar) return;
    const pui = Engine.state.pourUI;
    if (!pui) {
      el.pourVolumeBar.hidden = true;
      return;
    }
    const bk = Engine.state.vessels.find((v) => v.uid === pui.beakerUid && v.kind === 'beaker');
    const bot = Engine.state.bottles.find((b) => b.uid === pui.bottleUid);
    if (!bk || !bot) {
      el.pourVolumeBar.hidden = true;
      return;
    }
    el.pourVolumeBar.hidden = false;
    const sp = Renderer.worldToScreen(bk.x, bk.y - bk.bounds.h - 28);
    const stageW = (el.canvasStage && el.canvasStage.clientWidth) || 820;
    const stageH = (el.canvasStage && el.canvasStage.clientHeight) || 520;
    const barW = 224, barH = 96;
    const left = Math.max(10, Math.min(stageW - barW - 10, sp.x - barW * 0.5));
    const top = Math.max(10, Math.min(stageH - barH - 58, sp.y - barH));
    el.pourVolumeBar.style.left = `${Math.round(left)}px`;
    el.pourVolumeBar.style.top = `${Math.round(top)}px`;
    if (el.pourVolLabel) el.pourVolLabel.textContent = `${Math.round(pui.volumeMl)} mL`;
    if (el.pourVolSlider && document.activeElement !== el.pourVolSlider) {
      el.pourVolSlider.value = String(Math.round(pui.volumeMl));
    }
  }

  // =========================================================================
  // FULLSCREEN & MODALS
  // =========================================================================

  function scheduleResize(onAfter) {
    setTimeout(() => { Renderer.syncCanvasSize(); if (onAfter) onAfter(); }, 40);
    setTimeout(() => { Renderer.syncCanvasSize(); if (onAfter) onAfter(); }, 260);
  }
  function syncEmbeddedFullscreen(active) {
    const send = () => {
      if (!el.embeddedLabFrame || !el.embeddedLabFrame.contentWindow) return;
      try {
        el.embeddedLabFrame.contentWindow.postMessage({ type: 'chemlab-fullscreen', active: !!active }, '*');
      } catch (_) {}
    };
    send();
    setTimeout(send, 100);
    setTimeout(send, 300);
  }
  function autoFitIntegratedRig() {
    if (ui.isFullscreen || el.labApp.classList.contains('is-embedded')) return;
    Renderer.syncCanvasSize();
    const st = Engine.state;
    const acRig = st.acetyleneRigs && st.acetyleneRigs[0];
    if (!acRig) return;
    const w = st.benchDims.width || 800;
    const h = st.benchDims.height || 520;
    const floorY = Engine.getFloorY();
    let leftX = acRig.standX - 30;
    let rightX = Math.max(acRig.washX + 115, acRig.outletX + 36);
    let topY = acRig.standY - acRig.rodH - 68;
    (st.racks || []).forEach((r) => { leftX = Math.min(leftX, r.x - r.w * 0.55); rightX = Math.max(rightX, r.x + r.w * 0.55); });
    (st.vessels || []).forEach((v) => { leftX = Math.min(leftX, v.x - 44); rightX = Math.max(rightX, v.x + 44); });
    (st.bottles || []).forEach((b) => { leftX = Math.min(leftX, b.x - 36); rightX = Math.max(rightX, b.x + 36); });
    (st.accessories || []).forEach((a) => { leftX = Math.min(leftX, a.x - 32); rightX = Math.max(rightX, a.x + 32); });
    const needW = Math.max(460, rightX - leftX + 24);
    const needH = Math.max(320, (floorY + 18) - topY);
    const fitZ = Math.min(1.0, (w - 20) / needW, (h - 70) / needH);
    const z = Math.max(0.46, Math.min(1.0, fitZ));
    const cx = (leftX + rightX) * 0.5;
    const panX = w * 0.5 - cx * z;
    const targetFloor = h - 62;
    const panY = z < 0.99 ? (targetFloor - floorY * z) : 0;
    st.camera = { zoom: z, panX, panY };
    if (el.btnZoomReset) el.btnZoomReset.textContent = `${Math.round(z * 100)}%`;
  }
  function fitCameraForFullscreen(active) {
    if (el.labApp.classList.contains('is-embedded')) return;
    Renderer.syncCanvasSize();
    if (!active) {
      Engine.state.camera = { zoom: 1, panX: 0, panY: 0 };
      if (el.btnZoomReset) el.btnZoomReset.textContent = '100%';
      autoFitIntegratedRig();
      return;
    }
    const st = Engine.state;
    const newW = st.benchDims.width || 1280;
    const newH = st.benchDims.height || 720;
    const floorY = Engine.getFloorY();
    let minX = Infinity, maxX = -Infinity, minY = floorY - 290;
    const addX = (x, pad) => {
      if (typeof x !== 'number') return;
      if (x - pad < minX) minX = x - pad;
      if (x + pad > maxX) maxX = x + pad;
    };
    const addY = (y) => { if (typeof y === 'number' && y < minY) minY = y; };
    (st.racks || []).forEach((r) => { addX(r.x, (r.w || 180) * 0.52); addY(r.y - 195); });
    (st.ironStands || []).forEach((s) => { addX(s.x, 85); addY(s.y - 290); });
    (st.waterBaths || []).forEach((w) => { addX(w.x, (w.w || 150) * 0.55); addY(w.y - (w.h || 120) - 40); });
    (st.vessels || []).forEach((v) => { addX(v.x, 42); addY(v.y - 165); });
    (st.bottles || []).forEach((b) => { addX(b.x, 42); addY(b.y - 125); });
    (st.spiritLamps || []).forEach((l) => { addX(l.x, 45); addY(l.y - 110); });
    (st.gasJars || []).forEach((g) => { addX(g.x, 55); addY(g.y - 180); });
    (st.electrolysisUnits || []).forEach((u) => { addX(u.x, 120); addY(u.y - 230); });
    (st.lemonCells || []).forEach((u) => { addX(u.x, 120); addY(u.y - 200); });
    (st.ethyleneRigs || []).forEach((u) => { addX(u.x, 220); addY(u.y - 260); });
    (st.acetyleneRigs || []).forEach((u) => { addX(u.standX - 28, 12); addX(u.washX + 95, 12); addY(u.standY - (u.rodH || 318) - 64); });
    (st.dishes || []).forEach((d) => { addX(d.x, 48); addY(d.y - 70); });
    (st.instruments || []).forEach((i) => { addX(i.x, 58); addY(i.y - 120); });
    (st.matchboxes || []).forEach((m) => { addX(m.x, 42); addY(m.y - 60); });
    (st.burettes || []).forEach((b) => { addX(b.x, 65); addY(b.y - (b.h || 290)); });
    (st.sepFunnels || []).forEach((s) => { addX(s.x, 65); addY(s.y - (s.h || 275)); });
    (st.tripods || []).forEach((t) => { addX(t.x, 60); addY(t.y - (t.h || 108)); });
    (st.calorimeters || []).forEach((c) => { addX(c.x, 55); addY(c.y - 170); });
    (st.stopwatches || []).forEach((s) => { addX(s.x, 60); addY(s.y - 95); });
    (st.butaneLighters || []).forEach((b) => { addX(b.x, 60); addY(b.y - 65); });
    (st.uvLamps || []).forEach((u) => { addX(u.x, 70); addY(u.y - 80); });
    (st.accessories || []).forEach((a) => { addX(a.x, 70); addY(a.y - 130); });
    if (!Number.isFinite(minX) || !Number.isFinite(maxX) || maxX - minX < 120) {
      minX = 40;
      maxX = Math.max(660, st.worldBaseW || 820);
    }
    const contentW = Math.max(360, maxX - minX);
    const contentH = Math.max(280, floorY - minY + 34);
    const scaleX = (newW * 0.88) / contentW;
    const scaleY = (newH * 0.84) / contentH;
    const zoom = Math.max(1.0, Math.min(1.52, Math.min(scaleX, scaleY)));
    const centerX = (minX + maxX) * 0.5;
    const panX = newW * 0.5 - centerX * zoom;
    const targetScreenFloorY = newH - 58;
    const panY = targetScreenFloorY - floorY * zoom;
    st.camera = { zoom, panX, panY };
    if (el.btnZoomReset) el.btnZoomReset.textContent = `${Math.round(zoom * 100)}%`;
  }
  function updateFullscreenLabels() {
    const label = ui.isFullscreen ? I18n.t('btnExitFullscreen') : I18n.t('btnFullscreen');
    if (el.btnFullscreen) el.btnFullscreen.textContent = label;
    if (el.btnBenchFullscreen) el.btnBenchFullscreen.textContent = label;
  }
  function enterFullscreen() {
    if (ui.isFullscreen) return;
    ui.isFullscreen = true;
    ui.leftCollapsedBeforeFs = el.leftPanel.classList.contains('collapsed');
    ui.rightCollapsedBeforeFs = el.rightPanel.classList.contains('collapsed');
    el.labApp.classList.add('is-fullscreen');
    el.leftPanel.classList.add('collapsed');
    el.rightPanel.classList.add('collapsed');
    updateFullscreenLabels();
    if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    syncEmbeddedFullscreen(true);
    scheduleResize(() => fitCameraForFullscreen(true));
  }
  function exitFullscreen() {
    if (!ui.isFullscreen) return;
    ui.isFullscreen = false;
    el.labApp.classList.remove('is-fullscreen');
    if (!ui.leftCollapsedBeforeFs) el.leftPanel.classList.remove('collapsed');
    if (!ui.rightCollapsedBeforeFs) el.rightPanel.classList.remove('collapsed');
    updateFullscreenLabels();
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    syncEmbeddedFullscreen(false);
    scheduleResize(() => fitCameraForFullscreen(false));
  }
  function toggleFullscreen() { if (ui.isFullscreen) exitFullscreen(); else enterFullscreen(); }

  function openNotebookModal(tab) {
    if (tab) ui.notebookTab = tab;
    el.notebookModal.hidden = false;
    el.notebookTabs.querySelectorAll('.modal-tab').forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-nbtab') === ui.notebookTab));
    renderNotebookModal();
  }

  function renderNotebookModal() {
    const exp = NS.EXPERIMENT_MAP[Engine.state.experimentId] || NS.EXPERIMENTS[0];
    if (ui.notebookTab === 'theory') {
      const phens = I18n.pick(exp.phenomena) || [];
      el.notebookBody.innerHTML = `
        <div class="nb-section"><h3>${I18n.t('nbEquations')}</h3>${(exp.equations || []).map((eq) => `<div class="nb-eq-pill">${escapeHtml(eq)}</div>`).join('')}</div>
        <div class="nb-section"><h3>${I18n.t('nbPhenomena')}</h3><ul>${phens.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul></div>
        <div class="nb-section"><h3>${I18n.t('nbConclusion')}</h3><p style="margin:0;">${escapeHtml(I18n.pick(exp.conclusion))}</p></div>
        <div class="nb-section"><h3>⚠️ ${I18n.t('nbSafetyNote')}</h3><p style="margin:0;color:#fcd34d;">${escapeHtml(I18n.pick(exp.safety))}</p></div>
      `;
    } else if (ui.notebookTab === 'log') {
      const logs = Engine.state.reactionLog || [];
      const savedNote = Engine.state.notesByExp[exp.id] || '';
      el.notebookBody.innerHTML = `
        <div class="nb-section">
          <h3>${I18n.t('nbLogHeading')}</h3>
          ${logs.length ? logs.map((l) => `<div class="nb-log-item"><div class="nb-log-time">${l.time} ${l.equation ? '· ' + escapeHtml(l.equation) : ''}</div><div>${escapeHtml(I18n.pick(l.text))}</div></div>`).join('') : `<p style="color:#94a9c4;margin:0;">${I18n.t('nbLogEmpty')}</p>`}
        </div>
        <div class="nb-section">
          <h3>${I18n.t('nbNotesHeading')}</h3>
          <textarea id="studentNotesInput" rows="5" class="nb-notes-area" placeholder="${escapeHtml(I18n.t('nbNotesPlaceholder'))}">${escapeHtml(savedNote)}</textarea>
        </div>
      `;
      const ta = el.notebookBody.querySelector('#studentNotesInput');
      if (ta) ta.addEventListener('input', () => { Engine.state.notesByExp[exp.id] = ta.value; saveStudentNotes(); });
    } else if (ui.notebookTab === 'quiz') {
      const qList = (NS.getQuizForExperiment ? NS.getQuizForExperiment(exp) : []) || [];
      const ansMap = (ui.quizAnswers[exp.id] = ui.quizAnswers[exp.id] || {});
      let score = 0; qList.forEach((q, idx) => { if (ansMap[idx] === q.ans) score += 1; });
      el.notebookBody.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <strong style="color:#5eead4;">${I18n.t('nbQuizScore')}: ${score} / ${qList.length}</strong>
          <button type="button" class="btn btn-xs" id="btnResetQuiz">${I18n.t('nbQuizReset')}</button>
        </div>
        ${qList.map((q, idx) => {
          const picked = ansMap[idx], opts = I18n.pick(q.options) || [];
          return `<div class="quiz-card"><div class="quiz-q">${idx + 1}. ${escapeHtml(I18n.pick(q.q))}</div><div class="quiz-opts">${opts.map((opt, oi) => {
            let cls = 'quiz-opt';
            if (picked !== undefined) { if (oi === q.ans) cls += ' correct'; else if (oi === picked) cls += ' wrong'; }
            return `<button type="button" class="${cls}" data-qi="${idx}" data-oi="${oi}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</button>`;
          }).join('')}</div></div>`;
        }).join('')}
      `;
      el.notebookBody.querySelectorAll('.quiz-opt').forEach((btn) => btn.addEventListener('click', () => { ansMap[Number(btn.getAttribute('data-qi'))] = Number(btn.getAttribute('data-oi')); renderNotebookModal(); }));
      const rBtn = el.notebookBody.querySelector('#btnResetQuiz');
      if (rBtn) rBtn.addEventListener('click', () => { ui.quizAnswers[exp.id] = {}; renderNotebookModal(); });
    }
  }

  function renderSafetyModal() {
    const items = I18n.t('safetyItems') || [];
    el.safetyBody.innerHTML = items.map((it) => `<div class="nb-section"><h3>⚠️ ${escapeHtml(it.title)}</h3><p style="margin:0;">${escapeHtml(it.desc)}</p></div>`).join('');
  }

  function openSaveModal() {
    const exp = NS.EXPERIMENT_MAP[Engine.state.experimentId];
    el.saveExpName.value = ui.activeCustomExp ? ui.activeCustomExp.name : (exp && !exp.isSandbox ? I18n.pick(exp.shortTitle) + ' (Copy)' : '');
    el.saveExpDesc.value = ui.activeCustomExp ? (ui.activeCustomExp.desc || '') : '';
    el.saveModal.hidden = false;
    setTimeout(() => el.saveExpName.focus(), 30);
  }

  function escapeHtml(str) { return String(str || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }

  function bindEvents() {
    document.querySelectorAll('.cat-nav-btn[data-cat-tab]').forEach((btn) => btn.addEventListener('click', () => showCatalog(btn.getAttribute('data-cat-tab'))));
    el.catLogoHome.addEventListener('click', () => showCatalog('premium'));
    el.btnSidebarSandbox.addEventListener('click', () => openExperiment('sandbox'));
    el.btnCatalogNewExp.addEventListener('click', () => openExperiment('sandbox'));
    if (el.btnCatalogImportJson && el.importJsonInput) {
      el.btnCatalogImportJson.addEventListener('click', () => el.importJsonInput.click());
      el.importJsonInput.addEventListener('change', (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            if (!parsed || !parsed.snapshot) throw new Error('Invalid JSON');
            const rec = {
              id: 'custom_' + Date.now(),
              name: parsed.name || file.name.replace(/\.json$/i, ''),
              desc: parsed.desc || '',
              thumbType: parsed.thumbType || 'sandbox',
              snapshot: parsed.snapshot,
              savedAt: new Date().toISOString()
            };
            ui.myExperiments.unshift(rec);
            saveMyExperiments();
            showToast(I18n.getLang() === 'vi' ? `Đã nhập "${rec.name}"!` : `Imported "${rec.name}"!`);
            openExperiment('sandbox', rec);
          } catch (_) {
            showToast(I18n.getLang() === 'vi' ? 'Tệp .json không hợp lệ!' : 'Invalid .json file!');
          }
          el.importJsonInput.value = '';
        };
        reader.readAsText(file);
      });
    }

    el.catalogSearch.addEventListener('input', () => { ui.catalogSearch = el.catalogSearch.value; renderCatalog(); });
    el.catalogTopicFilter.addEventListener('change', () => { ui.topicFilter = el.catalogTopicFilter.value; renderCatalog(); });
    el.catalogGradeBar.querySelectorAll('.grade-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.gradeFilter = btn.getAttribute('data-grade');
        el.catalogGradeBar.querySelectorAll('.grade-pill').forEach((b) => b.classList.toggle('active', b === btn));
        renderCatalog();
      });
    });

    if (el.wbGradeFilter) {
      el.wbGradeFilter.addEventListener('change', () => { ui.wbGradeFilter = el.wbGradeFilter.value; renderWorkbenchChrome(); });
    }

    el.btnCatalogLang.addEventListener('click', () => { I18n.toggleLang(); applyI18n(); });
    el.btnWbLang.addEventListener('click', () => { I18n.toggleLang(); applyI18n(); });
    el.btnBackCatalog.addEventListener('click', () => showCatalog(ui.catalogTab));

    el.modeSegmented.querySelectorAll('.seg-btn').forEach((btn) => btn.addEventListener('click', () => {
      const prevMode = Engine.state.mode;
      const nextMode = btn.getAttribute('data-mode');
      if (nextMode === prevMode) return;
      Engine.state.mode = nextMode;
      const curExp = NS.EXPERIMENT_MAP[Engine.state.experimentId];
      const isEmbedded = !!(curExp && curExp.embeddedUrl);
      if (!isEmbedded) {
        if (nextMode === 'practice') {
          Engine.clearBench();
          if (el.rightPanel && el.rightPanel.classList.contains('collapsed')) {
            el.rightPanel.classList.remove('collapsed');
            scheduleResize();
          }
          showToast(I18n.getLang() === 'vi'
            ? 'Chế độ Tự thực hành: bàn đã trống — hãy tự lấy hóa chất & dụng cụ từ Kho!'
            : 'Self-Practice mode: bench cleared — pick chemicals & apparatus from the Warehouse!');
        } else if (prevMode === 'practice' && nextMode === 'guide') {
          if (ui.activeCustomExp && ui.activeCustomExp.snapshot) {
            Engine.loadExperiment('sandbox', ui.activeCustomExp.snapshot);
          } else {
            Engine.loadExperiment(Engine.state.experimentId);
          }
          if (ui.isFullscreen) scheduleResize(() => fitCameraForFullscreen(true));
        }
      }
      syncModeButtons();
      renderWorkbenchChrome();
      renderWarehouse();
    }));
    el.speedSegmented.querySelectorAll('.seg-btn').forEach((btn) => btn.addEventListener('click', () => {
      Engine.state.speed = parseFloat(btn.getAttribute('data-speed')) || 1;
      el.speedSegmented.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
    }));

    el.btnReset.addEventListener('click', () => {
      const curExp = NS.EXPERIMENT_MAP[Engine.state.experimentId];
      if (curExp && curExp.embeddedUrl && el.embeddedLabFrame) {
        el.embeddedLabFrame.src = curExp.embeddedUrl + '?r=' + Date.now();
        return;
      }
      if (ui.activeCustomExp) openExperiment('sandbox', ui.activeCustomExp);
      else openExperiment(Engine.state.experimentId);
    });
    el.btnFsReset.addEventListener('click', () => el.btnReset.click());
    if (el.btnClearBench) {
      el.btnClearBench.addEventListener('click', () => {
        Engine.clearBench();
        updateProgressUI();
        showToast(I18n.getLang() === 'vi' ? 'Đã dọn trống bàn thí nghiệm' : 'Bench cleared');
      });
    }
    if (el.btnThemeToggle) {
      el.btnThemeToggle.addEventListener('click', () => {
        applyTheme(Engine.state.theme === 'light' ? 'dark' : 'light');
      });
    }
    if (el.btnGridToggle) {
      el.btnGridToggle.addEventListener('click', () => {
        Engine.state.showGrid = !Engine.state.showGrid;
        syncGridButton();
      });
    }
    if (el.btnExportJson) {
      el.btnExportJson.addEventListener('click', () => {
        const name = (el.saveExpName.value || '').trim() || 'chemlab_experiment';
        const payload = {
          app: 'ChemLab Studio 2.5D',
          version: '2.0',
          name,
          desc: (el.saveExpDesc.value || '').trim(),
          thumbType: (NS.EXPERIMENT_MAP[Engine.state.experimentId] && NS.EXPERIMENT_MAP[Engine.state.experimentId].thumbType) || 'sandbox',
          snapshot: Engine.exportSnapshot(),
          exportedAt: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = name.replace(/[^a-z0-9_\-\u00C0-\u024F\u1E00-\u1EFF]+/gi, '_').slice(0, 48) + '.json';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(I18n.getLang() === 'vi' ? 'Đã xuất tệp thí nghiệm (.json)!' : 'Exported .json file!');
      });
    }
    const toggleSound = () => {
      if (NS.Sound) {
        NS.Sound.unlock();
        NS.Sound.toggle();
        if (NS.Sound.isEnabled()) NS.Sound.playSwitchClick(true);
      }
      syncSoundButtons();
    };
    if (el.btnSoundToggle) el.btnSoundToggle.addEventListener('click', toggleSound);
    if (el.btnFsSound) el.btnFsSound.addEventListener('click', toggleSound);
    if (el.btnToggleWarehouseScope) {
      el.btnToggleWarehouseScope.addEventListener('click', () => {
        ui.showAllWarehouse = !ui.showAllWarehouse;
        renderWarehouse();
      });
    }
    const unlockOnce = () => { if (NS.Sound) NS.Sound.unlock(); };
    global.addEventListener('pointerdown', unlockOnce, { passive: true });
    global.addEventListener('keydown', unlockOnce, { passive: true });
    el.btnNotebook.addEventListener('click', () => openNotebookModal());
    el.btnFsNotebook.addEventListener('click', () => openNotebookModal());
    el.btnSafety.addEventListener('click', () => { renderSafetyModal(); el.safetyModal.hidden = false; });
    el.btnSaveExp.addEventListener('click', openSaveModal);
    el.btnConfirmSave.addEventListener('click', () => {
      const name = (el.saveExpName.value || '').trim() || (I18n.getLang() === 'vi' ? 'Thí nghiệm tự tạo' : 'Custom Lab');
      const rec = { id: 'custom_' + Date.now(), name, desc: (el.saveExpDesc.value || '').trim(), thumbType: (NS.EXPERIMENT_MAP[Engine.state.experimentId] && NS.EXPERIMENT_MAP[Engine.state.experimentId].thumbType) || 'sandbox', snapshot: Engine.exportSnapshot(), savedAt: new Date().toISOString() };
      ui.myExperiments.unshift(rec); ui.activeCustomExp = rec; saveMyExperiments();
      el.saveModal.hidden = true; renderWorkbenchChrome(); showToast(I18n.t('savedToast'));
    });

    const toggleLeft = () => { el.leftPanel.classList.toggle('collapsed'); scheduleResize(() => (ui.isFullscreen ? fitCameraForFullscreen(true) : autoFitIntegratedRig())); };
    const toggleRight = () => { el.rightPanel.classList.toggle('collapsed'); scheduleResize(() => (ui.isFullscreen ? fitCameraForFullscreen(true) : autoFitIntegratedRig())); };
    el.btnCollapseLeft.addEventListener('click', toggleLeft); el.btnToggleLeft.addEventListener('click', toggleLeft); el.btnFsLeft.addEventListener('click', toggleLeft);
    el.btnCollapseRight.addEventListener('click', toggleRight); el.btnToggleRight.addEventListener('click', toggleRight); el.btnFsRight.addEventListener('click', toggleRight);
    el.leftPanel.addEventListener('transitionend', () => Renderer.syncCanvasSize());
    el.rightPanel.addEventListener('transitionend', () => Renderer.syncCanvasSize());
    el.btnFullscreen.addEventListener('click', toggleFullscreen); el.btnBenchFullscreen.addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && ui.isFullscreen) exitFullscreen(); });
    if (el.embeddedLabFrame) {
      el.embeddedLabFrame.addEventListener('load', () => {
        if (ui.isFullscreen) syncEmbeddedFullscreen(true);
        try { el.embeddedLabFrame.contentWindow.postMessage({ type: 'theme_change', theme: Engine.state.theme || 'dark' }, '*'); } catch (_) {}
      });
    }
    global.addEventListener('message', (ev) => {
      const msg = ev && ev.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'chemlab-exit-fullscreen' && ui.isFullscreen) exitFullscreen();
      else if (msg.type === 'chemlab-enter-fullscreen' && !ui.isFullscreen) enterFullscreen();
      else if (msg.type === 'chemlab-iframe-ready') {
        if (ui.isFullscreen) syncEmbeddedFullscreen(true);
        if (el.embeddedLabFrame && el.embeddedLabFrame.contentWindow) {
          try { el.embeddedLabFrame.contentWindow.postMessage({ type: 'theme_change', theme: Engine.state.theme || 'dark' }, '*'); } catch (_) {}
        }
      } else if (msg.source === 'chemlab_embedded' && msg.goalId) {
        Engine.logReaction(msg.goalId, msg.logText || 'Hoàn thành bước thí nghiệm.', msg.logText || 'Completed lab goal.', msg.equation || '');
        updateProgressUI();
        showToast(`✓ ${msg.logText ? String(msg.logText).slice(0, 80) : msg.goalId}`);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!el.notebookModal.hidden) el.notebookModal.hidden = true;
        else if (!el.safetyModal.hidden) el.safetyModal.hidden = true;
        else if (!el.saveModal.hidden) el.saveModal.hidden = true;
        else if (ui.isFullscreen) exitFullscreen();
      }
    });

    if (el.pourVolSlider) {
      el.pourVolSlider.addEventListener('input', () => {
        Engine.setPourUIVolume(el.pourVolSlider.value);
        if (el.pourVolLabel) el.pourVolLabel.textContent = `${el.pourVolSlider.value} mL`;
      });
    }
    if (el.pourVolumeBar) {
      el.pourVolumeBar.querySelectorAll('.pour-preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ml = Number(btn.getAttribute('data-ml')) || 100;
          Engine.setPourUIVolume(ml);
          if (el.pourVolSlider) el.pourVolSlider.value = String(ml);
          if (el.pourVolLabel) el.pourVolLabel.textContent = `${ml} mL`;
        });
      });
    }
    if (el.btnPourConfirm) {
      el.btnPourConfirm.addEventListener('click', () => {
        const pui = Engine.state.pourUI;
        if (pui) Engine.startBottlePour(pui.bottleUid, pui.beakerUid, pui.volumeMl);
        syncPourVolumeBar();
      });
    }
    if (el.btnPourCancel) {
      el.btnPourCancel.addEventListener('click', () => {
        Engine.cancelBottlePourUI();
        syncPourVolumeBar();
      });
    }

    el.btnZoomReset.addEventListener('click', () => {
      if (ui.isFullscreen) fitCameraForFullscreen(true);
      else { Engine.state.camera = { zoom: 1, panX: 0, panY: 0 }; el.btnZoomReset.textContent = '100%'; }
    });
    document.querySelectorAll('.wh-tab').forEach((btn) => btn.addEventListener('click', () => {
      ui.warehouseTab = btn.getAttribute('data-tab');
      document.querySelectorAll('.wh-tab').forEach((b) => b.classList.toggle('active', b === btn));
      el.chemicalShelfBody.classList.toggle('active', ui.warehouseTab === 'chemicals');
      el.toolShelfBody.classList.toggle('active', ui.warehouseTab === 'tools');
    }));
    el.warehouseSearch.addEventListener('input', () => { ui.warehouseSearch = el.warehouseSearch.value; renderWarehouse(); });
    document.querySelectorAll('.modal-close').forEach((btn) => btn.addEventListener('click', () => { const id = btn.getAttribute('data-close'); if (id && el[id]) el[id].hidden = true; }));
    [el.notebookModal, el.safetyModal, el.saveModal].forEach((b) => b.addEventListener('click', (e) => { if (e.target === b) b.hidden = true; }));
    el.notebookTabs.querySelectorAll('.modal-tab').forEach((btn) => btn.addEventListener('click', () => {
      ui.notebookTab = btn.getAttribute('data-nbtab');
      el.notebookTabs.querySelectorAll('.modal-tab').forEach((b) => b.classList.toggle('active', b === btn));
      renderNotebookModal();
    }));
  }

  let lastFrame = performance.now(), lastProgressTick = 0;
  function rafLoop(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000); lastFrame = now;
    if (ui.view === 'workbench' && !el.labApp.classList.contains('is-embedded')) {
      Engine.step(dt); Renderer.render(); syncPourVolumeBar();
      if (now - lastProgressTick > 250) { updateProgressUI(); syncEthyleneDeckLive(); lastProgressTick = now; }
    }
    global.requestAnimationFrame(rafLoop);
  }

  function boot() {
    cacheDom(); loadLocalData(); updateMyExpBadge(); bindEvents(); setupCanvasGestures();
    applyI18n();

    const params = new URLSearchParams(global.location.search || '');
    const expParam = params.get('exp');
    const tabParam = params.get('tab');
    const gradeParam = params.get('grade');
    const topicParam = params.get('topic');

    if (gradeParam && el.catalogGradeBar) {
      ui.gradeFilter = gradeParam;
      el.catalogGradeBar.querySelectorAll('.grade-pill').forEach((p) => {
        p.classList.toggle('active', p.getAttribute('data-grade') === gradeParam);
      });
    }
    if (topicParam && el.catalogTopicFilter) {
      ui.topicFilter = topicParam;
      el.catalogTopicFilter.value = topicParam;
    }

    if (expParam && NS.EXPERIMENT_MAP && NS.EXPERIMENT_MAP[expParam]) {
      openExperiment(expParam);
    } else if (tabParam === 'sandbox') {
      openExperiment('sandbox');
    } else if (tabParam === 'my') {
      showCatalog('my');
    } else {
      showCatalog('premium');
    }

    global.requestAnimationFrame(rafLoop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
