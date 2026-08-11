import { motion } from 'motion/react';
import { ArrowRight, Sparkles, CheckCircle2, ShieldAlert, BadgeCheck, FileCheck } from 'lucide-react';
import { TranslationSchema } from '../translations';

const solaHeroPng = '/src/assets/images/sola_hero_banner_1781122454889.png';

interface HeroProps {
  onCtaClick: () => void;
  onViewServicesClick: () => void;
  t: TranslationSchema;
}

export default function Hero({ onCtaClick, onViewServicesClick, t }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Decorative CMYK Pattern Layer */}
      <div className="absolute inset-0 cmyk-pattern pointer-events-none" />

      {/* Grid Accents */}
      <div className="absolute top-0 right-0 w-[40%] h-[70%] bg-gradient-to-b from-cyan-50/30 dark:from-cyan-950/15 via-magenta-50/10 dark:via-magenta-950/5 to-transparent -z-10 blur-3xl opacity-80" />
      <div className="absolute bottom-0 left-0 w-[30%] h-[50%] bg-gradient-to-t from-yellow-50/20 dark:from-yellow-950/10 to-transparent -z-10 blur-3xl opacity-60" />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side Copy */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            {/* Tagline / Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center self-start bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-full px-4 py-1.5 text-xs text-gray-600 dark:text-zinc-350 space-x-2 shadow-sm"
            >
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="font-mono tracking-wider font-bold text-[10px] uppercase">
                {t.heroBadge}
              </span>
              <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
            </motion.div>

            {/* Typography Heading */}
            <div className="flex flex-col space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 dark:text-zinc-50 tracking-tight leading-[1.05]"
              >
                {t.heroHeadingBeforeColor}<span className="bg-gradient-to-r from-cyan-500 via-magenta-500 to-yellow-400 bg-clip-text text-transparent">{t.heroHeadingColorPart}</span>{t.heroHeadingAfterColor}
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-gray-655 dark:text-zinc-350 text-lg sm:text-xl font-normal leading-relaxed max-w-xl"
              >
                {t.heroParagraph}
              </motion.p>
            </div>

            {/* Micro value statements */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-2 gap-4 max-w-md border-t border-gray-100 dark:border-zinc-800 pt-6"
            >
              <div className="flex items-start space-x-2.5">
                <BadgeCheck className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-zinc-100">{t.heroSpecColorTitle}</h4>
                  <p className="text-xs text-gray-500 dark:text-zinc-400">{t.heroSpecColorDesc}</p>
                </div>
              </div>
              <div className="flex items-start space-x-2.5">
                <FileCheck className="w-5 h-5 text-magenta-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-zinc-100">{t.heroSpecFileTitle}</h4>
                  <p className="text-xs text-gray-500 dark:text-zinc-400">{t.heroSpecFileDesc}</p>
                </div>
              </div>
            </motion.div>

            {/* Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2"
            >
              <button
                id="hero-cta-quote"
                onClick={onCtaClick}
                className="bg-gray-900 dark:bg-zinc-100 hover:bg-gray-800 dark:hover:bg-white text-white dark:text-zinc-950 px-8 py-4 rounded-full text-sm font-bold tracking-wide shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer group"
              >
                <span>{t.heroCtaQuote}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                id="hero-cta-services"
                onClick={onViewServicesClick}
                className="bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-800 dark:text-zinc-200 px-8 py-4 rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5 text-center cursor-pointer"
              >
                {t.heroCtaServices}
              </button>
            </motion.div>

            {/* Quality Seals Counter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex items-center space-x-8 text-xs font-mono tracking-wider uppercase text-gray-400 dark:text-zinc-500 pt-2"
            >
              <div>
                <span className="block text-2xl font-black font-sans text-gray-900 dark:text-zinc-50 leading-none">10K+</span>
                <span>{t.heroStatJobs}</span>
              </div>
              <div className="h-8 w-px bg-gray-200 dark:bg-zinc-800" />
              <div>
                <span className="block text-2xl font-black font-sans text-gray-900 dark:text-zinc-50 leading-none">99.8%</span>
                <span>{t.heroStatScore}</span>
              </div>
              <div className="h-8 w-px bg-gray-200 dark:bg-zinc-800" />
              <div>
                <span className="block text-2xl font-black font-sans text-gray-900 dark:text-zinc-50 leading-none">24 H</span>
                <span>{t.heroStatExpress}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Side Visual Mask */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Ink drop ambient glow layers */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-400 via-magenta-500 to-yellow-300 opacity-20 blur-xl animate-pulse" />
            
            {/* Hero Image Container */}
            <div className="relative bg-white dark:bg-zinc-900 p-3 rounded-3xl shadow-2xl border border-gray-100 dark:border-zinc-800 overflow-hidden group">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-square md:aspect-[4/3] lg:aspect-square bg-gray-50 dark:bg-zinc-800 flex items-center justify-center">
                <img
                  src={solaHeroPng}
                  alt="Sola Printing, Design & Advertising high-tech press"
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  id="hero-main-banner-img"
                />
                
                {/* Float Card Overlay: Registration Mark */}
                <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-zinc-900/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/20 dark:border-zinc-750/30 shadow-lg flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full border-2 border-dashed border-cyan-500 flex items-center justify-center animate-spin" style={{ animationDuration: '20s' }}>
                    <div className="w-4 h-4 rounded-full border border-magenta-500 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                    </div>
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono uppercase text-gray-400 dark:text-zinc-500 leading-none">{t.heroAlignmentTag}</span>
                    <span className="text-xs font-bold text-gray-900 dark:text-zinc-100">{t.heroAlignmentTitle}</span>
                  </div>
                </div>

                {/* CMYK Accent Corners on visual element */}
                <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-cyan-400" />
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-magenta-500" />
                <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-yellow-400" />
                <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-black dark:bg-zinc-50" />
              </div>
            </div>

            {/* Small decorative paper stack mockup element floating on border */}
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-xl rounded-2xl p-4 hidden sm:flex items-center space-x-3.5 max-w-xs">
              <div className="bg-magenta-50 dark:bg-magenta-950/20 p-2 rounded-xl text-magenta-500">
                <span className="font-mono text-xs font-black">PMS</span>
              </div>
              <div className="text-left">
                <span className="block text-[10px] font-mono text-gray-400 dark:text-zinc-505 uppercase">{t.heroInkTitle}</span>
                <span className="text-xs font-semibold text-gray-800 dark:text-zinc-200">{t.heroInkDesc}</span>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
