import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import QuoteForm from './components/QuoteForm';
import QuotesHistory from './components/QuotesHistory';
import { QuoteRequest } from './types';
import { Language, translations } from './translations';
import {
  Printer,
  Mail,
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  Flame,
  Globe,
  Instagram,
  Facebook,
  Linkedin
} from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeSection, setActiveSection] = useState('hero');
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);
  const [localQuotes, setLocalQuotes] = useState<QuoteRequest[]>([]);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);

  const t = translations[lang];

  // Load quotes from localStorage on boot
  useEffect(() => {
    try {
      const stored = localStorage.getItem('sola_print_quotes');
      if (stored) {
        setLocalQuotes(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to restore localStorage quotation keys:', e);
    }
  }, []);

  // Section observer to trigger navbar state dynamically on scroll
  useEffect(() => {
    const sections = ['hero', 'services', 'portfolio', 'quote'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // Trigger activation on center
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForQuote = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    handleNavigate('quote');
  };

  const handleQuoteSubmitted = (newQuote: QuoteRequest) => {
    const updated = [newQuote, ...localQuotes];
    setLocalQuotes(updated);
    try {
      localStorage.setItem('sola_print_quotes', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to write request parameters to localStorage:', e);
    }
  };

  const handleClearQuotes = () => {
    if (confirm(t.trackerConfirmClearMessage || 'Are you sure you want to delete all local estimate history?')) {
      setLocalQuotes([]);
      try {
        localStorage.removeItem('sola_print_quotes');
      } catch (e) {
        console.error('Failed clearing localStorage database:', e);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white relative selection:bg-cyan-500 selection:text-white">
      {/* Premium Header Menu */}
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        quoteCount={localQuotes.length}
        openTracker={() => setIsTrackerOpen(true)}
        lang={lang}
        onLanguageChange={setLang}
        t={t}
      />

      {/* Main View Sections */}
      <main className="w-full">
        {/* Dynamic Hero Front-Banner */}
        <Hero
          onCtaClick={() => handleSelectServiceForQuote('custom')}
          onViewServicesClick={() => handleNavigate('services')}
          t={t}
        />

        {/* Catalog Services Grid */}
        <Services 
          onSelectServiceForQuote={handleSelectServiceForQuote} 
          lang={lang}
          t={t}
        />

        {/* Gallery Design Works Portfolio */}
        <Portfolio 
          lang={lang}
          t={t}
        />

        {/* Custom Printing Spec Quote Form */}
        <QuoteForm
          preselectedServiceId={preselectedServiceId}
          onQuoteSubmitted={handleQuoteSubmitted}
          onClearPreselection={() => setPreselectedServiceId(null)}
          lang={lang}
          t={t}
        />
      </main>

      {/* Footer Design Information */}
      <footer className="bg-gray-900 text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-gray-800 pb-16">
            
            {/* Sola Branding Block */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-white text-gray-900 flex items-center justify-center font-black relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-2 bg-cyan-400" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-magenta-500" />
                  <Printer className="w-4.5 h-4.5" />
                </div>
                <span className="font-extrabold text-lg tracking-wider text-white">SOLA PRINTING</span>
              </div>
              
              <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
                {t.footerDescription}
              </p>

              {/* Social Medias */}
              <div className="flex items-center space-x-4 pt-4">
                <a href="#instagram" className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full text-gray-400 hover:text-white transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#facebook" className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full text-gray-400 hover:text-white transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#linkedin" className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Sola QuickLinks */}
            <div className="md:col-span-3 space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-cyan-400 font-bold uppercase block">
                {t.footerQuickLinksTitle}
              </span>
              <ul className="space-y-2 text-xs font-semibold text-gray-400">
                <li>
                  <button onClick={() => handleNavigate('hero')} className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 py-1 text-left">
                    {t.navHome}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigate('services')} className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 py-1 text-left">
                    {t.navServices}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigate('portfolio')} className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 py-1 text-left">
                    {t.navPortfolio}
                  </button>
                </li>
                <li>
                  <button onClick={() => handleNavigate('quote')} className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 py-1 text-left">
                    {t.btnInstantEstimate}
                  </button>
                </li>
              </ul>
            </div>

            {/* Sola Contacts & Map info */}
            <div className="md:col-span-5 space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-magenta-400 font-bold uppercase block">
                {t.footerStudioCommunicationsTitle}
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-gray-400">
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2 text-white">
                    <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="font-bold">{t.footerStudioHQLabel}</span>
                  </div>
                  <p className="leading-relaxed whitespace-pre-line">
                    {t.footerStudioHQAddress}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2 text-white">
                    <Clock className="w-4 h-4 text-magenta-400 shrink-0" />
                    <span className="font-bold">{t.footerOperationalHoursLabel}</span>
                  </div>
                  <p className="leading-relaxed whitespace-pre-line">
                    {t.footerOperationalHoursDetails}
                  </p>
                </div>
              </div>

              <div className="pt-3 flex flex-col space-y-2 text-xs text-gray-400 border-t border-gray-800">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>support@solaprinting.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>+1 (800) 555-SOLA (7652)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Sub level Copyrights */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 font-mono">
            <span>
              &copy; {new Date().getFullYear()} {t.footerCopyrightText}
            </span>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              <a href="#terms" className="hover:text-white transition-colors">{t.footerTermsOfPress}</a>
              <span>•</span>
              <a href="#privacy" className="hover:text-white transition-colors">{t.footerPrivacyPolicy}</a>
              <span>•</span>
              <a href="#alignment" className="hover:text-white transition-colors">{t.footerG7Parameters}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Local Submitted Estimates Side Tracking Dialog */}
      <QuotesHistory
        quotes={localQuotes}
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        onClearQuotes={handleClearQuotes}
        lang={lang}
        t={t}
      />
    </div>
  );
}
