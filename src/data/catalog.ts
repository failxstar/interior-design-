export interface OfferingItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  startingAt: string;
  warranty: string;
  image: string;
  highlights: string[];
  calculatorTarget: 'home' | 'kitchen' | 'wardrobe';
}

export type RoomCategory =
  | 'Living Room'
  | 'Master Bedroom'
  | 'Kitchen'
  | 'Wardrobe'
  | 'False Ceiling'
  | 'Dining Room'
  | 'Home Office'
  | 'Foyer'
  | 'Kids Room'
  | 'Guest Bedroom'
  | 'Bathroom';

export interface DesignIdea {
  id: string;
  title: string;
  room: RoomCategory;
  style: 'Modern' | 'Warm Minimalist' | 'Neo-Classical' | 'Japandi' | 'Contemporary Luxe';
  sizeSqFt: string;
  estimatedCost: string;
  numericCost: number;
  materials: string[];
  image: string;
  designerNote: string;
  featuredWide?: boolean;
}

export interface PortfolioHome {
  id: string;
  title: string;
  location: string;
  config: string;
  area: string;
  budget: string;
  timeline: string;
  style: string;
  image: string;
  summary: string;
  deliverables: string[];
  homeownerQuote: string;
  homeownerName: string;
}

export interface TechModule {
  id: string;
  name: string;
  tagline: string;
  metric: string;
  metricLabel: string;
  description: string;
  specs: string[];
}

export interface ReviewItem {
  id: string;
  homeowner: string;
  city: string;
  projectType: string;
  rating: number;
  quote: string;
  budgetRange: string;
  designer: string;
}

export const OFFERINGS: OfferingItem[] = [
  {
    id: 'full-home',
    badge: 'Turnkey Execution',
    title: 'Full Home Interiors',
    subtitle: 'End-to-end architecture, joinery & styling',
    description:
      'From 3D photorealistic modeling and civil work to factory-finished modular units and lighting handover in 45 days.',
    startingAt: '₹4.8L onwards',
    warranty: 'Lifetime* Structural Warranty',
    image: '/images/hero-living.jpg',
    highlights: ['Dedicated Principal Architect', '146-Point Quality Audit', 'Zero Hidden Escalations'],
    calculatorTarget: 'home',
  },
  {
    id: 'modular-kitchens',
    badge: 'Precision Engineering',
    title: 'Modular Kitchens',
    subtitle: 'Moisture-locked carcasses & German motion',
    description:
      'Ergonomic L-shaped, U-shaped, parallel, and island kitchens engineered with AquaBloc edge sealing and Blum hardware.',
    startingAt: '₹1.65L onwards',
    warranty: '15-Year Core Warranty',
    image: '/images/kitchen-studio.jpg',
    highlights: ['AquaBloc 0.8mm PUR Sealing', 'Heat & Steam Shielding', 'Built-in Appliance Integration'],
    calculatorTarget: 'kitchen',
  },
  {
    id: 'wardrobes',
    badge: 'Space Optimization',
    title: 'Modular Wardrobes',
    subtitle: 'Floor-to-ceiling storage, fluted glass & lofts',
    description:
      'Sliding, hinged, and walk-in closet systems customized to every millimeter with sensor LED rails and organizer trays.',
    startingAt: '₹78,000 onwards',
    warranty: '10-Year Mechanism Warranty',
    image: '/images/bedroom-wardrobe.jpg',
    highlights: ['AntiBubble Laminate Bonding', 'Soft-Close Tandem Drawers', 'Tinted Glass & Aluminum Frames'],
    calculatorTarget: 'wardrobe',
  },
  {
    id: 'select-luxury',
    badge: 'Select Atelier',
    title: 'Select Luxury Residences',
    subtitle: 'Bespoke veneers, marble & sculptural lighting',
    description:
      'For penthouses and villas requiring custom stonework, Italian PU lacquer, home automation, and white-glove curation.',
    startingAt: '₹18L onwards',
    warranty: 'Lifetime* Structural Warranty',
    image: '/images/after-finished.jpg',
    highlights: ['Senior Design Director', 'Imported Stone & Veneer Library', 'Smart KNX / Lutron Prep'],
    calculatorTarget: 'home',
  },
  {
    id: 'renovations',
    badge: 'Structural Renewal',
    title: 'Home Renovations',
    subtitle: 'Complete gut-and-transform civil upgrades',
    description:
      'Upgrade older apartments with re-tiled flooring, concealed plumbing, electrical rewiring, acoustic windows, and modular carpentry.',
    startingAt: '₹6.2L onwards',
    warranty: '10-Year Workmanship Guarantee',
    image: '/images/dining-study.jpg',
    highlights: ['Demolition & Debris Management', 'Waterproofing & Rewiring', 'Live Milestone Photo Logs'],
    calculatorTarget: 'home',
  },
  {
    id: 'experience-centres',
    badge: 'Physical Studios',
    title: 'Experience Centres',
    subtitle: 'See, touch & test 2,400+ curated materials',
    description:
      'Walk through full-scale mockups, test Blum hardware resistance, and compare lighting temperatures under real architectural rigs.',
    startingAt: 'Free Studio Visit',
    warranty: '1-on-1 Designer Consultation',
    image: '/images/experience-centre.jpg',
    highlights: ['28 Studios Across India', 'Live VR 3D Walkthroughs', 'Material Sample Takeaway Kit'],
    calculatorTarget: 'home',
  },
];

