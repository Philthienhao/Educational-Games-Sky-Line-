import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Upload,
  FileSpreadsheet,
  Trash2,
  Edit3,
  Download,
  Lock,
  Share2,
  Users,
  Palette,
  Eye,
  MoreHorizontal
} from 'lucide-react';
import { downloadExcelTemplate } from '../utils/excel';
import { SoundFX } from '../utils/sound';
import { exportGameToOfflineHtml } from '../utils/offlineExporter';
import { getGameThumbnail, getGamePreviewMeta } from '../utils/gameThumbnails';
import { StorageService } from '../services/storage';
import { GamePreviewModal } from './GamePreviewModal';

function GameCardComponent({
  game,
  isSavedGame = false,
  currentUser,
  themeVersion = 0,
  onPlay,
  onPlayDirect,
  onCustomize,
  onEditTemplate,
  onDelete,
  onDeleteBaseGame,
  onUpdateLessonTitle,
  onAssignHomework,
  onHostLive
}) {
  const isAdmin =
    currentUser?.role === 'admin' ||
    currentUser?.username === 'philthienhao' ||
    currentUser?.id === 'user_admin';

  const handlePlay = onPlay || onPlayDirect;
  const handleCustomize = onCustomize || onEditTemplate;
  const handleDelete = onDelete || onDeleteBaseGame;
  const canDelete = Boolean(handleDelete && (isSavedGame || isAdmin));

  const thumbnailUrl = getGameThumbnail(game);
  const previewMeta = getGamePreviewMeta(game);

  const featureId = String(game?.engineType || game?.gameType || game?.id || 'game')
    .toLowerCase()
    .trim();

  const [cardTheme, setCardTheme] = useState(() => StorageService.getGameTheme(game?.id));
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    setCardTheme(StorageService.getGameTheme(game?.id));
  }, [game?.id, themeVersion]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isMenuOpen]);

  const handleThemeChange = (newTheme) => {
    setCardTheme(newTheme);
    StorageService.setGameTheme(newTheme, game?.id);
    try { SoundFX.click(); } catch (err) {}
  };

  const isTrialUsed = Boolean(
    currentUser &&
    StorageService.isGoogleUser(currentUser) &&
    currentUser.accessTier !== 'unlimited' &&
    !currentUser.isPaid &&
    (currentUser.usedFeatures?.[featureId] || 0) >= 1
  );

  const isMysteryBox = Boolean(
    game?.engineType === 'mystery-box' ||
    game?.id === 'mystery-gift' ||
    game?.title === 'Hộp Quà Bí Mật'
  );

  const isStudentPicker = !isMysteryBox && Boolean(
    game?.isStudentPicker ||
    game?.category === 'Gọi tên và chia nhóm' ||
    game?.category === 'Kho game gọi tên học sinh' ||
    ['duck-race', 'turtle-race', 'marble-race', 'claw-machine', 'student-group-divider', 'astronaut-explorer', 'magic-hat', 'magic-grimoire'].includes(game?.engineType) ||
    ['duck-race-quiz', 'turtle-race-quiz', 'marble-race-quiz', 'claw-machine-quiz', 'student-group-divider-quiz', 'astronaut-quiz', 'magic-hat-quiz', 'magic-grimoire-quiz'].includes(game?.baseGameId) ||
    ['duck-race-quiz', 'turtle-race-quiz', 'marble-race-quiz', 'claw-machine-quiz', 'student-group-divider-quiz', 'astronaut-quiz', 'magic-hat-quiz', 'magic-grimoire-quiz'].includes(game?.id) ||
    (/đua vịt|đua rùa|đua bi|gắp thú|phi hành gia|chiếc mũ|cổ thư|chia nhóm/i.test(game?.title || '') && !/hộp quà bí mật/i.test(game?.title || ''))
  );

  const studentList = game?.students || game?.studentList || [];
  const studentCount = Array.isArray(studentList) ? studentList.length : 0;
  const questionCount = (game.questions || game.defaultQuestions || []).length;
  const displayPlays = (typeof game?.playsCount === 'number' && game.playsCount >= 100)
    ? game.playsCount
    : (StorageService.getRealisticPlayCount ? StorageService.getRealisticPlayCount(game) : 128);

  const hasMoreMenu = Boolean(
    (onHostLive && !isStudentPicker) ||
    (isSavedGame && onAssignHomework) ||
    isSavedGame ||
    !isSavedGame ||
    canDelete
  );

  return (
    <>
      <div
        className={`card-3d-glow clean-game-card ${cardTheme === 'noel' ? 'game-card-theme-noel' : cardTheme === 'tet' ? 'game-card-theme-tet' : ''} ${isMenuOpen ? 'menu-open' : ''}`}
      >
        {/* Thumbnail Header with Hover Preview Overlay (Zero Idle CPU) */}
        <div
          className="clean-card-thumb"
          style={{
            background: game.gradient || 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)'
          }}
        >
          {thumbnailUrl && (
            <img
              src={thumbnailUrl}
              alt={game.title || 'Game Thumbnail'}
              className="clean-card-thumb-img"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          )}

          {/* Subtle top/bottom vignette for badge readability */}
          <div className="clean-card-thumb-scrim" />

          {/* Corner Theme Icon */}
          {cardTheme === 'noel' && (
            <div className="clean-card-theme-corner" title="Giao diện Noel">🎅</div>
          )}
          {cardTheme === 'tet' && (
            <div className="clean-card-theme-corner" title="Giao diện Tết">🏮</div>
          )}

          {/* Top Badges */}
          <div className="clean-card-top-badges">
            <span className="clean-card-cat-badge">
              {game.category || 'Game Giáo Dục'}
            </span>

            {isTrialUsed ? (
              <span className="clean-card-status-badge trial">
                <Lock size={11} /> Đã dùng thử
              </span>
            ) : isSavedGame ? (
              <span className="clean-card-status-badge saved">ĐÃ LƯU</span>
            ) : cardTheme === 'noel' ? (
              <span className="clean-card-status-badge noel">🎄 Noel</span>
            ) : cardTheme === 'tet' ? (
              <span className="clean-card-status-badge tet">🧧 Tết</span>
            ) : (
              <span className="clean-card-status-badge meta">
                {previewMeta.badge}
              </span>
            )}
          </div>

          {/* Engine Icon Bottom Right (hides smoothly on hover) */}
          <div className="clean-card-icon-badge">{game.icon || '🎮'}</div>

          {/* Hover Preview Overlay — pure CSS opacity transition, 0% CPU when idle */}
          <div className="clean-card-hover-overlay">
            <p className="clean-card-hover-tip">{previewMeta.howToPlay}</p>
            <div className="clean-card-hover-actions">
              <button
                type="button"
                className="clean-card-preview-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  try { SoundFX.click(); } catch (err) {}
                  setIsPreviewOpen(true);
                }}
              >
                <Eye size={14} /> Xem nhanh
              </button>
              <button
                type="button"
                className="clean-card-quickplay-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  try { SoundFX.click(); } catch (err) {}
                  if (handlePlay) handlePlay(game);
                }}
              >
                {isTrialUsed ? <Lock size={13} /> : <Play size={13} fill="#fff" />}
                {isTrialUsed ? 'Mở khóa' : 'Chơi'}
              </button>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="clean-card-body">
          <div className="clean-card-content">
            <h3 className="clean-card-title" title={game.title}>
              {game.title}
            </h3>

            <p className="clean-card-desc">
              {game.description || 'Trò chơi tương tác giúp học sinh tiếp thu bài giảng hào hứng.'}
            </p>

            {/* Editable Lesson / Topic Title in Saved Games */}
            {isSavedGame && (
              <div className="clean-card-lesson-box">
                <label className="clean-card-lesson-label">
                  📖 Tên Bài Học / Chủ Đề
                </label>
                <input
                  type="text"
                  value={game.lessonTitle || ''}
                  onChange={(e) => onUpdateLessonTitle && onUpdateLessonTitle(game.id, e.target.value)}
                  placeholder="VD: Châu Âu - Địa lí 7..."
                  className="clean-card-lesson-input"
                />
              </div>
            )}

            <div className="clean-card-meta-row">
              {isStudentPicker ? (
                <span>
                  Danh sách: <strong>{studentCount > 0 ? `${studentCount} em` : 'Mẫu có sẵn'}</strong>
                </span>
              ) : (
                <span>
                  <strong>{questionCount}</strong> câu hỏi
                </span>
              )}
              <span>·</span>
              {isSavedGame && game.updatedAt ? (
                <span>Cập nhật {game.updatedAt}</span>
              ) : (
                <span>{displayPlays} lượt chơi</span>
              )}
            </div>
          </div>

          {/* Minimalist Action Row */}
          <div className="clean-card-actions">
            <button
              type="button"
              className="clean-card-primary-btn"
              style={{
                background: isTrialUsed
                  ? 'linear-gradient(135deg, #64748b 0%, #475569 100%)'
                  : cardTheme === 'noel'
                  ? 'linear-gradient(135deg, #dc2626 0%, #166534 100%)'
                  : cardTheme === 'tet'
                  ? 'linear-gradient(135deg, #b91c1c 0%, #d97706 100%)'
                  : 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)',
                boxShadow: isTrialUsed
                  ? '0 4px 12px rgba(100, 116, 139, 0.25)'
                  : cardTheme === 'noel'
                  ? '0 5px 14px rgba(220, 38, 38, 0.35)'
                  : cardTheme === 'tet'
                  ? '0 5px 14px rgba(217, 119, 6, 0.35)'
                  : '0 5px 14px rgba(13, 148, 136, 0.28)'
              }}
              onClick={() => {
                try { SoundFX.click(); } catch (e) {}
                if (handlePlay) handlePlay(game);
              }}
            >
              {isTrialUsed ? (
                <Lock size={16} />
              ) : (
                <Play size={16} fill="#fff" />
              )}
              <span>
                {isTrialUsed
                  ? 'Đã Dùng Thử'
                  : isSavedGame
                  ? 'Trình Chiếu'
                  : 'Chơi Ngay'}
              </span>
            </button>

            {handleCustomize && (
              <button
                type="button"
                className="clean-card-icon-btn"
                onClick={() => {
                  try { SoundFX.click(); } catch (e) {}
                  handleCustomize(game);
                }}
                title={
                  isSavedGame
                    ? (isStudentPicker ? 'Sửa danh sách học sinh' : 'Sửa câu hỏi')
                    : (isStudentPicker ? 'Tải danh sách học sinh' : 'Soạn / Tải file câu hỏi (Excel, Word)')
                }
                aria-label={isSavedGame ? 'Chỉnh sửa' : 'Tải câu hỏi'}
              >
                {isSavedGame ? <Edit3 size={16} color="#0d9488" /> : <Upload size={16} color="#0d9488" />}
              </button>
            )}

            {hasMoreMenu && (
              <div className="clean-card-menu-anchor" ref={menuRef}>
                <button
                  type="button"
                  className={`clean-card-icon-btn ${isMenuOpen ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    try { SoundFX.click(); } catch (err) {}
                    setIsMenuOpen(prev => !prev);
                  }}
                  title="Thêm tùy chọn"
                  aria-label="Thêm tùy chọn"
                >
                  <MoreHorizontal size={17} color="#334155" />
                </button>

                {isMenuOpen && (
                  <div
                    className="clean-card-popover"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      className="clean-card-popover-item"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsPreviewOpen(true);
                      }}
                    >
                      <Eye size={15} color="#0d9488" />
                      <span>Xem nhanh cách chơi</span>
                    </button>

                    {onHostLive && !isStudentPicker && (
                      <button
                        type="button"
                        className="clean-card-popover-item"
                        onClick={() => {
                          setIsMenuOpen(false);
                          try { SoundFX.click(); } catch (err) {}
                          onHostLive(game);
                        }}
                      >
                        <Users size={15} color="#0284c7" />
                        <span>Đấu Nhóm Live</span>
                      </button>
                    )}

                    {isSavedGame && onAssignHomework && (
                      <button
                        type="button"
                        className="clean-card-popover-item"
                        onClick={() => {
                          setIsMenuOpen(false);
                          try { SoundFX.click(); } catch (err) {}
                          onAssignHomework(game);
                        }}
                      >
                        <Share2 size={15} color="#0d9488" />
                        <span>Giao Bài Về Nhà</span>
                      </button>
                    )}

                    {!isSavedGame && (
                      <button
                        type="button"
                        className="clean-card-popover-item"
                        onClick={() => {
                          setIsMenuOpen(false);
                          try { SoundFX.click(); } catch (err) {}
                          downloadExcelTemplate(game.title, game.engineType);
                        }}
                      >
                        <FileSpreadsheet size={15} color="#059669" />
                        <span>{isStudentPicker ? 'Tải mẫu DS học sinh (.xlsx)' : 'Tải mẫu Excel (.xlsx)'}</span>
                      </button>
                    )}

                    {isSavedGame && (
                      <button
                        type="button"
                        className="clean-card-popover-item"
                        onClick={() => {
                          setIsMenuOpen(false);
                          try { SoundFX.click(); } catch (err) {}
                          exportGameToOfflineHtml(game);
                        }}
                      >
                        <Download size={15} color="#d97706" />
                        <span>Tải chơi Offline (.html)</span>
                      </button>
                    )}

                    <div className="clean-card-popover-divider" />

                    <div className="clean-card-popover-theme">
                      <span className="clean-card-popover-theme-label">
                        <Palette size={13} color="#64748b" /> Giao diện thẻ
                      </span>
                      <div className="clean-card-theme-pills">
                        <button
                          type="button"
                          className={cardTheme === 'default' ? 'active' : ''}
                          onClick={() => handleThemeChange('default')}
                        >
                          Gốc
                        </button>
                        <button
                          type="button"
                          className={cardTheme === 'noel' ? 'active noel' : ''}
                          onClick={() => handleThemeChange('noel')}
                        >
                          Noel
                        </button>
                        <button
                          type="button"
                          className={cardTheme === 'tet' ? 'active tet' : ''}
                          onClick={() => handleThemeChange('tet')}
                        >
                          Tết
                        </button>
                      </div>
                    </div>

                    {canDelete && (
                      <>
                        <div className="clean-card-popover-divider" />
                        <button
                          type="button"
                          className="clean-card-popover-item danger"
                          onClick={() => {
                            setIsMenuOpen(false);
                            try { SoundFX.click(); } catch (err) {}
                            handleDelete(game);
                          }}
                        >
                          <Trash2 size={15} />
                          <span>{isSavedGame ? 'Xóa khỏi Game của tôi' : 'Xóa mẫu (Admin)'}</span>
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <GamePreviewModal
        game={game}
        isOpen={isPreviewOpen}
        isSavedGame={isSavedGame}
        isTrialUsed={isTrialUsed}
        isStudentPicker={isStudentPicker}
        onClose={() => setIsPreviewOpen(false)}
        onPlay={handlePlay}
        onCustomize={handleCustomize}
        onHostLive={onHostLive}
        onAssignHomework={onAssignHomework}
      />
    </>
  );
}

export const GameCard = React.memo(GameCardComponent);
