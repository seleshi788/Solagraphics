import { useState, useEffect } from 'react';
import { Printer, FileText, LayoutGrid, Layers, PhoneCall, CheckSquare, Globe, Phone, Send, Sun, Moon, LogIn, LogOut, Cloud, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, TranslationSchema } from '../translations';
import { useAuth } from '../context/AuthContext.tsx';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  quoteCount: number;
  openTracker: () => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationSchema;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Header({
  onNavigate,
  activeSection,
  quoteCount,
  openTracker,
  lang,
  onLanguageChange,
  t,
  theme,
  onToggleTheme
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { user, signIn, logOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: t.navHome, icon: Printer },
    { id: 'services', label: t.navServices, icon: Layers },
    { id: 'portfolio', label: t.navPortfolio, icon: LayoutGrid },
    { id: 'quote', label: t.navQuote, icon: FileText },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-zinc-800'
          : 'bg-transparent'
      }`}
    >
      {/* Top Contact & Social Bar */}
      <div className={`transition-all duration-300 ${isScrolled ? 'bg-gray-900 border-b border-gray-800' : 'bg-gray-950/80 backdrop-blur-sm border-b border-white/5'} text-white text-[11px] font-mono py-1.5 px-4 sm:px-6 lg:px-8 flex items-center justify-between w-full`}>
        <div className="flex items-center space-x-4">
          <a href="tel:0912331412" className="flex items-center space-x-1.5 hover:text-cyan-400 transition-colors">
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold">0912331412</span>
          </a>
          <span className="text-gray-750">|</span>
          <a href="https://t.me/selaTG" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 hover:text-magenta-400 transition-colors">
            <Send className="w-3.5 h-3.5 text-magenta-400 transform -rotate-12" />
            <span className="font-bold">Telegram: @selaTG</span>
          </a>
        </div>
        <div className="hidden sm:block text-gray-400">
          {lang === 'am' ? 'ማተሚያ፣ ዲዛይን እና ማስታወቂያ ስቱዲዮ' : 'Premium Creative Printing Solutions'}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            id="header-logo"
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => handleLinkClick('hero')}
          >
            <div className="relative w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
              {/* CMYK Accent Corners representing Printing Registration Marks or Plates */}
              <div className="absolute top-0 left-0 w-3 h-3 bg-cyan-400 opacity-80" />
              <div className="absolute top-0 right-0 w-3 h-3 bg-magenta-500 opacity-80" />
              <div className="absolute bottom-0 left-0 w-3 h-3 bg-yellow-400 opacity-80" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-black" />
              <Printer className="w-5 h-5 text-white relative z-10" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-gray-900 dark:text-zinc-50 leading-none block">
                SOLA
              </span>
              <span className="block text-[8px] font-mono tracking-[0.2em] uppercase text-gray-400 mt-0.5 font-bold">
                {lang === 'am' ? 'ማተሚያ እና ዲዛይን' : 'Printing & Design'}
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all relative ${
                    isActive
                      ? 'text-gray-900 dark:text-zinc-50 font-semibold'
                      : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100 hover:bg-gray-50 dark:hover:bg-zinc-800/60'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-gray-100 dark:bg-zinc-800 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <IconComp className="w-4 h-4 mr-1.5 opacity-70" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div id="header-actions" className="hidden md:flex items-center space-x-3">
            {/* Theme Toggle Button */}
            <button
              id="theme-toggle-desktop"
              onClick={onToggleTheme}
              className="p-2 bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-full text-gray-700 dark:text-zinc-300 hover:text-gray-900 dark:hover:text-zinc-100 transition-all cursor-pointer flex items-center justify-center shrink-0"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <Moon className="w-4 h-4 text-gray-700" /> : <Sun className="w-4 h-4 text-yellow-500" />}
            </button>

            {/* Exquisite Language Selector */}
            <div className="flex bg-gray-100 dark:bg-zinc-800 p-0.5 rounded-full border border-gray-200 dark:border-zinc-700">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white dark:bg-zinc-900 text-gray-900 dark:text-zinc-50 shadow-sm'
                    : 'text-gray-450 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('am')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider transition-all cursor-pointer ${
                  lang === 'am'
                    ? 'bg-white dark:bg-zinc-900 text-gray-900 dark:text-zinc-50 shadow-sm'
                    : 'text-gray-450 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300'
                }`}
              >
                አማ
              </button>
            </div>

            {quoteCount > 0 && (
              <button
                id="open-tracker-btn"
                onClick={openTracker}
                className="flex items-center text-xs font-semibold bg-cyan-50 dark:bg-cyan-950/20 text-cyan-700 dark:text-cyan-400 px-3.5 py-1.5 rounded-full border border-cyan-100 dark:border-cyan-900/30 hover:bg-cyan-100 dark:hover:bg-cyan-900/40 transition-colors cursor-pointer font-mono"
              >
                <CheckSquare className="w-3.5 h-3.5 mr-1" />
                {t.navTrackSubmissions} ({quoteCount})
              </button>
            )}

            {/* Google Authentication Gateway */}
            {user ? (
              <div className="flex items-center space-x-2 bg-zinc-50 dark:bg-zinc-800/40 p-1.5 pl-3 pr-2.5 rounded-full border border-gray-150 dark:border-zinc-800/80">
                <div className="flex items-center space-x-1 flex-row pr-1.5 border-r border-gray-200 dark:border-zinc-700">
                  <Cloud className="w-3.5 h-3.5 text-emerald-500 animate-pulse shrink-0" />
                  <span className="text-[10px] uppercase tracking-wider font-bold text-gray-500 font-mono hidden xl:inline">
                    {t.authCloudBackupLabel}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'User'}
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 rounded-full border border-gray-255 shrink-0 object-cover"
                    />
                  ) : (
                    <div className="w-5 h-5 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center shrink-0">
                      <User className="w-3 h-3" />
                    </div>
                  )}
                  <span className="text-xs font-semibold text-gray-750 dark:text-zinc-300 max-w-[80px] truncate">
                    {user.displayName?.split(' ')[0] || user.email?.split('@')[0]}
                  </span>
                </div>
                <button
                  id="google-sign-out-btn"
                  onClick={logOut}
                  className="p-1 text-gray-400 hover:text-red-505 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors cursor-pointer shrink-0"
                  title={t.authSignOutBtn}
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                id="google-sign-in-btn"
                onClick={signIn}
                className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-cyan-50 dark:hover:bg-cyan-950/20 text-gray-700 dark:text-zinc-300 hover:text-cyan-700 dark:hover:text-cyan-400 px-3.5 py-2 rounded-full cursor-pointer transition-colors shrink-0 font-mono"
              >
                <LogIn className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                <span>{t.authSignInBtn}</span>
              </button>
            )}

            <button
              id="header-cta-btn"
              onClick={() => handleLinkClick('quote')}
              className="bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-gray-800 dark:hover:bg-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide shadow-sm hover:shadow transition-all hover:-translate-y-0.5"
            >
              {t.btnInstantEstimate}
            </button>
          </div>

          {/* Mobile Menu Button + Language toggle */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Compact Language Toggle for mobile */}
            <button
              onClick={() => onLanguageChange(lang === 'en' ? 'am' : 'en')}
              className="p-1 px-2.5 bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 rounded-full text-[10px] font-bold flex items-center space-x-1"
              id="mobile-lang-switch-btn"
            >
              <Globe className="w-3 h-3 text-gray-400 dark:text-zinc-500" />
              <span>{lang === 'en' ? 'አማ' : 'EN'}</span>
            </button>

            {/* Compact Theme Toggle for mobile */}
            <button
              onClick={onToggleTheme}
              id="theme-toggle-mobile"
              className="p-2 bg-gray-100 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 rounded-full flex items-center justify-center cursor-pointer shrink-0"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-yellow-500" />}
            </button>

            {quoteCount > 0 && (
              <button
                id="open-tracker-btn-mobile"
                onClick={openTracker}
                className="relative p-2 text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/25 rounded-full"
              >
                <CheckSquare className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-magenta-500 text-[9px] font-bold text-white rounded-full flex items-center justify-center">
                  {quoteCount}
                </span>
              </button>
            )}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100 hover:bg-gray-105 dark:hover:bg-zinc-800 rounded-lg focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white dark:bg-zinc-900 border-b border-gray-100 dark:border-zinc-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => {
                const IconComp = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-center w-full px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-950'
                        : 'text-gray-700 dark:text-zinc-350 hover:bg-gray-50 dark:hover:bg-zinc-800/80'
                    }`}
                  >
                    <IconComp className="w-5 h-5 mr-3 opacity-85" />
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 mt-2 flex flex-col space-y-2">
                {user ? (
                  <div className="flex items-center justify-between bg-zinc-50/60 dark:bg-zinc-800/40 p-3 rounded-xl border border-gray-100 dark:border-zinc-800">
                    <div className="flex items-center space-x-2">
                      {user.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt={user.displayName || 'User'}
                          referrerPolicy="no-referrer"
                          className="w-7 h-7 rounded-full border border-gray-200 shrink-0 object-cover"
                        />
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center shrink-0">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-semibold text-gray-800 dark:text-zinc-200">
                          {user.displayName || user.email?.split('@')[0]}
                        </div>
                        <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium font-mono flex items-center">
                          <Cloud className="w-2.5 h-2.5 mr-1 animate-pulse" />
                          {t.authCloudBackupLabel}
                        </div>
                      </div>
                    </div>
                    <button
                      id="mobile-auth-sign-out"
                      onClick={() => {
                        logOut();
                        setMobileMenuOpen(false);
                      }}
                      className="px-3 py-1.5 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950/40 text-red-600 dark:text-red-400 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      {t.authSignOutBtn}
                    </button>
                  </div>
                ) : (
                  <button
                    id="mobile-auth-sign-in"
                    onClick={() => {
                      signIn();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-3 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl text-sm font-bold text-gray-700 dark:text-zinc-350 hover:bg-gray-50 flex items-center justify-center space-x-2 cursor-pointer transition-colors"
                  >
                    <LogIn className="w-4 h-4 text-cyan-500" />
                    <span>{t.authSignInBtn}</span>
                  </button>
                )}

                <button
                  id="mobile-calc-cta"
                  onClick={() => handleLinkClick('quote')}
                  className="w-full text-center bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-gray-800 dark:hover:bg-white py-3 rounded-xl text-sm font-semibold shadow-sm"
                >
                  {t.btnInstantEstimate}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
