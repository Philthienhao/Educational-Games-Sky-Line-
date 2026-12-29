import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Gamepad2, 
  Sparkles, 
  Search, 
  PlusCircle, 
  BookmarkCheck, 
  Shield, 
  FileSpreadsheet, 
  Users, 
  Menu, 
  Award, 
  BookOpen, 
  AlertTriangle, 
  Bell, 
  UserCheck, 
  Library,
  GraduationCap,
  Clock,
  User,
  LogOut,
  LogIn,
  KeyRound,
  Lock,
  Play
} from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { GameCard } from './components/GameCard';
import { LoginModal } from './components/LoginModal';
import { StorageService } from './services/storage';
import { IDBStorageService } from './services/idbStorage';
import { FloatingAiAssistantWidget } from './components/FloatingAiAssistantWidget';

// Helper for robust code-splitting with auto-retry on dynamic chunk loading
function lazyWithRetry(componentImport) {
  return React.lazy(async () => {
    try {
      return await componentImport();
    } catch (error) {
      console.warn('Chunk load error, retrying after short backoff...', error);
      await new Promise(r => setTimeout(r, 250));
      try {
        return await componentImport();
      } catch (retryError) {
        console.error('Chunk retry failed:', retryError);
        if (typeof window !== 'undefined') {
          const reloadKey = 'gvd_chunk_reload_lock';
          const lastReload = parseInt(sessionStorage.getItem(reloadKey) || '0', 10);
          if (Date.now() - lastReload > 12000) {
            sessionStorage.setItem(reloadKey, String(Date.now()));
            const cleanUrl = window.location.origin + window.location.pathname + '?v=' + Date.now();
            window.location.href = cleanUrl;
            return new Promise(() => {});
          }
        }
        throw retryError;
      }
    }
  });
}

// Code-split Tab Views & Modals via lazyWithRetry
const TeacherLibrary = lazyWithRetry(() => import('./components/TeacherLibrary').then(m => ({ default: m.TeacherLibrary })));
const AdminPanel = lazyWithRetry(() => import('./components/AdminPanel').then(m => ({ default: m.AdminPanel })));
const HomeroomManager = lazyWithRetry(() => import('./components/HomeroomManager').then(m => ({ default: m.HomeroomManager })));
const RoleSwitcher = lazyWithRetry(() => import('./components/RoleSwitcher').then(m => ({ default: m.RoleSwitcher })));
const QuestionEditorModal = lazyWithRetry(() => import('./components/QuestionEditorModal').then(m => ({ default: m.QuestionEditorModal })));
const AdminCreateGameModal = lazyWithRetry(() => import('./components/AdminCreateGameModal').then(m => ({ default: m.AdminCreateGameModal })));
const ClassroomPlayModal = lazyWithRetry(() => import('./components/ClassroomPlayModal').then(m => ({ default: m.ClassroomPlayModal })));
const TextbookDownloadManager = lazyWithRetry(() => import('./components/TextbookDownloadManager').then(m => ({ default: m.TextbookDownloadManager })));
const LectureSlideManager = lazyWithRetry(() => import('./components/LectureSlideManager').then(m => ({ default: m.LectureSlideManager })));
const SKLWebLinksManager = lazyWithRetry(() => import('./components/SKLWebLinksManager').then(m => ({ default: m.SKLWebLinksManager })));
const VirtualLabManager = lazyWithRetry(() => import('./components/VirtualLabManager').then(m => ({ default: m.VirtualLabManager })));
const GeoExperimentsView = lazyWithRetry(() => import('./components/GeoExperimentsView').then(m => ({ default: m.GeoExperimentsView || m.default })));
const ParentMeetingSupport = lazyWithRetry(() => import('./components/ParentMeetingSupport').then(m => ({ default: m.ParentMeetingSupport })));
const UserManagementModal = lazyWithRetry(() => import('./components/UserManagementModal').then(m => ({ default: m.UserManagementModal })));
const ChangePasswordModal = lazyWithRetry(() => import('./components/ChangePasswordModal').then(m => ({ default: m.ChangePasswordModal })));
const TrialUpgradeModal = lazyWithRetry(() => import('./components/TrialUpgradeModal').then(m => ({ default: m.TrialUpgradeModal })));
const StudentPickerManager = lazyWithRetry(() => import('./components/StudentPickerManager'));
const ClassroomTimerManager = lazyWithRetry(() => import('./components/ClassroomTimerManager'));
const AiSystemAssistantModal = lazyWithRetry(() => import('./components/AiSystemAssistantModal').then(m => ({ default: m.AiSystemAssistantModal })));
const AIQuestionGeneratorModal = lazyWithRetry(() => import('./components/AIQuestionGeneratorModal').then(m => ({ default: m.AIQuestionGeneratorModal })));
const IndoorPEDanceGame = lazyWithRetry(() => import('./components/games/IndoorPEDanceGame').then(m => ({ default: m.IndoorPEDanceGame })));
const StudentHomeworkArena = lazyWithRetry(() => import('./components/homework/StudentHomeworkArena').then(m => ({ default: m.StudentHomeworkArena })));
const AssignHomeworkModal = lazyWithRetry(() => import('./components/homework/AssignHomeworkModal').then(m => ({ default: m.AssignHomeworkModal })));
const TeacherHomeworkManagerModal = lazyWithRetry(() => import('./components/homework/TeacherHomeworkManagerModal').then(m => ({ default: m.TeacherHomeworkManagerModal })));
const TeacherHostArena = lazyWithRetry(() => import('./components/live/TeacherHostArena').then(m => ({ default: m.TeacherHostArena })));
const StudentGroupArena = lazyWithRetry(() => import('./components/live/StudentGroupArena').then(m => ({ default: m.StudentGroupArena })));
const MarbleStudentJoin = lazyWithRetry(() => import('./components/games/MarbleStudentJoin').then(m => ({ default: m.MarbleStudentJoin })));

function ViewLoadingFallback() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '340px',
      gap: '14px',
      color: '#0d9488',
      padding: '40px'
    }}>
      <div style={{
        width: '42px',
        height: '42px',
        border: '3px solid rgba(13, 148, 136, 0.2)',
        borderTopColor: '#0d9488',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#64748b' }}>
        Đang tải giao diện...
      </span>
    </div>
  );
}

// Top-Level Error Boundary for Individual Tab Views (AGENTS.md Rule 1 Compliance)
class TabViewErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error('Tab View Error:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '48px 24px',
          textAlign: 'center',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎓</div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#f59e0b', marginBottom: '10px' }}>
            Không thể tải giao diện mục này
          </h3>
          <p style={{ fontSize: '0.88rem', color: '#94a3b8', maxWidth: '460px', marginBottom: '20px', lineHeight: 1.6 }}>
            Hệ thống vừa cập nhật phiên bản mới hoặc mạng kết nối bị gián đoạn. Vui lòng bấm nút để tải lại bản mới nhất.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              onClick={() => {
                sessionStorage.clear();
                const targetUrl = window.location.origin + window.location.pathname + '?v=' + Date.now();
                window.location.href = targetUrl;
              }}
              style={{
                background: 'linear-gradient(135deg, #00a896 0%, #0284c7 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                padding: '12px 24px',
                fontWeight: 800,
                fontSize: '0.92rem',
                cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(0, 168, 150, 0.4)'
              }}
            >
              🔄 Tải Lại Trang
            </button>
            {this.props.onResetTab && (
              <button
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  this.props.onResetTab();
                }}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#e2e8f0',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  padding: '12px 20px',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  cursor: 'pointer'
                }}
              >
                Về Thư Viện Game
              </button>
            )}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Reusable Top-Level Component for Locked Trial Features (Compliant with AGENTS.md Rule 1)
