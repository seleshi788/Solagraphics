import React, { useState, useRef } from 'react';
import { servicesData } from '../data';
import { ServiceItem } from '../types';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, TranslationSchema, formatPrice } from '../translations';

interface ServicesProps {
  onSelectServiceForQuote: (serviceId: string) => void;
  lang: Language;
  t: TranslationSchema;
  services?: ServiceItem[];
  onServicesChange?: (updated: ServiceItem[]) => void;
}

export default function Services({ 
  onSelectServiceForQuote, 
  lang, 
  t,
  services = servicesData,
  onServicesChange
}: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'print' | 'design' | 'advertising' | 'packaging'>('all');

  const categories = [
    { id: 'all', label: t.catAll },
    { id: 'print', label: t.catPrint },
    { id: 'packaging', label: t.catPackaging },
    { id: 'advertising', label: t.catAdvertising },
    { id: 'design', label: t.catDesign }
  ];

  // Helper localizer maps for core design static mock items
  const localServiceTexts: Record<string, { title: string; desc: string; categoryLabel: string; features: string[]; speed: string; option: string }> = {
    'business-cards': {
      title: lang === 'am' ? 'ፕሪሚየም የንግድ ካርዶች (Business Cards)' : 'Premium Business Cards',
      desc: lang === 'am' ? 'በከፍተኛ ጥራት ወረቀቶች ላይ የሚታተሙ፣ በወርቅ፣ በብር ወይም በልዩ የነጠላ ቀለም ቴክኒክ የተዋቡ ካርዶች።' : 'Leave an unforgettable impression with ultra-thick stocks, silk laminations, gold-foil stamping, letterpress, or raised spot UV details.',
      categoryLabel: t.catPrint,
      features: lang === 'am' ? [
        'የበለጸገ 450gsm እና 700gsm ወረቀት',
        'የማት (Matte)፣ የግሎሲ (Glossy) ወይም የቬልቬት ሽፋን',
        'የተለየ ቅርጽ የመቁረጥ እና ማዕዘን የማጠጋጋት አማራጭ',
        'በወርቅ፣ በብር ወይም በልዩ የቀለም ንብርብሮች ማሳመርያ'
      ] : [
        'Thick 450gsm & 700gsm premium paper stocks',
        'Matte, Gloss, Silk or Soft-Touch Lamination',
        'Die-cut custom shapes & rounded corners available',
        'Add-ons: Gold/Silver Foil, Letterpress, Spot UV'
      ],
      speed: lang === 'am' ? 'መደበኛ (ከ3-5 ቀናት)' : 'Standard (3-5 days)',
      option: '85x55mm'
    },
    'brochures-catalogs': {
      title: lang === 'am' ? 'ብሮሹሮች እና የምርት ካታሎጎች' : 'Brochures & Product Catalogs',
      desc: lang === 'am' ? 'ደማቅ እና ማራኪ የስራ መግለጫ መጽሃፎች እና በራሪ ወረቀቶች በከፍተኛ ጥራት የሚታተሙ።' : 'Stunning marketing books and booklets in pristine high-resolution offset printing. Perfect-bound, saddle-stitched, or folded-pages.',
      categoryLabel: t.catPrint,
      features: lang === 'am' ? [
        'ፈጣን እና አስተማማኝ የፊልም ወይም የኦፍሴት ህትመት',
        'የታጠፉ (Tri-fold, Z-Fold) ወይም በመፅሃፍ መልክ የተሰፉ',
        'በስፌት፣ በሙጫ ወይም በሽቦ የተያያዙ አማራጮች',
        'ጥራት ያለው ወረቀት ከጠንካራ የላይኛው ሽፋን ጋር'
      ] : [
        'High-speed premium offset or digital runs',
        'Tri-fold, Z-Fold, Gate-Fold, or Booklets',
        'Saddle-stitched, Perfect-bound or Wire-O spiral',
        'Matte or gloss text papers with heavy covers'
      ],
      speed: lang === 'am' ? 'መደበኛ (ከ5-7 ቀናት)' : 'Standard (5-7 days)',
      option: 'A4 Portrait'
    },
    'large-format': {
      title: lang === 'am' ? 'ትላልቅ ባነሮች እና የማስታወቂያ ሰሌዳዎች' : 'Large Format Banners & Signs',
      desc: lang === 'am' ? 'የሱቅ ደጃፎችን፣ የኤግዚቢሽን እና የንግድ ትዕይንቶችን በውሃ በማይበላሹ ባነሮች ያድምቁ።' : 'Transform store fronts, exhibit booths, or trade shows with water-resistant PVC canvas banners, aluminum signs, and giant display boards.',
      categoryLabel: t.catAdvertising,
      features: lang === 'am' ? [
        'ውሃ እና ፀሀይ የማይበግረው የዩቪ (UV) ቀለም',
        'ለአሰቃቃይ ደህንነት የተጠናከረ ጠርዝ እና የብረት ቀለበቶች የያዘ',
        'ከባድ የፒቪሲ (PVC) ወይም አየር የሚያሳልፍ የመረብ ጨርቅ',
        'እስከ 1440 ዲፒአይ (DPI) እጅግ ከፍተኛ ጥራት ያለው ህትመት'
      ] : [
        'Heavy-duty weatherproof UV-resistant ink',
        'Reinforced welded hems & brass metal eyelets Included',
        'High strength PVC banner or wind-permeable mesh canvas',
        'Photorealistic reproduction up to 1440 DPI resolution'
      ],
      speed: lang === 'am' ? 'ፈጣን (ከ2-3 ቀናት)' : 'Standard (2-3 days)',
      option: 'Rollup'
    },
    'packaging-boxes': {
      title: lang === 'am' ? 'የምርት ማሸጊያዎች እና ሳጥኖች' : 'Custom Product Packaging',
      desc: lang === 'am' ? 'ማራኪ እና ስቱዲዮ-ዲዛይን የተደረጉ የካርቶን ማሸጊያ ሳጥኖች እና ቦርሳዎች።' : 'Bespoke cardboard product sleeve wraps, folding mailing cartons, premium rigid cosmetics boxes, and eco-friendly custom bags.',
      categoryLabel: t.catPackaging,
      features: lang === 'am' ? [
        'ከተፈጥሮ ጋር የሚስማሙ እና እንደገና ጥቅም ላይ የሚውሉ ካርቶኖች',
        'በቀላሉ የሚታጠፉ እና ምቹ መቆለፊያዎች ያሏቸው',
        'ልዩ የመስታወት ቀዳዳዎች እና የካርቶን እጅጌዎች',
        'ከውስጥም ከውጭም ሙሉ ሽፋን ያለው ከፍተኛ ጥራት ህትመት'
      ] : [
        'Eco-friendly FSC-certified recycled pulp board',
        'Pre-creased crash-lock base or snap folding tabs',
        'Bespoke die-cut viewing windows & paper sleeves',
        'High precision full-coverage inside and outside prints'
      ],
      speed: lang === 'am' ? 'ጅምላ (ከ8-10 ቀናት)' : 'Production (8-10 days)',
      option: 'Cosmetics'
    },
    'branding-design': {
      title: lang === 'am' ? 'ብራንዲንግ እና የዲዛይን ስራዎች' : 'Branding & Structural Design',
      desc: lang === 'am' ? 'ከምርጥ የዲዛይን ባለሙያዎቻችን ጋር ይስሩ። ውብ የሆኑ ሎጎዎች፣ የቬክተር ዲዛይኖች እና ተስማሚ አቀማመጦች እንፈጥራለን።' : 'Work with our master craft graphic design artists. We build stunning logos, print layouts, custom vector illustrations, and package templates.',
      categoryLabel: t.catDesign,
      features: lang === 'am' ? [
        'ለህትመት ዝግጁ የሆኑ የቬክተር ውጤቶች',
        'ትክክለኛ የሲኤምዋይኬ እና የፓንቶን ቀለሞች አጠቃቀም',
        'ከዲዛይነሩ ጋር ያልተገደበ የማሻሻያ ውይይቶች',
        'ሙሉ ዋና ፋይሎችን (AI, PDF, EPS, SVG) ያካትታል'
      ] : [
        'Vector output fully print-ready with correct Bleeds',
        'CMYK, Spot PMS Color swatches and safe margins',
        'Unlimited feedback rounds with personal designer',
        'Includes original files (AI, PDF, EPS, SVG, High-Res PNG)'
      ],
      speed: lang === 'am' ? 'ፈጣን (ከ48-72 ሰዓታት)' : 'Draft (48-72h)',
      option: 'Brand Pack'
    },
    'signage-decals': {
      title: lang === 'am' ? 'የማስታወቂያ ተለጣፊዎች (Decals & Stickers)' : 'Promo Signage & Decals',
      desc: lang === 'am' ? 'የማስተዋወቂያ፣ የመስኮት እና የውስጥ ክፍል ተለጣፊዎች በተለያዩ ቅርጾች።' : 'High adhesion vinyl stickers, custom shapes, window frosted sheets, and promotional point-of-sale panels.',
      categoryLabel: t.catAdvertising,
      features: lang === 'am' ? [
        'በማንኛውም ቅርጽ እና አርማ ተጠቅልለው የሚቆረጡ',
        'የጸሀይ ጨረር መቋቋም የሚችሉ የእንጨት/የጭቃ ተለጣፊዎች',
        'ያለ አየር አረፋ በቀላሉ የሚለጠፉበት ቴክኖሎጂ',
        'ለቢሮ መስኮቶች ግልጽ ያልሆኑ ውብ ተለጣፊዎች'
      ] : [
        'Custom kiss-cut contours of any shape or logo',
        'Premium UV-resistant monomeric/polymeric vinyl',
        'Bubble-free air release channel tech easy-application',
        'Frosted privacy window panels & elegant lettering'
      ],
      speed: lang === 'am' ? 'መደበኛ (ከ3-4 ቀናት)' : 'Standard (3-4 days)',
      option: 'Sheet of 50'
    }
  };

  // Admin Service Upload Panel Core States
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [titleEn, setTitleEn] = useState('');
  const [titleAm, setTitleAm] = useState('');
  const [category, setCategory] = useState<'print' | 'design' | 'advertising' | 'packaging'>('print');
  const [descEn, setDescEn] = useState('');
  const [descAm, setDescAm] = useState('');
  const [startingPrice, setStartingPrice] = useState('50');
  const [selectedIcon, setSelectedIcon] = useState('Printer');
  const [featuresEn, setFeaturesEn] = useState('');
  const [featuresAm, setFeaturesAm] = useState('');
  const [papers, setPapers] = useState('');
  const [finishes, setFinishes] = useState('');
  const [isPopular, setIsPopular] = useState(false);

  // File Upload states (drag and drop + click mapping)
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedArtwork, setUploadedArtwork] = useState<string>(''); // base64 URL representation
  const [uploadedFileName, setUploadedFileName] = useState<string>('');

  const adminIcons = [
    'Printer', 'BookOpen', 'Maximize', 'Package', 'PenTool', 'Layers', 
    'CreditCard', 'BadgeCheck', 'Flame', 'Sparkles'
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setUploadedFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setUploadedArtwork(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    } else {
      alert(lang === 'am' ? 'እባክዎ ትክክለኛ ምስል ፋይል ይምረጡ።' : 'Please select a valid image file.');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn) return;

    const newService: ServiceItem = {
      id: 'custom-' + Date.now(),
      title: titleEn,
      category,
      description: descEn || (lang === 'am' ? `${titleEn} ብጁ የህትመት አገልግሎት።` : `${titleEn} custom print service.`),
      iconName: selectedIcon,
      popular: isPopular,
      startingPrice: parseFloat(startingPrice) || 50,
      features: featuresEn ? featuresEn.split('\n').filter(Boolean) : (
        lang === 'am' 
          ? ['ከፍተኛ ጥራት ያለው የህትመት ምዝገባ', 'ብጁ የስቱዲዮ ዲዛይን ማሳመርያ']
          : ['High precision ink registration', 'Premium bespoke design artwork']
      ),
      options: {
        paperTypes: papers ? papers.split('\n').filter(Boolean) : ['Heavy Artboard 350gsm', 'Premium Silk Gloss'],
        finishes: finishes ? finishes.split('\n').filter(Boolean) : ['Satin Soft Lamination', 'Gloss Spot UV Details'],
        turnaroundTimes: ['Standard (3-4 days)', 'Express (Overnight)'],
        defaultSizes: ['Standard Custom sizing']
      },
      titleAm: titleAm || undefined,
      descAm: descAm || undefined,
      featuresAm: featuresAm ? featuresAm.split('\n').filter(Boolean) : undefined,
      artworkUrl: uploadedArtwork || undefined
    };

    if (onServicesChange) {
      onServicesChange([newService, ...services]);
    }

    // Reset Form Fields of Control Cabin
    setTitleEn('');
    setTitleAm('');
    setDescEn('');
    setDescAm('');
    setStartingPrice('50');
    setFeaturesEn('');
    setFeaturesAm('');
    setPapers('');
    setFinishes('');
    setIsPopular(false);
    setUploadedArtwork('');
    setUploadedFileName('');
    setIsAdminPanelOpen(false);
  };

  const handleDeleteService = (idToRemove: string) => {
    if (window.confirm(lang === 'am' ? 'ይህን አገልግሎት መሰረዝ እርግጠኛ ነዎት?' : 'Are you sure you want to delete this service card?')) {
      if (onServicesChange) {
        onServicesChange(services.filter(s => s.id !== idToRemove));
      }
    }
  };

  const handleResetDefaults = () => {
    if (window.confirm(lang === 'am' ? 'ሁሉንም የፋብሪካ ነባሪ አገልግሎቶች መመለስ እርግጠኛ ነዎት? የፈጠሩት አገልግሎት ሙሉ በሙሉ ይሰረዛል።' : 'Are you sure you want to restore default catalog items? Custom entries will be deleted.')) {
      if (onServicesChange) {
        onServicesChange(servicesData);
      }
    }
  };

  const filteredServices = services.filter(
    (service) => selectedCategory === 'all' || service.category === selectedCategory
  );

  return (
    <section id="services" className="py-24 bg-gray-50/50 dark:bg-zinc-900/20 border-y border-gray-100 dark:border-zinc-800 relative transition-colors duration-300">
      <div className="absolute inset-0 cmyk-pattern pointer-events-none opacity-2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-cyan-500 uppercase">
            {t.servicesSubtitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-zinc-50 tracking-tight">
            {t.servicesTitle}
          </h2>
          <p className="text-gray-600 dark:text-zinc-350 text-base">
            {t.servicesParagraph}
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" id="services-category-tabs">
          {categories.map((cat) => (
            <button
               key={cat.id}
               id={`cat-tab-${cat.id}`}
               onClick={() => setSelectedCategory(cat.id as any)}
               className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                 selectedCategory === cat.id
                   ? 'bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-sm'
                   : 'bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-100 hover:border-gray-300 dark:hover:border-zinc-650'
               }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Admin Desk Access Trigger */}
        <div className="flex items-center justify-center mb-12 -mt-4">
          <button
            id="toggle-admin-panel"
            onClick={() => setIsAdminPanelOpen(!isAdminPanelOpen)}
            className={`shadow-xs py-2 px-5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 border cursor-pointer ${
              isAdminPanelOpen
                ? 'bg-magenta-100 border-magenta-200 text-magenta-700 hover:bg-magenta-200'
                : 'bg-gray-900 border-gray-800 text-cyan-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <Icons.Sliders className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
            <span className="font-bold">
              {isAdminPanelOpen 
                ? (lang === 'am' ? 'የአስተዳዳሪ ክፍልን ዝጋ' : 'Close Admin Cabin')
                : (lang === 'am' ? 'የአስተዳዳሪ ክፍል (ልዩ አገልግሎት መጫኛ)' : 'Access Studio Admin Suite')}
            </span>
          </button>
        </div>

        {/* Collapsible Admin Office Cabin Panel */}
        <AnimatePresence>
          {isAdminPanelOpen && (
            <motion.div
              id="admin-cabin-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mb-16 overflow-hidden bg-gray-900 rounded-3xl border border-gray-700 shadow-2xl p-6 sm:p-8 text-white relative text-left"
            >
              <div className="absolute top-4 right-4 text-[9px] font-mono uppercase bg-red-550/20 border border-red-500/40 text-red-400 px-3 py-1 rounded-full">
                {lang === 'am' ? 'ባለስልጣን ሁኔታ' : 'Authorized Admin Console'}
              </div>

              <h3 className="text-xl font-bold font-sans text-white mb-6 border-b border-gray-800 pb-3 flex items-center space-x-2">
                <Icons.Layers className="w-5 h-5 text-cyan-400" />
                <span>
                  {lang === 'am' ? 'የስቱዲዮ ማሻሻያ እና አዳዲስ አገልግሎቶች መጫኛ' : 'Sola Studio Service Management Panel'}
                </span>
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Form to insert item */}
                <form onSubmit={handleAddService} className="lg:col-span-8 space-y-6 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        Service Title (English) *
                      </label>
                      <input
                        type="text"
                        required
                        value={titleEn}
                        onChange={(e) => setTitleEn(e.target.value)}
                        placeholder="e.g. Silk Soft Matte Hardcovers"
                        className="w-full bg-gray-950 border border-gray-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        የአገልግሎቱ ርዕስ (አማርኛ)
                      </label>
                      <input
                        type="text"
                        value={titleAm}
                        onChange={(e) => setTitleAm(e.target.value)}
                        placeholder="ለምሳሌ፡ የሐር ማት ውብ ሽፋን መጽሐፍት"
                        className="w-full bg-gray-950 border border-gray-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        Category *
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as any)}
                        className="w-full bg-gray-950 border border-gray-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      >
                        <option value="print">Print (ሕትመት)</option>
                        <option value="packaging">Packaging (ማሸጊያ)</option>
                        <option value="advertising">Advertising (ማስታወቂያ)</option>
                        <option value="design">Design (ዲዛይን)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        Starting Price (USD) *
                      </label>
                      <input
                        type="number"
                        min="1"
                        required
                        value={startingPrice}
                        onChange={(e) => setStartingPrice(e.target.value)}
                        className="w-full bg-gray-950 border border-gray-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        Popularity Seal
                      </label>
                      <div className="flex items-center h-10">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isPopular}
                            onChange={(e) => setIsPopular(e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-850 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-cyan-500 peer-checked:to-magenta-500"></div>
                          <span className="ml-3 text-xs text-gray-400">{lang === 'am' ? 'ነባር ተፈላጊ' : 'Highlight popular'}</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        English Description
                      </label>
                      <textarea
                        value={descEn}
                        onChange={(e) => setDescEn(e.target.value)}
                        rows={2}
                        placeholder="Describe services details..."
                        className="w-full bg-gray-950 border border-gray-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        የአገልግሎቱ ዝርዝር መግለጫ (አማርኛ)
                      </label>
                      <textarea
                        value={descAm}
                        onChange={(e) => setDescAm(e.target.value)}
                        rows={2}
                        placeholder="ማብራሪያ በአማርኛ ይጻፉ..."
                        className="w-full bg-gray-950 border border-gray-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  {/* Drag and Drop Image Uploader */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-400 mb-2 font-bold">
                      {lang === 'am' ? 'የናሙና ዲዛይን/ፎቶ መጫኛ (Prototype Image File)' : 'Attach Prototype Artwork/Image (Drag-and-Drop or Select)'}
                    </label>
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`relative border-2 border-dashed rounded-2xl p-6 transition-all text-center cursor-pointer flex flex-col items-center justify-center min-h-[140px] ${
                        dragActive 
                          ? 'border-cyan-400 bg-cyan-950/20' 
                          : uploadedArtwork 
                          ? 'border-emerald-500 bg-emerald-950/10' 
                          : 'border-gray-800 bg-gray-950 hover:bg-gray-950/80 hover:border-gray-700'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />

                      {uploadedArtwork ? (
                        <div className="flex flex-col items-center space-y-2">
                          <div className="w-20 h-14 rounded-lg border border-emerald-500/30 overflow-hidden relative shadow bg-gray-900">
                            <img src={uploadedArtwork} alt="Attached thumbnail preview" className="object-cover w-full h-full" referrerPolicy="no-referrer" />
                          </div>
                          <span className="text-emerald-400 text-xs font-bold font-mono">
                            ✓ {uploadedFileName || 'Image attached!'}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setUploadedArtwork('');
                              setUploadedFileName('');
                            }}
                            className="text-[9px] uppercase font-mono text-magenta-400 hover:text-white underline mt-1 cursor-pointer"
                          >
                            {lang === 'am' ? 'ምስል ሰርዝ' : 'Remove Image'}
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center space-y-2">
                          <Icons.Upload className={`w-8 h-8 ${dragActive ? 'text-cyan-400 animate-bounce' : 'text-gray-500'}`} />
                          <p className="text-xs text-gray-300 font-medium">
                            {lang === 'am' 
                              ? 'ምስሉን እዚህ ይጎትቱት ወይም ለመምረጥ እዚህ ይጫኑ' 
                              : 'Drag-and-drop your sample image here, or click to browse'}
                          </p>
                          <span className="text-[10px] font-mono text-gray-500 uppercase">
                            Supports PNG, JPG, WEBP, SVG up to 5MB
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Icon Selector Grid */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-400 mb-2 font-bold">
                      {lang === 'am' ? 'የአገልግሎት ምልክት ምረጥ (Select Card Icon Badge)' : 'Select Service Icon Badge'}
                    </label>
                    <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                      {adminIcons.map((icName) => {
                        const ItemIconComp = (Icons as any)[icName] || Icons.Printer;
                        const isChosen = selectedIcon === icName;
                        return (
                          <button
                            type="button"
                            key={icName}
                            onClick={() => setSelectedIcon(icName)}
                            className={`p-3 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${
                              isChosen
                                ? 'bg-cyan-500 border-cyan-400 text-white shadow'
                                : 'bg-gray-950 border-gray-850 text-gray-400 hover:text-white hover:bg-gray-900'
                            }`}
                          >
                            <ItemIconComp className="w-5 h-5 pointer-events-none" />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        Key Features Checklist (English, Newline split)
                      </label>
                      <textarea
                        value={featuresEn}
                        onChange={(e) => setFeaturesEn(e.target.value)}
                        rows={2}
                        placeholder="e.g.&#10;Premium silk-board 400gsm&#10;Double sided foil deboss"
                        className="w-full bg-gray-950 border border-gray-850 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        የአገልግሎት ዋና መገለጫዎች (አማርኛ፣ በየመስመሩ)
                      </label>
                      <textarea
                        value={featuresAm}
                        onChange={(e) => setFeaturesAm(e.target.value)}
                        rows={2}
                        placeholder="ለምሳሌ፡&#10;ጠንካራ ወረቀት 400gsm&#10;ለሁለት ወገን የፎይል ማሸጊያ"
                        className="w-full bg-gray-950 border border-gray-850 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        Paper Types Options (Comma/Newline Split)
                      </label>
                      <textarea
                        value={papers}
                        onChange={(e) => setPapers(e.target.value)}
                        rows={1}
                        placeholder="e.g. 400gsm Pearl Sheet, 300gsm Cotton Kraft"
                        className="w-full bg-gray-950 border border-gray-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1 font-bold">
                        Finishing Options (Comma/Newline Split)
                      </label>
                      <textarea
                        value={finishes}
                        onChange={(e) => setFinishes(e.target.value)}
                        rows={1}
                        placeholder="e.g. Spot UV varnish, Hot Gold stamping"
                        className="w-full bg-gray-950 border border-gray-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-cyan-400 via-magenta-500 to-yellow-400 hover:opacity-95 text-white py-3.5 rounded-xl text-xs font-bold tracking-widest uppercase shadow transition-all duration-300 cursor-pointer"
                    >
                      {lang === 'am' ? 'አገልግሎቱን መዝግብ እና አትም' : 'Publish and Broadcast Service'}
                    </button>
                  </div>
                </form>

                {/* Right side current catalog list */}
                <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-gray-800 pt-8 lg:pt-0 lg:pl-8 text-left">
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-850">
                    <span className="text-[11px] font-mono uppercase text-gray-400 tracking-wider font-extrabold flex items-center">
                      <Icons.Layers className="w-3.5 h-3.5 mr-1" />
                      {lang === 'am' ? 'አሁን ያሉ አገልግሎቶች' : 'Active Catalog'} ({services.length})
                    </span>
                    <button
                      type="button"
                      onClick={handleResetDefaults}
                      className="text-[9px] uppercase font-mono bg-gray-950 border border-gray-850 text-yellow-500 hover:text-yellow-400 px-2.5 py-1 rounded cursor-pointer"
                    >
                      {lang === 'am' ? 'ነባሪ መልስ' : 'Reboot Defaults'}
                    </button>
                  </div>

                  <div className="max-h-[500px] overflow-y-auto space-y-2 pr-1" id="admin-catalog-list">
                    {services.map((s) => {
                      const isCustom = s.id.startsWith('custom-');
                      return (
                        <div
                          key={s.id}
                          className="p-3 rounded-xl bg-gray-950 border border-gray-850 flex items-center justify-between"
                        >
                          <div className="flex items-center space-x-2 truncate">
                            <span className="p-1.5 bg-gray-900 rounded border border-gray-800 text-gray-400 shrink-0">
                              <Icons.Printer className="w-3.5 h-3.5 text-cyan-400" />
                            </span>
                            <div className="truncate text-left text-xs">
                              <span className="block font-semibold text-white truncate text-xs">
                                {s.id.startsWith('custom-') 
                                  ? (lang === 'am' && s.titleAm ? s.titleAm : s.title) 
                                  : (localServiceTexts[s.id]?.title || s.title)}
                              </span>
                              <span className="block text-[9px] font-mono text-gray-500 uppercase">
                                {s.category} • {formatPrice(s.startingPrice, lang)}
                              </span>
                            </div>
                          </div>
                          {isCustom && (
                            <button
                              type="button"
                              onClick={() => handleDeleteService(s.id)}
                              className="text-magenta-400 hover:text-red-500 p-1 rounded hover:bg-gray-900 shrink-0 cursor-pointer"
                              title="Delete service"
                            >
                              <Icons.Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Services Grid */}
        <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => {
            // Dynamic Lucide helper
            const IconComponent = (Icons as any)[service.iconName] || Icons.Printer;
            const localized = localServiceTexts[service.id] || {
              title: lang === 'am' && (service as any).titleAm ? (service as any).titleAm : service.title,
              desc: lang === 'am' && (service as any).descAm ? (service as any).descAm : service.description,
              categoryLabel: service.category === 'print' ? t.catPrint : service.category === 'packaging' ? t.catPackaging : service.category === 'advertising' ? t.catAdvertising : t.catDesign,
              features: lang === 'am' && (service as any).featuresAm ? (service as any).featuresAm : service.features,
              speed: lang === 'am' ? 'መደበኛ (ከ3-4 ቀናት)' : 'Standard (3-4 days)',
              option: service.options.defaultSizes?.[0] ? service.options.defaultSizes[0].split(' ')[0] : 'Sizing'
            };

            const isCustom = service.id.startsWith('custom-');

            return (
              <motion.div
                key={service.id}
                id={`service-card-${service.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300 p-6 sm:p-8 flex flex-col h-full relative"
              >
                {service.popular && (
                  <span className="absolute -top-3.5 right-6 bg-gradient-to-r from-cyan-400 to-magenta-500 text-white text-[9px] font-bold font-mono uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm z-10">
                    {t.serviceMostRequested}
                  </span>
                )}

                {isCustom && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteService(service.id);
                    }}
                    className="absolute -top-3.5 left-6 bg-red-500 hover:bg-red-600 text-white text-[9px] font-bold font-mono uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm flex items-center space-x-1 cursor-pointer z-10"
                    title="Delete service card"
                  >
                    <Icons.Trash2 className="w-3 h-3 text-white" />
                    <span>{lang === 'am' ? 'ሰርዝ' : 'Delete'}</span>
                  </button>
                )}

                {/* Header Info */}
                <div className="flex items-start space-x-4 mb-6">
                  <div className="p-3 bg-gray-50 dark:bg-zinc-800 rounded-xl text-gray-800 dark:text-zinc-200">
                    <IconComponent className="w-6 h-6 text-gray-700 dark:text-zinc-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-zinc-50 leading-snug">
                      {localized.title}
                    </h3>
                    <span className="text-[10px] font-mono tracking-wider text-gray-400 dark:text-zinc-500 uppercase">
                      {t.serviceCategoryLabel}: {localized.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Uploaded sample artwork preview */}
                {service.artworkUrl && (
                  <div className="mb-5 rounded-2xl overflow-hidden aspect-[16/10] w-full border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-800 relative group shrink-0">
                    <img 
                      src={service.artworkUrl} 
                      alt={localized.title} 
                      className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-gray-900/85 backdrop-blur-xs text-cyan-400 px-2.5 py-1 rounded text-[9px] uppercase font-mono tracking-widest font-black">
                      {lang === 'am' ? 'ናሙና ምስል' : 'Prototype Attached'}
                    </div>
                  </div>
                )}

                {/* Description */}
                <p className="text-gray-600 dark:text-zinc-350 text-sm leading-relaxed mb-6 flex-grow animate-pulse-none">
                  {localized.desc}
                </p>

                {/* Features list */}
                <div className="border-t border-gray-50 dark:border-zinc-800/80 pt-5 mb-6">
                  <span className="block text-[10px] font-mono font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest mb-3">
                    {t.serviceSpecsIncluded}
                  </span>
                  <ul className="space-y-2">
                    {localized.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2 text-xs text-gray-650 dark:text-zinc-350">
                        <Icons.Check className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Turnaround speed banner */}
                <div className="bg-gray-50 dark:bg-zinc-800/50 rounded-xl p-3.5 mb-6 flex items-center justify-between text-xs font-mono text-gray-505 dark:text-zinc-400">
                  <span className="flex items-center">
                    <Icons.Clock className="w-3.5 h-3.5 mr-1 text-magenta-500" />
                    Speed: {localized.speed}
                  </span>
                  <span className="font-bold text-gray-800 dark:text-zinc-200 text-[10px]">
                    Opt: {localized.option}
                  </span>
                </div>

                {/* Pricing & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-zinc-800">
                  <div>
                    <span className="block text-[10px] font-mono text-gray-400 dark:text-zinc-505 uppercase">{t.serviceStartingPrice}</span>
                    <span className="text-lg font-black text-gray-900 dark:text-zinc-50 font-mono">
                      {formatPrice(service.startingPrice, lang)}
                    </span>
                  </div>

                  <button
                    id={`service-cta-${service.id}`}
                    onClick={() => onSelectServiceForQuote(service.id)}
                    className="flex items-center text-xs font-bold text-white dark:text-zinc-950 bg-gray-900 dark:bg-zinc-100 hover:bg-gray-800 dark:hover:bg-white px-4 py-2.5 rounded-full shadow-sm hover:shadow transition-all group cursor-pointer"
                  >
                    <span>{t.serviceConfigureCta}</span>
                    <Icons.ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Quality Banner bottom */}
        <div className="mt-16 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-6 sm:p-8 rounded-3xl shadow-sm text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4 text-left">
            <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-2xl text-yellow-500 shrink-0 hidden sm:block">
              <Icons.ShieldAlert className="w-6 h-6 animate-pulse-none" />
            </div>
            <div>
              <h4 className="text-base font-bold text-gray-900 dark:text-zinc-100">{t.servicesBespokeTitle}</h4>
              <p className="text-xs text-gray-500 dark:text-zinc-400 mt-1 max-w-xl">
                {t.servicesBespokeDesc}
              </p>
            </div>
          </div>
          <button
            onClick={() => onSelectServiceForQuote('custom')}
            className="whitespace-nowrap px-6 py-3 rounded-xl bg-gray-50 dark:bg-zinc-800 hover:bg-gray-100 dark:hover:bg-zinc-700 font-bold text-xs text-gray-850 dark:text-zinc-200 transition-colors border border-gray-200 dark:border-zinc-700"
          >
            {t.servicesBespokeBtn}
          </button>
        </div>

      </div>
    </section>
  );
}