export const DESIGN_IDEAS: DesignIdea[] = [
  {
    id: 'idea-1',
    title: 'Warm Travertine & Fluted Walnut Living Suite',
    room: 'Living Room',
    style: 'Warm Minimalist',
    sizeSqFt: '280 sq. ft.',
    estimatedCost: '₹4.2L',
    numericCost: 420000,
    materials: ['Fluted American Walnut', 'Honed Travertine', 'Bouclé Upholstery'],
    image: '/images/hero-living.jpg',
    designerNote: 'Concealed perimeter cove lighting washes the plaster wall without visible fixtures.',
    featuredWide: true,
  },
  {
    id: 'idea-2',
    title: 'Calacatta Waterfall Island & Taupe Kitchen',
    room: 'Kitchen',
    style: 'Contemporary Luxe',
    sizeSqFt: '165 sq. ft.',
    estimatedCost: '₹5.8L',
    numericCost: 580000,
    materials: ['Matte Taupe Lacquer', '20mm Calacatta Quartz', 'Brushed Brass Profiles'],
    image: '/images/kitchen-studio.jpg',
    designerNote: 'Double oven tower and recessed handle Gola profile preserve clean architectural sightlines.',
    featuredWide: true,
  },
  {
    id: 'idea-3',
    title: 'Smoked Glass & Oak Sensor Wardrobe Suite',
    room: 'Wardrobe',
    style: 'Modern',
    sizeSqFt: '110 sq. ft.',
    estimatedCost: '₹2.45L',
    numericCost: 245000,
    materials: ['Anodized Bronze Aluminum', 'Tinted Fluted Glass', 'Natural White Oak'],
    image: '/images/bedroom-wardrobe.jpg',
    designerNote: 'Motion-activated 3000K LED strips inside carcass verticals turn storage into a quiet display.',
  },
  {
    id: 'idea-4',
    title: 'Limewash Serenity Master Bedroom',
    room: 'Master Bedroom',
    style: 'Japandi',
    sizeSqFt: '210 sq. ft.',
    estimatedCost: '₹3.6L',
    numericCost: 360000,
    materials: ['Mineral Limewash Paint', 'Linen Headboard', 'Wide-Plank Engineered Oak'],
    image: '/images/bedroom-wardrobe.jpg',
    designerNote: 'Low platform geometry opens vertical airiness while bedside brass pendants free nightstand space.',
  },
  {
    id: 'idea-5',
    title: 'Ribbed Glass Study & Home Office Nook',
    room: 'Home Office',
    style: 'Warm Minimalist',
    sizeSqFt: '130 sq. ft.',
    estimatedCost: '₹2.2L',
    numericCost: 220000,
    materials: ['Reeded Glass Partition', 'Smoked Oak Veneer', 'Acoustic Felt Backing'],
    image: '/images/dining-study.jpg',
    designerNote: 'Sliding ribbed glass separates deep work acoustics from the dining space without blocking daylight.',
  },
  {
    id: 'idea-6',
    title: 'Acoustic Timber Slat False Ceiling & Media Wall',
    room: 'False Ceiling',
    style: 'Contemporary Luxe',
    sizeSqFt: '310 sq. ft.',
    estimatedCost: '₹1.85L',
    numericCost: 185000,
    materials: ['Acoustic Timber Slats', 'Saint-Gobain Gypsum', 'Concealed COB Spots'],
    image: '/images/after-finished.jpg',
    designerNote: 'Perimeter cove drop preserves maximum central ceiling height while hiding all linear track drivers.',
  },
  {
    id: 'idea-7',
    title: 'Solid Walnut 6-Seater Dining & Bookcase Wall',
    room: 'Dining Room',
    style: 'Warm Minimalist',
    sizeSqFt: '190 sq. ft.',
    estimatedCost: '₹3.4L',
    numericCost: 340000,
    materials: ['Fluted White Oak', 'Solid Walnut Table', 'Warm Grazing LEDs'],
    image: '/images/dining-study.jpg',
    designerNote: 'Built-in display niches integrate dimmable shelf lighting to highlight ceramics and glassware.',
  },
  {
    id: 'idea-8',
    title: 'Travertine Console & Concealed Foyer Entry',
    room: 'Foyer',
    style: 'Modern',
    sizeSqFt: '65 sq. ft.',
    estimatedCost: '₹1.15L',
    numericCost: 115000,
    materials: ['Honed Travertine Slab', 'Fluted Shoe Cabinet', 'Warm Mirror Halo'],
    image: '/images/experience-centre.jpg',
    designerNote: 'Float-mounted shoe storage keeps the entry floor uninterrupted and effortless to sweep.',
  },
  {
    id: 'idea-9',
    title: 'Calm Convertible Guest & Study Bedroom',
    room: 'Guest Bedroom',
    style: 'Japandi',
    sizeSqFt: '155 sq. ft.',
    estimatedCost: '₹2.75L',
    numericCost: 275000,
    materials: ['Matte Sage Laminate', 'Oak Wall Desk', 'Hidden Storage Bed'],
    image: '/images/bedroom-wardrobe.jpg',
    designerNote: 'Doubles as a quiet reading retreat during the week and a serene guest suite on weekends.',
  },
];