function FeatureLockedScreen({ featureName, featureId, onOpenUpgrade, onBrowseCatalog }) {
  return (
    <div style={{
      maxWidth: '680px',
      margin: '40px auto',
      padding: '44px 28px',
      textAlign: 'center',
      background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 250, 252, 0.98) 100%)',
      borderRadius: '26px',
      border: '2px solid rgba(239, 68, 68, 0.25)',
      boxShadow: '0 20px 50px rgba(15, 23, 42, 0.08), 0 0 30px rgba(245, 158, 11, 0.1)',
      fontFamily: 'Montserrat, system-ui, sans-serif'
    }}>
      <div style={{
        width: '74px',
        height: '74px',
        margin: '0 auto 18px auto',
        borderRadius: '24px',
        background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 10px 25px rgba(245, 158, 11, 0.35)',
        border: '2px solid #ffffff'
      }}>
        <Lock size={38} color="#ffffff" />
      </div>

      <div style={{ marginBottom: '12px' }}>
        <span style={{
          display: 'inline-block',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid #ef4444',
          color: '#dc2626',
          fontSize: '0.78rem',
          fontWeight: 900,
          padding: '4px 14px',
          borderRadius: '20px',
          letterSpacing: '0.5px'
        }}>
          🚫 ĐÃ SỬ DỤNG HẾT 1 LẦN DÙNG THỬ
        </span>
      </div>

      <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a', margin: '0 0 12px 0' }}>
        {featureName || 'Chức Năng Dạy Học'}
      </h2>

      <p style={{ color: '#475569', fontSize: '0.94rem', lineHeight: 1.6, margin: '0 auto 24px auto', maxWidth: '520px', fontWeight: 600 }}>
        Thầy/Cô đã hoàn thành <strong>1 lần trải nghiệm dùng thử</strong> cho chức năng này.
        <br />
        ✨ Thầy/Cô vẫn có thể <strong>dùng thử 1 lần các trò chơi và công cụ khác</strong> chưa sử dụng! Để mở khóa toàn bộ hệ thống <strong>"Không giới hạn"</strong> vĩnh viễn, vui lòng liên hệ Admin Thầy Hảo.
      </p>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button
          onClick={() => onOpenUpgrade({ isOpen: true, featureName, featureId })}
          className="btn btn-primary"
          style={{
            padding: '12px 26px',
            fontSize: '0.94rem',
            borderRadius: '14px',
            fontWeight: 800,
            background: 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)',
            boxShadow: '0 6px 18px rgba(13, 148, 136, 0.35)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer'
          }}
        >
          <Sparkles size={18} />
          Nâng Cấp Tài Khoản Không Giới Hạn
        </button>

        {onBrowseCatalog && (
          <button
            onClick={onBrowseCatalog}
            className="btn btn-secondary"
            style={{
              padding: '12px 22px',
              fontSize: '0.94rem',
              borderRadius: '14px',
              fontWeight: 700,
              background: '#f1f5f9',
              border: '1.5px solid #cbd5e1',
              color: '#334155',
              cursor: 'pointer'
            }}
          >
            Trải Nghiệm Trò Chơi Khác
          </button>
        )}
      </div>
    </div>
  );
}

function parseHomeworkParams() {
  try {
    const search = new URLSearchParams(window.location.search);
    const hashStr = window.location.hash.replace('#', '').trim();
    
    // 1. Direct query param (?hw=... or ?assignId=...)
    if (search.get('hw')) return { assignmentId: search.get('hw'), encodedData: search.get('d') };
    if (search.get('assignId')) return { assignmentId: search.get('assignId'), encodedData: search.get('d') };
    
    // 2. Hash param (e.g. #play?hw=hw_123&d=...)
    if (hashStr.includes('hw=') || hashStr.includes('assignId=')) {
      const queryIdx = hashStr.indexOf('?');
      if (queryIdx >= 0) {
        const hashParams = new URLSearchParams(hashStr.substring(queryIdx + 1));
        const hwId = hashParams.get('hw') || hashParams.get('assignId');
        if (hwId) return { assignmentId: hwId, encodedData: hashParams.get('d') };
      }
    }
  } catch (e) {}
  return null;
}

function parseLiveBattleParams() {
  try {
    const search = new URLSearchParams(window.location.search);
    const hashStr = window.location.hash.replace('#', '').trim();
    if (search.get('live')) return search.get('live');
    if (search.get('room')) return search.get('room');
    if (search.get('pin')) return search.get('pin');
    if (hashStr.includes('live=') || hashStr.includes('room=') || hashStr.includes('pin=')) {
      const queryIdx = hashStr.indexOf('?');
      if (queryIdx >= 0) {
        const hashParams = new URLSearchParams(hashStr.substring(queryIdx + 1));
        return hashParams.get('live') || hashParams.get('room') || hashParams.get('pin');
      }
    }
  } catch (e) {}
  return null;
}

function parseMarbleJoinParams() {
  try {
    const search = new URLSearchParams(window.location.search);
    const hashStr = window.location.hash.replace('#', '').trim();
    if (search.get('marbleJoin')) return search.get('marbleJoin');
    if (search.get('marblePin')) return search.get('marblePin');
    if (search.get('marble')) return search.get('marble');
    if (hashStr.includes('marbleJoin=') || hashStr.includes('marblePin=') || hashStr.includes('marble=')) {
      const queryIdx = hashStr.indexOf('?');
      if (queryIdx >= 0) {
        const hashParams = new URLSearchParams(hashStr.substring(queryIdx + 1));
        return hashParams.get('marbleJoin') || hashParams.get('marblePin') || hashParams.get('marble');
      }
    }
  } catch (e) {}
  return null;
}

