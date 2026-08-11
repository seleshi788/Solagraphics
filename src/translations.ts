export type Language = 'en' | 'am';

export const formatPrice = (priceInUsd: number, lang: Language): string => {
  if (lang === 'am') {
    // 1 USD = 120 ETB conversion
    const ethPrice = priceInUsd * 120;
    return `${ethPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ብር`;
  }
  return `$${priceInUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export interface TranslationSchema {
  // Navigation
  navHome: string;
  navServices: string;
  navPortfolio: string;
  navQuote: string;
  navTrackSubmissions: string;
  btnInstantEstimate: string;
  
  // Hero Section
  heroBadge: string;
  heroHeadingBeforeColor: string;
  heroHeadingColorPart: string;
  heroHeadingAfterColor: string;
  heroParagraph: string;
  heroSpecColorTitle: string;
  heroSpecColorDesc: string;
  heroSpecFileTitle: string;
  heroSpecFileDesc: string;
  heroCtaQuote: string;
  heroCtaServices: string;
  heroStatJobs: string;
  heroStatScore: string;
  heroStatExpress: string;
  heroAlignmentTag: string;
  heroAlignmentTitle: string;
  heroInkTitle: string;
  heroInkDesc: string;

  // Services Section
  servicesSubtitle: string;
  servicesTitle: string;
  servicesParagraph: string;
  catAll: string;
  catPrint: string;
  catPackaging: string;
  catAdvertising: string;
  catDesign: string;
  serviceMostRequested: string;
  serviceCategoryLabel: string;
  serviceSpecsIncluded: string;
  serviceStartingPrice: string;
  serviceConfigureCta: string;
  servicesBespokeTitle: string;
  servicesBespokeDesc: string;
  servicesBespokeBtn: string;

  // Portfolio Section
  portfolioSubtitle: string;
  portfolioTitle: string;
  portfolioParagraph: string;
  portfolioCategoryFocus: string;
  portfolioCaseLabel: string;
  portfolioClientAccount: string;
  portfolioPressPriority: string;
  portfolioCompletedStatus: string;
  portfolioProjectSynopsis: string;
  portfolioPressSpecs: string;
  portfolioCloseBtn: string;

  // Quote Form Steps
  quoteEngineSubtitle: string;
  quoteEngineTitle: string;
  quoteEngineDesc: string;
  stepProduct: string;
  stepSpecs: string;
  stepContact: string;
  stepSelectClassTitle: string;
  stepSelectClassDesc: string;
  stepConfigureTitle: string;
  stepChangeServiceBtn: string;
  fieldCutSize: string;
  fieldPaperWeight: string;
  fieldOuterFinishes: string;
  fieldVolumeTitle: string;
  fieldVolumeUnits: string;
  fieldVolumeNote: string;
  fieldRushTitle: string;
  fieldRushDesc: string;
  costEstimatorLabel: string;
  invoiceTitle: string;
  invoiceJobArchetype: string;
  invoiceTotalVolume: string;
  invoiceFinishing: string;
  invoiceRushDispatch: string;
  invoiceApproxTotal: string;
  invoiceConfigureDeliveryBtn: string;
  contactStepTitle: string;
  contactCheckSpecsBtn: string;
  fieldContactName: string;
  fieldContactEmail: string;
  fieldContactPhone: string;
  fieldContactNotes: string;
  fieldContactNotesPlaceholder: string;
  invoicePreCalculation: string;
  invoiceTotalEstimated: string;
  btnSubmitting: string;
  btnSubmitQuote: string;
  successTitle: string;
  successDesc: string;
  ticketInvoiceStamp: string;
  ticketInvoiceTitle: string;
  ticketPrioritySpeed: string;
  ticketStatusLabel: string;
  ticketStatusText: string;
  ticketPriceIntel: string;
  btnCopyTicket: string;
  btnCopiedTicket: string;
  btnNewEstimate: string;
  alertTitle: string;
  alertDesc: string;

  // Tracking Drawer
  trackerTitle: string;
  trackerSubtitle: string;
  trackerCloseBtn: string;
  trackerNoEstimatesTitle: string;
  trackerNoEstimatesDesc: string;
  trackerReserveList: string;
  trackerOpenInquiries: string;
  trackerFinishesLabel: string;
  trackerLinkedArtwork: string;
  trackerUnlinkedArtwork: string;
  trackerReadingVectors: string;
  trackerLinkArtworkBtn: string;
  trackerCreated: string;
  trackerStatusReview: string;
  trackerClearBtn: string;
  trackerReturnBtn: string;
  trackerConfirmClearMessage: string;
  trackerExportPdfBtn: string;
  authSignInBtn: string;
  authSignOutBtn: string;
  authCloudBackupLabel: string;

  // Footer
  footerDescription: string;
  footerQuickLinksTitle: string;
  footerStudioCommunicationsTitle: string;
  footerStudioHQLabel: string;
  footerStudioHQAddress: string;
  footerOperationalHoursLabel: string;
  footerOperationalHoursDetails: string;
  footerTermsOfPress: string;
  footerPrivacyPolicy: string;
  footerG7Parameters: string;
  footerCopyrightText: string;
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    navHome: 'Home',
    navServices: 'Services',
    navPortfolio: 'Portfolio',
    navQuote: 'Request Quote',
    navTrackSubmissions: 'Track Submissions',
    btnInstantEstimate: 'Get Instant Estimate',
    
    heroBadge: 'Premium Offset & Digital Studio',
    heroHeadingBeforeColor: 'SOLA PRINTING, ',
    heroHeadingColorPart: 'DESIGN',
    heroHeadingAfterColor: ' & ADVERTISING',
    heroParagraph: 'Where meticulous visual craftsmanship meets cutting-edge technology. We produce award-winning brand collateral, luxurious packaging containers, and striking outdoor banners.',
    heroSpecColorTitle: 'CMYK G7 Master Color',
    heroSpecColorDesc: 'Unrivaled replication spectrum.',
    heroSpecFileTitle: 'Smart File Check',
    heroSpecFileDesc: 'We fix bleeds & sizes free.',
    heroCtaQuote: 'Request Custom Quote',
    heroCtaServices: 'Explore Sola Catalog',
    heroStatJobs: 'Jobs Delivered',
    heroStatScore: 'Match Score',
    heroStatExpress: 'Fast Express option',
    heroAlignmentTag: 'Color Alignment',
    heroAlignmentTitle: 'G7 Master Certified',
    heroInkTitle: 'Ink Precision',
    heroInkDesc: 'Spot Pantone Swatches',

    servicesSubtitle: 'Product & Creative Catalog',
    servicesTitle: 'High-Resolution Print & Advertising Deliverables',
    servicesParagraph: 'From luxury finishes and sturdy recycled packaging to sharp large format billboards, our capabilities are designed to match exacting commercial standards.',
    catAll: 'All Catalog',
    catPrint: 'Commercial Print',
    catPackaging: 'Eco Packaging',
    catAdvertising: 'Promotions & Signage',
    catDesign: 'Creative Studio',
    serviceMostRequested: 'Most Requested',
    serviceCategoryLabel: 'Category',
    serviceSpecsIncluded: 'Premium Specs Included:',
    serviceStartingPrice: 'Starting From',
    serviceConfigureCta: 'Configure',
    servicesBespokeTitle: 'Custom Dimensions, Quantities, or Finishes?',
    servicesBespokeDesc: 'We accommodate fully bespoke sizes, PMS offset colors, bulk trade accounts, and custom structural paper engineered packaging. Launch the estimator form or contact our studio directly.',
    servicesBespokeBtn: 'Bespoke Bulk Estimate',

    portfolioSubtitle: 'Exquisite Print Gallery',
    portfolioTitle: 'Proof of Exceptional Craftsmanship',
    portfolioParagraph: 'Every millimeter matters. Scan some of Sola’s bespoke collaborations with elite boutique and enterprise clients around the globe.',
    portfolioCategoryFocus: 'Focus',
    portfolioCaseLabel: 'Corporate Case',
    portfolioClientAccount: 'Client Account',
    portfolioPressPriority: 'Press Priority',
    portfolioCompletedStatus: 'Completed & Shipped',
    portfolioProjectSynopsis: 'Project Synopsis',
    portfolioPressSpecs: 'Press Production Specifications',
    portfolioCloseBtn: 'Close Gallery View',

    quoteEngineSubtitle: 'Online Pricing Engine',
    quoteEngineTitle: 'Configure Your Custom Print Run',
    quoteEngineDesc: 'Configure material specifications, verify instantaneous cost breakdowns, and reserve your production queue spot below.',
    stepProduct: 'Product',
    stepSpecs: 'Spec Details',
    stepContact: 'Submit',
    stepSelectClassTitle: 'Select a Printing Service Class',
    stepSelectClassDesc: 'Sola covers highly specialized categories. Choose an archetype to load available configurations.',
    stepConfigureTitle: 'Configure',
    stepChangeServiceBtn: 'Change Service',
    fieldCutSize: 'Cut Size & Dimensions',
    fieldPaperWeight: 'Paper Weight & Board Material Stock',
    fieldOuterFinishes: 'Outer Coatings & Special Finishes',
    fieldVolumeTitle: 'Production Run Volume',
    fieldVolumeUnits: 'units',
    fieldVolumeNote: 'Note: Larger runs earn substantial volume printing credit and discount offsets.',
    fieldRushTitle: 'Overnight RUSH Production',
    fieldRushDesc: 'Prioritizes plates on active shifts. Guarantees 24h setup & shipment (+25%).',
    costEstimatorLabel: 'Cost Estimator',
    invoiceTitle: 'Estimated Invoice',
    invoiceJobArchetype: 'Job Archetype',
    invoiceTotalVolume: 'Total Run Volume',
    invoiceFinishing: 'Finishing',
    invoiceRushDispatch: 'Rush Dispatch',
    invoiceApproxTotal: 'Approximate Total',
    invoiceConfigureDeliveryBtn: 'Configure Delivery',
    contactStepTitle: 'Review & File Preparation',
    contactCheckSpecsBtn: 'Check Specs',
    fieldContactName: 'Primary Contact Name *',
    fieldContactEmail: 'Email Address *',
    fieldContactPhone: 'Phone Number (Optional)',
    fieldContactNotes: 'Art Prep Files & Special Notes',
    fieldContactNotesPlaceholder: 'E.g., Special Pantone colors (PMS 186C), bleed margin is 3mm, vector AI file has outline fonts.',
    invoicePreCalculation: 'JOB PRE-CALCULATION',
    invoiceTotalEstimated: 'TOTAL ESTIMATED',
    btnSubmitting: 'Sending to SOLA Plates...',
    btnSubmitQuote: 'Confirm & Submit Quote Request',
    successTitle: 'Estimate Successfully Generated!',
    successDesc: 'Your request has been filed in the Sola Press Queue. An account executive is assigned to review your files against bleed guidelines shortly.',
    ticketInvoiceStamp: 'ESTIMATED TICKET',
    ticketInvoiceTitle: 'SOLA',
    ticketPrioritySpeed: 'PRIORITY SPEED',
    ticketStatusLabel: 'QUEUE STATUS',
    ticketStatusText: 'Awaiting Source Files',
    ticketPriceIntel: 'APPROX. COST INTEL:',
    btnCopyTicket: 'Copy Ticket Summary',
    btnCopiedTicket: 'Ticket Copied!',
    btnNewEstimate: 'Start a New Estimate',
    alertTitle: 'Bleed & Vector Preparation Checklist:',
    alertDesc: 'We highly recommend designing with standard **3mm Safe Bleeds**, **Raster resolution above 300 DPI**, and **CMYK color spaces**.',

    trackerTitle: 'Sola Active Tracking',
    trackerSubtitle: 'Submitted Quote Logs',
    trackerCloseBtn: '✕ Close',
    trackerNoEstimatesTitle: 'No Custom Estimates Made',
    trackerNoEstimatesDesc: 'Submit details using Sola’s Instant Calculator. Your pricing estimates will populate here automatically.',
    trackerReserveList: 'Reserve List',
    trackerOpenInquiries: 'Open Inquiries',
    trackerFinishesLabel: 'Finishes',
    trackerLinkedArtwork: 'Linked:',
    trackerUnlinkedArtwork: 'Unlinked vector files (Needs Upload)',
    trackerReadingVectors: 'Reading vectors...',
    trackerLinkArtworkBtn: 'Link Artwork PDF',
    trackerCreated: 'Created:',
    trackerStatusReview: 'Reviewing Vectors',
    trackerClearBtn: 'Clear Estimator Log',
    trackerReturnBtn: 'Return to Dashboard',
    trackerConfirmClearMessage: 'Are you sure you want to delete all local estimate history?',
    trackerExportPdfBtn: 'Export PDF',
    authSignInBtn: 'Sign In with Google',
    authSignOutBtn: 'Sign Out',
    authCloudBackupLabel: 'Cloud SQL Syncing',

    footerDescription: 'Sola Printing, Design & Advertising is a premier physical production studio specializing in luxurious vector asset compilation, state-of-the-art paper engineering for packaging, and massive structural brand banners.',
    footerQuickLinksTitle: 'Jump To Section',
    footerStudioCommunicationsTitle: 'Studio Communications',
    footerStudioHQLabel: 'Studio HQ',
    footerStudioHQAddress: '1024 Graphics Ave, Suite C\nIndustrial Press Zone\nGP3 00A0',
    footerOperationalHoursLabel: 'Operational Hours',
    footerOperationalHoursDetails: 'Mon - Fri: 8:00 AM - 6:00 PM\nSaturday: 10:05 AM - 4:00 PM\nSunday: Closed',
    footerTermsOfPress: 'Terms of Press',
    footerPrivacyPolicy: 'Privacy Policy',
    footerG7Parameters: 'G7 Print Parameters',
    footerCopyrightText: 'SOLA PRINTING, DESIGN & ADVERTISING. Outlining physical printing perfectionism.'
  },
  am: {
    navHome: 'ዋና ገጽ',
    navServices: 'አገልግሎቶች',
    navPortfolio: 'ስራዎቻችን',
    navQuote: 'ዋጋ መጠየቂያ',
    navTrackSubmissions: 'የቀረቡ ጥያቄዎችን ተከታተል',
    btnInstantEstimate: 'ፈጣን ዋጋ ማስያዣ',
    
    heroBadge: 'ልዩ የኦፍሴት እና ደረቅ ማተሚያ ስቱዲዮ',
    heroHeadingBeforeColor: 'ሶላ ማተሚያ፣ ',
    heroHeadingColorPart: 'ዲዛይን',
    heroHeadingAfterColor: ' እና ማስታወቂያ',
    heroParagraph: 'ጥንቃቄ የተሞላበት የእይታ ጥበብ ዘመናዊ ቴክኖሎጂን የሚያገኝበት። ማራኪ የምርት መለያ ኮላተራሎች፣ የቅንጦት ማሸጊያ ሳጥኖች እና አስደናቂ ከቤት ውጪ የሚሰቀሉ ባነሮች እናመርታለን።',
    heroSpecColorTitle: 'የሲኤምዋይኬ (CMYK) G7 ዋና ቀለም',
    heroSpecColorDesc: 'አስተማማኝ እና ትክክለኛ የቅርጽና ቀለም ውህደት።',
    heroSpecFileTitle: 'ብልህ የፋይል ምርመራ',
    heroSpecFileDesc: 'የጠርዞችን ትርፍና ልኬቶችን በነጻ እናስተካክላለን።',
    heroCtaQuote: 'የማተሚያ ዋጋ አስላ',
    heroCtaServices: 'የምርት አገልግሎቶችን እይ',
    heroStatJobs: 'የተረከቡ ጥቅሎች',
    heroStatScore: 'የቀለም ትክክለኛነት',
    heroStatExpress: 'የ24 ሰዓት ፈጣን አማራጭ',
    heroAlignmentTag: 'የቀለም ቅንጅት',
    heroAlignmentTitle: 'G7 ማስተር የተረጋገጠ',
    heroInkTitle: 'የቀለም ጥራት',
    heroInkDesc: 'ፓንቶን እውነተኛ ቀለሞች',

    servicesSubtitle: 'የምርት እና የፈጠራ ማውጫ',
    servicesTitle: 'ባለከፍተኛ ጥራት ህትመት እና የማስታወቂያ ውጤቶች',
    servicesParagraph: 'ከቅንጦት አጨራረስ እና ጠንካራ ከታደሰ ካርቶን ከተሰሩ ጥቅሎች ጀምሮ እስከ ትላልቅ የውጭ ማስታወቂያ ሰሌዳዎች ድረስ የእኛ አቅም ከንግድዎ ፍላጎት ጋር እንዲጣጣም ተደርጎ የተሰራ ነው።',
    catAll: 'ሙሉ ማውጫ',
    catPrint: 'የንግድ ህትመቶች',
    catPackaging: 'ኢኮ ማሸጊያዎች (ፓኬጂንግ)',
    catAdvertising: 'ማስተዋወቂያ እና ምልክቶች',
    catDesign: 'የፈጠራ ስቱዲዮ (ዲዛይን)',
    serviceMostRequested: 'በጣም ተፈላጊ',
    serviceCategoryLabel: 'ምድብ',
    serviceSpecsIncluded: 'የታቀቱ ልዩ አገልግሎቶች:',
    serviceStartingPrice: 'መነሻ ዋጋ',
    serviceConfigureCta: 'ምረጥ/አስተካክል',
    servicesBespokeTitle: 'የተለየ ልኬት፣ ብዛት ወይም አጨራረስ ይፈልጋሉ?',
    servicesBespokeDesc: 'ልዩ ልኬቶችን፣ የፓንቶን ቀለሞችን፣ የጅምላ ንግድ ሂሳቦችን እና የተለየ የካርቶን ማሸጊያዎችን እናዘጋጃለን። የዋጋ ማስያዣ ፎርሙን ይጀምሩ ወይም በቀጥታ ስቱዲዮችንን ያነጋግሩ።',
    servicesBespokeBtn: 'ለጅምላ የተለየ ዋጋ መጠየቂያ',

    portfolioSubtitle: 'የሚያምር የህትመት ጋለሪ',
    portfolioTitle: 'የእውነተኛ ጥበብ ማሳያ በስራዎቻችን',
    portfolioParagraph: 'እያንዳንዱ ሚሊሜትር ትርጉም አለው። ሶላ በዓለም ዙሪያ ካሉ ታዋቂ ድርጅቶች ጋር አብሮ የሰራቸውን ውብ ስራዎች ይመልከቱ።',
    portfolioCategoryFocus: 'ዋና ትኩረት',
    portfolioCaseLabel: 'የድርጅት ፕሮጀክት',
    portfolioClientAccount: 'የደንበኛ ስም',
    portfolioPressPriority: 'የህትመት ቅድሚያ',
    portfolioCompletedStatus: 'ተጠናቆ የተላከ',
    portfolioProjectSynopsis: 'ስለ ፕሮጀክቱ',
    portfolioPressSpecs: 'የህትመት ቴክኒካዊ ዝርዝር መረጃ',
    portfolioCloseBtn: 'ጋለሪውን ዝጋ',

    quoteEngineSubtitle: 'የመስመር ላይ ዋጋ ማስያዣ',
    quoteEngineTitle: 'የእርስዎን የህትመት ስራዎች ያቀናብሩ',
    quoteEngineDesc: 'የቁሳቁስ ዝርዝሮችን ይምረጡ፣ ፈጣን የዋጋ ዝርዝር መግለጫዎችን ያረጋግጡ፣ እና የህትመት መሰለፊያዎን ከታች ያስይዙ።',
    stepProduct: 'ምርት ምርጫ',
    stepSpecs: 'የህትመት ዝርዝር',
    stepContact: 'ማጠናቀቂያ',
    stepSelectClassTitle: 'የህትመት አገልግሎት ምድብ ይምረጡ',
    stepSelectClassDesc: 'ሶላ ልዩ ልዩ የህትመት ዘርፎችን ያጠቃልላል። ዝርዝር አማራጮችን ለመጫን አንዱን ይምረጡ።',
    stepConfigureTitle: 'አዋቅር',
    stepChangeServiceBtn: 'አገልግሎት ቀይር',
    fieldCutSize: 'የመቁረጫ መጠን እና ልኬቶች',
    fieldPaperWeight: 'የወረቀት ጥንካሬ እና የቁሳቁስ አይነት',
    fieldOuterFinishes: 'የላይኛው ሽፋን እና ልዩ አጨራረስ',
    fieldVolumeTitle: 'ባጠቃላይ የሚታተመው ብዛት',
    fieldVolumeUnits: 'ፍሬ/ኮፒ',
    fieldVolumeNote: 'ማሳሰቢያ፦ የህትመት መጠኑ ሲጨምር ከፍተኛ የዋጋ ቅናሽ ያገኛሉ።',
    fieldRushTitle: 'ፈጣን የ24 ሰዓት የሌሊት ህትመት',
    fieldRushDesc: 'ከፍተኛ ቅድሚያ በመስጠት በአንድ ቀን ውስጥ አዘጋጅቶ ለመላክ ዋስትና ይሰጣል (+25% ተጨማሪ ክፍያ)።',
    costEstimatorLabel: 'የዋጋ መገመቻ',
    invoiceTitle: 'ጊዜያዊ የዋጋ ዝርዝር',
    invoiceJobArchetype: 'የስራው አይነት',
    invoiceTotalVolume: 'ጠቅላላ ብዛት',
    invoiceFinishing: 'የሽፋን አጨራረስ',
    invoiceRushDispatch: 'አፋጣኝ አቅርቦት',
    invoiceApproxTotal: 'የሚገመት ጠቅላላ ዋጋ',
    invoiceConfigureDeliveryBtn: 'መረጃ አስገባ',
    contactStepTitle: 'ማረጋገጫ እና ፋይል ዝግጅት',
    contactCheckSpecsBtn: 'ዝርዝሩን ፈትሽ',
    fieldContactName: 'የእውቂያ ሰው ሙሉ ስም *',
    fieldContactEmail: 'የኢሜይል አድራሻ *',
    fieldContactPhone: 'ስልክ ቁጥር (አማራጭ)',
    fieldContactNotes: 'የዲዛይን ፋይሎች እና ልዩ ማስታወሻዎች',
    fieldContactNotesPlaceholder: 'ለምሳሌ፦ ልዩ የፓንቶን ቀለሞች (PMS 186C) ካሉ፣ የጠርዞች ትርፍ 3ሚ.ሜ፣ ወይም ቬክተር ፋይል ላይ ያሉ ጽሁፎች።',
    invoicePreCalculation: 'ቅድመ-ሂሳብ ስሌት',
    invoiceTotalEstimated: 'የተገመተ ጠቅላላ ዋጋ',
    btnSubmitting: 'ወደ ሶላ ማተሚያ በመላክ ላይ...',
    btnSubmitQuote: 'የዋጋ ጥያቄውን በራስ-ሰር ላክ',
    successTitle: 'የዋጋ ግምቱ በተሳካ ሁኔታ ተሰርቷል!',
    successDesc: 'ጥያቄዎ በሶላ የህትመት ሰሌዳ ላይ ተመዝግቧል። አንድ ባለሙያ ፋይሎችዎን አይቶ በቅርቡ በኢሜይልዎ ያነጋግርዎታል።',
    ticketInvoiceStamp: 'ጊዜያዊ የዋጋ ቲኬት',
    ticketInvoiceTitle: 'ሶላ (SOLA)',
    ticketPrioritySpeed: 'የህትመት ቅድሚያ',
    ticketStatusLabel: 'የመሰለፊያ ሁኔታ',
    ticketStatusText: 'ፋይሎችን በመጠባበቅ ላይ',
    ticketPriceIntel: 'የተገመተው ጠቅላላ ዋጋ፦',
    btnCopyTicket: 'የቲኬቱን መረጃ ገልብጥ',
    btnCopiedTicket: 'ቲኬቱ ተገልብጧል!',
    btnNewEstimate: 'አዲስ የዋጋ ስሌት ጀምር',
    alertTitle: 'የዲዛይን ፋይል ቅድመ ምርመራ ዝርዝር፦',
    alertDesc: 'ፋይሎችዎን በ**3ሚ.ሜ የጠርዞች ትርፍ (Standard Bleed)**፣ **ከ300 DPI በላይ ጥራት** እና በ**CMYK ቀለም** እንዲያዘጋጁ እንመክራለን።',

    trackerTitle: 'የሶላ የቀጥታ ክትትል',
    trackerSubtitle: 'የተላኩ የዋጋ መጠየቂያዎች ዝርዝር',
    trackerCloseBtn: '✕ ዝጋ',
    trackerNoEstimatesTitle: 'ምንም የዋጋ መጠየቂያ አልተገኘም',
    trackerNoEstimatesDesc: 'የሶላ ፈጣን ዋጋ ማስያዣን በመጠቀም ጥያቄዎን ያስገቡ። ውጤቱ እዚህ ወዲያውኑ ይታያል።',
    trackerReserveList: 'የመጠባበቂያ ዝርዝር',
    trackerOpenInquiries: 'የቀረቡ ጥያቄዎች',
    trackerFinishesLabel: 'ሽፋን',
    trackerLinkedArtwork: 'ተያይዟል፦',
    trackerUnlinkedArtwork: 'ያልተያያዘ የዲዛይን ፋይል (መጫን ያስፈልጋል)',
    trackerReadingVectors: 'ፋይሉን በመመርመር ላይ...',
    trackerLinkArtworkBtn: 'የዲዛይን ፋይል (PDF) አያይዝ',
    trackerCreated: 'የተፈጠረበት ቀን፦',
    trackerStatusReview: 'ፋይሉን በመገምገም ላይ',
    trackerClearBtn: 'የክትትል የታሪክ ዝርዝርን አጥፋ',
    trackerReturnBtn: 'ወደ ዋናው ገጽ ተመለስ',
    trackerConfirmClearMessage: 'እርግጠኛ ነዎት ሁሉንም የአገር ውስጥ የክትትል ታሪክ ማጥፋት ይፈልጋሉ?',
    trackerExportPdfBtn: 'ፒዲኤፍ (PDF) አውርድ',
    authSignInBtn: 'በGoogle ይግቡ',
    authSignOutBtn: 'ውጣ',
    authCloudBackupLabel: 'ደመና (Cloud SQL) ማመሳሰል',

    footerDescription: 'ሶላ ማተሚያ፣ ዲዛይን እና ማስታወቂያ ከፍተኛ ጥራት ያላቸውን ማሸጊያዎችን፣ የንግድ ካርዶችን፣ መጽሃፎችን እና ግዙፍ የማስታወቂያ ሰሌዳዎችን በማተም እና የተዋቡ የቬክተር ዲዛይን ስራዎችን በማዘጋጀት ግንባር ቀደም የስራ ስቱዲዮ ነው።',
    footerQuickLinksTitle: 'አቋራጭ ሊንኮች',
    footerStudioCommunicationsTitle: 'የስቱዲዮ መረጃዎች',
    footerStudioHQLabel: 'ዲዛይንና ህትመት ስቱዲዮ',
    footerStudioHQAddress: '1024 ግራፊክስ ጎዳና, ፎቅ C\nየኢንዱስትሪ ማተሚያ ዞን\nጂፒ3 00A0',
    footerOperationalHoursLabel: 'የስራ ሰዓታት',
    footerOperationalHoursDetails: 'ከሰኞ - አርብ: ከጠዋቱ 2:00 - ከሰዓት 12:00\nቅዳሜ: ከጠዋቱ 4:05 - ከሰዓት 10:00\nእሁድ: ዝግ ነው',
    footerTermsOfPress: 'የህትመት ውል እና ደንቦች',
    footerPrivacyPolicy: 'የግል መረጃ ጥበቃ ፖሊሲ',
    footerG7Parameters: 'የቀለም ጥራት መለኪያዎች',
    footerCopyrightText: 'ሶላ ማተሚያ፣ ዲዛይን እና ማስታወቂያ። ፍፁም የሆነ የህትመት ጥራት ጥምረት።'
  }
};
