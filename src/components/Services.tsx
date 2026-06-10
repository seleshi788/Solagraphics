import { useState } from 'react';
import { servicesData } from '../data';
import { ServiceItem } from '../types';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';
import { Language, TranslationSchema } from '../translations';

interface ServicesProps {
  onSelectServiceForQuote: (serviceId: string) => void;
  lang: Language;
  t: TranslationSchema;
}

export default function Services({ onSelectServiceForQuote, lang, t }: ServicesProps) {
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

  const filteredServices = servicesData.filter(
    (service) => selectedCategory === 'all' || service.category === selectedCategory
  );

  return (
    <section id="services" className="py-24 bg-gray-50/50 border-y border-gray-100 relative">
      <div className="absolute inset-0 cmyk-pattern pointer-events-none opacity-2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-cyan-500 uppercase">
            {t.servicesSubtitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            {t.servicesTitle}
          </h2>
          <p className="text-gray-600 text-base">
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
                  ? 'bg-gray-900 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div id="services-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => {
            // Dynamic Lucide helper
            const IconComponent = (Icons as any)[service.iconName] || Icons.Printer;
            const localized = localServiceTexts[service.id] || {
              title: service.title,
              desc: service.description,
              categoryLabel: service.category,
              features: service.features,
              speed: service.options.turnaroundTimes[0],
              option: service.options.defaultSizes[0].split(' ')[0]
            };

            return (
              <motion.div
                key={service.id}
                id={`service-card-${service.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-6 sm:p-8 flex flex-col h-full relative"
              >
                {service.popular && (
                  <span className="absolute -top-3.5 right-6 bg-gradient-to-r from-cyan-400 to-magenta-500 text-white text-[9px] font-bold font-mono uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
                    {t.serviceMostRequested}
                  </span>
                )}

                {/* Header Info */}
                <div className="flex items-start space-x-4 mb-6">
                  <div className="p-3 bg-gray-50 rounded-xl text-gray-800">
                    <IconComponent className="w-6 h-6 text-gray-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 leading-snug">
                      {localized.title}
                    </h3>
                    <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase">
                      {t.serviceCategoryLabel}: {localized.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                  {localized.desc}
                </p>

                {/* Features list */}
                <div className="border-t border-gray-50 pt-5 mb-6">
                  <span className="block text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest mb-3">
                    {t.serviceSpecsIncluded}
                  </span>
                  <ul className="space-y-2">
                    {localized.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2 text-xs text-gray-600">
                        <Icons.Check className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Turnaround speed banner */}
                <div className="bg-gray-50 rounded-xl p-3.5 mb-6 flex items-center justify-between text-xs font-mono text-gray-500">
                  <span className="flex items-center">
                    <Icons.Clock className="w-3.5 h-3.5 mr-1 text-magenta-500" />
                    Speed: {localized.speed}
                  </span>
                  <span className="font-bold text-gray-800 text-[10px]">
                    Opt: {localized.option}
                  </span>
                </div>

                {/* Pricing & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="block text-[10px] font-mono text-gray-400 uppercase">{t.serviceStartingPrice}</span>
                    <span className="text-lg font-black text-gray-900 font-mono">
                      ${service.startingPrice.toFixed(2)}
                    </span>
                  </div>

                  <button
                    id={`service-cta-${service.id}`}
                    onClick={() => onSelectServiceForQuote(service.id)}
                    className="flex items-center text-xs font-bold text-white bg-gray-900 hover:bg-gray-800 px-4 py-2.5 rounded-full shadow-sm hover:shadow transition-all group cursor-pointer"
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
        <div className="mt-16 bg-white border border-gray-100 p-6 sm:p-8 rounded-3xl shadow-sm text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4 text-left">
            <div className="p-3 bg-yellow-50 rounded-2xl text-yellow-500 shrink-0 hidden sm:block">
              <Icons.ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-gray-900">{t.servicesBespokeTitle}</h4>
              <p className="text-xs text-gray-500 mt-1 max-w-xl">
                {t.servicesBespokeDesc}
              </p>
            </div>
          </div>
          <button
            onClick={() => onSelectServiceForQuote('custom')}
            className="whitespace-nowrap px-6 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 font-bold text-xs text-gray-800 transition-colors border border-gray-200"
          >
            {t.servicesBespokeBtn}
          </button>
        </div>

      </div>
    </section>
  );
}