export function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    StorageService.init();
    return StorageService.getCurrentUser();
  });
  const [activeTab, setActiveTabState] = useState(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const tabParam = searchParams.get('tab');
      if (tabParam) return tabParam;

      const hash = window.location.hash.replace('#', '').trim();
      if (hash) return hash;
    } catch (e) {}
    return 'catalog';
  });

  const toolFeatures = useMemo(() => ({
    'timer': 'Đồng Hồ Bấm Giờ',
    'call-student': 'Gọi Tên & Chia Nhóm',
    'geo-experiments': 'Mô Hình Mô Phỏng 3D Địa Lí',
    'virtual-lab': 'Mô Phỏng Thí Nghiệm KHTN',
    'lecture-slides': 'Slide Bài Giảng',
    'textbook-download': 'Đọc & Tải Sách Giáo Khoa',
    'parent-meeting': 'Hỗ Trợ Họp Phụ Huynh',
    'indoor-pe-dance': 'Thử Thách Thể Dục AI',
    'homeroom': 'Lớp Chủ Nhiệm',
    'skl-web-links': 'Kho Địa Chỉ Web Giáo Viên',
    'homework-manager': 'Quản Lý Bài Tập Về Nhà'
  }), []);

  const setActiveTab = useCallback((newTab) => {
    setActiveTabState(newTab);
    try {
      if (window.location.hash !== `#${newTab}`) {
        window.location.hash = newTab;
      }
    } catch (e) {}
  }, []);

  // Standardized trial checker & runner for sub-features across major categories
  const handleCheckTrialOrRun = useCallback((featureId, featureName, onAllowedCallback) => {
    const access = StorageService.checkFeatureAccess(currentUser, featureId);
    if (!access.allowed) {
      setTrialModalInfo({
        isOpen: true,
        featureName: featureName || access.featureName || 'Chức năng',
        featureId
      });
      return false;
    }
    if (access.isTrial) {
      const updatedUser = StorageService.consumeFeatureTrial(currentUser, featureId, featureName);
      if (updatedUser) {
        setCurrentUser(updatedUser);
      }
    }
    if (onAllowedCallback) {
      onAllowedCallback();
    }
    return true;
  }, [currentUser]);

  const [baseGames, setBaseGames] = useState(() => {
    return StorageService.getBaseGames();
  });
  const [savedGames, setSavedGames] = useState(() => {
    const user = StorageService.getCurrentUser();
    return StorageService.getTeacherSavedGames(user?.id);
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('alpha'); // 'alpha' | 'popular' | 'camera'
  const [globalTheme, setGlobalTheme] = useState(() => StorageService.getGameTheme());
  const [themeVersion, setThemeVersion] = useState(0);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobileAccountOpen, setIsMobileAccountOpen] = useState(false);

  // Modals
  const [isRoleSwitcherOpen, setIsRoleSwitcherOpen] = useState(false);
  const [isAdminCreateGameOpen, setIsAdminCreateGameOpen] = useState(false);
  const [isUserManagementOpen, setIsUserManagementOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isAiWidgetOpen, setIsAiWidgetOpen] = useState(false);
  const [isAIGeneratorOpen, setIsAIGeneratorOpen] = useState(false);
  const [assigningHomeworkGame, setAssigningHomeworkGame] = useState(null);
  const [isHomeworkManagerOpen, setIsHomeworkManagerOpen] = useState(false);
  const [editingGameTemplate, setEditingGameTemplate] = useState(null);
  const [playingGame, setPlayingGame] = useState(null);
  const [hostingLiveGame, setHostingLiveGame] = useState(null);
  const [trialModalInfo, setTrialModalInfo] = useState({
    isOpen: false,
    featureName: '',
    featureId: ''
  });

  const handlePlayGameWithTrialCheck = useCallback((game, isSaved = false) => {
    if (!game) return;
    const featureId = game.engineType || game.gameType || game.id || 'game';
    const featureName = game.title || game.name || game.lessonTitle || 'Trò chơi tương tác';

    // Verify trial or access rights
    const access = StorageService.checkFeatureAccess(currentUser, featureId);
    if (!access.allowed) {
      setTrialModalInfo({
        isOpen: true,
        featureName,
        featureId
      });
      return;
    }

    // If it's a trial play, consume the trial
    if (access.isTrial) {
      const updatedUser = StorageService.consumeFeatureTrial(currentUser, featureId, featureName);
      if (updatedUser) {
        setCurrentUser(updatedUser);
      }
    }

    if (isSaved) {
      StorageService.incrementPlayCount(game.id, true);
      setSavedGames(StorageService.getTeacherSavedGames(currentUser?.id));
    } else {
      StorageService.incrementPlayCount(game.id, false);
      setBaseGames(StorageService.getBaseGames());
    }

    setPlayingGame(game);
  }, [currentUser]);

  const handleApplyAIGameQuestions = (
    aiQuestions, 
    targetGameType = 'tug-of-war-dual', 
    targetGameTitle = null, 
    autoLaunch = true,
    targetSubject = null,
    targetGrade = null
  ) => {
    if (!aiQuestions || aiQuestions.length === 0) return;

    let engineType = targetGameType || 'tug-of-war-dual';
    if (targetGameType === 'dua-vit') engineType = 'duck-race';
    if (targetGameType === 'dua-rua') engineType = 'turtle-race';
    if (targetGameType === 'astronaut') engineType = 'astronaut-explorer';

    let icon = '🪢';
    let defaultName = 'Kéo Co Kiến Thức';
    if (engineType === 'duck-race') { icon = '🦆'; defaultName = 'Đua Vịt Tri Thức'; }
    else if (engineType === 'turtle-race') { icon = '🐢'; defaultName = 'Đua Rùa Tri Thức'; }
    else if (engineType === 'head-tilt') { icon = '👤'; defaultName = 'Nghiêng Đầu Chuẩn'; }
    else if (engineType === 'millionaire') { icon = '💰'; defaultName = 'Ai Là Triệu Phú'; }
    else if (engineType === 'mario-race') { icon = '🍄'; defaultName = 'Mario Phiêu Lưu Tri Thức'; }
    else if (engineType === 'tower-builder') { icon = '🏗️'; defaultName = 'Kiến Trúc Sư Tri Thức'; }
    else if (engineType === 'astronaut-explorer') { icon = '🚀'; defaultName = 'Vũ Trụ Astronaut'; }
    else if (engineType === 'fruit-ninja') { icon = '🍉'; defaultName = 'Chém Hoa Quả / Bong Bóng'; }
    else if (engineType === 'car-race') { icon = '🏎️'; defaultName = 'Đua Xe Kiến Thức'; }
    else if (engineType === 'mystery-box') { icon = '🎁'; defaultName = 'Hộp Quà Bí Mật'; }
    else if (engineType === 'picture-reveal') { icon = '🖼️'; defaultName = 'Lật Mảnh Ghép Bí Mật'; }
    else if (engineType === 'crossword') { icon = '🧩'; defaultName = 'Ô Chữ Khóa Bí Mật'; }
    else if (engineType === 'pose-imitation') { icon = '🏃‍♂️'; defaultName = 'Bắt Chước Tư Thế Camera'; }
    else if (engineType === 'indoor-pe-dance') { icon = '🏃‍♂️'; defaultName = 'Thử thách thể dục'; }
    else if (engineType === 'mosquito-slayer') { icon = '🦟'; defaultName = 'Dũng Sĩ Diệt Muỗi'; }
    else if (engineType === 'train') { icon = '🚂'; defaultName = 'Đoàn Tàu Tri Thức'; }

    const titleText = targetGameTitle || `${defaultName} (AI - ${new Date().toLocaleDateString('vi-VN')})`;

    const newAiGame = {
      id: `game_ai_${Date.now()}`,
      title: titleText,
      subject: targetSubject || currentUser?.subject || 'Kiến thức chung',
      grade: targetGrade || 'Chung',
      gameType: engineType,
      engineType: engineType,
      icon: icon,
      questions: aiQuestions,
      userId: currentUser?.id || 'user_admin',
      isCustomized: true,
      updatedAt: new Date().toISOString()
    };

    StorageService.saveTeacherGame(newAiGame);
    setSavedGames(prev => [newAiGame, ...prev]);

    if (autoLaunch) {
      handlePlayGameWithTrialCheck(newAiGame, true);
    }
    return newAiGame;
  };

  // Sync body class for playing game view
  useEffect(() => {
    if (playingGame) {
      document.body.classList.add('is-game-playing');
    } else {
      document.body.classList.remove('is-game-playing');
    }
    return () => {
      document.body.classList.remove('is-game-playing');
    };
  }, [playingGame]);

  // Sync body class for browser native fullscreen mode
  useEffect(() => {
    const handleFSChange = () => {
      if (document.fullscreenElement) {
        document.body.classList.add('is-fullscreen');
      } else {
        document.body.classList.remove('is-fullscreen');
      }
    };
    document.addEventListener('fullscreenchange', handleFSChange);
    document.addEventListener('webkitfullscreenchange', handleFSChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFSChange);
      document.removeEventListener('webkitfullscreenchange', handleFSChange);
    };
  }, []);

  // Initial Load & URL Hash Sync
  useEffect(() => {
    StorageService.init();
    loadAllData();

    const handleHashOrStateChange = () => {
      try {
        const searchParams = new URLSearchParams(window.location.search);
        const tabParam = searchParams.get('tab');
        if (tabParam) {
          setActiveTabState(tabParam);
          return;
        }

        const hash = window.location.hash.replace('#', '').trim();
        if (hash) {
          setActiveTabState(hash);
        }
      } catch (e) {}
    };

    const handleCloudDataSynced = () => {
      const activeUser = StorageService.getCurrentUser();
      if (activeUser?.id) {
        const freshGames = StorageService.getTeacherSavedGames(activeUser.id);
        setSavedGames(freshGames);
      }
    };

    window.addEventListener('hashchange', handleHashOrStateChange);
    window.addEventListener('popstate', handleHashOrStateChange);
    window.addEventListener('gvd_cloud_data_synced', handleCloudDataSynced);
    return () => {
      window.removeEventListener('hashchange', handleHashOrStateChange);
      window.removeEventListener('popstate', handleHashOrStateChange);
      window.removeEventListener('gvd_cloud_data_synced', handleCloudDataSynced);
    };
  }, []);

  const loadAllData = async () => {
    const user = StorageService.getCurrentUser();
    setCurrentUser(user);
    if (user) {
      setBaseGames(StorageService.getBaseGames());
      
      // 1. Instant sync load from RAM / LocalStorage
      const localGames = StorageService.getTeacherSavedGames(user?.id);
      setSavedGames(localGames);
      
      // 2. Await full IndexedDB & Cloud sync to guarantee zero data loss on F5 page refresh
      try {
        const syncedGames = await StorageService.syncWithIndexedDB(user?.id);
        if (Array.isArray(syncedGames)) {
          setSavedGames(syncedGames);
        }
      } catch (e) {
        console.warn("loadAllData syncWithIndexedDB error:", e);
      }
    }
  };

  const handleLoginSuccess = async (loggedInUser) => {
    setCurrentUser(loggedInUser);
    setBaseGames(StorageService.getBaseGames());
    const localGames = StorageService.getTeacherSavedGames(loggedInUser?.id);
    setSavedGames(localGames);
    try {
      const syncedGames = await StorageService.syncWithIndexedDB(loggedInUser?.id);
      if (Array.isArray(syncedGames)) {
        setSavedGames(syncedGames);
      }
    } catch (e) {}
  };

  const handleLogout = () => {
    StorageService.logoutUser();
    setCurrentUser(null);
    setIsRoleSwitcherOpen(false);
  };

  const handleSaveToMyGames = (savedGameData) => {
    const activeUserId = currentUser?.id || StorageService.getCurrentUser()?.id || 'user_admin';
    const saved = StorageService.saveTeacherGame(activeUserId, savedGameData);
    const updatedGames = StorageService.getTeacherSavedGames(activeUserId);
    setSavedGames(updatedGames);
    setActiveTab('my-games');
    alert(`🎉 Đã lưu bài game "${saved?.title || savedGameData?.title || 'Cá Nhân'}" thành công vào Kho Game Của Tôi! Thầy/Cô có thể bấm "Giao Bài Về Nhà" trên thẻ game để gửi link cho học sinh.`);
  };

  const handleSaveAndAssignHomework = (savedGameData) => {
    const activeUserId = currentUser?.id || StorageService.getCurrentUser()?.id || 'user_admin';
    const saved = StorageService.saveTeacherGame(activeUserId, savedGameData);
    const updatedGames = StorageService.getTeacherSavedGames(activeUserId);
    setSavedGames(updatedGames);
    setActiveTab('my-games');
    setAssigningHomeworkGame(saved || savedGameData);
  };

  const handleSaveAndPlay = (savedGameData) => {
    const activeUserId = currentUser?.id || StorageService.getCurrentUser()?.id || 'user_admin';
    const featureId = savedGameData?.engineType || savedGameData?.gameType || 'game_custom';
    const featureName = savedGameData?.title || 'Trò chơi tự tạo';

    const saved = StorageService.saveTeacherGame(activeUserId, savedGameData);
    const updatedGames = StorageService.getTeacherSavedGames(activeUserId);
    setSavedGames(updatedGames);

    const access = StorageService.checkFeatureAccess(currentUser, featureId);
    if (!access.allowed) {
      setTrialModalInfo({
        isOpen: true,
        featureName,
        featureId
      });
      return;
    }

    if (access.isTrial) {
      const updatedUser = StorageService.consumeFeatureTrial(currentUser, featureId, featureName);
      if (updatedUser) {
        setCurrentUser(updatedUser);
      }
    }

    setPlayingGame(saved || savedGameData);
    const gameName = saved?.title || savedGameData?.title || 'Cá Nhân';
    alert(`✨ Đã tự động lưu bài game "${gameName}" vào "Kho Game Của Tôi" để Thầy/Cô có thể dùng lại bất cứ lúc nào!`);
  };

  const handleDeleteSavedGame = (gameOrId) => {
    const activeUserId = currentUser?.id || StorageService.getCurrentUser()?.id || 'user_admin';
    const gameId = (gameOrId && typeof gameOrId === 'object') ? gameOrId.id : gameOrId;
    if (!gameId) return;

    if (window.confirm('Bạn có chắc chắn muốn xóa game này khỏi Kho Game Của Tôi không?')) {
      StorageService.deleteTeacherSavedGame(activeUserId, gameId);
      const updatedGames = StorageService.getTeacherSavedGames(activeUserId);
      setSavedGames(updatedGames);
    }
  };

  const handleUpdateLessonTitle = (gameId, newLessonTitle) => {
    StorageService.updateTeacherGameLessonTitle(currentUser?.id, gameId, newLessonTitle);
    setSavedGames(StorageService.getTeacherSavedGames(currentUser?.id));
  };

  const handleAdminAddGame = (newGameData) => {
    StorageService.addBaseGame(newGameData);
    setBaseGames(StorageService.getBaseGames());
    setIsAdminCreateGameOpen(false);
  };

  const handlePlayBaseGame = useCallback((template) => {
    handlePlayGameWithTrialCheck(template, false);
  }, [handlePlayGameWithTrialCheck]);

  const handleCustomizeBaseGame = useCallback((template) => {
    setEditingGameTemplate(template);
  }, []);

  const handleDeleteBaseGame = useCallback((gameId) => {
    if (window.confirm('CẢNH BÁO ADMIN: Bạn có chắc muốn xóa vĩnh viễn mẫu game này khỏi hệ thống chung không?')) {
      StorageService.deleteBaseGame(gameId);
      setBaseGames(StorageService.getBaseGames());
    }
  }, []);

  const handleSelectUser = (user) => {
    const activeUser = { ...user, isLoggedIn: true };
    StorageService.setCurrentUser(activeUser);
    setCurrentUser(activeUser);
    setSavedGames(StorageService.getTeacherSavedGames(activeUser?.id));
    setIsRoleSwitcherOpen(false);
  };

  const handleGlobalThemeChange = useCallback((newTheme) => {
    setGlobalTheme(newTheme);
    StorageService.setGameTheme(newTheme, null, true);
    setThemeVersion(v => v + 1);
  }, []);

  const isPickerBaseGame = useCallback((game) => Boolean(
    game?.isStudentPicker ||
    game?.category === 'Gọi tên và chia nhóm' ||
    game?.category === 'Kho game gọi tên học sinh' ||
    ['duck-race', 'turtle-race', 'marble-race', 'claw-machine', 'student-group-divider', 'astronaut-explorer', 'magic-hat', 'magic-grimoire'].includes(game?.engineType)
  ), []);

  const getGameGroupKey = useCallback((game) => {
    if (!game) return 'other';
    if (isPickerBaseGame(game)) return 'picker';
    const cat = game.category || '';
    const eng = game.engineType || '';
    if (cat === 'Đối kháng Đội nhóm') return 'team';
    if (cat === 'Tương tác AI Camera') return 'camera';
    if (cat === 'Khám phá 3D') return '3d';
    if (['Trắc nghiệm kịch tính', 'Bất ngờ & May mắn', 'Hành động & Phản xạ'].includes(cat)) return 'quiz';
    if (
      ['Thử thách phiêu lưu', 'Khám phá bức ảnh', 'Chủ đề 20/10'].includes(cat) ||
      eng === 'heart-reveal-2010' ||
      String(game.id).includes('2010')
    ) return 'adventure';
    if (['Ghi nhớ & Ghép cặp', 'Tư duy từ ngữ', 'Tư duy ngữ pháp', 'Ôn tập Từ vựng', 'Kéo thả thứ tự'].includes(cat)) return 'words';
    return 'quiz';
  }, [isPickerBaseGame]);

  const validBaseGames = useMemo(() => {
    return (baseGames || []).filter(game => {
      if (!game || typeof game !== 'object') return false;
      if (game.engineType === 'classroom-timer' || game.id === 'classroom-timer-game') return false;
      return true;
    });
  }, [baseGames]);

  const pickerHubGames = useMemo(() => {
    return StorageService.sortGamesAlphabetically(validBaseGames.filter(isPickerBaseGame));
  }, [validBaseGames, isPickerBaseGame]);

  const categoryOptions = useMemo(() => {
    const counts = {
      all: validBaseGames.length,
      team: 0,
      picker: 0,
      camera: 0,
      quiz: 0,
      adventure: 0,
      words: 0,
      '3d': 0
    };
    validBaseGames.forEach(g => {
      const key = getGameGroupKey(g);
      if (counts[key] !== undefined) counts[key]++;
    });
    return [
      { id: 'all', label: 'Tất cả', count: counts.all },
      { id: 'team', label: 'Thi đấu Đội nhóm', count: counts.team },
      { id: 'picker', label: 'Gọi tên & Chia nhóm', count: counts.picker },
      { id: 'camera', label: 'Tương tác Camera AI', count: counts.camera },
      { id: 'quiz', label: 'Trắc nghiệm & Bất ngờ', count: counts.quiz },
      { id: 'adventure', label: 'Khám phá & Phiêu lưu', count: counts.adventure },
      { id: 'words', label: 'Từ vựng & Ghi nhớ', count: counts.words },
      { id: '3d', label: 'Mô phỏng 3D', count: counts['3d'] }
    ];
  }, [validBaseGames, getGameGroupKey]);

  const showPickerHubInCatalog = selectedCategory === 'all' && !(searchTerm || '').trim() && sortBy !== 'camera' && pickerHubGames.length > 0;

  const filteredBaseGames = useMemo(() => {
    const sTerm = (searchTerm || '').trim().toLowerCase();

    let filtered = validBaseGames.filter(game => {
      if (showPickerHubInCatalog && isPickerBaseGame(game)) return false;

      if (selectedCategory !== 'all' && getGameGroupKey(game) !== selectedCategory) {
        return false;
      }

      if (sortBy === 'camera' && getGameGroupKey(game) !== 'camera' && game.engineType !== 'magic-grimoire') {
        return false;
      }

      if (!sTerm) return true;

      const gTitle = String(game.title || game.name || game.lessonTitle || '').toLowerCase();
      const gDesc = String(game.description || '').toLowerCase();
      const gCat = String(game.category || '').toLowerCase();
      const gTags = Array.isArray(game.tags) ? game.tags : [];

      return (
        gTitle.includes(sTerm) ||
        gDesc.includes(sTerm) ||
        gCat.includes(sTerm) ||
        gTags.some(t => String(t || '').toLowerCase().includes(sTerm))
      );
    });

    if (sortBy === 'popular') {
      filtered = [...filtered].sort((a, b) => {
        const pA = typeof a?.playsCount === 'number' && a.playsCount >= 100 ? a.playsCount : (StorageService.getRealisticPlayCount ? StorageService.getRealisticPlayCount(a) : 128);
        const pB = typeof b?.playsCount === 'number' && b.playsCount >= 100 ? b.playsCount : (StorageService.getRealisticPlayCount ? StorageService.getRealisticPlayCount(b) : 128);
        return pB - pA;
      });
      return filtered;
    }

    return StorageService.sortGamesAlphabetically(filtered);
  }, [validBaseGames, selectedCategory, searchTerm, sortBy, showPickerHubInCatalog, isPickerBaseGame, getGameGroupKey]);

  // Direct Student Live Group Battle, Homework Mode or Marble Race Join (Bypasses Teacher Login completely)
  const liveRoomPin = useMemo(() => parseLiveBattleParams(), []);
  const homeworkParams = useMemo(() => parseHomeworkParams(), []);
  const marbleJoinPin = useMemo(() => parseMarbleJoinParams(), []);

  if (marbleJoinPin) {
    return (
      <React.Suspense fallback={<ViewLoadingFallback />}>
        <MarbleStudentJoin pin={marbleJoinPin} />
      </React.Suspense>
    );
  }

  if (liveRoomPin) {
    return (
      <React.Suspense fallback={<ViewLoadingFallback />}>
        <StudentGroupArena roomPin={liveRoomPin} />
      </React.Suspense>
    );
  }

  if (homeworkParams?.assignmentId) {
    return (
      <React.Suspense fallback={<ViewLoadingFallback />}>
        <StudentHomeworkArena 
          assignmentId={homeworkParams.assignmentId} 
          encodedData={homeworkParams.encodedData} 
        />
      </React.Suspense>
    );
  }

  if (!currentUser) {
    return <LoginModal onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="app-layout-wrapper">
      
      {/* Sleek Vertical Glassmorphism Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        onOpenRoleSwitcher={() => setIsRoleSwitcherOpen(true)}
        onOpenAdminCreateGame={() => setIsAdminCreateGameOpen(true)}
        onOpenUserManagement={() => setIsUserManagementOpen(true)}
        onOpenChangePassword={() => setIsChangePasswordOpen(true)}
        onLogout={handleLogout}
        myGamesCount={savedGames.length}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area - Spans 100% of remaining screen width */}
      <main className="app-main-content">
        
        {/* Mobile Top Navigation Bar (Visible on Phones & Tablets) */}
        <div className="mobile-header-bar">
          <div 
            onClick={() => setActiveTab('catalog')}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          >
            <div style={{
              background: 'linear-gradient(135deg, #0d9488 0%, #059669 100%)',
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(13, 148, 136, 0.4)',
              flexShrink: 0
            }}>
              <GraduationCap size={22} color="#ffffff" />
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 900, color: '#0f172a', lineHeight: 1.2 }}>
                ĐỒ NGHỀ DẠY HỌC
              </div>
              <div style={{ fontSize: '0.68rem', color: '#0d9488', fontWeight: 700 }}>
                Tác giả & Quản trị: Thầy Hảo Địa Lí
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button 
              onClick={() => setIsMobileAccountOpen(true)}
              style={{
                background: 'linear-gradient(135deg, #0d9488 0%, #059669 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                padding: '8px 12px',
                fontWeight: 800,
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(13, 148, 136, 0.4)'
              }}
            >
              <User size={16} />
              <span>{currentUser ? (String(currentUser.name || currentUser.username || 'Tài Khoản').split(' ').pop() || 'Tài Khoản') : 'Đăng Nhập'}</span>
            </button>

            <button 
              onClick={() => setIsMobileOpen(true)}
              style={{
                background: 'linear-gradient(135deg, #00a896 0%, #0284c7 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                padding: '8px 12px',
                fontWeight: 800,
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0, 168, 150, 0.4)'
              }}
            >
              <Menu size={16} />
              <span>MENU</span>
            </button>
          </div>
        </div>
        
        {/* View 1: Kho Game Giáo Dục (Store Catalog) */}
        {activeTab === 'catalog' && (
          <div className="catalog-container">
            {/* Clean Vietnamese Hero Hub */}
            <div className="hero-ai-hub">
              <div className="hero-hub-row">
                <div className="hero-hub-text">
                  <div className="hero-hub-badge">
                    <Sparkles size={14} color="#fbbf24" /> Nền tảng trò chơi & học liệu giáo dục
                  </div>
                  <h1 className="hero-hub-title">
                    Chào mừng <span>{currentUser?.name || 'Thầy/Cô'}</span>!
                  </h1>
                  <p className="hero-hub-desc">
                    Chọn trò chơi phù hợp cho tiết học, dùng ngay câu hỏi mẫu hoặc tải file Excel / tạo câu hỏi bằng AI chỉ trong vài giây.
                  </p>

                  {savedGames.length === 0 && (
                    <div className="hero-steps-row">
                      <span className="hero-step-chip"><strong>1.</strong> Chọn trò chơi</span>
                      <span className="hero-step-arrow">→</span>
                      <span className="hero-step-chip"><strong>2.</strong> Dùng mẫu hoặc tải Excel</span>
                      <span className="hero-step-arrow">→</span>
                      <span className="hero-step-chip"><strong>3.</strong> Trình chiếu ngay</span>
                    </div>
                  )}
                </div>

                {/* Practical Quick Actions */}
                <div className="hero-hub-actions">
                  <button
                    type="button"
                    onClick={() => setActiveTab('call-student')}
                    className="btn btn-secondary hero-action-btn"
                  >
                    <UserCheck size={17} color="#0284c7" />
                    <span>Gọi tên nhanh</span>
                  </button>

                  {savedGames.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => setIsAIGeneratorOpen(true)}
                      className="btn btn-primary hero-action-btn"
                    >
                      <Sparkles size={17} />
                      <span>Tạo câu hỏi AI</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveTab('my-games')}
                      className="btn btn-primary hero-action-btn"
                    >
                      <BookmarkCheck size={17} />
                      <span>Game của tôi ({savedGames.length})</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Unified Search + Theme + Sort Toolbar */}
            <div className="catalog-toolbar-wrap">
              <div className="catalog-toolbar-row">
                <div className="catalog-search-box">
                  <Search size={18} className="catalog-search-icon" />
                  <input
                    type="text"
                    className="input-field catalog-search-input"
                    placeholder="Tìm nhanh trò chơi (VD: Kéo co, Nghiêng đầu, Đua vịt, Ô chữ)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      className="catalog-search-clear"
                      onClick={() => setSearchTerm('')}
                      title="Xóa từ khóa tìm kiếm"
                      aria-label="Xóa từ khóa"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="catalog-selects-group">
                  <label className="catalog-select-wrap" title="Áp dụng chủ đề giao diện cho toàn bộ trò chơi">
                    <select
                      value={globalTheme}
                      onChange={(e) => handleGlobalThemeChange(e.target.value)}
                      className={`catalog-select ${globalTheme !== 'default' ? `theme-${globalTheme}` : ''}`}
                      aria-label="Chọn giao diện trò chơi"
                    >
                      <option value="default">🎨 Giao diện: Mặc định</option>
                      <option value="noel">🎄 Giao diện: Noel</option>
                      <option value="tet">🧧 Giao diện: Tết</option>
                    </select>
                  </label>

                  <label className="catalog-select-wrap" title="Sắp xếp danh sách trò chơi">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="catalog-select"
                      aria-label="Sắp xếp trò chơi"
                    >
                      <option value="alpha">Tên: A → Z</option>
                      <option value="popular">Phổ biến nhất</option>
                      <option value="camera">Chỉ game Camera AI</option>
                    </select>
                  </label>
                </div>
              </div>

              {/* 8 Clear Category Pills with Live Counts */}
              <div className="catalog-pills-bar">
                {categoryOptions.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      if (sortBy === 'camera' && cat.id !== 'camera') {
                        setSortBy('alpha');
                      }
                    }}
                    className={`catalog-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                  >
                    <span>{cat.label}</span>
                    <span className="catalog-pill-count">{cat.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Compact Student Picker Hub Card */}
            {showPickerHubInCatalog && (
              <div className="picker-hub-card">
                <div className="picker-hub-header">
                  <div>
                    <h2 className="picker-hub-title">
                      🎯 Bộ công cụ Gọi tên & Chia nhóm ({pickerHubGames.length} trò chơi)
                    </h2>
                    <p className="picker-hub-subtitle">
                      Bấm trực tiếp một trò bên dưới để mở ngay với danh sách lớp chủ nhiệm hoặc danh sách mẫu.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm picker-hub-all-btn"
                    onClick={() => setActiveTab('call-student')}
                  >
                    Mở tất cả & Quay nhanh →
                  </button>
                </div>
                <div className="picker-hub-chips">
                  {pickerHubGames.map(pg => (
                    <button
                      key={pg.id}
                      type="button"
                      className="picker-hub-chip"
                      onClick={() => handlePlayBaseGame(pg)}
                      title={pg.description}
                    >
                      <span className="picker-hub-chip-icon">{pg.icon || '🎲'}</span>
                      <span>{String(pg.title || '').split('—')[0].trim()}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Game Cards Grid */}
            <div className="game-cards-grid">
              {filteredBaseGames.map(game => (
                <GameCard
                  key={game.id}
                  game={game}
                  currentUser={currentUser}
                  themeVersion={themeVersion}
                  onPlay={handlePlayBaseGame}
                  onCustomize={handleCustomizeBaseGame}
                  onDelete={handleDeleteBaseGame}
                  onAssignHomework={(g) => setAssigningHomeworkGame(g)}
                  onHostLive={(g) => setHostingLiveGame(g)}
                />
              ))}
            </div>

            {filteredBaseGames.length === 0 && (
              <div className="catalog-empty-state">
                <Sparkles size={40} color="#0d9488" style={{ opacity: 0.65, marginBottom: '10px' }} />
                <h3>Không tìm thấy trò chơi nào phù hợp</h3>
                <p>Thử từ khóa khác hoặc bấm xóa bộ lọc để xem lại toàn bộ kho game.</p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: '12px' }}
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                    setSortBy('alpha');
                  }}
                >
                  Xem tất cả {validBaseGames.length} trò chơi
                </button>
              </div>
            )}
          </div>
        )}

        <TabViewErrorBoundary onResetTab={() => setActiveTab('catalog')}>
          <React.Suspense fallback={<ViewLoadingFallback />}>
          {/* View 2: Gọi Tên Học Sinh (Student Picker System - Each mode has 1 trial) */}
          {activeTab === 'call-student' && (
            <StudentPickerManager 
              currentUser={currentUser} 
              onPlay={(game) => handlePlayGameWithTrialCheck(game, false)}
              onCustomize={(template) => setEditingGameTemplate(template)}
              onNavigateToHomeroom={() => setActiveTab('homeroom')}
              onAssignHomework={(g) => setAssigningHomeworkGame(g)}
            />
          )}

          {/* View 3: Đồng Hồ Bấm Giờ (Classroom Timer Manager - Each timer mode has 1 trial) */}
          {activeTab === 'timer' && (
            <ClassroomTimerManager 
              currentUser={currentUser}
              onPlay={(game) => handlePlayGameWithTrialCheck(game, false)}
            />
          )}

          {/* View 3: Lớp Chủ Nhiệm (Homeroom Management System - Create/import class 1 trial) */}
          {activeTab === 'homeroom' && (
            <HomeroomManager 
              currentUser={currentUser} 
              onCheckTrialOrRun={handleCheckTrialOrRun}
              onOpenUpgrade={setTrialModalInfo}
            />
          )}

          {/* View 3.8: Thể Dục Trong Nhà AI Camera (Indoor PE Motion Tracking Game - 1 trial) */}
          {activeTab === 'indoor-pe-dance' && (
            <IndoorPEDanceGame 
              currentUser={currentUser}
              onCheckTrialOrRun={handleCheckTrialOrRun}
              onOpenUpgrade={setTrialModalInfo}
              onClose={() => setActiveTab('catalog')} 
            />
          )}

          {/* View 4: Kho Game Của Tôi (Teacher Saved Library) */}
          {activeTab === 'my-games' && (
            <TeacherLibrary 
              savedGames={savedGames}
              currentUser={currentUser}
              onPlayGame={(savedGame) => handlePlayGameWithTrialCheck(savedGame, true)}
              onEditGame={(savedGame) => setEditingGameTemplate(savedGame)}
              onDeleteGame={handleDeleteSavedGame}
              onBrowseCatalog={() => setActiveTab('catalog')}
              onUpdateLessonTitle={handleUpdateLessonTitle}
              onRefreshGames={(synced) => setSavedGames(synced)}
              onOpenAIGenerator={() => setIsAIGeneratorOpen(true)}
              onAssignHomework={(g) => setAssigningHomeworkGame(g)}
              onOpenHomeworkManager={() => setIsHomeworkManagerOpen(true)}
              onHostLive={(g) => setHostingLiveGame(g)}
            />
          )}

          {/* View 4.5: Quản Lý Bài Tập Về Nhà (BTVN) */}
          {activeTab === 'homework-manager' && (
            <TeacherHomeworkManagerModal 
              currentUser={currentUser}
              onSelectAssignmentToView={(assign) => {
                setAssigningHomeworkGame({
                  id: assign.gameId,
                  title: assign.gameTitle,
                  lessonTitle: assign.customTitle || assign.gameTitle,
                  engineType: assign.engineType,
                  questions: assign.questions,
                  category: assign.category,
                  icon: assign.icon,
                  gradient: assign.gradient
                });
              }}
              onClose={() => setActiveTab('my-games')}
            />
          )}

          {/* View 5: Tải File SGK (Textbook Catalog Manager - Reading & downloading have 1 trial) */}
          {activeTab === 'textbook-download' && (
            <TextbookDownloadManager 
              currentUser={currentUser}
              searchTerm={searchTerm} 
              onCheckTrialOrRun={handleCheckTrialOrRun}
              onOpenUpgrade={setTrialModalInfo}
              onPlayGame={(gameObj) => handlePlayGameWithTrialCheck(gameObj, false)}
              onSelectTab={(tabId) => setActiveTab(tabId)}
              onApplyAIGameQuestions={handleApplyAIGameQuestions}
            />
          )}

          {/* View 5.5: Thí Nghiệm Trực Quan (Virtual Lab Manager - Each experiment has 1 trial) */}
          {activeTab === 'virtual-lab' && (
            <VirtualLabManager 
              currentUser={currentUser} 
              onCheckTrialOrRun={handleCheckTrialOrRun}
              onOpenUpgrade={setTrialModalInfo}
              onOpenGeoExperiments={() => setActiveTab('geo-experiments')} 
              onClose={() => setActiveTab('catalog')}
            />
          )}

          {/* View 5.8: Thí Nghiệm Địa Lý 6 (Dedicated Geography Experiments View - Each 3D sim has 1 trial) */}
          {activeTab === 'geo-experiments' && (
            <GeoExperimentsView 
              currentUser={currentUser} 
              onCheckTrialOrRun={handleCheckTrialOrRun}
              onOpenUpgrade={setTrialModalInfo}
              onClose={() => setActiveTab('catalog')}
            />
          )}

          {/* View 6: Slide Bài Giảng (Lecture Slide Manager - Slide viewing & downloading have 1 trial) */}
          {activeTab === 'lecture-slides' && (
            <LectureSlideManager 
              searchTerm={searchTerm} 
              currentUser={currentUser} 
              onCheckTrialOrRun={handleCheckTrialOrRun}
              onOpenUpgrade={setTrialModalInfo}
            />
          )}

          {/* View 6.2: Địa Chỉ Web (Per-User Web Bookmarks Manager - Adding links has 1 trial) */}
          {activeTab === 'skl-web-links' && (
            <SKLWebLinksManager 
              currentUser={currentUser} 
              onCheckTrialOrRun={handleCheckTrialOrRun}
              onOpenUpgrade={setTrialModalInfo}
            />
          )}

          {/* View 6.5: Hỗ Trợ Họp Phụ Huynh (Parent-Teacher Meeting Support - Each tool has 1 trial) */}
          {activeTab === 'parent-meeting' && (
            <ParentMeetingSupport 
              currentUser={currentUser} 
              onCheckTrialOrRun={handleCheckTrialOrRun}
              onOpenUpgrade={setTrialModalInfo}
            />
          )}

          {/* View 7: Quản Trị Admin */}
          {activeTab === 'admin' && (currentUser?.role === 'admin' || currentUser?.username === 'philthienhao' || currentUser?.id === 'user_admin') && (
            <AdminPanel 
              baseGames={baseGames}
              onAddGame={handleAdminAddGame}
              onDeleteGame={handleDeleteBaseGame}
              onOpenUserManagement={() => setIsUserManagementOpen(true)}
              onOpenCreateGame={() => setIsAdminCreateGameOpen(true)}
            />
          )}
        </React.Suspense>
        </TabViewErrorBoundary>

        {/* Footer */}
        <footer className="app-main-footer">
          <p style={{ margin: 0 }}>
            © 2026 <strong>HỆ THỐNG HỖ TRỢ DẠY VÀ HỌC</strong> • Tác giả & Quản trị: <strong style={{ color: '#0d9488' }}>Thầy Hảo Địa Lí</strong> | Zalo hỗ trợ:{' '}
            <a href="https://zalo.me/0387806954" target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7', textDecoration: 'underline', fontWeight: 800 }}>
              0387806954
            </a>
          </p>
        </footer>

      </main>

      {/* Modals */}
      <React.Suspense fallback={null}>
        <RoleSwitcher 
          isOpen={isRoleSwitcherOpen}
          onClose={() => setIsRoleSwitcherOpen(false)}
          currentUser={currentUser}
          onSelectUser={handleSelectUser}
        />

        <QuestionEditorModal 
          isOpen={!!editingGameTemplate}
          onClose={() => setEditingGameTemplate(null)}
          gameTemplate={editingGameTemplate}
          currentUser={currentUser}
          onSaveToMyGames={handleSaveToMyGames}
          onSaveAndPlay={handleSaveAndPlay}
          onSaveAndAssignHomework={handleSaveAndAssignHomework}
        />

        <AdminCreateGameModal 
          isOpen={isAdminCreateGameOpen}
          onClose={() => setIsAdminCreateGameOpen(false)}
          onAddGame={handleAdminAddGame}
        />

        <UserManagementModal 
          isOpen={isUserManagementOpen}
          onClose={() => setIsUserManagementOpen(false)}
          currentUser={currentUser}
        />

        <ChangePasswordModal 
          isOpen={isChangePasswordOpen}
          onClose={() => setIsChangePasswordOpen(false)}
          currentUser={currentUser}
          onUserUpdated={(updatedUser) => setCurrentUser(updatedUser)}
        />

        {playingGame && (
          <ClassroomPlayModal 
            game={playingGame}
            onClose={() => setPlayingGame(null)}
            currentUser={currentUser}
            onAssignHomework={(g) => {
              setPlayingGame(null);
              setAssigningHomeworkGame(g);
            }}
            onHostLive={(g) => {
              setPlayingGame(null);
              setHostingLiveGame(g);
            }}
          />
        )}

        {hostingLiveGame && (
          <TeacherHostArena 
            game={hostingLiveGame}
            currentUser={currentUser}
            onClose={() => setHostingLiveGame(null)}
          />
        )}

        {assigningHomeworkGame && (
          <AssignHomeworkModal
            game={assigningHomeworkGame}
            currentUser={currentUser}
            onClose={() => setAssigningHomeworkGame(null)}
          />
        )}

        {isHomeworkManagerOpen && (
          <TeacherHomeworkManagerModal
            currentUser={currentUser}
            onSelectAssignmentToView={(assign) => {
              setIsHomeworkManagerOpen(false);
              setAssigningHomeworkGame({
                id: assign.gameId,
                title: assign.gameTitle,
                lessonTitle: assign.customTitle || assign.gameTitle,
                engineType: assign.engineType,
                questions: assign.questions,
                category: assign.category,
                icon: assign.icon,
                gradient: assign.gradient
              });
            }}
            onClose={() => setIsHomeworkManagerOpen(false)}
          />
        )}
      </React.Suspense>

      {/* Mobile Bottom App Navigation Bar (5 thumb-friendly items) */}
      <div className="mobile-bottom-nav">
        <button
          className={`mobile-nav-item ${activeTab === 'catalog' ? 'active' : ''}`}
          onClick={() => setActiveTab('catalog')}
        >
          <Gamepad2 size={20} />
          <span>Kho Game</span>
        </button>

        <button
          className={`mobile-nav-item ${activeTab === 'call-student' ? 'active' : ''}`}
          onClick={() => setActiveTab('call-student')}
        >
          <UserCheck size={20} />
          <span>Gọi Tên</span>
        </button>

        <button
          className={`mobile-nav-item ${activeTab === 'my-games' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-games')}
        >
          <BookmarkCheck size={20} />
          <span>Của Tôi</span>
        </button>

        <button
          className={`mobile-nav-item ${activeTab === 'homeroom' ? 'active' : ''}`}
          onClick={() => setActiveTab('homeroom')}
        >
          <Users size={20} />
          <span>Lớp CN</span>
        </button>

        <button
          className={`mobile-nav-item ${isMobileOpen ? 'active' : ''}`}
          onClick={() => setIsMobileOpen(true)}
        >
          <Menu size={20} />
          <span>Thêm</span>
        </button>
      </div>

      {/* Dedicated Mobile Account & Login Modal */}
      {isMobileAccountOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(10px)',
          zIndex: 99999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px'
        }}>
          <div style={{
            background: '#ffffff',
            border: '1.5px solid rgba(13, 148, 136, 0.35)',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '400px',
            padding: '24px',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.2)',
            color: '#0f172a',
            position: 'relative'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setIsMobileAccountOpen(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: '#f1f5f9',
                border: 'none',
                color: '#475569',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '1.1rem',
                fontWeight: 800
              }}
            >
              ✕
            </button>

            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)',
                color: '#ffffff',
                fontSize: '1.8rem',
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px auto',
                boxShadow: '0 8px 24px rgba(13, 148, 136, 0.35)',
                border: '3px solid #00a896'
              }}>
                {currentUser?.name?.charAt(0) || '👤'}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
                {currentUser?.name || 'Giáo Viên'}
              </h3>
              <span className={currentUser?.role === 'admin' ? 'badge badge-admin' : 'badge badge-teacher'} style={{ fontSize: '0.75rem', marginTop: '6px', display: 'inline-block' }}>
                {currentUser?.role === 'admin' ? 'Quyền Admin' : 'Tài Khoản Giáo Viên'}
              </span>
            </div>

            {/* Account Information Details */}
            <div style={{
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '16px',
              padding: '14px',
              marginBottom: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              fontSize: '0.88rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px' }}>
                <span style={{ color: '#475569', fontWeight: 700 }}>Tên đăng nhập:</span>
                <span style={{ fontWeight: 800, color: '#0284c7' }}>{currentUser?.username}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px' }}>
                <span style={{ color: '#475569', fontWeight: 700 }}>Môn giảng dạy:</span>
                <span style={{ fontWeight: 800, color: '#0f172a' }}>{currentUser?.subject || 'Giáo dục'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#475569', fontWeight: 700 }}>Trường học:</span>
                <span style={{ fontWeight: 800, color: '#d97706' }}>{currentUser?.school || 'Hệ Thống Hỗ Trợ Dạy Và Học'}</span>
              </div>
            </div>

            {/* Author Profile Card */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(217, 119, 6, 0.06) 100%)',
              border: '1.5px solid rgba(245, 158, 11, 0.4)',
              borderRadius: '16px',
              padding: '12px 14px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}>
              <img 
                src="/assets/thayhaodiali.jpg" 
                alt="Thầy Hảo Địa Lí"
                style={{ width: '42px', height: '42px', borderRadius: '50%', border: '2px solid #d97706', objectFit: 'cover' }} 
              />
              <div>
                <div style={{ fontSize: '0.72rem', color: '#b45309', fontWeight: 800 }}>TÁC GIẢ & QUẢN TRỊ</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 900, color: '#0f172a' }}>Thầy Hảo Địa Lí</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                onClick={() => {
                  setIsMobileAccountOpen(false);
                  handleLogout();
                }}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                  color: '#ffffff',
                  border: 'none',
                  fontWeight: 900,
                  fontSize: '0.92rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)'
                }}
              >
                <LogOut size={18} /> Đăng Xuất Khỏi Hệ Thống
              </button>

              <button
                onClick={() => {
                  setIsMobileAccountOpen(false);
                  setIsMobileOpen(true);
                }}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '14px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  cursor: 'pointer'
                }}
              >
                <Menu size={18} /> Menu Quản Lý Hệ Thống
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Zero-File AI Question Generator Modal */}
      <React.Suspense fallback={null}>
        <AIQuestionGeneratorModal 
          isOpen={isAIGeneratorOpen}
          onClose={() => setIsAIGeneratorOpen(false)}
          onApplyQuestions={handleApplyAIGameQuestions}
        />

        {/* Interactive AI System Assistant & FAQ Search Modal */}
        <AiSystemAssistantModal 
          isOpen={isAiWidgetOpen}
          onClose={() => setIsAiWidgetOpen(false)}
          currentUser={currentUser}
          onSelectTab={(tabId) => setActiveTab(tabId)}
          onPlayGame={(gameObj) => handlePlayGameWithTrialCheck(gameObj, false)}
          onOpenAdminCreateGame={() => setIsAdminCreateGameOpen(true)}
          onOpenUserManagement={() => setIsUserManagementOpen(true)}
          savedGames={savedGames}
        />


        {/* Trial Expired / Unlimited Upgrade Modal */}
        <TrialUpgradeModal 
          isOpen={trialModalInfo.isOpen}
          onClose={() => setTrialModalInfo(prev => ({ ...prev, isOpen: false }))}
          featureName={trialModalInfo.featureName}
          currentUser={currentUser}
          onRefreshUser={async () => {
            await StorageService.syncGoogleUsersWithCloud();
            const refreshed = StorageService.getCurrentUser();
            setCurrentUser(refreshed);
          }}
        />
      </React.Suspense>

      {/* Nút hỗ trợ góc màn hình */}
      {!playingGame && !hostingLiveGame && (
        <FloatingAiAssistantWidget 
          onOpenSearchModal={() => setIsAiWidgetOpen(true)}
        />
      )}

    </div>
  );
}
