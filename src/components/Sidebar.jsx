import React, { useState, useEffect } from 'react';
import {
  Gamepad2,
  BookmarkCheck,
  Users,
  BookOpen,
  Presentation,
  Globe,
  Shield,
  UserCheck,
  UserPlus,
  FlaskRound,
  PlusCircle,
  Camera,
  LogOut,
  GraduationCap,
  Clock,
  HeartHandshake,
  User,
  Award,
  Activity,
  Trophy,
  Edit3
} from 'lucide-react';
import { StorageService } from '../services/storage';
import { compressImage } from '../utils/imageCompressor';
import thayHaoAvatar from '../assets/thayhaodiali.jpg';

export function Sidebar({
  activeTab,
  setActiveTab,
  currentUser,
  onOpenRoleSwitcher,
  onOpenAdminCreateGame,
  onOpenUserManagement,
  onOpenChangePassword,
  onLogout,
  myGamesCount,
  isMobileOpen,
  setIsMobileOpen
}) {
  const [authorPhoto, setAuthorPhoto] = useState(() => {
    const saved = localStorage.getItem('author_photo_thay_hao');
    if (saved && typeof saved === 'string' && saved.length > 50) return saved;
    return thayHaoAvatar;
  });

  const [isOverlayActive, setIsOverlayActive] = useState(() => {
    if (typeof document === 'undefined') return false;
    return (
      document.body.classList.contains('is-experiment-active') ||
      document.body.classList.contains('is-game-playing')
    );
  });

  useEffect(() => {
    const checkActive = () => {
      const active =
        document.body.classList.contains('is-experiment-active') ||
        document.body.classList.contains('is-game-playing');
      setIsOverlayActive(prev => (prev !== active ? active : prev));
    };

    checkActive();

    const observer = new MutationObserver(checkActive);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    return () => {
      observer.disconnect();
    };
  }, []);

  const isAdmin =
    currentUser?.role === 'admin' ||
    currentUser?.username === 'philthienhao' ||
    currentUser?.id === 'user_admin';

  if (isOverlayActive) {
    return null;
  }

  const handleAuthorPhotoUpload = async (e) => {
    if (!isAdmin) return;
    const file = e.target.files[0];
    if (!file) return;
    const compressedDataUrl = await compressImage(file, 600, 600, 0.72);
    setAuthorPhoto(compressedDataUrl);
    localStorage.setItem('author_photo_thay_hao', compressedDataUrl);
    StorageService.updateUser('user_admin', { avatar: compressedDataUrl });
  };

  const navGroups = [
    {
      label: 'Dạy học & Trò chơi',
      items: [
        { id: 'catalog', label: 'Kho Game giáo dục', icon: Gamepad2, color: '#0d9488' },
        { id: 'my-games', label: 'Game của tôi', icon: BookmarkCheck, count: myGamesCount, color: '#0284c7' },
        { id: 'call-student', label: 'Gọi tên & chia nhóm', icon: UserPlus, color: '#0284c7' },
        { id: 'indoor-pe-dance', label: 'Thử thách thể dục', icon: Activity, color: '#10b981' }
      ]
    },
    {
      label: 'Quản lý lớp học',
      items: [
        { id: 'homeroom', label: 'Lớp chủ nhiệm', icon: Users, color: '#0284c7' },
        { id: 'homework-manager', label: 'Bài tập về nhà (BTVN)', icon: Trophy, color: '#f59e0b' },
        { id: 'timer', label: 'Đồng hồ bấm giờ', icon: Clock, color: '#8b5cf6' },
        { id: 'parent-meeting', label: 'Hỗ trợ họp phụ huynh', icon: HeartHandshake, color: '#ec4899' }
      ]
    },
    {
      label: 'Học liệu & Mô phỏng',
      items: [
        { id: 'lecture-slides', label: 'Slide bài giảng', icon: Presentation, color: '#6366f1' },
        { id: 'textbook-download', label: 'Sách giáo khoa', icon: BookOpen, color: '#059669' },
        { id: 'geo-experiments', label: 'Mô phỏng Địa Lí 3D', icon: Globe, color: '#f59e0b' },
        { id: 'virtual-lab', label: 'Thí nghiệm KHTN 3D', icon: FlaskRound, color: '#0d9488' }
      ]
    },
    {
      label: 'Tiện ích',
      items: [
        { id: 'skl-web-links', label: 'Địa chỉ web', icon: Globe, color: '#3b82f6' }
      ]
    }
  ];

  return (
    <>
      {/* MOBILE OVERLAY BACKDROP */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="mobile-backdrop"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.55)',
            backdropFilter: 'blur(6px)',
            zIndex: 9998
          }}
        />
      )}

      {/* DESKTOP & MOBILE SIDEBAR CONTAINER */}
      <aside className={`app-sidebar-panel ${isMobileOpen ? 'mobile-open' : ''}`}>
        {/* 1. COMPACT BRAND HEADER */}
        <div className="sidebar-brand-card">
          <button
            type="button"
            onClick={() => {
              setActiveTab('catalog');
              setIsMobileOpen(false);
            }}
            className="sidebar-brand-btn"
          >
            <div className="sidebar-brand-icon">
              <GraduationCap size={22} color="#ffffff" />
            </div>
            <div style={{ textAlign: 'left', minWidth: 0 }}>
              <h1 className="sidebar-brand-title">ĐỒ NGHỀ DẠY HỌC</h1>
              <div className="sidebar-brand-subtitle">Trò chơi & học liệu tương tác</div>
            </div>
          </button>
        </div>

        {/* 2. GROUPED NAVIGATION MENU — Fits cleanly on laptop viewports */}
        <div className="sidebar-scrollable-body">
          {navGroups.map(group => (
            <div key={group.label} className="sidebar-group">
              <div className="sidebar-group-label">{group.label}</div>
              <nav className="sidebar-vertical-nav">
                {group.items.map(item => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsMobileOpen(false);
                      }}
                      className={`sidebar-menu-btn ${isActive ? 'active' : ''}`}
                    >
                      <Icon
                        size={18}
                        strokeWidth={2.2}
                        className="menu-icon"
                        color={isActive ? '#ffffff' : item.color || '#0d9488'}
                      />
                      <span className="menu-label">{item.label}</span>
                      {item.count > 0 && (
                        <span className="menu-count-badge">{item.count}</span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          ))}

          {/* ADMIN MANAGEMENT SECTION */}
          {isAdmin && (
            <div className="sidebar-group">
              <div className="sidebar-group-label admin">Quản trị viên</div>
              <div className="sidebar-vertical-nav">
                <button
                  type="button"
                  className={`sidebar-menu-btn ${activeTab === 'admin' ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab('admin');
                    setIsMobileOpen(false);
                  }}
                >
                  <Shield
                    size={18}
                    className="menu-icon"
                    color={activeTab === 'admin' ? '#ffffff' : '#d97706'}
                  />
                  <span className="menu-label">Quản Trị Admin</span>
                </button>

                <button
                  type="button"
                  className="sidebar-menu-btn"
                  onClick={() => {
                    onOpenUserManagement();
                    setIsMobileOpen(false);
                  }}
                >
                  <UserCheck size={18} className="menu-icon" color="#0284c7" />
                  <span className="menu-label">Quản Lý Giáo Viên</span>
                </button>

                <button
                  type="button"
                  className="sidebar-menu-btn accent-btn"
                  onClick={() => {
                    onOpenAdminCreateGame();
                    setIsMobileOpen(false);
                  }}
                >
                  <PlusCircle size={18} />
                  <span>Tạo Game Mới</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 3. COMPACT FIXED BOTTOM FOOTER */}
        <div className="sidebar-bottom-fixed-footer">
          {/* Compact Subject-Neutral Author Row */}
          <div className="sidebar-author-compact">
            <label
              className="author-avatar-wrapper small"
              title={isAdmin ? 'Đổi ảnh đại diện tác giả' : 'Tác giả & Quản trị hệ thống'}
            >
              {authorPhoto ? (
                <img src={authorPhoto} alt="Thầy Hảo Địa Lí" className="author-img" />
              ) : (
                <div className="author-placeholder">👨‍🏫</div>
              )}
              {isAdmin && (
                <div className="author-cam-overlay">
                  <Camera size={9} color="#fbbf24" />
                </div>
              )}
              {isAdmin && (
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAuthorPhotoUpload}
                  style={{ display: 'none' }}
                />
              )}
            </label>
            <div className="sidebar-author-compact-text">
              <span className="sidebar-author-mini-badge">
                <Award size={10} color="#d97706" /> Tác giả & Quản trị
              </span>
              <span className="sidebar-author-mini-name">Thầy Hảo Địa Lí</span>
            </div>
          </div>

          {/* USER PROFILE & ACTIONS */}
          <div className="sidebar-user-footer">
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', width: '100%' }}>
              <div
                onClick={isAdmin ? onOpenRoleSwitcher : onOpenChangePassword}
                className="sidebar-user-initial"
                title={isAdmin ? 'Đổi tài khoản đăng nhập' : 'Sửa thông tin tài khoản'}
              >
                {currentUser?.name?.charAt(0) || '👤'}
              </div>

              <div
                onClick={isAdmin ? onOpenRoleSwitcher : onOpenChangePassword}
                style={{ cursor: 'pointer', flex: 1, minWidth: 0 }}
                title={isAdmin ? 'Đổi tài khoản đăng nhập' : 'Bấm để tự sửa họ tên & mật khẩu'}
              >
                <div className="sidebar-user-name-line">
                  <span className="sidebar-user-name-ellipsis">{currentUser?.name || 'Giáo Viên'}</span>
                  <Edit3 size={12} color="#0284c7" />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap', marginTop: '2px' }}>
                  <span className={isAdmin ? 'role-tag admin' : 'role-tag teacher'}>
                    {isAdmin ? 'ADMIN' : 'GIÁO VIÊN'}
                  </span>
                  {isAdmin ? null : (currentUser?.accessTier === 'unlimited' || currentUser?.isPaid === true) ? (
                    <span className="sidebar-tier-tag unlimited">💎 Không giới hạn</span>
                  ) : (currentUser?.authProvider === 'google' || currentUser?.email || (currentUser?.username && String(currentUser.username).includes('@'))) ? (
                    (() => {
                      const usedCount = Object.keys(currentUser?.usedFeatures || {}).length;
                      return (
                        <span className="sidebar-tier-tag trial">
                          {usedCount > 0 ? `Dùng thử (${usedCount})` : 'Dùng thử'}
                        </span>
                      );
                    })()
                  ) : null}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '6px', width: '100%' }}>
              <button
                type="button"
                onClick={() => {
                  onOpenChangePassword();
                  setIsMobileOpen(false);
                }}
                title="Sửa họ tên giáo viên và đổi mật khẩu tài khoản"
                className="sidebar-footer-btn primary"
              >
                <User size={13} />
                <span>Tài khoản</span>
              </button>

              <button
                type="button"
                onClick={onLogout}
                title="Đăng xuất khỏi hệ thống"
                className="sidebar-footer-btn danger"
              >
                <LogOut size={13} />
                <span>Đăng xuất</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
