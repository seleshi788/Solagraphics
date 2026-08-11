import { useState, useEffect, FormEvent } from 'react';
import { servicesData } from '../data';
import { ServiceItem, QuoteRequest } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Sliders,
  Contact,
  CheckCircle,
  Calculator,
  Loader2,
  Package,
  Calendar,
  Layers,
  ArrowRight,
  ArrowLeft,
  Copy,
  Check,
  AlertCircle
} from 'lucide-react';

import { Language, TranslationSchema, formatPrice } from '../translations';

export const getLocalizedServiceTitle = (id: string, defaultTitle: string, lang: Language) => {
  if (lang !== 'am') return defaultTitle;
  switch (id) {
    case 'business-cards': return 'ፊደል-ቀረጽ የላቀ ቢዝነስ ካርዶች (Business Cards)';
    case 'brochures-catalogs': return 'ባለቀለም ብሮሹሮች እና መፅሄቶች (Brochures & Catalogs)';
    case 'large-format': return 'ባለከፍተኛ ጥራት የቤት ውጭ ባነሮች (Large Banners)';
    case 'packaging-boxes': return 'የምርት ማሸጊያ ሳጥኖች (Custom Packaging)';
    case 'branding-design': return 'የፈጠራ ብራንድ እና አርማ ዲዛይን (Branding & Design)';
    case 'signage-decals': return 'የመደብር ምልክቶችና የሚለጠፉ ተለጣፊዎች (Signage & Decals)';
    default: return defaultTitle;
  }
};

export const getLocalizedCategoryTitle = (cat: string, lang: Language) => {
  if (lang !== 'am') return cat;
  switch (cat) {
    case 'print': return 'የህትመት ክፍለ-ጊዜ';
    case 'packaging': return 'የማሸጊያ ስራ';
    case 'advertising': return 'ማስታወቂያ/ባነር';
    case 'design': return 'ዲዛይን/ስቱዲዮ';
    default: return cat;
  }
};

export const getLocalizedDescription = (id: string, defaultDesc: string, lang: Language) => {
  if (lang !== 'am') return defaultDesc;
  switch (id) {
    case 'business-cards': return 'ከተለየ የተዋቡ ወረቀቶች፣ የሐር ንክኪ ግልጽ ሽፋን፣ የወርቅ ቅብ፣ እና ከመደብ ጎልተው የሚወጡ የዲዛይን ቅፆች ጋር የሚቀርቡ ካርዶች።';
    case 'brochures-catalogs': return 'በትክክለኛ ቀለም ጥራት የተሰሩ ማስታወቂያዎች፣ ብሮሹሮች፣ እጥፍ ወረቀቶች እና መጽሄቶች።';
    case 'large-format': return 'የመደብር ፊት ሰሌዳዎች፣ ባነሮች፣ የማይበገሩ ከቤት ውጪ የሚሰቀሉ ድንቅ ጥቅሎች።';
    case 'packaging-boxes': return 'የምርት መሸፈኛ ወረቀት፣ የመላኪያ ሳጥኖች፣ እና ከተፈጥሮ ጋር ተስማሚ ከሆኑ ወረቀቶች የሚዘጋጁ ማሸጊያዎች ሳጥን።';
    case 'branding-design': return 'ጽኑ ቬክተር አርማዎች፣ የህትመት ገፅ አዘገጃጀት እና የካርቶን ዲዛይኖችን ከዋና ባለሙያዎቻችን ጋር ይስሩ።';
    case 'signage-decals': return 'ጠንካራ ተጣባቂ ቪኒል ተለጣፊዎች፣ የመስታወት ብዥታ መጋረጃዎች እና የባነር ምልክቶች በጥራት ይሰራሉ።';
    default: return defaultDesc;
  }
};

export const getLocalizedSize = (id: string, sz: string, lang: Language) => {
  if (lang !== 'am') return sz;
  if (sz.includes('UK/EU Standard')) return '85x55ሚ.ሜ (የአውሮፓ ስታንዳርድ)';
  if (sz.includes('US Standard')) return '3.5x2 ኢንች (የአሜሪካ ስታንዳርድ)';
  if (sz.includes('Square')) return '55x55ሚ.ሜ (ካሬ)';
  if (sz.includes('A4 Portrait')) return 'A4 የቁም የህትመት መጠን';
  if (sz.includes('A5 Landscape')) return 'A5 የጋደም የህትመት መጠን';
  if (sz.includes('DL 3-Fold Brochure')) return 'DL ባለ3 ማጠፊያ ብሮሹር';
  if (sz.includes('Letter Size US')) return 'የደብዳቤ መጠን (Letter Size US)';
  if (sz.includes('1m x 2m Rollup')) return '1ሜ x 2ሜ ሮል አፕ ሰሌዳ';
  if (sz.includes('2m x 1m Heavy')) return '2ሜ x 1ሜ ከባድ ባነር';
  if (sz.includes('4m x 2m Mesh')) return '4ሜ x 2ሜ ተንጠልጣይ ባነር';
  if (sz.includes('Custom size request')) return 'የተለየ መጠን ጥያቄ';
  if (sz.includes('Small cosmetics box')) return 'ትንሽ የቁሳቁስ ሳጥን (10x10x5ሴ.ሜ)';
  if (sz.includes('Standard Shipping Box')) return 'መደበኛ የመላኪያ ሳጥን (25x20x10ሴ.ሜ)';
  if (sz.includes('Sleeve Wrapper')) return 'የማሸጊያ ወረቀት ጥቅል';
  if (sz.includes('Custom Brand Pack')) return 'ልዩ የብራንድ ማሸጊያ ጥቅል';
  if (sz.includes('Single Flyer Redesign')) return 'አንድ በራሪ ወረቀት ዲዛይን';
  if (sz.includes('Complete Logo Creation')) return 'ሙሉ የአርማ ዲዛይን ስብስብ';
  if (sz.includes('Sheet of 50 stickers')) return 'ባለ 50 ተለጣፊዎች ወረቀት (5x5ሴ.ሜ)';
  if (sz.includes('Store window lettering')) return 'የሱቅ መስታወት ጽሁፍ (1.5ሜ)';
  if (sz.includes('Custom floor decal')) return 'የወለል ተለጣፊ (1ሜ)';
  return sz;
};

