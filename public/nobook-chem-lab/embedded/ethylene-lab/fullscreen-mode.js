(function () {
  'use strict';

  const isEmbedded = window.parent && window.parent !== window;
  if (isEmbedded) document.body.classList.add('is-embedded-child');

  let isFullscreen = false;
  let boilingChipsEnabled = true;
  let naohCottonEnabled = true;
  let panelsCompact = false;
  const reportedGoals = {};

  const toolbar = document.createElement('div');
  toolbar.id = 'ethFsToolbar';
  toolbar.className = 'eth-fs-toolbar';
  toolbar.innerHTML = [
    '<button type="button" id="ethFsControlsBtn" class="eth-fs-btn eth-fs-only">⚙ Điều khiển</button>',
    '<button type="button" id="ethFsLibraryBtn" class="eth-fs-btn eth-fs-only">🧪 Kho</button>',
    '<button type="button" id="ethFsToggleBtn" class="eth-fs-btn primary-fs">⛶ Toàn màn hình</button>'
  ].join('');
  document.body.appendChild(toolbar);

  // Non-invasive SGK KNTT Safety & Responsive Overlay Bar (Đá bọt, C2H5OH:H2SO4 = 1:2, Bông NaOH, Chống hút ngược)
  const safetyBar = document.createElement('div');
  safetyBar.id = 'ethSafetyOverlay';
  safetyBar.className = 'eth-safety-bar';
  safetyBar.innerHTML = [
    '<span class="eth-safe-tag" title="Tỉ lệ thể tích chuẩn SGK Hóa 11 KNTT">⚗️ C₂H₅OH : H₂SO₄ đặc = 1 : 2</span>',
    '<button type="button" id="ethChipToggle" class="eth-safe-pill active" title="Bật/tắt đá bọt điều hòa sôi">🪨 Đá bọt: CÓ</button>',
    '<button type="button" id="ethCottonToggle" class="eth-safe-pill active" title="Bông tẩm NaOH hấp thụ SO₂/CO₂ trên cổ ống">🫧 Bông NaOH: BẬT</button>',
    '<button type="button" id="ethCompactToggle" class="eth-safe-pill" title="Thu gọn bảng chữ phụ cho màn chiếu 1280×720">◧ Gọn màn chiếu</button>',
    '<span id="ethSafetyAlert" class="eth-safe-alert" hidden></span>'
  ].join('');
  document.body.appendChild(safetyBar);

  const btnControls = document.getElementById('ethFsControlsBtn');
  const btnLibrary = document.getElementById('ethFsLibraryBtn');
  const btnToggle = document.getElementById('ethFsToggleBtn');
  const btnChip = document.getElementById('ethChipToggle');
  const btnCotton = document.getElementById('ethCottonToggle');
  const btnCompact = document.getElementById('ethCompactToggle');
  const alertEl = document.getElementById('ethSafetyAlert');

  function showSafetyAlert(text, level) {
    if (!alertEl) return;
    if (!text) { alertEl.hidden = true; return; }
    alertEl.textContent = text;
    alertEl.className = 'eth-safe-alert' + (level === 'danger' ? ' danger' : '');
    alertEl.hidden = false;
  }

  btnChip.addEventListener('click', () => {
    boilingChipsEnabled = !boilingChipsEnabled;
    btnChip.classList.toggle('active', boilingChipsEnabled);
    btnChip.textContent = boilingChipsEnabled ? '🪨 Đá bọt: CÓ' : '⚠️ Đá bọt: CHƯA';
    if (!boilingChipsEnabled) {
      showSafetyAlert('⚠️ Chưa có đá bọt: Đun 170°C dễ sôi bồng trào H₂SO₄ đặc! Hãy bật lại Đá bọt.', 'danger');
    } else {
      showSafetyAlert('');
    }
  });

  btnCotton.addEventListener('click', () => {
    naohCottonEnabled = !naohCottonEnabled;
    btnCotton.classList.toggle('active', naohCottonEnabled);
    btnCotton.textContent = naohCottonEnabled ? '🫧 Bông NaOH: BẬT' : '⚠️ Bông NaOH: TẮT';
  });

  btnCompact.addEventListener('click', () => {
    panelsCompact = !panelsCompact;
    document.body.classList.toggle('eth-compact-ui', panelsCompact);
    btnCompact.classList.toggle('active', panelsCompact);
    btnCompact.textContent = panelsCompact ? '◧ Mở bảng phụ' : '◧ Gọn màn chiếu';
    triggerResize();
  });

  function triggerResize() {
    window.dispatchEvent(new Event('resize'));
    setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
    setTimeout(() => window.dispatchEvent(new Event('resize')), 280);
  }

  function setFullscreenMode(active, fromParent) {
    const next = !!active;
    if (next === isFullscreen) return;
    isFullscreen = next;
    document.documentElement.classList.toggle('is-fullscreen', isFullscreen);
    document.body.classList.toggle('is-fullscreen', isFullscreen);
    if (!isFullscreen) {
      document.body.classList.remove('fs-show-controls', 'fs-show-library');
    }
    btnToggle.textContent = isFullscreen ? '✕ Thoát toàn màn hình' : '⛶ Toàn màn hình';
    triggerResize();

    if (!fromParent) {
      if (isEmbedded) {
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

  btnToggle.addEventListener('click', () => setFullscreenMode(!isFullscreen, false));
  btnControls.addEventListener('click', () => {
    document.body.classList.toggle('fs-show-controls');
    if (document.body.classList.contains('fs-show-controls')) {
      document.body.classList.remove('fs-show-library');
    }
  });
  btnLibrary.addEventListener('click', () => {
    document.body.classList.toggle('fs-show-library');
    if (document.body.classList.contains('fs-show-library')) {
      document.body.classList.remove('fs-show-controls');
    }
  });

  // Goal-Sync & Suck-Back Safety Monitor (observes embedded React DOM and reports to parent ChemLab shell)
  let wasHeatingHigh = false;
  function emitGoal(goalId, logText) {
    if (!isEmbedded || reportedGoals[goalId]) return;
    reportedGoals[goalId] = true;
    try {
      window.parent.postMessage({
        source: 'chemlab_embedded',
        experimentId: 'h11_b16_alkene_prep',
        goalId: goalId,
        status: 'done',
        logText: logText,
        timestamp: Date.now()
      }, '*');
    } catch (_) {}
  }

  setInterval(() => {
    const txt = (document.body && document.body.innerText) || '';
    const tempMatch = txt.match(/(\d{2,3}(?:[.,]\d)?)\s*°C/);
    const curTemp = tempMatch ? parseFloat(tempMatch[1].replace(',', '.')) : 25;
    const isHeaterRunning = /Tắt bếp|Đang đun|Bếp:\s*BẬT/i.test(txt);
    const inLiquidDest = /Br₂|Br2|KMnO₄|KMnO4/i.test(txt) && !/Đang cháy/i.test(txt);

    if (curTemp >= 145 && isHeaterRunning) {
      wasHeatingHigh = true;
      emitGoal('ethylene_prep', 'Điều chế khí C₂H₄ từ C₂H₅OH + H₂SO₄ đặc (tỉ lệ 1:2, 170°C, có đá bọt).');
    }
    if (wasHeatingHigh && !isHeaterRunning && curTemp >= 110 && inLiquidDest) {
      showSafetyAlert('⚠️ CHỐNG HÚT NGƯỢC: Đã tắt bếp khi còn nóng — phải RÚT ống dẫn khí khỏi Br₂/KMnO₄ trước khi tắt bếp!', 'danger');
    } else if (boilingChipsEnabled && alertEl && !alertEl.hidden && alertEl.textContent.indexOf('HÚT NGƯỢC') >= 0 && curTemp < 95) {
      showSafetyAlert('');
    }

    if (/nhạt màu|mất màu.*Br|Br₂.*0%|không màu/i.test(txt)) {
      emitGoal('ethylene_br2', 'Khí C₂H₄ làm mất màu vàng cam nước Br₂ (phản ứng cộng: C₂H₄ + Br₂ → C₂H₄Br₂).');
    }
    if (/MnO₂|tủa nâu|mất màu.*KMnO/i.test(txt)) {
      emitGoal('alkene_kmno4', 'Khí C₂H₄ làm mất màu dung dịch KMnO₄ tím và tạo kết tủa nâu đen MnO₂↓.');
    }
    if (/Đang cháy|ngọn lửa sáng|C₂H₄ cháy/i.test(txt)) {
      emitGoal('ethylene_burn', 'Đốt cháy khí C₂H₄ tinh khiết (đã đuổi hết không khí) cho ngọn lửa sáng tỏa nhiệt.');
    }
  }, 1500);

  window.addEventListener('message', (ev) => {
    const msg = ev && ev.data;
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'chemlab-fullscreen') {
      setFullscreenMode(!!msg.active, true);
    } else if (msg.type === 'theme_change') {
      document.body.classList.toggle('theme-light', msg.theme === 'light');
    }
  });

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && isFullscreen && !isEmbedded) {
      setFullscreenMode(false, true);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isFullscreen) {
      setFullscreenMode(false, false);
    }
  });

  if (isEmbedded) {
    try { window.parent.postMessage({ type: 'chemlab-iframe-ready' }, '*'); } catch (_) {}
  }
})();