export const PORTFOLIO_HOMES: PortfolioHome[] = [
  {
    id: 'blr-penthouse',
    title: 'Modern 4 BHK Penthouse, Indiranagar',
    location: 'Bengaluru',
    config: '4 BHK Penthouse',
    area: '2,850 sq. ft.',
    budget: '₹24.5 Lakhs',
    timeline: '52 Days',
    style: 'Warm Minimalist',
    image: '/images/hero-living.jpg',
    summary:
      'Complete turnkey interiors featuring fluted walnut architectural paneling, travertine dining centerpiece, and a dry/wet dual modular kitchen.',
    deliverables: ['Island Kitchen + Utility', '4 Floor-to-Ceiling Wardrobes', 'Acoustic False Ceiling', 'Custom Media Wall'],
    homeownerQuote:
      'Every millimeter matched the 3D render we approved in week two. Moving in on day 52 without chasing a single contractor was surreal.',
    homeownerName: 'Rohan & Meera Deshmukh',
  },
  {
    id: 'noida-contemporary',
    title: 'Contemporary 4 BHK Residence, Sector 128',
    location: 'Noida',
    config: '4 BHK Apartment',
    area: '2,420 sq. ft.',
    budget: '₹19.8 Lakhs',
    timeline: '45 Days',
    style: 'Contemporary Luxe',
    image: '/images/kitchen-studio.jpg',
    summary:
      'Designed around a high-traffic Calacatta quartz island kitchen and smoked-glass walk-in closet with integrated smart scene dimming.',
    deliverables: ['U-Shaped Quartz Kitchen', 'Walk-In Dressing Suite', 'Home Study Partition', '146-Point QC Handover'],
    homeownerQuote:
      'The itemized BOQ stayed locked from day one. Seeing the live site tracker photos every Friday kept us stress-free.',
    homeownerName: 'Vikramaditya & Ananya Sethi',
  },
  {
    id: 'mum-bandra-2bhk',
    title: 'Space-Maximized 2 BHK Sea-View Flat, Bandra',
    location: 'Mumbai',
    config: '2 BHK Flat',
    area: '1,040 sq. ft.',
    budget: '₹11.4 Lakhs',
    timeline: '41 Days',
    style: 'Japandi',
    image: '/images/bedroom-wardrobe.jpg',
    summary:
      'Smart storage engineering in a compact coastal footprint using moisture-resistant AquaBloc marine ply and sliding fluted glass partitions.',
    deliverables: ['Parallel AquaBloc Kitchen', '2 Sliding Glass Wardrobes', 'Convertible Study-Dining', 'Limewash Accent Walls'],
    homeownerQuote:
      'In Mumbai, every square inch matters. Our designer carved out a full study nook and extra pantry storage without cramping the living room.',
    homeownerName: 'Siddharth & Kavita Nair',
  },
  {
    id: 'hyd-jubilee-3bhk',
    title: 'Sunlit 3 BHK Family Home, Jubilee Hills',
    location: 'Hyderabad',
    config: '3 BHK Home',
    area: '1,890 sq. ft.',
    budget: '₹15.2 Lakhs',
    timeline: '45 Days',
    style: 'Warm Minimalist',
    image: '/images/dining-study.jpg',
    summary:
      'Open-plan living-dining connected by custom oak joinery, warm 3000K architectural lighting, and kid-safe rounded stone edges.',
    deliverables: ['L-Shaped Tall-Unit Kitchen', '3 Soft-Close Wardrobes', 'Bespoke Dining Credenza', 'Full False Ceiling'],
    homeownerQuote:
      'The finish quality on the PU shutters and silent drawers feels genuinely European. Worth every rupee.',
    homeownerName: 'Pranav & Shreya Reddy',
  },
];

