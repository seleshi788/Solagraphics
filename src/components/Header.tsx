import { useState, useEffect } from 'react';
import { Printer, FileText, LayoutGrid, Layers, PhoneCall, CheckSquare, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, TranslationSchema } from '../translations';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  quoteCount: number;
  openTracker: () => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationSchema;
}

export default function Header({
  onNavigate,
  activeSection,
  quoteCount,
  openTracker,
  lang,
  onLanguageChange,
  t
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <span className="font-extrabold text-xl tracking-tight text-gray-900 leading-none block">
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
                  className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors relative ${
                    isActive
                      ? 'text-gray-900 font-semibold'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-gray-100 rounded-full -z-10"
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
            {/* Exquisite Language Selector */}
            <div className="flex bg-gray-100 p-0.5 rounded-full border border-gray-200">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('am')}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider transition-all cursor-pointer ${
                  lang === 'am'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                አማ
              </button>
            </div>

            {quoteCount > 0 && (
              <button
                id="open-tracker-btn"
                onClick={openTracker}
                className="flex items-center text-xs font-semibold bg-cyan-50 text-cyan-700 px-3.5 py-1.5 rounded-full border border-cyan-100 hover:bg-cyan-100 transition-colors cursor-pointer"
              >
                <CheckSquare className="w-3.5 h-3.5 mr-1" />
                {t.navTrackSubmissions} ({quoteCount})
              </button>
            )}

            <button
              id="header-cta-btn"
              onClick={() => handleLinkClick('quote')}
              className="bg-gray-900 text-white hover:bg-gray-800 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide shadow-sm hover:shadow transition-all hover:-translate-y-0.5"
            >
              {t.btnInstantEstimate}
            </button>
          </div>

          {/* Mobile Menu Button + Language toggle */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Compact Language Toggle for mobile */}
            <button
              onClick={() => onLanguageChange(lang === 'en' ? 'am' : 'en')}
              className="p-1 px-2.5 bg-gray-100 border border-gray-200 text-gray-700 rounded-full text-[10px] font-bold flex items-center space-x-1"
              id="mobile-lang-switch-btn"
            >
              <Globe className="w-3 h-3 text-gray-400" />
              <span>{lang === 'en' ? 'አማ' : 'EN'}</span>
            </button>

            {quoteCount > 0 && (
              <button
                id="open-tracker-btn-mobile"
                onClick={openTracker}
                className="relative p-2 text-cyan-600 bg-cyan-50 rounded-full"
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
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg focus:outline-none"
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
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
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
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <IconComp className="w-5 h-5 mr-3 opacity-80" />
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-gray-100 mt-2 flex flex-col space-y-2">
                <button
                  id="mobile-calc-cta"
                  onClick={() => handleLinkClick('quote')}
                  className="w-full text-center bg-gray-900 text-white hover:bg-gray-800 py-3 rounded-xl text-sm font-semibold shadow-sm"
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
