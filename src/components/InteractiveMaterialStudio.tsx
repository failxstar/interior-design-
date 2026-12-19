import { useState } from 'react';
import { Sun, Moon, Layers, Sparkles, Check, Info, ArrowUpRight } from 'lucide-react';
import { formatINRFull } from '../data/estimator';

interface StudioHotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  spec: string;
  brand: string;
  priceDelta: string;
  detail: string;
}

interface FinishOption {
  id: string;
  name: string;
  swatch: string;
  textureLabel: string;
  filterCss: string;
  ratePerSqFt: number;
  durability: string;
}

const CABINET_FINISHES: FinishOption[] = [
  {
    id: 'taupe',
    name: 'Matte Cashmere Taupe',
    swatch: '#9B8F82',
    textureLabel: 'Anti-Fingerprint PU Lacquer',
    filterCss: 'saturate(1.0) contrast(1.02)',
    ratePerSqFt: 1950,
    durability: '9.4 / 10 Scratch Shield',
  },
  {
    id: 'walnut',
    name: 'Fluted American Walnut',
    swatch: '#6B4C3B',
    textureLabel: 'Natural Quarter-Cut Veneer',
    filterCss: 'sepia(0.16) saturate(1.12) contrast(1.04)',
    ratePerSqFt: 2450,
    durability: '9.1 / 10 UV Satin Seal',
  },
  {
    id: 'sage',
    name: 'Botanical Sage Matte',
    swatch: '#6C7D6B',
    textureLabel: 'AquaBloc Zero-Bubble Acrylic',
    filterCss: 'hue-rotate(12deg) saturate(0.92) contrast(1.03)',
    ratePerSqFt: 2150,
    durability: '9.6 / 10 Moisture Lock',
  },
  {
    id: 'ivory',
    name: 'Warm Limestone Ivory',
    swatch: '#E4DDD2',
    textureLabel: 'Satin Nano-Ceramic Laminate',
    filterCss: 'brightness(1.06) saturate(0.88)',
    ratePerSqFt: 1780,
    durability: '9.2 / 10 Stain Proof',
  },
];

const COUNTERTOP_OPTIONS = [
  { id: 'calacatta', name: 'Calacatta Vein Quartz (20mm)', swatch: '#F2EFEA', addRate: 420 },
  { id: 'marquina', name: 'Nero Marquina Matte Quartz', swatch: '#2B2928', addRate: 510 },
  { id: 'terrazzo', name: 'Honed Mineral Terrazzo', swatch: '#D6CFC3', addRate: 460 },
];

const HARDWARE_OPTIONS = [
  { id: 'brass', name: 'Brushed Champagne Brass', swatch: '#C6A46A', addFlat: 18500 },
  { id: 'matte-black', name: 'Anodized Obsidian Black', swatch: '#211C1C', addFlat: 14500 },
  { id: 'titanium', name: 'Satin Brushed Titanium', swatch: '#8E9296', addFlat: 16500 },
];

