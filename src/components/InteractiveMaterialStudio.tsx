import { useState } from 'react';
import { Sun, Moon, Layers, Sparkles, Check, Info } from 'lucide-react';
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
  { id: 'brass', name: 'Brushed Champagne Brass', swatch: '#C2A068', addFlat: 18500 },
  { id: 'matte-black', name: 'Anodized Obsidian Black', swatch: '#262423', addFlat: 14500 },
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
    lightingMood === 'warm'
      ? 'rgba(225, 165, 95, 0.10)'
      : 'rgba(215, 232, 250, 0.08)';

  return (
    <section
      id="studio"
      className="bg-arch-grid-dark border-b border-[var(--border-dark)] bg-[var(--surface-dark)] py-20 text-white"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-dark)] pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[#e6a488]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Architectural Studio
            </div>
            <h2 className="font-display mt-3 text-3xl font-medium text-white sm:text-5xl">
              Live Material, Lighting & Hardware Explorer
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setScene('kitchen');
                setActiveSpotId('island');
              }}
              className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
                scene === 'kitchen'
                  ? 'bg-white text-[var(--ink-espresso)]'
                  : 'border border-white/20 text-white/80 hover:bg-white/10'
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
              className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
                scene === 'living'
                  ? 'bg-white text-[var(--ink-espresso)]'
                  : 'border border-white/20 text-white/80 hover:bg-white/10'
              }`}
            >
              Living Architecture
            </button>
            <button
              type="button"
              onClick={() => setShowHotspots(!showHotspots)}
              className={`flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium transition ${
                showHotspots
                  ? 'border-[#e6a488]/60 bg-[#e6a488]/15 text-[#f4d4c5]'
                  : 'border-white/20 text-white/75 hover:bg-white/10'
              }`}
            >
              <Info className="h-3.5 w-3.5" />
              {showHotspots ? 'Hotspots On' : 'Hotspots Off'}
            </button>
          </div>
        </div>

        {/* Main Studio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Viewport */}
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-xl border border-[var(--border-dark)] bg-[#14110f]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={sceneImg}
                  alt={scene === 'kitchen' ? 'Modular Kitchen Studio' : 'Living Room Studio'}
                  style={{ filter: finish.filterCss }}
                  className="h-full w-full object-cover transition-all duration-500"
                />
                {/* Lighting mood tint */}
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
                        className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-transform ${
                          isActive ? 'z-20 scale-110' : 'z-10 hover:scale-110'
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-lg transition ${
                            isActive
                              ? 'border-white bg-[var(--accent-crimson)] text-white'
                              : 'border-white/90 bg-[#1c1815]/85 text-white hover:bg-[var(--accent-crimson)]'
                          }`}
                        >
                          <span className="h-2 w-2 rounded-full bg-current" />
                        </span>
                        <span className="pointer-events-none absolute left-1/2 top-full mt-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded bg-[#1c1815]/95 px-2.5 py-1 text-[11px] font-medium text-white shadow-md group-hover:block">
                          {spot.title}
                        </span>
                      </button>
                    );
                  })}
              </div>

              {/* Bottom Viewport Strip: Active Hotspot + Lighting Toggle */}
              <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-dark)] bg-[#1c1815] p-5 sm:flex-row sm:items-center">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#e6a488]">
                    <span>Selected Component</span>
                    <span>·</span>
                    <span>{activeSpot.brand}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-baseline gap-3">
                    <h3 className="text-base font-semibold text-white">{activeSpot.title}</h3>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-xs font-semibold text-[#f3ece2] tabular-nums">
                      {activeSpot.priceDelta}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#b9afa3]">{activeSpot.detail}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-[#27221e] p-1">
                  <button
                    type="button"
                    onClick={() => setLightingMood('warm')}
                    className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                      lightingMood === 'warm'
                        ? 'bg-[#d99962] text-[#1c1815]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    3000K Evening
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightingMood('daylight')}
                    className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                      lightingMood === 'daylight'
                        ? 'bg-white text-[#1c1815]'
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
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] p-6 lg:col-span-4">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-semibold text-[#e6a488]">
                    <Layers className="h-3.5 w-3.5" />
                    1. Cabinetry Surface Finish
                  </span>
                  <span className="text-xs text-[#b9afa3]">{finish.durability}</span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {CABINET_FINISHES.map((item) => {
                    const active = item.id === finishId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setFinishId(item.id)}
                        className={`flex items-center gap-2.5 rounded-lg border p-2.5 text-left transition ${
                          active
                            ? 'border-[#e6a488] bg-white/10'
                            : 'border-white/10 bg-black/20 hover:border-white/25'
                        }`}
                      >
                        <span
                          className="h-7 w-7 shrink-0 rounded-md border border-white/20"
                          style={{ backgroundColor: item.swatch }}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-white">{item.name}</div>
                          <div className="truncate text-[10px] text-[#b9afa3]">{item.textureLabel}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-[#e6a488]">2. Worktop & Stone Slab</span>
                <div className="mt-2.5 space-y-2">
                  {COUNTERTOP_OPTIONS.map((c) => {
                    const active = c.id === counterId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCounterId(c.id)}
                        className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                          active
                            ? 'border-[#e6a488] bg-white/10 text-white'
                            : 'border-white/10 bg-black/20 text-[#d0c7bc] hover:border-white/25'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="h-4 w-4 rounded-full border border-white/30"
                            style={{ backgroundColor: c.swatch }}
                          />
                          {c.name}
                        </span>
                        {active && <Check className="h-3.5 w-3.5 text-[#e6a488]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-[#e6a488]">3. Architectural Hardware</span>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {HARDWARE_OPTIONS.map((h) => {
                    const active = h.id === hardwareId;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setHardwareId(h.id)}
                        className={`flex flex-col items-center rounded-lg border px-2 py-2.5 text-center transition ${
                          active
                            ? 'border-[#e6a488] bg-white/10 text-white'
                            : 'border-white/10 bg-black/20 text-[#c9bfb4] hover:border-white/25'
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

            {/* Live Spec Quote Footer */}
            <div className="mt-6 border-t border-[var(--border-dark)] pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[#b9afa3]">Configured Suite Estimate</span>
                <span className="text-xs font-medium text-[#e6a488] tabular-nums">
                  {formatINRFull(estimatedModuleRate)} / sq. ft.
                </span>
              </div>
              <div className="mt-1 text-2xl font-semibold text-white tabular-nums">
                {formatINRFull(sampleSuiteEstimate)}
                <span className="ml-1.5 text-xs font-normal text-[#b9afa3]">installed turnkey</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onBookWithSpec(
                    `Material Studio Spec: ${scene === 'kitchen' ? 'Modular Kitchen' : 'Living Suite'} · ${finish.name} · ${counter.name} · ${hardware.name} (${formatINRFull(sampleSuiteEstimate)})`
                  )
                }
                className="mt-4 w-full rounded-md bg-[var(--accent-crimson)] py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
              >
                Order Sample Kit & Book Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
