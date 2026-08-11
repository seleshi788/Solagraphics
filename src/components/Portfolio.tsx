import { useState } from 'react';
import { portfolioData } from '../data';
import { PortfolioItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Plus, Maximize2, Tag, Calendar, User, Settings } from 'lucide-react';
import { Language, TranslationSchema } from '../translations';

interface PortfolioProps {
  lang: Language;
  t: TranslationSchema;
}

export default function Portfolio({ lang, t }: PortfolioProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'print' | 'design' | 'advertising' | 'packaging'>('all');
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  const filters = [
    { id: 'all', label: lang === 'am' ? 'ሁሉም ፕሮጀክቶች' : 'All Projects' },
    { id: 'print', label: lang === 'am' ? 'ህትመቶች' : 'Print Works' },
    { id: 'packaging', label: lang === 'am' ? 'የማሸጊያ ስራዎች' : 'Packaging' },
    { id: 'advertising', label: lang === 'am' ? 'ሰሌዳዎች/ባነሮች' : 'Campaigns/Signs' },
    { id: 'design', label: lang === 'am' ? 'ብራንዲንግ/ዲዛይን' : 'Brand Identity' }
  ];

  // Map of translated project data parameters
  const localizedProjects: Record<string, { title: string; client: string; desc: string; specs: string; tags: string[] }> = {
    'p1': {
      title: lang === 'am' ? 'ኤቴሪስ የቅንጦት ማሸጊያ ሳጥኖች (Aetheris Cosmetics Kit)' : 'Aetheris Cosmetics Kit',
      client: 'Aetheris Skincare',
      desc: lang === 'am' ? 'በሮዝ ወርቅ ቀለም እና በልዩ ማሸጊያ የተዋቡ የሳሙናና የሽንት ቤት እቃዎች ማሸጊያ ሳጥኖች።' : 'Bespoke luxurious soft-touch folding cartons featuring rose-gold hot foil embossed logos and custom internal dividing slots.',
      specs: lang === 'am' ? '400gsm የታጠፈ የካርቶን ሰሌዳ፣ በሁለቱም በኩል የተዋበ ህትመት + ሮዝ ወርቅ' : '400gsm Folding Box Board, Double Sided Print + Spot UV Rose Gold',
      tags: lang === 'am' ? ['የምርት ማሸጊያ', 'የወርቅ ቅብ', 'soft-touch ማት'] : ['Packaging', 'Gold Foil', 'Soft-Touch Matte']
    },
    'p2': {
      title: lang === 'am' ? 'የሞኖሊት ስነ-ህንፃ ጥናት መግለጫ መጽሃፍ' : 'Monolith Architectural Monograph',
      client: 'Monolith studio',
      desc: lang === 'am' ? 'በጥንቃቄ ዲዛይን ተደርጎ በልዩ ሙጫ እና ክር የተሰፋ ውብ የስዕል እና ጥበብ መፅሃፍ።' : 'Thread-sewn open spine perfect bound aesthetic portfolio showcase. Heavy raw grey board covers embedded with debossed white ink typography.',
      specs: lang === 'am' ? 'A4 የቁም መጽሃፍ ፣ 160 ገፆች ፣ በከፍተኛ ክር በተሸመነ ስራ የተሰፋ' : 'A4 Portrait, 160 pages 150gsm uncoated stock, Thread stitching',
      tags: lang === 'am' ? ['बुक्लेट', 'ተፈጥሯዊ ካርቶን', 'ክር ስፌት'] : ['Booklet', 'Raw Greyboard', 'Debossing', 'Smyth Sewn']
    },
    'p3': {
      title: lang === 'am' ? 'የቨርዳንት ካፌ ሙሉ መለያዎች' : 'Verdant Artisan Café Collateral',
      client: 'Verdant Coffee Co.',
      desc: lang === 'am' ? 'ከተፈጥሮ ጋር ተስማሚ በሆኑ ወረቀቶች ላይ የተሰሩ ልዩ የምግብና መጠጥ ማውጫዎች፣ የእንጨት ማህተም እና ውብ ብራንድ።' : 'Full branding design refresh encompassing custom organic textured craft paper menu covers, wood block stamp logos, and organic custom cups.',
      specs: lang === 'am' ? 'የስቴሽነሪ ጥቅል፣ 100% ከታደሰ ጥጥ የተሰራ ቁስ እና ሞቅ ያለ ግራጫ ቀለም' : 'Stationery pack, 100% Recycled Cotton Fibers & Warm Grey Ink',
      tags: lang === 'am' ? ['ግራፊክ ዲዛይን', 'ካፌ ሰሌዳ', 'ኢኮ ወረቀቶች'] : ['Graphic Design', 'Menus', 'Coffee', 'Eco Kraft']
    },
    'p4': {
      title: lang === 'am' ? 'የኤፔክስ የአካል ብቃት ኤክስፖ ባነሮች' : 'Apex Fit Expo Visual Canvas',
      client: 'Apex Fitness Group',
      desc: lang === 'am' ? 'ለንፋስ እና ለዝናብ የማይበገሩ በኤክስፖው ላይ የተንጠለጠሉ የብረት ቀለበት ያላቸው ባነሮች እና ምልክቶች።' : 'Massive windproof fence installations, custom shaped podium backdrops, rollups, and hanging square fabric sky-headers for nationwide fitness expo.',
      specs: lang === 'am' ? 'ዝናብ የማይበላው 510gsm ፒቪሲ (PVC) ፣ የአሉሚኒየም ቁምሳጥን' : 'Waterproof 510gsm PVC, Aluminum Stands, 1440 DPI solvent prints',
      tags: lang === 'am' ? ['ባነሮች', 'ምልክቶች', 'ኤግዚቢሽን ጥቅል'] : ['Banners', 'Signage', 'Expo Booth', 'Welded Eyelets']
    },
    'p5': {
      title: lang === 'am' ? 'የላብሪንዝ ቢራ ጠርሙስ ተለጣፊ መለያዎች' : 'Labyrinth Craft Beer Labels',
      client: 'Labyrinth Brewing Studio',
      desc: lang === 'am' ? 'በብረታ ብረት መልክ የተሰሩ የጠርሙስ ተለጣፊዎች በውሃ እና በረዶ የማይበላሹ።' : 'Metallic silver foil vinyl labels with premium matte varnish coats. High resistance to scuffing and moisture standard for bottle packing.',
      specs: lang === 'am' ? 'ቋሚ የማጣበቂያ ፊልም ፣ የብር ቪኒል ተለጣፊ ፣ አንጸባራቂ የሽፋን አጨራረስ' : 'Permanent adhesive film, Silver BOPP stock, Gloss spot-finishes',
      tags: lang === 'am' ? ['ጠርሙስ መለያ', 'የብር ቅብ', 'ውሃ የማይበላሽ'] : ['Bottle Labels', 'Silver Foil', 'Contour Cut', 'Waterproof']
    },
    'p6': {
      title: lang === 'am' ? 'የኒዮን ቴክኖሎጅ ጉባኤ ፓስፖርቶች' : 'Neon Catalyst Summit Passports',
      client: 'Catalyst Tech',
      desc: lang === 'am' ? 'በብርሃን አንጸባራቂ ኒዮን ቀለሞች የተሰሩ አነስተኛ የመታወቂያ ደብተሮች በፕላስቲክ ካርቶን የተሸፈኑ።' : 'Stenciled pocket pamphlets utilizing fluorescent neon inks and heavy custom rounded edge plastic sleeves with matte dark cord-tags.',
      specs: lang === 'am' ? 'ኪስ ደብተር ፣ የፊት ሽፋን 400gsm አንጸባራቂ ካርቶን' : 'Pocket notebooks, cover 400gsm neon acrylic board, matte thread',
      tags: lang === 'am' ? ['ማስታወሻ', 'ኒዮን ቀለም', 'የኪስ መጽሃፍ'] : ['Booklet', 'Neon Ink', 'Die-Cut', 'Passes']
    }
  };

  const filteredProjects = portfolioData.filter(
    (item) => selectedFilter === 'all' || item.category === selectedFilter
  );

  return (
    <section id="portfolio" className="py-24 bg-white dark:bg-zinc-950 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-magenta-500 uppercase">
            {t.portfolioSubtitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-zinc-50 tracking-tight">
            {t.portfolioTitle}
          </h2>
          <p className="text-gray-600 dark:text-zinc-350 text-base">
            {t.portfolioParagraph}
          </p>
        </div>

        {/* Filters bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" id="portfolio-filters">
          {filters.map((f) => (
            <button
              key={f.id}
              id={`filter-btn-${f.id}`}
              onClick={() => setSelectedFilter(f.id as any)}
              className={`px-4.5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                selectedFilter === f.id
                  ? 'bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-sm'
                  : 'bg-gray-50 dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100 hover:bg-gray-100 dark:hover:bg-zinc-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Portfolio gallery grid */}
        <motion.div
          id="portfolio-grid"
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const localized = localizedProjects[project.id] || {
                title: project.title,
                desc: project.description,
                client: project.client,
                specs: project.specs,
                tags: project.tags
              };

              return (
                <motion.div
                  key={project.id}
                  id={`portfolio-item-${project.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.3 }}
                  className="group relative bg-gray-50 dark:bg-zinc-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-800 cursor-pointer transition-all duration-300"
                  onClick={() => setActiveItem(project)}
                >
                  {/* CMYK Corner Mark Decor */}
                  <div className="absolute top-0 left-0 w-2 h-2 bg-cyan-400 opacity-60 z-10" />
                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-magenta-500 opacity-60 z-10" />

                  {/* Aspect Ratio Box with clean img and lamination-like overlay */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-zinc-800">
                    <img
                      src={project.imageSeedUrl}
                      alt={localized.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {/* Glassmorphic Dark hover overlay */}
                    <div className="absolute inset-0 bg-gray-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="bg-white/90 backdrop-blur-md p-3.5 rounded-full shadow-lg text-gray-900 transition-transform duration-300 scale-90 group-hover:scale-100">
                        <Eye className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* Text Specs panel */}
                  <div className="p-6">
                    <span className="text-[10px] font-mono tracking-widest text-gray-400 dark:text-zinc-500 uppercase font-semibold">
                      {project.category} / {localized.client}
                    </span>
                    <h3 className="text-base font-bold text-gray-900 dark:text-zinc-50 mt-1 mb-1.5 group-hover:text-cyan-600 transition-colors">
                      {localized.title}
                    </h3>
                    <p className="text-gray-550 dark:text-zinc-400 text-xs line-clamp-2 leading-relaxed mb-4">
                      {localized.desc}
                    </p>

                    {/* Embedded Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {localized.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-350 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                      {localized.tags.length > 2 && (
                        <span className="bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400 font-mono text-[9px] px-1.5 py-0.5 rounded-md">
                          +{localized.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Modal detail drawer using motion */}
        <AnimatePresence>
          {activeItem && (() => {
            const localized = localizedProjects[activeItem.id] || {
              title: activeItem.title,
              desc: activeItem.description,
              client: activeItem.client,
              specs: activeItem.specs,
              tags: activeItem.tags
            };

            return (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-gray-955/80 backdrop-blur-sm"
                  onClick={() => setActiveItem(null)}
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 30 }}
                  className="relative bg-white dark:bg-zinc-900 w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-zinc-800 z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto"
                >
                  {/* Left side Image */}
                  <div className="md:w-1/2 aspect-[4/3] md:aspect-auto bg-gray-100 dark:bg-zinc-800 relative">
                    <img
                      src={activeItem.imageSeedUrl}
                      alt={localized.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    {/* Quality Indicators */}
                    <div className="absolute top-4 left-4 bg-gray-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 shadow text-xs font-mono text-cyan-400 font-bold uppercase tracking-wide">
                      {activeItem.category} {t.portfolioCategoryFocus}
                    </div>
                  </div>

                  {/* Right side Detail Content */}
                  <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      {/* Header info */}
                      <div className="flex items-center justify-between mb-4 border-b border-gray-100 dark:border-zinc-800 pb-4">
                        <div>
                          <span className="block text-[10px] font-mono tracking-wider text-gray-400 dark:text-zinc-555 uppercase leading-none">
                            {t.portfolioCaseLabel}
                          </span>
                          <h4 className="text-xl font-extrabold text-gray-900 dark:text-zinc-50 mt-1">
                            {localized.title}
                          </h4>
                        </div>
                        <button
                          onClick={() => setActiveItem(null)}
                          className="p-1 px-2.5 rounded-lg bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-605 dark:text-zinc-300 transition-colors text-xs font-bold"
                        >
                          ✕
                        </button>
                      </div>

                      {/* Metadata indicators */}
                      <div className="grid grid-cols-2 gap-3 mb-6 bg-gray-50 dark:bg-zinc-800/40 p-3 rounded-2xl text-xs font-medium text-gray-700 dark:text-zinc-300">
                        <div>
                          <span className="block text-[9px] font-mono uppercase text-gray-400 dark:text-zinc-500">{t.portfolioClientAccount}</span>
                          <span className="text-gray-800 dark:text-zinc-200">{localized.client}</span>
                        </div>
                        <div>
                          <span className="block text-[9px] font-mono uppercase text-gray-455 dark:text-zinc-505 font-semibold text-magenta-500">{t.portfolioPressPriority}</span>
                          <span className="text-gray-805 dark:text-zinc-200">{t.portfolioCompletedStatus}</span>
                        </div>
                      </div>

                      {/* Description text */}
                      <div className="mb-6 space-y-2">
                        <span className="block text-[10px] font-mono font-bold text-gray-400 dark:text-zinc-555 uppercase tracking-widest">
                          {t.portfolioProjectSynopsis}
                        </span>
                        <p className="text-gray-655 dark:text-zinc-355 text-sm leading-relaxed">
                          {localized.desc}
                        </p>
                      </div>

                      {/* Technical Specifications */}
                      <div className="mb-6 space-y-2 bg-cyan-50/40 dark:bg-cyan-950/20 p-4 rounded-xl border border-cyan-100/30 dark:border-cyan-900/10">
                        <span className="block text-[10px] font-mono font-bold text-cyan-705 dark:text-cyan-400 uppercase tracking-widest flex items-center">
                          <Settings className="w-3.5 h-3.5 mr-1 text-cyan-500" />
                          {t.portfolioPressSpecs}
                        </span>
                        <p className="text-gray-700 dark:text-zinc-300 text-xs font-mono">
                          {localized.specs}
                        </p>
                      </div>
                    </div>

                    {/* Footer tags & close act */}
                    <div className="flex flex-wrap gap-1 border-t border-gray-100 dark:border-zinc-850 pt-5 mt-4 items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {localized.tags.map((tg, idx) => (
                          <span
                            key={idx}
                            className="bg-gray-100 dark:bg-zinc-800 text-gray-550 dark:text-zinc-350 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded"
                          >
                            {tg}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={() => setActiveItem(null)}
                        className="text-xs font-semibold text-white dark:text-zinc-950 bg-gray-900 dark:bg-zinc-100 hover:bg-gray-800 dark:hover:bg-white px-4.5 py-2 rounded-full cursor-pointer transition-colors"
                      >
                        {t.portfolioCloseBtn}
                      </button>
                    </div>
                  </div>

                </motion.div>
              </div>
            );
          })()}
        </AnimatePresence>

      </div>
    </section>
  );
}