const HOTSPOTS_BY_SCENE: Record<'kitchen' | 'living', StudioHotspot[]> = {
  kitchen: [
    {
      id: 'island',
      x: 52,
      y: 66,
      title: 'Mitered Waterfall Quartz Island',
      spec: '20mm Engineered Non-Porous Quartz · 45° Mitred Edge',
      brand: 'KalingaStone / Caesarstone Series',
      priceDelta: '₹1,18,000',
      detail: 'Stain-proof, zero-sealant slab cantilevered by 300mm for breakfast seating.',
    },
    {
      id: 'gola',
      x: 24,
      y: 52,
      title: 'AquaBloc™ Handleless Gola Carcass',
      spec: '18mm BWR Marine Ply · 0.8mm PUR Edge Seal',
      brand: 'DuraBuild Factory Line',
      priceDelta: '₹1,92,000',
      detail: 'Hermetically sealed on all 4 edges against steam, sink splashes, and coastal humidity.',
    },
    {
      id: 'lighting',
      x: 42,
      y: 35,
      title: 'Recessed 3000K Task Grazing Profile',
      spec: 'CRI 95+ Aluminum Diffuser · Touch Dimmer',
      brand: 'Lutron / Osram Architectural',
      priceDelta: '₹22,500',
      detail: 'Eliminates counter shadows during prep while doubling as soft evening ambient light.',
    },
    {
      id: 'tall-oven',
      x: 78,
      y: 44,
      title: 'Ventilated Appliance & Pantry Tower',
      spec: 'Heat-Shielded Carcass + Blum Legrabox Runners',
      brand: 'Blum Austria · Soft Motion',
      priceDelta: '₹76,000',
      detail: 'Tested to 70kg dynamic drawer load with integrated rear heat-chimney ventilation.',
    },
  ],
  living: [
    {
      id: 'fluted-wall',
      x: 26,
      y: 42,
      title: 'Acoustic Fluted Walnut Panelling',
      spec: '18mm Quarter-Cut Veneer over Acoustic Felt',
      brand: 'Livora Select Millwork',
      priceDelta: '₹94,000',
      detail: 'Absorbs mid-frequency room echo while hiding concealed TV and router conduits.',
    },
    {
      id: 'cove',
      x: 50,
      y: 16,
      title: 'Zero-Glare Perimeter Cove Ceiling',
      spec: 'Saint-Gobain 12.5mm Gypsum + Indirect LED Wash',
      brand: 'Architectural Ceiling Spec',
      priceDelta: '₹68,000',
      detail: 'Drops only 100mm along the perimeter to preserve full ceiling height in the center.',
    },
    {
      id: 'travertine-table',
      x: 48,
      y: 72,
      title: 'Honed Travertine Centerpiece Console',
      spec: 'Matte Pore-Filled Natural Stone Block',
      brand: 'Select Atelier Curated',
      priceDelta: '₹54,000',
      detail: 'Rounded bullnose safety edges with matte sealer protecting against coffee rings.',
    },
  ],
};

interface InteractiveMaterialStudioProps {
  onBookWithSpec: (specSummary: string) => void;
}

