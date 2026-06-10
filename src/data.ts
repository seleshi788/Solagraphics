import { ServiceItem, PortfolioItem } from './types';

export const servicesData: ServiceItem[] = [
  {
    id: 'business-cards',
    title: 'Premium Business Cards',
    category: 'print',
    description: 'Leave an unforgettable impression with ultra-thick stocks, silk laminations, gold-foil stamping, letterpress, or raised spot UV details.',
    iconName: 'CreditCard',
    popular: true,
    startingPrice: 35.00,
    features: [
      'Thick 450gsm & 700gsm premium paper stocks',
      'Matte, Gloss, Silk or Soft-Touch Lamination',
      'Die-cut custom shapes & rounded corners available',
      'Add-ons: Gold/Silver Foil, Letterpress, Spot UV'
    ],
    options: {
      paperTypes: ['450gsm Premium Silk', '700gsm Cotton Letterpress', '350gsm Kraft Recycled', '600gsm Velvet Touch'],
      finishes: ['No Finish', 'Soft-touch Velvet Matte', 'Spot UV Varnish', 'Hot Gold Foil', 'Debossed Letterpress'],
      turnaroundTimes: ['Standard (3-5 days)', 'Express (1-2 days)'],
      defaultSizes: ['85x55mm (UK/EU Standard)', '3.5x2 inches (US Standard)', '55x55mm (Square)']
    }
  },
  {
    id: 'brochures-catalogs',
    title: 'Brochures & Product Catalogs',
    category: 'print',
    description: 'Stunning marketing books and booklets in pristine high-resolution offset printing. Perfect-bound, saddle-stitched, or folded-pages.',
    iconName: 'BookOpen',
    popular: false,
    startingPrice: 120.00,
    features: [
      'High-speed premium offset or digital runs',
      'Tri-fold, Z-Fold, Gate-Fold, or Booklets',
      'Saddle-stitched, Perfect-bound or Wire-O spiral',
      'Matte or gloss text papers with heavy covers'
    ],
    options: {
      paperTypes: ['170gsm Silk Inner + 300gsm Cover', '135gsm Glossy Flyer Woodfree', '250gsm Silk Heavy Cover'],
      finishes: ['No Finish', 'Overall Gloss AQ Varnish', 'Soft-touch Matte Exterior'],
      turnaroundTimes: ['Standard (5-7 days)', 'Express (3-4 days)'],
      defaultSizes: ['A4 Portrait', 'A5 Landscape', 'DL 3-Fold Brochure', 'Letter Size US']
    }
  },
  {
    id: 'large-format',
    title: 'Large Format Banners & Signs',
    category: 'advertising',
    description: 'Transform store fronts, exhibit booths, or trade shows with water-resistant PVC canvas banners, aluminum signs, and giant display boards.',
    iconName: 'Maximize',
    popular: true,
    startingPrice: 55.00,
    features: [
      'Heavy-duty weatherproof UV-resistant ink',
      'Reinforced welded hems & brass metal eyelets Included',
      'High strength PVC banner or wind-permeable mesh canvas',
      'Photorealistic reproduction up to 1440 DPI resolution'
    ],
    options: {
      paperTypes: ['510gsm Premium PVC Banner', '340gsm Mesh Fence Canvas', '5mm PVC Rigid Foam Board', '3mm Dibond Aluminum Panel'],
      finishes: ['No Lamination', 'Gloss Anti-Scratch Guard', 'Matte Anti-Fiddle Lamination'],
      turnaroundTimes: ['Standard (2-3 days)', 'Express (24-hour rush)'],
      defaultSizes: ['1m x 2m Rollup Display', '2m x 1m Heavy Banner', '4m x 2m Mesh Banner', 'Custom size request']
    }
  },
  {
    id: 'packaging-boxes',
    title: 'Custom Product Packaging',
    category: 'packaging',
    description: 'Bespoke cardboard product sleeve wraps, folding mailing cartons, premium rigid cosmetics boxes, and eco-friendly custom bags.',
    iconName: 'Package',
    popular: false,
    startingPrice: 250.00,
    features: [
      'Eco-friendly FSC-certified recycled pulp board',
      'Pre-creased crash-lock base or snap folding tabs',
      'Bespoke die-cut viewing windows & paper sleeves',
      'High precision full-coverage inside and outside prints'
    ],
    options: {
      paperTypes: ['400gsm Heavy SBS Board', 'Recycled E-Flute Corrugated Box', '300gsm Kraft Eco-Cardboard'],
      finishes: ['Uncoated Matte Eco', 'Water-resistant Silk Shield', 'Gloss Acrylic Highlight'],
      turnaroundTimes: ['Production Run (8-10 days)', 'Proto Sample (3-4 days)'],
      defaultSizes: ['Small cosmetics box (10x10x5cm)', 'Standard Shipping Box (25x20x10cm)', 'Sleeve Wrapper (Custom size)']
    }
  },
  {
    id: 'branding-design',
    title: 'Branding & Structural Design',
    category: 'design',
    description: 'Work with our master craft graphic design artists. We build stunning logos, print layouts, custom vector illustrations, and package templates.',
    iconName: 'PenTool',
    popular: true,
    startingPrice: 95.00,
    features: [
      'Vector output fully print-ready with correct Bleeds',
      'CMYK, Spot PMS Color swatches and safe margins',
      'Unlimited feedback rounds with personal designer',
      'Includes original files (AI, PDF, EPS, SVG, High-Res PNG)'
    ],
    options: {
      paperTypes: ['Complete Brand Guidelines Booklet', 'Digital Vector Asset Delivery', 'Interactive PDF Interactive Proof'],
      finishes: ['Not Applicable'],
      turnaroundTimes: ['Creative draft in 48-72h', 'Urgent overnight delivery'],
      defaultSizes: ['Custom Brand Pack', 'Single Flyer Redesign', 'Complete Logo Creation Suite']
    }
  },
  {
    id: 'signage-decals',
    title: 'Promo Signage & Decals',
    category: 'advertising',
    description: 'High adhesion vinyl stickers, custom shapes, window frosted sheets, and promotional point-of-sale panels.',
    iconName: 'Layers',
    popular: false,
    startingPrice: 40.00,
    features: [
      'Custom kiss-cut contours of any shape or logo',
      'Premium UV-resistant monomeric/polymeric vinyl',
      'Bubble-free air release channel tech easy-application',
      'Frosted privacy window panels & elegant lettering'
    ],
    options: {
      paperTypes: ['White Gloss Poly Vinyl Sticker', 'Frosted Privacy Acrylic Film', 'Transparent Mirror Window Decal'],
      finishes: ['Laminated Matt Shield', 'Laminated Gloss Glare-Slayer', 'Unlaminated Eco Stickers'],
      turnaroundTimes: ['Standard (3-4 days)', 'Express (24-hour rush)'],
      defaultSizes: ['Sheet of 50 stickers (5x5cm)', 'Store window lettering (1.5m)', 'Custom floor decal (1m)']
    }
  }
];

