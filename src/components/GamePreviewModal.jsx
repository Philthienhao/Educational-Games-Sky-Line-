import React, { useEffect } from 'react';
import { X, Play, Upload, FileSpreadsheet, Users, Share2, Lock, Sparkles, CheckCircle2 } from 'lucide-react';
import { getGameThumbnail, getGamePreviewMeta } from '../utils/gameThumbnails';
import { downloadExcelTemplate } from '../utils/excel';
import { SoundFX } from '../utils/sound';

export function GamePreviewModal({
  game,
  isOpen,
  isSavedGame = false,
  isTrialUsed = false,
  isStudentPicker = false,
  onClose,
  onPlay,
  onCustomize,
  onHostLive,
  onAssignHomework
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose && onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || !game) return null;

  const thumbnailUrl = getGameThumbnail(game);
  const previewMeta = getGamePreviewMeta(game);
  const questionCount = (game.questions || game.defaultQuestions || []).length;
  const studentList = game.students || game.studentList || [];
  const studentCount = Array.isArray(studentList) ? studentList.length : 0;

  return (
    <div
      className="game-preview-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Xem nhanh ${game.title}`}
    >
      <div
        className="game-preview-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="game-preview-close-btn"
          onClick={onClose}
          title="Đóng xem nhanh (Esc)"
          aria-label="Đóng"
        >
          <X size={20} />
        </button>

        {/* Preview Hero Visual */}
        <div
          className="game-preview-media"
          style={{ background: game.gradient || 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)' }}
        >
          {thumbnailUrl && (
            <img
              src={thumbnailUrl}
              alt={game.title || 'Xem trước trò chơi'}
              className="game-preview-img"
            />
          )}
          <div className="game-preview-media-scrim" />
          <div className="game-preview-media-badges">
            <span className="game-preview-chip dark">{game.category || 'Game Giáo Dục'}</span>
            <span className="game-preview-chip accent">{previewMeta.badge}</span>
          </div>
          <div className="game-preview-media-icon">{game.icon || '🎮'}</div>
        </div>

        {/* Preview Content */}
        <div className="game-preview-body">
          <h2 className="game-preview-title">{game.title}</h2>
          {game.subtitle && (
            <p className="game-preview-subtitle">{game.subtitle}</p>
          )}

          <div className="game-preview-howto">
            <div className="game-preview-howto-label">
              <Sparkles size={15} color="#0d9488" />
              Cách chơi nhanh
            </div>
            <p>{previewMeta.howToPlay}</p>
          </div>

          <div className="game-preview-stats">
            <div className="game-preview-stat-item">
              <CheckCircle2 size={15} color="#0d9488" />
              <span>
                {isStudentPicker
                  ? (studentCount > 0 ? `${studentCount} học sinh sẵn sàng` : 'Dùng được ngay với danh sách mẫu hoặc lớp chủ nhiệm')
                  : `${questionCount} câu hỏi mẫu có sẵn`}
              </span>
            </div>
            <div className="game-preview-stat-item">
              <CheckCircle2 size={15} color="#0284c7" />
              <span>{game.description || 'Trình chiếu sắc nét trên máy chiếu & tivi lớp học.'}</span>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="game-preview-actions">
            <button
              className="btn btn-primary"
              style={{
                flex: 1,
                borderRadius: '14px',
                padding: '12px 18px',
                fontWeight: 800,
                background: isTrialUsed
                  ? 'linear-gradient(135deg, #64748b 0%, #475569 100%)'
                  : 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)'
              }}
              onClick={() => {
                try { SoundFX.click(); } catch (e) {}
                onClose();
                if (onPlay) onPlay(game);
              }}
            >
              {isTrialUsed ? <Lock size={17} /> : <Play size={17} fill="#fff" />}
              {isTrialUsed ? 'Đã Dùng Thử (Nâng Cấp)' : (isSavedGame ? 'Bắt Đầu Trình Chiếu' : 'Chơi Ngay Với Câu Hỏi Mẫu')}
            </button>

            {onCustomize && (
              <button
                className="btn btn-secondary"
                style={{ borderRadius: '14px', padding: '12px 16px', fontWeight: 800 }}
                onClick={() => {
                  try { SoundFX.click(); } catch (e) {}
                  onClose();
                  onCustomize(game);
                }}
              >
                <Upload size={16} color="#0d9488" />
                {isSavedGame ? 'Chỉnh Sửa' : (isStudentPicker ? 'Tải DS Lớp' : 'Tải Excel / Soạn')}
              </button>
            )}
          </div>

          {/* Secondary Utility Row */}
          <div className="game-preview-secondary-row">
            {!isSavedGame && (
              <button
                className="game-preview-link-btn"
                onClick={() => {
                  try { SoundFX.click(); } catch (e) {}
                  downloadExcelTemplate(game.title, game.engineType);
                }}
              >
                <FileSpreadsheet size={15} color="#0d9488" />
                Tải file Excel mẫu
              </button>
            )}

            {onHostLive && !isStudentPicker && (
              <button
                className="game-preview-link-btn"
                onClick={() => {
                  try { SoundFX.click(); } catch (e) {}
                  onClose();
                  onHostLive(game);
                }}
              >
                <Users size={15} color="#0284c7" />
                Mở Đấu Nhóm Live
              </button>
            )}

            {isSavedGame && onAssignHomework && (
              <button
                className="game-preview-link-btn"
                onClick={() => {
                  try { SoundFX.click(); } catch (e) {}
                  onClose();
                  onAssignHomework(game);
                }}
              >
                <Share2 size={15} color="#0d9488" />
                Giao bài về nhà
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
