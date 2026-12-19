export type CalculatorMode = 'home' | 'kitchen' | 'wardrobe';
export type PackageTier = 'essential' | 'signature' | 'luxe';
export type BhkSize = '1 BHK' | '2 BHK' | '3 BHK' | '4 BHK' | 'Villa / Penthouse';
export type KitchenLayout = 'L-Shaped' | 'U-Shaped' | 'Parallel' | 'Straight' | 'Island';
export type WardrobeType = 'Sliding' | 'Hinged' | 'Walk-In';

export interface PackageInfo {
  id: PackageTier;
  name: string;
  subtitle: string;
  coreMaterial: string;
  finishSpec: string;
  hardwareSpec: string;
  warranty: string;
  multiplier: number;
}

export const PACKAGES: Record<PackageTier, PackageInfo> = {
  essential: {
    id: 'essential',
    name: 'Essential (Vesta)',
    subtitle: 'Smart, durable modular essentials for budget-conscious homes',
    coreMaterial: 'Engineered HDHMR & Commercial Plywood',
    finishSpec: 'Matte / Suede AntiBubble Laminate',
    hardwareSpec: 'Soft-close hinges & telescopic channels',
    warranty: '10-Year Modular Warranty',
    multiplier: 1.0,
  },
  signature: {
    id: 'signature',
    name: 'Signature',
    subtitle: 'Balanced luxury with moisture-sealed edges and designer finishes',
    coreMaterial: 'BWR Marine Ply + AquaBloc Sealed HDHMR',
    finishSpec: 'Acrylic Gloss, Fluted Laminate & PU Trim',
    hardwareSpec: 'Blum / Hettich Soft-Close Tandem Boxes',
    warranty: '15-Year Comprehensive Warranty',
    multiplier: 1.38,
  },
  luxe: {
    id: 'luxe',
    name: 'Select Luxe',
    subtitle: 'Bespoke architectural millwork, Italian veneers & natural stone',
    coreMaterial: 'Calibrated Birch Ply + Aluminum Profile Frames',
    finishSpec: 'PU Lacquer, Natural Fluted Teak & Backlit Glass',
    hardwareSpec: 'Blum Legrabox Motion + Concealed LED Sensors',
    warranty: 'Lifetime* Structural Warranty',
    multiplier: 1.85,
  },
};

export interface BoqLineItem {
  category: string;
  description: string;
  amount: number;
}

export interface HomeEstimateInput {
  bhk: BhkSize;
  carpetArea: number;
  tier: PackageTier;
  kitchenIncluded: boolean;
  wardrobeCount: number;
  falseCeiling: boolean;
  paintingAndWall: boolean;
  tvAndCrockeryUnit: boolean;
  smartLighting: boolean;
}

export interface KitchenEstimateInput {
  layout: KitchenLayout;
  lengthFt: number;
  widthFt: number;
  tier: PackageTier;
  tallUnit: boolean;
  builtInAppliances: boolean;
  quartzCountertop: boolean;
}

export interface WardrobeEstimateInput {
  type: WardrobeType;
  widthFt: number;
  heightFt: number;
  tier: PackageTier;
  loft: boolean;
  mirrorOrFlutedGlass: boolean;
  internalOrganizers: boolean;
}