export const ENGINEERING_TECH: TechModule[] = [
  {
    id: 'durabuild',
    name: 'DuraBuild™',
    tagline: 'Precision CNC Cabinet Architecture',
    metric: '2.4×',
    metricLabel: 'Higher Screw-Holding Strength',
    description:
      'Factory-engineered 18mm calibrated BWR & HDHMR panels machined to ±0.2mm tolerances with metal dowel-and-cam locking instead of hand-nailed site carpentry.',
    specs: ['±0.2mm CNC precision cut', 'Zero visible screw heads', 'Load-tested to 120 kg/shelf'],
  },
  {
    id: 'aquabloc',
    name: 'AquaBloc™',
    tagline: 'Hermetic Moisture-Lock Edge Sealing',
    metric: '72 hr',
    metricLabel: 'Zero-Swell Immersion Tested',
    description:
      'German PUR hot-melt adhesive bonds 0.8mm–2mm ABS edge-banding on all four sides of every panel, sealing out kitchen steam, coastal humidity, and mopping splashes.',
    specs: ['4-side PUR moisture barrier', 'Anti-fungal core treatment', 'Ideal for sink & coastal zones'],
  },
  {
    id: 'antibubble',
    name: 'AntiBubble™',
    tagline: 'Vacuum-Pressed Seamless Laminates',
    metric: '100%',
    metricLabel: 'Zero-Warp Flatness Guarantee',
    description:
      'Automated cold-press lamination under uniform hydraulic pressure eliminates trapped air pockets, peeling corners, and surface ripples over decades of thermal cycles.',
    specs: ['High-pressure hydraulic bonding', 'Scratch & UV-fade resistant', 'Velvet-touch anti-fingerprint'],
  },
  {
    id: 'qc146',
    name: '146-Point QC',
    tagline: 'Laser-Aligned On-Site Commissioning',
    metric: '45 Days',
    metricLabel: 'Guaranteed Move-In Timeline',
    description:
      'Every project passes 146 standardized checks — from laser floor-level calibration and concealed pressure-tested plumbing to soft-close torque inspection.',
    specs: ['Digital milestone photo log', 'Fixed-price BOQ lock', 'Deep-cleaned turnkey handover'],
  },
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Explore & Plan',
    duration: 'Days 1–4',
    summary: 'Meet your architect online or at an Experience Centre, lock your floorplan scope, and get an itemized baseline quote.',
    milestone: 'Free 3D Concept & Quote',
  },
  {
    step: '02',
    title: 'Secure Your Slot',
    duration: 'Days 5–7',
    summary: 'Pay a 10% booking retainer to freeze raw material prices, assign your project manager, and initiate laser site measurement.',
    milestone: '10% Booking · Price Lock',
  },
  {
    step: '03',
    title: 'Design & Customize',
    duration: 'Days 8–18',
    summary: 'Review photorealistic 3D walkthroughs, touch physical veneer & quartz swatches, and approve your final Bill of Quantities.',
    milestone: '40% Production Sign-Off',
  },
  {
    step: '04',
    title: 'Precision Build',
    duration: 'Days 19–40',
    summary: 'While civil, ceiling, and electrical prep happen on-site, your modular units are CNC-crafted in our automated facility.',
    milestone: '45% Dispatch & Install',
  },
  {
    step: '05',
    title: 'Move In & Enjoy',
    duration: 'Days 41–45',
    summary: 'Final 146-point quality sign-off, deep cleaning, and digital handover of your Lifetime* Warranty certificate.',
    milestone: '5% Handover · Keys Ready',
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    homeowner: 'Arjun & Niharika Kulkarni',
    city: 'Bengaluru',
    projectType: '3 BHK Full Home · Whitefield',
    rating: 5,
    quote:
      'What stood out was transparency. The live BOQ breakdown matched our final invoice to the rupee, and the AquaBloc kitchen has held up effortlessly.',
    budgetRange: '₹14.6 Lakhs',
    designer: 'Tanvi Rao, Senior Architect',
  },
  {
    id: 'rev-2',
    homeowner: 'Dr. Sandeep & Ritu Malhotra',
    city: 'Gurugram',
    projectType: '4 BHK Select Luxe · DLF Phase 5',
    rating: 5,
    quote:
      'Testing the actual fluted glass shutters and Blum Legrabox drawers at the Experience Centre gave us complete confidence before placing the order.',
    budgetRange: '₹26.2 Lakhs',
    designer: 'Kabir Mehta, Design Director',
  },
  {
    id: 'rev-3',
    homeowner: 'Sneha & Varun Iyer',
    city: 'Chennai',
    projectType: 'Modular Kitchen & Wardrobes · Adyar',
    rating: 5,
    quote:
      'Chennai humidity usually ruins site-built plywood within three years. Four-side sealed carcasses and factory finish made all the difference.',
    budgetRange: '₹7.8 Lakhs',
    designer: 'Divya Krishnan, Lead Designer',
  },
];

