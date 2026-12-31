import React, { useEffect, useMemo, useState } from 'react';
import { FlaskConical, Maximize2, Minimize2, X, LayoutGrid, Sparkles } from 'lucide-react';

/**
 * Fullscreen modal wrapper around the self-contained ChemLab Studio 2.5D web app
 * served statically from /nobook-chem-lab/index.html.
 * Unmounting this modal destroys the iframe completely (0% idle CPU).
 */
export function NobookChemLabModal({ experiment, initialFilter = {}, onClose }) {
  const [viewMode, setViewMode] = useState(() => {
    if (!experiment || experiment.openFullCatalog) return 'catalog';
    if (experiment.isSandbox || experiment.nobookId === 'sandbox') return 'sandbox';
    return 'experiment';
  });
  const [isFullscreen, setIsFullscreen] = useState(() => Boolean(document.fullscreenElement));

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !document.fullscreenElement) {
        onClose?.();
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const iframeSrc = useMemo(() => {
    const params = new URLSearchParams();
    params.set('host', 'donghedayhoc');
    params.set('v', '20261231fix');

    if (viewMode === 'experiment' && experiment?.nobookId) {
      params.set('exp', experiment.nobookId);
    } else if (viewMode === 'sandbox') {
      params.set('tab', 'sandbox');
    } else {
      const targetGrade = experiment?.initialGrade || initialFilter.grade;
      if (targetGrade && targetGrade !== 'all') {
        params.set('grade', targetGrade);
      }
      if (initialFilter.topic && initialFilter.topic !== 'all') {
        params.set('topic', initialFilter.topic);
      }
    }

    return `/nobook-chem-lab/index.html?${params.toString()}`;
  }, [viewMode, experiment?.nobookId, experiment?.initialGrade, initialFilter.grade, initialFilter.topic]);

  const toggleFullscreen = () => {
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      } else {
        const docEl = document.documentElement;
        if (docEl.requestFullscreen) docEl.requestFullscreen().catch(() => {});
        else if (docEl.webkitRequestFullscreen) docEl.webkitRequestFullscreen().catch(() => {});
      }
    } catch (e) {
      // Ignore fullscreen API errors on restricted browsers
    }
  };

  const displayTitle =
    viewMode === 'catalog'
      ? 'Thư Viện Thí Nghiệm Hóa Học & KHTN 2.5D (112 Bài)'
      : viewMode === 'sandbox'
        ? 'Phòng Thí Nghiệm Hóa Học Tự Do (Sandbox 2.5D)'
        : experiment?.title || 'ChemLab Studio 2.5D';

  const isSpecializedEmbedded = viewMode === 'experiment' && Boolean(experiment?.embeddedUrl);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000000,
        background: '#0b192e',
        display: 'flex',
        flexDirection: 'column',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      {/* Compact top control bar */}
      <div
        style={{
          height: '46px',
          minHeight: '46px',
          background: 'linear-gradient(90deg, #0b192e 0%, #0f2942 60%, #0d3b3e 100%)',
          borderBottom: '1px solid rgba(56, 189, 248, 0.25)',
          padding: '0 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          color: '#f8fafc',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1 }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #0284c7 0%, #0d9488 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FlaskConical size={16} color="#ffffff" />
          </div>
          <span
            style={{
              fontSize: '0.7rem',
              fontWeight: 900,
              padding: '2px 8px',
              borderRadius: '6px',
              background: isSpecializedEmbedded ? 'rgba(245, 158, 11, 0.22)' : 'rgba(56, 189, 248, 0.18)',
              color: isSpecializedEmbedded ? '#fcd34d' : '#7dd3fc',
              border: `1px solid ${isSpecializedEmbedded ? 'rgba(245, 158, 11, 0.45)' : 'rgba(56, 189, 248, 0.35)'}`,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {isSpecializedEmbedded ? 'LAB CHUYÊN SÂU' : 'ChemLab 2.5D'}
          </span>
          {viewMode === 'experiment' && experiment?.badge && (
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#cbd5e1',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {experiment.badge}
            </span>
          )}
          <span
            style={{
              fontSize: '0.88rem',
              fontWeight: 800,
              color: '#f8fafc',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
            title={displayTitle}
          >
            {displayTitle}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {viewMode !== 'catalog' && (
            <button
              type="button"
              onClick={() => setViewMode('catalog')}
              style={{
                background: 'rgba(15, 23, 42, 0.7)',
                color: '#bae6fd',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                borderRadius: '8px',
                padding: '5px 11px',
                fontSize: '0.76rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                whiteSpace: 'nowrap',
              }}
            >
              <LayoutGrid size={14} /> Kho ChemLab (112)
            </button>
          )}
          {viewMode !== 'sandbox' && (
            <button
              type="button"
              onClick={() => setViewMode('sandbox')}
              style={{
                background: 'rgba(13, 148, 136, 0.25)',
                color: '#99f6e4',
                border: '1px solid rgba(45, 212, 191, 0.4)',
                borderRadius: '8px',
                padding: '5px 11px',
                fontSize: '0.76rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                whiteSpace: 'nowrap',
              }}
            >
              <Sparkles size={14} /> Sandbox tự do
            </button>
          )}
          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Thu nhỏ màn hình' : 'Phóng to toàn màn hình'}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#f8fafc',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px',
              padding: '5px 10px',
              fontSize: '0.76rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              whiteSpace: 'nowrap',
            }}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            {isFullscreen ? 'Thu gọn' : 'Toàn màn hình'}
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: '#dc2626',
              color: '#ffffff',
              border: '1px solid #ef4444',
              borderRadius: '8px',
              padding: '5px 12px',
              fontSize: '0.78rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              whiteSpace: 'nowrap',
            }}
          >
            <X size={15} /> Đóng
          </button>
        </div>
      </div>

      {/* Sandboxed self-contained ChemLab 2.5D runtime */}
      <iframe
        key={iframeSrc}
        src={iframeSrc}
        title={displayTitle}
        allow="fullscreen; autoplay"
        style={{
          flex: 1,
          width: '100%',
          height: 'calc(100vh - 46px)',
          border: 'none',
          background: '#0b192e',
          display: 'block',
        }}
      />
    </div>
  );
}