export function formatINR(amount: number): string {
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs.toFixed(2)}L`;
  }
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function formatINRFull(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function computeHomeEstimate(input: HomeEstimateInput) {
  const m = PACKAGES[input.tier].multiplier;
  const items: BoqLineItem[] = [];

  if (input.kitchenIncluded) {
    const baseKitchen = input.bhk === '1 BHK' ? 165000 : input.bhk === '2 BHK' ? 225000 : input.bhk === '3 BHK' ? 275000 : 350000;
    items.push({
      category: 'Modular Kitchen',
      description: `${PACKAGES[input.tier].coreMaterial} carcasses with AquaBloc sealing & hardware`,
      amount: Math.round(baseKitchen * m),
    });
  }

  if (input.wardrobeCount > 0) {
    const perWardrobe = 78000;
    items.push({
      category: `Modular Wardrobes (${input.wardrobeCount} units)`,
      description: `Floor-to-loft wardrobes with ${PACKAGES[input.tier].finishSpec}`,
      amount: Math.round(input.wardrobeCount * perWardrobe * m),
    });
  }

  if (input.tvAndCrockeryUnit) {
    const livingStorage = input.carpetArea * 95;
    items.push({
      category: 'Living & Dining Joinery',
      description: 'Floating TV media console, fluted wall paneling & crockery bar unit',
      amount: Math.round(livingStorage * m),
    });
  }

  if (input.falseCeiling) {
    const ceilingCost = input.carpetArea * 115;
    items.push({
      category: 'False Ceiling & Electricals',
      description: 'Saint-Gobain gypsum cove ceiling, recessed spot wiring & dimmer circuits',
      amount: Math.round(ceilingCost * (0.9 + (m - 1) * 0.45)),
    });
  }

  if (input.paintingAndWall) {
    const paintCost = input.carpetArea * 68;
    items.push({
      category: 'Surface Finishes & Wall Textures',
      description: 'Low-VOC washable emulsion, limewash/textured feature wall & putty prep',
      amount: Math.round(paintCost * (0.95 + (m - 1) * 0.4)),
    });
  }

  if (input.smartLighting) {
    const lightCost = input.carpetArea * 48;
    items.push({
      category: 'Architectural Lighting Package',
      description: 'Warm 3000K architectural COB spots, profile strips & wardrobe sensors',
      amount: Math.round(lightCost * m),
    });
  }

  // Design & project management fee (transparently shown)
  const subtotal = items.reduce((s, i) => s + i.amount, 0);
  const designAndPM = Math.round(subtotal * 0.06);
  items.push({
    category: '3D Design, Engineering & 45-Day Execution',
    description: 'Dedicated architect, site supervisor, 146-point QC & deep clean handover',
    amount: designAndPM,
  });

  const total = subtotal + designAndPM;
  const timelineDays = input.tier === 'luxe' ? 60 : 45;
  return { items, total, minRange: Math.round(total * 0.93), maxRange: Math.round(total * 1.07), timelineDays };
}

export function computeKitchenEstimate(input: KitchenEstimateInput) {
  const m = PACKAGES[input.tier].multiplier;
  const layoutFactor: Record<KitchenLayout, number> = {
    Straight: 1.0,
    Parallel: 1.45,
    'L-Shaped': 1.35,
    'U-Shaped': 1.7,
    Island: 2.05,
  };
  const runningFt = (input.lengthFt + input.widthFt) * layoutFactor[input.layout] * 0.72;
  const items: BoqLineItem[] = [
    {
      category: `${input.layout} Modular Carcass & Shutters`,
      description: `${Math.round(runningFt)} running ft · ${PACKAGES[input.tier].coreMaterial}`,
      amount: Math.round(runningFt * 14200 * m),
    },
    {
      category: 'Hardware & Pull-Out Systems',
      description: PACKAGES[input.tier].hardwareSpec,
      amount: Math.round(46000 * m),
    },
  ];
  if (input.quartzCountertop) {
    items.push({
      category: 'Engineered Quartz Countertop & Dado',
      description: '20mm stain-resistant Calacatta/solid quartz with undermount sink cutout',
      amount: Math.round(runningFt * 3800 * (0.9 + (m - 1) * 0.35)),
    });
  }
  if (input.tallUnit) {
    items.push({
      category: 'Pantry Tall Unit',
      description: '2100mm tall larder pull-out with adjustable chrome/anthracite baskets',
      amount: Math.round(54000 * m),
    });
  }
  if (input.builtInAppliances) {
    items.push({
      category: 'Built-in Hob, Chimney & Oven Tower Prep',
      description: 'Concealed ducting, appliance housing & heat-shielded cabinet carcass',
      amount: Math.round(68000 * (0.9 + (m - 1) * 0.3)),
    });
  }

  const total = items.reduce((s, i) => s + i.amount, 0);
  return { items, total, minRange: Math.round(total * 0.94), maxRange: Math.round(total * 1.06), timelineDays: 35 };
}

export function computeWardrobeEstimate(input: WardrobeEstimateInput) {
  const m = PACKAGES[input.tier].multiplier;
  const sqFt = input.widthFt * input.heightFt;
  const typeRate: Record<WardrobeType, number> = {
    Hinged: 1650,
    Sliding: 2050,
    'Walk-In': 2550,
  };
  const items: BoqLineItem[] = [
    {
      category: `${input.type} Wardrobe Structure (${sqFt} sq. ft.)`,
      description: `${input.widthFt} ft × ${input.heightFt} ft · ${PACKAGES[input.tier].finishSpec}`,
      amount: Math.round(sqFt * typeRate[input.type] * m),
    },
  ];
  if (input.loft) {
    items.push({
      category: 'Overhead Storage Loft',
      description: `${input.widthFt} ft × 2 ft matching shutter loft with hydraulic stays`,
      amount: Math.round(input.widthFt * 2 * 1350 * m),
    });
  }
  if (input.mirrorOrFlutedGlass) {
    items.push({
      category: 'Tinted Fluted Glass / Full-Length Mirror Panel',
      description: 'Anodized brushed aluminum profile frame with toughened 5mm glass',
      amount: Math.round(28500 * (0.9 + (m - 1) * 0.35)),
    });
  }
  if (input.internalOrganizers) {
    items.push({
      category: 'Internal Accessory Suite',
      description: 'Velvet-lined jewelry drawer, trouser pull-out, sensor LED hanging rod',
      amount: Math.round(24000 * m),
    });
  }

  const total = items.reduce((s, i) => s + i.amount, 0);
  return { items, total, minRange: Math.round(total * 0.94), maxRange: Math.round(total * 1.06), timelineDays: 30 };
}

export function computeMonthlyEmi(principal: number, months: number, annualRate = 10.5): number {
  const r = annualRate / 12 / 100;
  if (months <= 0) return principal;
  return Math.round((principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1));
}