export const EDITORIAL_GUIDES = [
  {
    category: 'Turnkey Planning',
    readTime: '6 min read',
    title: 'Turnkey Interior Design vs. Local Contractor: Cost, Timelines & Warranty Compared',
    excerpt: 'Understand where hidden escalations occur in traditional contracting and how factory-finished modular BOQs protect your budget.',
  },
  {
    category: 'Kitchen Architecture',
    readTime: '5 min read',
    title: 'Open vs. Closed Kitchen: Designing for Indian Cooking Without Compromising Aesthetics',
    excerpt: 'Ribbed glass pocket sliders, 1,400 m³/hr silent baffle chimneys, and dual wet-dry zoning explained.',
  },
  {
    category: 'Storage Ergonomics',
    readTime: '4 min read',
    title: 'Kitchen Trolley & Pantry Hardware: What You Actually Need (And What Wastes Space)',
    excerpt: 'Why tandem box drawers outperform wire baskets and how to plan corner magic units efficiently.',
  },
  {
    category: 'Smart Living',
    readTime: '5 min read',
    title: '2700K vs 4000K Lighting: Layering Ambient, Task & Architectural Grazing Light',
    excerpt: 'How color temperature transforms travertine, walnut veneer, and matte cabinetry from morning to evening.',
  },
];

export const FAQS = [
  {
    q: 'Why do I need an architectural interior partner instead of a local carpenter?',
    a: 'Local site carpentry relies on manual cutting, exposed nails, and uneven hand-pasted laminates that swell with kitchen moisture. Factory-engineered interiors combine CNC ±0.2mm precision, 4-side PUR AquaBloc edge sealing, transparent milestone billing, and a written structural warranty.',
  },
  {
    q: 'What is included in a full turnkey home interior package?',
    a: 'A full turnkey scope covers 3D space planning, modular kitchens, floor-to-ceiling wardrobes, TV and crockery consoles, false ceiling and electrical rewiring, architectural lighting, wall textures/painting, and deep-cleaned handover.',
  },
  {
    q: 'How much do home interiors typically cost?',
    a: 'Essential 2 BHK interiors typically start around ₹4.8L–₹7.5L, Signature 3 BHK homes range from ₹10.5L–₹16.5L, and bespoke Select Luxe residences range from ₹18L upward depending on stone, veneer, and civil scope. Use our live BOQ estimator above for an itemized breakdown.',
  },
  {
    q: 'What are the exact project completion timelines?',
    a: 'Modular-only projects (kitchen + wardrobes) complete in 30–35 days after design sign-off. Full turnkey homes are delivered under our 45-day installation guarantee (60 days for bespoke veneer/civil villas).',
  },
  {
    q: 'How does the Lifetime* Structural Warranty work?',
    a: 'Our Select Luxe and DuraBuild modular carcasses carry structural coverage against manufacturing defects, delamination, and moisture swelling, backed by dedicated after-sales service tickets in 136 cities.',
  },
];