export const getLocalizedPaper = (pt: string, lang: Language) => {
  if (lang !== 'am') return pt;
  if (pt.includes('Premium Silk')) return '450gsm የላቀ ሲልክ (Premium Silk)';
  if (pt.includes('Cotton Letterpress')) return '700gsm የጥጥ ሌተርፕረስ (Cotton)';
  if (pt.includes('Kraft Recycled')) return '350gsm ሪሳይክል ባለካኪ (Kraft Recycled)';
  if (pt.includes('Velvet Touch')) return '600gsm ለስላሳ ቬልቬት (Velvet)';
  if (pt.includes('170gsm Silk')) return '170gsm ሲልክ ውስጠኛ + 300gsm ሽፋን';
  if (pt.includes('135gsm Glossy')) return '135gsm አንጸባራቂ ፍላየር ወረቀት';
  if (pt.includes('250gsm Silk')) return '250gsm ሲልክ ጽኑ ወረቀት';
  if (pt.includes('510gsm Premium PVC')) return '510gsm የላቀ ፒቪሲ ባነር (PVC)';
  if (pt.includes('340gsm Mesh')) return '340gsm የዝገት መቋቋም ማሰሪያ (Mesh)';
  if (pt.includes('5mm PVC Rigid Foam')) return '5ሚ.ሜ ፒቪሲ ፎም ሰሌዳ (Rigid Foam)';
  if (pt.includes('3mm Dibond Aluminum')) return '3ሚ.ሜ የአሉሚኒየም ሰሌዳ (Dibond)';
  if (pt.includes('400gsm Heavy SBS')) return '400gsm ከባድ ካርቶን (FBB/SBS Board)';
  if (pt.includes('Recycled E-Flute Corrugated')) return 'ጠንካራ ባለማእዘን ካርቶን ሳጥን (Corrugated)';
  if (pt.includes('300gsm Kraft Eco-Cardboard')) return '300gsm ካኪ ካርቶን ወረቀት';
  if (pt.includes('Guidelines Booklet')) return 'ሙሉ የብራንድ ፍፁም መመሪያ መጽሃፍ';
  if (pt.includes('Digital Vector Asset')) return 'የዲጂታል ቬክተር ፋይሎች ርክክብ';
  if (pt.includes('Interactive PDF')) return 'ኢንተርአክቲቭ የፒዲኤፍ የሙከራ ፕሩፍ';
  if (pt.includes('White Gloss Poly')) return 'ነጭ አንጸባራቂ ቪኒል ተለጣፊ';
  if (pt.includes('Frosted Privacy Acrylic')) return 'ለግል ደህንነት ብዥታ መከላከያ ቪኒል';
  if (pt.includes('Transparent Mirror Window')) return 'ግልጽ የመስታወት ባነር ፊልም';
  return pt;
};

export const getLocalizedFinish = (fn: string, lang: Language) => {
  if (lang !== 'am') return fn;
  if (fn.includes('No Finish') || fn.includes('No Lamination')) return 'ያለ ተጨማሪ ሽፋን';
  if (fn.includes('Soft-touch Velvet')) return 'የላቀ የቬልቬት ሽፋን (Velvet Matte)';
  if (fn.includes('Spot UV Varnish')) return 'ስፖት ዩቪ አንጸባራቂ (Spot UV)';
  if (fn.includes('Hot Gold Foil')) return 'የወርቅ ቅብ ማህተም (Gold Foil)';
  if (fn.includes('Debossed Letterpress')) return 'የፊደል መውጫ ክምችት (Debossed)';
  if (fn.includes('Overall Gloss AQ')) return 'ሙሉ አንጸባራቂ ፈሳሽ ሽፋን (Gloss AQ)';
  if (fn.includes('Soft-touch Matte')) return 'ጥራት ያለው የውጪ ማት ሽፋን';
  if (fn.includes('Anti-Scratch Guard')) return 'ከመቧጨር መከላከያ ጥበቃ';
  if (fn.includes('Anti-Fiddle')) return 'ከእርጥበትና ንክኪ መከላከያ ማት';
  if (fn.includes('Uncoated Matte Eco')) return 'ያለ ሽፋን ማት እውቂያ (Eco Matte)';
  if (fn.includes('Water-resistant Silk')) return 'ውሃ የማይበላሽ የሐር ሽፋን';
  if (fn.includes('Gloss Acrylic Highlight')) return 'አንጸባራቂ አክሬሊክ ድምቀት';
  if (fn.includes('Not Applicable')) return 'ተፈጻሚ አይሆንም';
  if (fn.includes('Laminated Matt Shield')) return 'የተሸፈነ ማት መከላከያ ሺልድ';
  if (fn.includes('Laminated Gloss Glare')) return 'የተሸፈነ አንጸባራቂ ብርሃን መከላከያ';
  if (fn.includes('Unlaminated Eco Stickers')) return 'ያለ ሽፋን ኢኮ ተለጣፊዎች';
  return fn;
};