export function InteractiveMaterialStudio({ onBookWithSpec }: InteractiveMaterialStudioProps) {
  const [scene, setScene] = useState<'kitchen' | 'living'>('kitchen');
  const [finishId, setFinishId] = useState('taupe');
  const [counterId, setCounterId] = useState('calacatta');
  const [hardwareId, setHardwareId] = useState('brass');
  const [lightingMood, setLightingMood] = useState<'warm' | 'daylight'>('warm');
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeSpotId, setActiveSpotId] = useState<string>('island');

  const finish = CABINET_FINISHES.find((f) => f.id === finishId) ?? CABINET_FINISHES[0];
  const counter = COUNTERTOP_OPTIONS.find((c) => c.id === counterId) ?? COUNTERTOP_OPTIONS[0];
  const hardware = HARDWARE_OPTIONS.find((h) => h.id === hardwareId) ?? HARDWARE_OPTIONS[0];
  const spots = HOTSPOTS_BY_SCENE[scene];
  const activeSpot = spots.find((s) => s.id === activeSpotId) ?? spots[0];

  const estimatedModuleRate = finish.ratePerSqFt + counter.addRate;
  const sampleSuiteEstimate = estimatedModuleRate * 185 + hardware.addFlat;

  const sceneImg = scene === 'kitchen' ? '/images/kitchen-studio.jpg' : '/images/hero-living.jpg';
  const lightingOverlay =
    lightingMood === 'warm' ? 'rgba(225, 165, 95, 0.12)' : 'rgba(215, 232, 250, 0.08)';

  return (
    <div className="bg-arch-grid-dark bg-[var(--wine)] py-14 text-[var(--ivory)] md:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 border-b border-[var(--line-light)] pb-7 lg:flex-row lg:items-end">
          <div>
            <div className="ui-eyebrow text-[var(--gold)]">
              <Sparkles className="h-3.5 w-3.5" />
              Live Material &amp; Lighting Explorer
            </div>
            <h3 className="statement statement-light mt-2 text-3xl text-[var(--ivory)] sm:text-5xl">
              Touch finishes &amp; <em>architectural hotspots</em>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setScene('kitchen');
                setActiveSpotId('island');
              }}
              className={`rounded-full px-4 py-2 text-[11px] font-bold tracking-[0.14em] uppercase transition ${
                scene === 'kitchen'
                  ? 'bg-[var(--gold)] text-[var(--wine)]'
                  : 'border border-white/25 text-[var(--ivory)]/80 hover:border-[var(--gold)]'
              }`}
            >
              Modular Kitchen Suite
            </button>
            <button
              type="button"
              onClick={() => {
                setScene('living');
                setActiveSpotId('fluted-wall');
              }}
              className={`rounded-full px-4 py-2 text-[11px] font-bold tracking-[0.14em] uppercase transition ${
                scene === 'living'
                  ? 'bg-[var(--gold)] text-[var(--wine)]'
                  : 'border border-white/25 text-[var(--ivory)]/80 hover:border-[var(--gold)]'
              }`}
            >
              Living Architecture
            </button>
            <button
              type="button"
              onClick={() => setShowHotspots(!showHotspots)}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-semibold transition ${
                showHotspots
                  ? 'border-[var(--gold)]/60 bg-[var(--burgundy)] text-[var(--gold)]'
                  : 'border-white/20 text-white/75 hover:bg-white/10'
              }`}
            >
              <Info className="h-3.5 w-3.5" />
              {showHotspots ? 'Hotspots On' : 'Hotspots Off'}
            </button>
          </div>
        </div>

        {/* Main Studio Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Viewport */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[var(--gold)]/25 bg-[#1b090e] shadow-[var(--shadow-deep)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={sceneImg}
                  alt={scene === 'kitchen' ? 'Modular Kitchen Studio' : 'Living Room Studio'}
                  style={{ filter: finish.filterCss }}
                  className="h-full w-full object-cover transition-all duration-700"
                />
                <div
                  className="pointer-events-none absolute inset-0 transition-colors duration-500"
                  style={{ backgroundColor: lightingOverlay, mixBlendMode: 'soft-light' }}
                />

                {/* Clickable Architectural Hotspots */}
                {showHotspots &&
                  spots.map((spot) => {
                    const isActive = spot.id === activeSpot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveSpotId(spot.id)}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        aria-label={`Inspect ${spot.title}`}
                        className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ${
                          isActive ? 'z-20 scale-115' : 'z-10 hover:scale-110'
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg transition ${
                            isActive
                              ? 'border-[var(--ivory)] bg-[var(--gold)] text-[var(--wine)]'
                              : 'border-[var(--gold)]/85 bg-[var(--burgundy)]/90 text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--wine)]'
                          }`}
                        >
                          <span className="h-2 w-2 rounded-full bg-current" />
                        </span>
                        <span className="pointer-events-none absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--wine)]/95 px-3 py-1 text-[11px] font-medium text-[var(--gold)] shadow-lg group-hover:block">
                          {spot.title}
                        </span>
                      </button>
                    );
                  })}
              </div>

              {/* Bottom Viewport Strip */}
              <div className="flex flex-col justify-between gap-4 border-t border-[var(--line-light)] bg-[var(--burgundy)]/70 p-5 sm:flex-row sm:items-center">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[var(--gold)] uppercase">
                    <span>Selected Component</span>
                    <span>·</span>
                    <span>{activeSpot.brand}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-baseline gap-3">
                    <h4 className="font-display text-xl font-medium text-white">{activeSpot.title}</h4>
                    <span className="rounded-full bg-[var(--wine)] px-2.5 py-0.5 text-xs font-semibold text-[var(--gold)] tabular-nums">
                      {activeSpot.priceDelta}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ivory)]/75">{activeSpot.detail}</p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--gold)]/30 bg-[var(--wine)] p-1">
                  <button
                    type="button"
                    onClick={() => setLightingMood('warm')}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                      lightingMood === 'warm'
                        ? 'bg-[var(--gold)] text-[var(--wine)]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    3000K Evening
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightingMood('daylight')}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                      lightingMood === 'daylight'
                        ? 'bg-[var(--ivory)] text-[var(--wine)]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    4500K Daylight
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Configurator Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--gold)]/25 bg-[var(--burgundy)] p-6 lg:col-span-4">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[var(--gold)] uppercase">
                    <Layers className="h-3.5 w-3.5" />
                    1. Cabinetry Surface
                  </span>
                  <span className="text-[11px] text-[var(--ivory)]/70">{finish.durability}</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {CABINET_FINISHES.map((item) => {
                    const active = item.id === finishId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setFinishId(item.id)}
                        className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition ${
                          active
                            ? 'border-[var(--gold)] bg-[var(--wine)]'
                            : 'border-white/15 bg-black/20 hover:border-white/35'
                        }`}
                      >
                        <span
                          className="h-7 w-7 shrink-0 rounded-md border border-white/25"
                          style={{ backgroundColor: item.swatch }}
                        />
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold leading-tight text-white">
                            {item.name}
                          </div>
                          <div className="mt-0.5 text-[10px] leading-tight text-[var(--ivory)]/65">
                            {item.textureLabel}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold tracking-[0.16em] text-[var(--gold)] uppercase">
                  2. Worktop &amp; Stone Slab
                </span>
                <div className="mt-2.5 space-y-2">
                  {COUNTERTOP_OPTIONS.map((c) => {
                    const active = c.id === counterId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCounterId(c.id)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left text-xs transition ${
                          active
                            ? 'border-[var(--gold)] bg-[var(--wine)] text-white'
                            : 'border-white/15 bg-black/20 text-[var(--ivory)]/80 hover:border-white/35'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="h-4 w-4 rounded-full border border-white/30"
                            style={{ backgroundColor: c.swatch }}
                          />
                          {c.name}
                        </span>
                        {active && <Check className="h-3.5 w-3.5 text-[var(--gold)]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold tracking-[0.16em] text-[var(--gold)] uppercase">
                  3. Architectural Hardware
                </span>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {HARDWARE_OPTIONS.map((h) => {
                    const active = h.id === hardwareId;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setHardwareId(h.id)}
                        className={`flex flex-col items-center rounded-xl border px-2 py-2.5 text-center transition ${
                          active
                            ? 'border-[var(--gold)] bg-[var(--wine)] text-white'
                            : 'border-white/15 bg-black/20 text-[var(--ivory)]/75 hover:border-white/35'
                        }`}
                      >
                        <span
                          className="h-4 w-4 rounded-full border border-white/30"
                          style={{ backgroundColor: h.swatch }}
                        />
                        <span className="mt-1.5 text-[11px] font-medium leading-tight">{h.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-white/15 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[var(--ivory)]/75">Configured Suite Estimate</span>
                <span className="text-xs font-semibold text-[var(--gold)] tabular-nums">
                  {formatINRFull(estimatedModuleRate)} / sq. ft.
                </span>
              </div>
              <div className="mt-1 font-display text-3xl font-medium text-white tabular-nums">
                {formatINRFull(sampleSuiteEstimate)}
                <span className="ml-1.5 font-sans text-xs font-normal text-[var(--ivory)]/65">
                  installed turnkey
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onBookWithSpec(
                    `Material Studio Spec: ${scene === 'kitchen' ? 'Modular Kitchen' : 'Living Suite'} · ${finish.name} · ${counter.name} · ${hardware.name} (${formatINRFull(sampleSuiteEstimate)})`
                  )
                }
                className="btn-pill btn-gold mt-4 w-full py-3.5"
              >
                Order Sample Kit &amp; Consult
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