export const portfolioData: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Aetheris Cosmetics Kit',
    category: 'packaging',
    client: 'Aetheris Skincare',
    description: 'Bespoke luxurious soft-touch folding cartons featuring rose-gold hot foil embossed logos and custom internal dividing slots.',
    imageSeedUrl: 'https://picsum.photos/seed/cosmetics/600/450',
    tags: ['Packaging', 'Gold Foil', 'Soft-Touch Matte'],
    specs: '400gsm Folding Box Board, Double Sided Print + Spot UV Rose Gold'
  },
  {
    id: 'p2',
    title: 'Monolith Architectural Monograph',
    category: 'print',
    client: 'Monolith studio',
    description: 'Thread-sewn open spine perfect bound aesthetic portfolio showcase. Heavy raw grey board covers embedded with debossed white ink typography.',
    imageSeedUrl: 'https://picsum.photos/seed/monolith/600/450',
    tags: ['Booklet', 'Raw Greyboard', 'Debossing', 'Smyth Sewn'],
    specs: 'A4 Portrait, 160 pages 150gsm uncoated stock, Thread stitching'
  },
  {
    id: 'p3',
    title: 'Verdant Artisan Café Collateral',
    category: 'design',
    client: 'Verdant Coffee Co.',
    description: 'Full branding design refresh encompassing custom organic textured craft paper menu covers, wood block stamp logos, and organic custom cups.',
    imageSeedUrl: 'https://picsum.photos/seed/verdant/600/450',
    tags: ['Graphic Design', 'Menus', 'Coffee', 'Eco Kraft'],
    specs: 'Stationery pack, 100% Recycled Cotton Fibers & Warm Grey Ink'
  },
  {
    id: 'p4',
    title: 'Apex Fit Expo Visual Canvas',
    category: 'advertising',
    client: 'Apex Fitness Group',
    description: 'Massive windproof fence installations, custom shaped podium backdrops, rollups, and hanging square fabric sky-headers for nationwide fitness expo.',
    imageSeedUrl: 'https://picsum.photos/seed/banner/600/450',
    tags: ['Banners', 'Signage', 'Expo Booth', 'Welded Eyelets'],
    specs: 'Waterproof 510gsm PVC, Aluminum Stands, 1440 DPI solvent prints'
  },
  {
    id: 'p5',
    title: 'Labyrinth Craft Beer Labels',
    category: 'packaging',
    client: 'Labyrinth Brewing Studio',
    description: 'Metallic silver foil vinyl labels with premium matte varnish coats. High resistance to scuffing and moisture standard for bottle packing.',
    imageSeedUrl: 'https://picsum.photos/seed/beer/600/450',
    tags: ['Bottle Labels', 'Silver Foil', 'Contour Cut', 'Waterproof'],
    specs: 'Permanent adhesive film, Silver BOPP stock, Gloss spot-finishes'
  },
  {
    id: 'p6',
    title: 'Neon Catalyst Summit Passports',
    category: 'print',
    client: 'Catalyst Tech',
    description: 'Stenciled pocket pamphlets utilizing fluorescent neon inks and heavy custom rounded edge plastic sleeves with matte dark cord-tags.',
    imageSeedUrl: 'https://picsum.photos/seed/neon/600/450',
    tags: ['Booklet', 'Neon Ink', 'Die-Cut', 'Passes'],
    specs: 'Pocket notebooks, cover 400gsm neon acrylic board, matte thread'
  }
];