interface QuoteFormProps {
  lang: Language;
  t: TranslationSchema;
  preselectedServiceId: string | null;
  onQuoteSubmitted: (newQuote: QuoteRequest) => void;
  onClearPreselection: () => void;
  services?: ServiceItem[];
}

export default function QuoteForm({
  lang,
  t,
  preselectedServiceId,
  onQuoteSubmitted,
  onClearPreselection,
  services = servicesData
}: QuoteFormProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  
  // Specs form states
  const [productType, setProductType] = useState('');
  const [quantity, setQuantity] = useState(100);
  const [size, setSize] = useState('');
  const [paperType, setPaperType] = useState('');
  const [finish, setFinish] = useState('');
  const [urgent, setUrgent] = useState(false);
  
  // Personal inputs
  const [notes, setNotes] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');

  // Submit states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<QuoteRequest | null>(null);
  const [copiedTicket, setCopiedTicket] = useState(false);

  // Instant calculated estimator state
  const [estimatedPrice, setEstimatedPrice] = useState(0);

  // Sync service preselection from catalog clicks
  useEffect(() => {
    if (preselectedServiceId) {
      const match = services.find(s => s.id === preselectedServiceId);
      if (match) {
        setSelectedService(match);
        setProductType(match.title);
        // Pre-populate sensible defaults
        if (match.options.defaultSizes?.length) setSize(match.options.defaultSizes[0]);
        if (match.options.paperTypes?.length) setPaperType(match.options.paperTypes[0]);
        if (match.options.finishes?.length) setFinish(match.options.finishes[0]);
        
        // Pick smart standard quantity based on product type
        if (match.id === 'large-format') setQuantity(2);
        else if (match.id === 'packaging-boxes') setQuantity(250);
        else if (match.id === 'branding-design') setQuantity(1);
        else setQuantity(200);

        setStep(2); // Jump straight to configuration specs screen
      }
    }
  }, [preselectedServiceId]);

  // Pricing Engine logic
  useEffect(() => {
    if (!selectedService) {
      setEstimatedPrice(0);
      return;
    }

    let base = selectedService.startingPrice;
    let qty = quantity;

    // Apply incremental scaling based on item type
    if (selectedService.id === 'business-cards') {
      // Starting is 35 for 100. Let's make it 0.15 per additional card or similar
      base = 35.00 + (qty > 100 ? (qty - 100) * 0.12 : 0);
    } else if (selectedService.id === 'brochures-catalogs') {
      base = 120.00 + (qty > 50 ? (qty - 50) * 0.85 : 0);
    } else if (selectedService.id === 'large-format') {
      base = qty * 45.00; // Large format pays per item units
    } else if (selectedService.id === 'packaging-boxes') {
      base = 250.00 + (qty > 100 ? (qty - 100) * 0.95 : 0);
    } else if (selectedService.id === 'branding-design') {
      base = 95.00 * qty; // Graphic design is generally flat design fees or item counts
    } else if (selectedService.id === 'signage-decals') {
      base = 40.00 + (qty > 50 ? (qty - 50) * 0.25 : 0);
    }

    // Spec Multipliers
    // Premium paper upsells
    if (paperType && (paperType.includes('Cotton') || paperType.includes('SBS') || paperType.includes('Rigid'))) {
      base *= 1.35; // 35% upsell
    } else if (paperType && paperType.includes('Velvet')) {
      base *= 1.15; // 15% upsell
    }

    // Finishes upsells
    if (finish && finish.includes('Foil')) {
      base += 65.00; // Flat setup fee for foil plate stamping
    } else if (finish && (finish.includes('UV') || finish.includes('Velvet') || finish.includes('decal'))) {
      base *= 1.20; // 20% overlay hike
    }

    // Urgency surcharge
    if (urgent) {
      base *= 1.25; // 25% rush delivery charge
    }

    setEstimatedPrice(Math.round(base * 100) / 100);
  }, [selectedService, quantity, paperType, finish, urgent]);

  const handleSelectServiceDirect = (service: ServiceItem) => {
    setSelectedService(service);
    setProductType(service.title);
    setSize(service.options.defaultSizes[0] || 'Standard');
    setPaperType(service.options.paperTypes?.[0] || 'Standard Fiber');
    setFinish(service.options.finishes?.[0] || 'Regular Matte');
    
    if (service.id === 'large-format') setQuantity(2);
    else if (service.id === 'packaging-boxes') setQuantity(100);
    else if (service.id === 'branding-design') setQuantity(1);
    else setQuantity(200);

    setStep(2);
  };

  const handleBack = () => {
    if (step === 2 && preselectedServiceId) {
      // If we got pre-selected from catalog, back means clear preselection back to step 1
      onClearPreselection();
      setSelectedService(null);
      setStep(1);
    } else {
      setStep(prev => Math.max(1, prev - 1));
    }
  };

  const handleNext = () => {
    setStep(prev => Math.min(4, prev + 1));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail) {
      alert('Contact Name and Email are required.');
      return;
    }

    setIsSubmitting(true);

    // Simulate server side calculations delay
    setTimeout(() => {
      const ticketId = `SOL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const completedQuote: QuoteRequest = {
        id: ticketId,
        serviceId: selectedService?.id || 'custom',
        productType: productType,
        quantity: quantity,
        size: size,
        paperType: paperType,
        finish: finish,
        urgent: urgent,
        notes: notes,
        contactName: contactName,
        contactEmail: contactEmail,
        contactPhone: contactPhone,
        estimatedPrice: estimatedPrice,
        status: 'estimated', // Initially auto estimated by pricing engine
        createdAt: new Date().toISOString()
      };

      // Callback to save to localStorage / App state
      onQuoteSubmitted(completedQuote);
      
      setIsSubmitting(false);
      setSubmissionSuccess(completedQuote);
      setStep(4);
    }, 1500);
  };

  const copyTicketToClipboard = () => {
    if (!submissionSuccess) return;
    const details = `SOLA PRINTING QUOTE ESTIMATE TICKET
Ticket Reference: ${submissionSuccess.id}
Job Configuration: ${submissionSuccess.productType}
Quantity: ${submissionSuccess.quantity}
Size Dimensions: ${submissionSuccess.size}
Stock Selection: ${submissionSuccess.paperType || 'Standard'}
Coat/Finish: ${submissionSuccess.finish || 'None'}
Estimated Total: $${submissionSuccess.estimatedPrice.toFixed(2)}
Express Priority: ${submissionSuccess.urgent ? 'YES (Rush Production)' : 'Standard Delivery'}
Thank you for Sola Printing! We will contact you at ${submissionSuccess.contactEmail} to review your source files.`;

    navigator.clipboard.writeText(details).then(() => {
      setCopiedTicket(true);
      setTimeout(() => setCopiedTicket(false), 2000);
    });
  };

  const handleResetForm = () => {
    setStep(1);
    setSelectedService(null);
    setProductType('');
    setQuantity(100);
    setSize('');
    setPaperType('');
    setFinish('');
    setUrgent(false);
    setNotes('');
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setSubmissionSuccess(null);
    onClearPreselection();
  };

  return (
    <section id="quote" className="py-24 bg-white dark:bg-zinc-950 relative transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col space-y-4">
          <span className="text-xs font-bold font-mono tracking-widest text-cyan-500 uppercase">
            {t.quoteEngineSubtitle}
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-zinc-50 tracking-tight">
            {t.quoteEngineTitle}
          </h2>
          <p className="text-gray-500 dark:text-zinc-400 text-sm">
            {t.quoteEngineDesc}
          </p>
        </div>

        {/* Multistep Steps indicator */}
        {step < 4 && (
          <div className="flex items-center justify-center space-x-6 sm:space-x-12 mb-10 max-w-xl mx-auto text-xs font-semibold uppercase font-mono tracking-wider">
            <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-gray-900 dark:text-zinc-100' : 'text-gray-300 dark:text-zinc-700'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${step === 1 ? 'bg-cyan-500 text-white' : step > 1 ? 'bg-gray-900 text-white dark:bg-zinc-100 dark:text-zinc-950' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'}`}>
                1
              </div>
              <span className="hidden sm:inline">{t.stepProduct}</span>
            </div>
            <div className="h-[2px] w-8 sm:w-16 bg-gray-100 dark:bg-zinc-800" />
            
            <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-gray-900 dark:text-zinc-100' : 'text-gray-300 dark:text-zinc-700'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${step === 2 ? 'bg-cyan-500 text-white' : step > 2 ? 'bg-gray-900 text-white dark:bg-zinc-100 dark:text-zinc-950' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'}`}>
                2
              </div>
              <span className="hidden sm:inline">{t.stepSpecs}</span>
            </div>
            <div className="h-[2px] w-8 sm:w-16 bg-gray-100 dark:bg-zinc-800" />

            <div className={`flex items-center space-x-2 ${step >= 3 ? 'text-gray-900 dark:text-zinc-100' : 'text-gray-300 dark:text-zinc-700'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] ${step === 3 ? 'bg-cyan-500 text-white' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'}`}>
                3
              </div>
              <span className="hidden sm:inline">{t.stepContact}</span>
            </div>
          </div>
        )}

        {/* Main Box Area */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-xl rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          {/* Subtle decoration plates */}
          <div className="absolute top-0 left-0 w-2 h-20 bg-gradient-to-b from-cyan-400 to-transparent" />
          <div className="absolute top-0 right-0 w-2 h-20 bg-gradient-to-b from-magenta-500 to-transparent" />

          <AnimatePresence mode="wait">
            
            {/* STEP 1: SELECT PRODUCT CATEGORY */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-zinc-50 mb-1 flex items-center">
                    <Package className="w-5 h-5 mr-2 text-cyan-500" />
                    {t.stepSelectClassTitle}
                  </h3>
                  <p className="text-xs text-gray-400">
                    {t.stepSelectClassDesc}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      id={`select-service-btn-${service.id}`}
                      onClick={() => handleSelectServiceDirect(service)}
                      className="text-left p-5 rounded-2xl border border-gray-200 dark:border-zinc-800 hover:border-gray-900 dark:hover:border-zinc-400 hover:bg-gray-50/50 dark:hover:bg-zinc-800/30 transition-all flex flex-col justify-between group cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-gray-900 dark:text-zinc-100 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                            {getLocalizedServiceTitle(service.id, service.title, lang)}
                          </span>
                          <span className="text-[9px] font-mono tracking-wider bg-gray-50 dark:bg-zinc-800 border border-gray-100 dark:border-zinc-850 text-gray-400 dark:text-zinc-500 uppercase py-1 px-2 rounded-full">
                            {getLocalizedCategoryTitle(service.category, lang)}
                          </span>
                        </div>
                        <p className="text-gray-500 dark:text-zinc-400 text-xs line-clamp-2 leading-relaxed">
                          {getLocalizedDescription(service.id, service.description, lang)}
                        </p>
                      </div>
                      <span className="text-xs text-gray-400 dark:text-zinc-550 mt-4 block group-hover:translate-x-1 transition-transform font-mono">
                        {t.serviceConfigureCta} →
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: DETAILS SPECIFICATIONS */}
            {step === 2 && selectedService && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-4">
                  <div>
                    <span className="block text-[10px] font-mono uppercase text-gray-400 dark:text-zinc-500">{getLocalizedCategoryTitle(selectedService.category, lang)} {t.serviceCategoryLabel}</span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-zinc-50">
                      {t.stepConfigureTitle}: {getLocalizedServiceTitle(selectedService.id, selectedService.title, lang)}
                    </h3>
                  </div>
                  <button
                    onClick={handleBack}
                    className="text-xs font-semibold text-gray-400 dark:text-zinc-505 hover:text-gray-900 dark:hover:text-zinc-100 flex items-center"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                    {t.stepChangeServiceBtn}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
                  {/* Custom spec selectors (Left side) */}
                  <div className="md:col-span-7 space-y-6">
                    {/* Dimension Size */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-350">
                        {t.fieldCutSize}
                      </label>
                      <select
                        id="spec-size-select"
                        value={size}
                        onChange={(e) => setSize(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 focus:ring-2 focus:ring-cyan-500 focus:outline-none text-sm font-medium"
                      >
                        {selectedService.options.defaultSizes.map((sz, i) => (
                          <option key={i} value={sz} className="dark:bg-zinc-850 dark:text-zinc-100">{getLocalizedSize(selectedService.id, sz, lang)}</option>
                        ))}
                        <option value="Bespoke Custom Sizes" className="dark:bg-zinc-850 dark:text-zinc-100">{lang === 'am' ? 'የተለየ መጠን ፍላጎት (ከባለሙያ ጋር የሚገመገም)' : 'Bespoke Custom Size (Review needed)'}</option>
                      </select>
                    </div>

                    {/* Stock Material Weight */}
                    {selectedService.options.paperTypes && (
                      <div className="space-y-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-350">
                          {t.fieldPaperWeight}
                        </label>
                        <select
                          id="spec-paper-select"
                          value={paperType}
                          onChange={(e) => setPaperType(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 focus:ring-2 focus:ring-cyan-500 focus:outline-none text-sm font-medium"
                        >
                          {selectedService.options.paperTypes.map((pt, i) => (
                            <option key={i} value={pt} className="dark:bg-zinc-850 dark:text-zinc-100">{getLocalizedPaper(pt, lang)}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {/* Fine Coatings Lamination */}
                    {selectedService.options.finishes && (
                      <div className="space-y-2">
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-350">
                          {t.fieldOuterFinishes}
                        </label>
                        <select
                          id="spec-finish-select"
                          value={finish}
                          onChange={(e) => setFinish(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 focus:ring-2 focus:ring-cyan-500 focus:outline-none text-sm font-medium"
                        >
                          {selectedService.options.finishes.map((fn, i) => (
                            <option key={i} value={fn} className="dark:bg-zinc-850 dark:text-zinc-100">{getLocalizedFinish(fn, lang)}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {/* Quantity Selector Slider */}
                    <div className="space-y-3 bg-gray-50/50 dark:bg-zinc-800/10 p-4.5 rounded-2xl border border-gray-100 dark:border-zinc-800/50">
                      <div className="flex items-center justify-between text-xs font-bold tracking-wider uppercase text-gray-700 dark:text-zinc-350">
                        <span>{t.fieldVolumeTitle}</span>
                        <span className="font-mono text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/40 px-2.5 py-1 rounded-md text-sm font-black">
                          {quantity} {t.fieldVolumeUnits}
                        </span>
                      </div>
                      <input
                        type="range"
                        id="spec-qty-slider"
                        min={selectedService.id === 'large-format' ? 1 : selectedService.id === 'packaging-boxes' ? 50 : selectedService.id === 'branding-design' ? 1 : 50}
                        max={selectedService.id === 'large-format' ? 50 : selectedService.id === 'packaging-boxes' ? 5000 : selectedService.id === 'branding-design' ? 10 : 2500}
                        step={selectedService.id === 'large-format' ? 1 : selectedService.id === 'packaging-boxes' ? 50 : selectedService.id === 'branding-design' ? 1 : 50}
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                      />
                      <span className="block text-[10px] text-gray-400 dark:text-zinc-500 font-mono">
                        {t.fieldVolumeNote}
                      </span>
                    </div>

                    {/* Express Check */}
                    <label className="flex items-center space-x-3 cursor-pointer bg-magenta-50/20 dark:bg-magenta-950/10 px-4 py-3 rounded-xl border border-magenta-100/30 dark:border-magenta-900/10">
                      <input
                        type="checkbox"
                        id="spec-urgent-checkbox"
                        checked={urgent}
                        onChange={(e) => setUrgent(e.target.checked)}
                        className="w-4.5 h-4.5 rounded text-magenta-500 border-gray-300 dark:border-zinc-750 focus:ring-magenta-500"
                      />
                      <div>
                        <span className="block text-xs font-bold text-gray-900 dark:text-zinc-50 uppercase tracking-wide">
                          {t.fieldRushTitle}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-zinc-500 block -mt-0.5">
                          {t.fieldRushDesc}
                        </span>
                      </div>
                    </label>
                  </div>

                  {/* Estimation Card Breakdown panel (Right side) */}
                  <div className="md:col-span-5 bg-gray-900 dark:bg-black text-white rounded-2xl p-6 flex flex-col justify-between shadow-inner relative">
                    {/* CMYK micro lines */}
                    <div className="absolute top-0 inset-x-0 h-1 flex">
                      <div className="w-1/4 h-full bg-cyan-400" />
                      <div className="w-1/4 h-full bg-magenta-500" />
                      <div className="w-1/4 h-full bg-yellow-400" />
                      <div className="w-1/4 h-full bg-black/50" />
                    </div>

                    <div className="space-y-4">
                      <div>
                        <span className="text-[9px] font-mono uppercase tracking-wider text-gray-400">{t.costEstimatorLabel}</span>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">{t.invoiceTitle}</h4>
                      </div>

                      {/* Detail lines list */}
                      <div className="border-t border-gray-800 pt-4 space-y-2.5 font-mono text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-400">{t.invoiceJobArchetype}:</span>
                          <span className="text-gray-200 max-w-[140px] truncate text-right">{getLocalizedServiceTitle(selectedService.id, selectedService.title, lang)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">{t.invoiceTotalVolume}:</span>
                          <span className="text-gray-200">{quantity} {t.fieldVolumeUnits}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">{t.invoiceFinishing}:</span>
                          <span className="text-gray-200 truncate max-w-[140px] text-right">{getLocalizedFinish(finish || 'Standard Matte', lang)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">{t.invoiceRushDispatch}:</span>
                          <span className={`${urgent ? 'text-magenta-400 font-bold' : 'text-gray-400'}`}>{urgent ? (lang === 'am' ? 'ባለቀለም ፈጣን' : 'RUSH SURCHARGE') : (lang === 'am' ? 'መደበኛ' : 'STANDARD')}</span>
                        </div>
                        <div className="flex justify-between pt-3 border-t border-gray-800 text-sm font-bold text-white">
                          <span>{t.invoiceApproxTotal}:</span>
                          <span>{formatPrice(estimatedPrice, lang)}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      id="quote-step2-next-btn"
                      className="w-full mt-6 bg-white text-gray-900 hover:bg-gray-100 font-bold text-xs py-3.5 rounded-xl uppercase tracking-wider transition-colors cursor-pointer text-center"
                    >
                      {t.invoiceConfigureDeliveryBtn}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: CONTACT FORM */}
            {step === 3 && selectedService && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-4">
                    <div>
                      <span className="block text-[10px] font-mono uppercase text-gray-400 dark:text-zinc-500">{lang === 'am' ? 'የመጨረሻው ደረጃ' : 'Final Step'}</span>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-zinc-50">
                        {t.contactStepTitle}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={handleBack}
                      className="text-xs font-semibold text-gray-400 dark:text-zinc-505 hover:text-gray-900 dark:hover:text-zinc-100 flex items-center"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                      {t.contactCheckSpecsBtn}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Contact Name */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-350">
                        {t.fieldContactName}
                      </label>
                      <input
                        type="text"
                        required
                        id="contact-name-input"
                        placeholder="John Doe"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 focus:ring-2 focus:ring-cyan-500 focus:outline-none text-sm"
                      />
                    </div>

                    {/* Contact Email */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-350">
                        {t.fieldContactEmail}
                      </label>
                      <input
                        type="email"
                        required
                        id="contact-email-input"
                        placeholder="johndoe@company.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 focus:ring-2 focus:ring-cyan-500 focus:outline-none text-sm"
                      />
                    </div>
                  </div>

                  {/* Contact Phone */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-350">
                      {t.fieldContactPhone}
                    </label>
                    <input
                      type="tel"
                      id="contact-phone-input"
                      placeholder="+1 (555) 0192"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 focus:ring-2 focus:ring-cyan-500 focus:outline-none text-sm"
                    />
                  </div>

                  {/* Design notes */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-zinc-350">
                      {t.fieldContactNotes}
                    </label>
                    <textarea
                      id="contact-notes-input"
                      rows={3}
                      placeholder={t.fieldContactNotesPlaceholder}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-800 text-gray-900 dark:text-zinc-100 focus:ring-2 focus:ring-cyan-500 focus:outline-none text-sm leading-relaxed"
                    />
                  </div>

                  {/* Finalized Summary Quote review box */}
                  <div className="bg-gray-50 dark:bg-zinc-800/40 border border-gray-100 dark:border-zinc-800 p-4.5 rounded-2xl flex items-center justify-between text-xs">
                    <div>
                      <span className="block font-mono text-gray-400 dark:text-zinc-500">{t.invoicePreCalculation}</span>
                      <span className="font-bold text-gray-900 dark:text-zinc-100">{quantity}x {getLocalizedServiceTitle(selectedService.id, productType, lang)}</span>
                      <span className="block text-[10px] text-gray-400 dark:text-zinc-500">({getLocalizedPaper(paperType, lang)}, {getLocalizedFinish(finish, lang)})</span>
                    </div>
                    <div className="text-right">
                      <span className="block font-mono text-gray-400 dark:text-zinc-500">{t.invoiceTotalEstimated}</span>
                      <span className="text-base font-black text-gray-900 dark:text-zinc-100 font-mono">
                        {formatPrice(estimatedPrice, lang)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    id="submit-final-quote-btn"
                    disabled={isSubmitting}
                    className="w-full bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-gray-800 dark:hover:bg-white disabled:bg-gray-400 dark:disabled:bg-zinc-700 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        <span>{t.btnSubmitting}</span>
                      </>
                    ) : (
                      <>
                        <Calculator className="w-4.5 h-4.5" />
                        <span>{t.btnSubmitQuote}</span>
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            )}

            {/* STEP 4: SUCCESS SUMMARY */}
            {step === 4 && submissionSuccess && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-6 py-4"
              >
                <div className="relative inline-flex items-center justify-center mb-4 mx-auto w-24 h-24">
                  {/* Floating decorative sparkles / dots */}
                  {[
                    { color: 'bg-magenta-500', x: -38, y: -30, delay: 0.5, size: 'w-2 h-2' },
                    { color: 'bg-cyan-500', x: 42, y: -25, delay: 0.6, size: 'w-1.5 h-1.5' },
                    { color: 'bg-yellow-400', x: -32, y: 32, delay: 0.7, size: 'w-2 h-2' },
                    { color: 'bg-cyan-400', x: 38, y: 28, delay: 0.8, size: 'w-1.5 h-1.5' },
                    { color: 'bg-magenta-400', x: 0, y: -45, delay: 0.4, size: 'w-2.5 h-2.5' },
                  ].map((dot, index) => (
                    <motion.span
                      key={index}
                      initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                      animate={{ x: dot.x, y: dot.y, scale: [0, 1.2, 1, 0], opacity: [0, 1, 1, 0] }}
                      transition={{
                        duration: 1.4,
                        ease: "easeOut",
                        delay: dot.delay
                      }}
                      className={`absolute ${dot.color} ${dot.size} rounded-full`}
                    />
                  ))}

                  {/* Outer Pulsing Aura */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.3, opacity: [0, 0.4, 0] }}
                    transition={{
                      duration: 1.2,
                      ease: "easeOut",
                      delay: 0.3
                    }}
                    className="absolute inset-0 rounded-full bg-cyan-400/25"
                  />

                  {/* Pulsing expand-ring */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.5, opacity: [0, 0.6, 0] }}
                    transition={{
                      duration: 0.9,
                      ease: "easeOut",
                      delay: 0.2
                    }}
                    className="absolute inset-0 rounded-full border-2 border-cyan-500"
                  />

                  {/* Main Rounded Check Container */}
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 18,
                      delay: 0.1
                    }}
                    className="relative flex items-center justify-center w-16 h-16 bg-cyan-50 dark:bg-cyan-950/20 border-4 border-cyan-500 text-cyan-600 dark:text-cyan-400 rounded-full shadow-lg shadow-cyan-500/10"
                  >
                    <svg
                      className="w-8 h-8 text-cyan-600 dark:text-cyan-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          type: "tween",
                          duration: 0.5,
                          ease: "easeInOut",
                          delay: 0.4
                        }}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>

                    <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-magenta-500 border-2 border-white dark:border-zinc-900 rounded-full animate-bounce" />
                  </motion.div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-gray-900 dark:text-zinc-50">
                    {t.successTitle}
                  </h3>
                  <p className="text-gray-500 dark:text-zinc-400 text-sm max-w-lg mx-auto">
                    {t.successDesc}
                  </p>
                </div>

                {/* Simulated Invoice Card */}
                <div id="invoice-receipt-card" className="bg-gray-50 dark:bg-zinc-850/30 border border-gray-200 dark:border-zinc-800 rounded-3xl p-6 text-left max-w-lg mx-auto relative overflow-hidden shadow-sm font-mono text-xs">
                  {/* Top stamp mark decor */}
                  <div className="absolute top-2 right-4 bg-gray-900 dark:bg-zinc-700 text-white text-[8px] tracking-widest px-2 py-1 rounded font-bold uppercase">
                    {t.ticketInvoiceStamp}
                  </div>

                  <div className="flex items-center space-x-2 border-b border-gray-200 dark:border-zinc-800 pb-4 mb-4">
                    <span className="font-sans font-black text-gray-900 dark:text-zinc-50 text-sm">{t.ticketInvoiceTitle}</span>
                    <span className="text-gray-300 dark:text-zinc-750">|</span>
                    <span className="text-gray-500 dark:text-zinc-400 font-bold">INV {submissionSuccess.id}</span>
                  </div>

                  <div className="space-y-2 border-b border-dashed border-gray-200 dark:border-zinc-800 pb-4 mb-4 text-gray-705 dark:text-zinc-300">
                    <div className="flex justify-between">
                      <span>SPECIFICATION:</span>
                      <span className="text-gray-900 dark:text-zinc-100 font-bold text-right truncate max-w-[170px] uppercase">{getLocalizedServiceTitle(submissionSuccess.serviceId, submissionSuccess.productType, lang)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>QUANTITY:</span>
                      <span className="text-gray-900 dark:text-zinc-100 font-bold">{submissionSuccess.quantity} {t.fieldVolumeUnits.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CUT SIZE/DIM:</span>
                      <span className="text-gray-900 dark:text-zinc-100 font-bold text-right truncate max-w-[170px]">{getLocalizedSize(submissionSuccess.serviceId, submissionSuccess.size, lang)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>STOCK WEIGHT:</span>
                      <span className="text-gray-900 dark:text-zinc-100 font-bold text-right truncate max-w-[170px]">{getLocalizedPaper(submissionSuccess.paperType || 'Standard', lang)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>COAT FINISH:</span>
                      <span className="text-gray-900 dark:text-zinc-100 font-bold text-right truncate max-w-[170px]">{getLocalizedFinish(submissionSuccess.finish || 'Standard Matte', lang)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.ticketPrioritySpeed}:</span>
                      <span className="text-gray-900 dark:text-zinc-100 font-bold">{submissionSuccess.urgent ? (lang === 'am' ? 'ፈጣን የ24 ሰዓት' : 'OVERNIGHT RUSH') : (lang === 'am' ? 'መደበኛ' : 'STANDARD')}</span>
                    </div>
                  </div>

                  <div className="space-y-1 mb-4 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 dark:text-zinc-500 block leading-none">{lang === 'am' ? 'ዋና የእውቂያ ሰው' : 'PRIMARY CONTACT'}</span>
                      <span className="font-sans font-bold text-gray-800 dark:text-zinc-100">{submissionSuccess.contactName}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-gray-400 dark:text-zinc-500 block leading-none">{t.ticketStatusLabel}</span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase text-[10px] tracking-wider">{t.ticketStatusText}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-zinc-800 font-mono text-gray-900 dark:text-zinc-50 font-black">
                    <span>{t.ticketPriceIntel}</span>
                    <span className="text-lg text-gray-950 dark:text-zinc-50">{formatPrice(submissionSuccess.estimatedPrice, lang)}</span>
                  </div>
                </div>

                {/* Ticket Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4 max-w-md mx-auto">
                  <button
                    id="copy-ticket-btn"
                    onClick={copyTicketToClipboard}
                    className="bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-800 dark:text-zinc-100 px-5 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    {copiedTicket ? (
                      <>
                        <Check className="w-4 h-4 text-green-600" />
                        <span>{t.btnCopiedTicket}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{t.btnCopyTicket}</span>
                      </>
                    )}
                  </button>

                  <button
                    id="quote-restart-btn"
                    onClick={handleResetForm}
                    className="bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-gray-800 dark:hover:bg-white px-5 py-3 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    {t.btnNewEstimate}
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Informative file check help notes */}
        <div className="mt-8 bg-gray-50 dark:bg-zinc-800/20 border border-gray-100 dark:border-zinc-800 text-gray-500 dark:text-zinc-400 rounded-2xl p-5 text-xs flex items-start space-x-3 max-w-xl mx-auto">
          <AlertCircle className="w-4.5 h-4.5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="block font-bold text-gray-900 dark:text-zinc-100">{t.alertTitle}</span>
            <p className="leading-relaxed">
              {t.alertDesc}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

