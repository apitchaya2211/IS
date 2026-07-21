import { useState, useEffect, useRef } from 'react';
import { Search, MessageSquare, Globe, ChevronDown, LogOut, Sun, Moon } from 'lucide-react';
import type { UserSession } from '../types';

interface HeaderProps {
  currentUser: UserSession;
  onLogout: () => void;
  activeTab: 'search' | 'chat';
  onChangeTab: (tab: 'search' | 'chat') => void;
  language: 'TH' | 'EN';
  setLanguage: (lang: 'TH' | 'EN') => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  onGoHome: () => void;
  t: Record<string, string>;
}

export default function Header({
  currentUser,
  onLogout,
  activeTab,
  onChangeTab,
  language,
  setLanguage,
  theme = 'light',
  onToggleTheme,
  onGoHome,
  t
}: HeaderProps) {
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const langMenuRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="app-header">
      {/* Logo Section */}
      <div className="header-logo" onClick={onGoHome}>
        <div className="header-logo-icon">AI</div>
        <div className="header-logo-text">
          <span className="logo-uni">University</span>
          <span className="logo-guide">Guide TH</span>
        </div>
      </div>

      {/* Navigation and Actions */}
      <div className="header-actions-container">
        {/* Navigation Tabs (Segmented Control style) */}
        <div className="segmented-tabs">
          <button
            className={`segmented-tab ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => onChangeTab('search')}
          >
            <Search size={16} className="tab-icon" />
            <span className="tab-text">{t.search}</span>
          </button>
          <button
            className={`segmented-tab ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => onChangeTab('chat')}
          >
            <MessageSquare size={16} className="tab-icon" />
            <span className="tab-text">{t.chat}</span>
          </button>
        </div>

        {/* Right Controls Group */}
        <div className="header-controls-group">
          {/* Dark / Light Mode Toggle */}
          {onToggleTheme && (
            <button
              className="theme-toggle-btn-minimal"
              onClick={onToggleTheme}
              title={
                language === 'TH'
                  ? theme === 'light'
                    ? 'สลับเป็นโหมดมืด'
                    : 'สลับเป็นโหมดสว่าง'
                  : theme === 'light'
                  ? 'Switch to Dark Mode'
                  : 'Switch to Light Mode'
              }
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          )}

          {/* Minimal Language Switcher */}
          <div className="lang-switcher-container" ref={langMenuRef}>
            <button
              className="lang-switcher-btn-minimal"
              onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              title={language === 'TH' ? 'เปลี่ยนภาษา' : 'Change Language'}
            >
              <Globe size={16} />
              <span className="lang-text">{language}</span>
            </button>

            {isLangMenuOpen && (
              <div className="lang-dropdown-minimal">
                <button
                  className={`lang-option-minimal ${language === 'TH' ? 'active' : ''}`}
                  onClick={() => {
                    setLanguage('TH');
                    setIsLangMenuOpen(false);
                  }}
                >
                  🇹🇭 ไทย (TH)
                </button>
                <button
                  className={`lang-option-minimal ${language === 'EN' ? 'active' : ''}`}
                  onClick={() => {
                    setLanguage('EN');
                    setIsLangMenuOpen(false);
                  }}
                >
                  🇬🇧 English (EN)
                </button>
              </div>
            )}
          </div>

          {/* Vertical Separator */}
          <div className="header-divider" />

          {/* User Profile Dropdown */}
          <div className="profile-dropdown-container" ref={profileMenuRef}>
            <button
              className="profile-trigger-btn"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              aria-expanded={isProfileOpen}
            >
              <div className="profile-trigger-avatar">
                {currentUser.picture ? (
                  <img
                    src={currentUser.picture}
                    alt={currentUser.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  currentUser.name.charAt(0).toUpperCase()
                )}
              </div>
              <span className="profile-trigger-name">{currentUser.name}</span>
              <ChevronDown size={14} className={`profile-chevron ${isProfileOpen ? 'open' : ''}`} />
            </button>

            {isProfileOpen && (
              <div className="profile-dropdown-menu">
                <div className="profile-dropdown-header">
                  <div className="profile-header-avatar">
                    {currentUser.picture ? (
                      <img src={currentUser.picture} alt={currentUser.name} />
                    ) : (
                      currentUser.name.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div className="profile-header-info">
                    <div className="profile-name">{currentUser.name}</div>
                    <div className="profile-email">{currentUser.email}</div>
                  </div>
                </div>

                <div className="dropdown-divider" />

                <button className="dropdown-item logout" onClick={onLogout}>
                  <LogOut size={16} />
                  <span>{language === 'TH' ? 'ออกจากระบบ' : 'Log Out'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
