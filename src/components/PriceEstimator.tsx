import { useState, useEffect } from 'react';
import {
  Home,
  UtensilsCrossed,
  DoorClosed,
  Check,
  BookmarkPlus,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import {
  BhkSize,
  CalculatorMode,
  HomeEstimateInput,
  KitchenEstimateInput,
  KitchenLayout,
  PACKAGES,
  PackageTier,
  WardrobeEstimateInput,
  WardrobeType,
  computeHomeEstimate,
  computeKitchenEstimate,
  computeMonthlyEmi,
  computeWardrobeEstimate,
  formatINRFull,
} from '../data/estimator';

export interface SavedEstimateItem {
  id: string;
  title: string;
  tierName: string;
  total: number;
  timelineDays: number;
  summary: string;
}

interface PriceEstimatorProps {
  mode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
  selectedCity: string;
  initialBhk?: BhkSize;
  onSaveEstimate: (estimate: SavedEstimateItem) => void;
  onBookWithEstimate: (summary: string) => void;
}

export function PriceEstimator({
  mode,
  onModeChange,
  selectedCity,
  initialBhk = '3 BHK',
  onSaveEstimate,
  onBookWithEstimate,
}: PriceEstimatorProps) {
  const [tier, setTier] = useState<PackageTier>('signature');
  const [emiMonths, setEmiMonths] = useState(24);
  const [savedNotice, setSavedNotice] = useState(false);

  const [homeInput, setHomeInput] = useState<HomeEstimateInput>({
    bhk: initialBhk,
    carpetArea: 1350,
    tier: 'signature',
    kitchenIncluded: true,
    wardrobeCount: 3,
    falseCeiling: true,
    paintingAndWall: true,
    tvAndCrockeryUnit: true,
    smartLighting: false,
  });

  useEffect(() => {
    const defaultArea =
      initialBhk === '1 BHK'
        ? 650
        : initialBhk === '2 BHK'
        ? 1050
        : initialBhk === '3 BHK'
        ? 1450
        : initialBhk === '4 BHK'
        ? 2100
        : 3000;
    const defaultWardrobes =
      initialBhk === '1 BHK' ? 1 : initialBhk === '2 BHK' ? 2 : initialBhk === '3 BHK' ? 3 : 4;
    setHomeInput((prev) => ({
      ...prev,
      bhk: initialBhk,
      carpetArea: defaultArea,
      wardrobeCount: defaultWardrobes,
    }));
  }, [initialBhk]);

  const [kitchenInput, setKitchenInput] = useState<KitchenEstimateInput>({
    layout: 'L-Shaped',
    lengthFt: 12,
    widthFt: 9,
    tier: 'signature',
    tallUnit: true,
    builtInAppliances: false,
    quartzCountertop: true,
  });

  const [wardrobeInput, setWardrobeInput] = useState<WardrobeEstimateInput>({
    type: 'Sliding',
    widthFt: 8,
    heightFt: 7,
    tier: 'signature',
    loft: true,
    mirrorOrFlutedGlass: true,
    internalOrganizers: true,
  });

  const result =
    mode === 'home'
      ? computeHomeEstimate({ ...homeInput, tier })
      : mode === 'kitchen'
      ? computeKitchenEstimate({ ...kitchenInput, tier })
      : computeWardrobeEstimate({ ...wardrobeInput, tier });

  const monthlyEmi = computeMonthlyEmi(result.total, emiMonths);
  const activePackage = PACKAGES[tier];

  const buildSummaryText = () => {
    if (mode === 'home') {
      return `${homeInput.bhk} (${homeInput.carpetArea} sq.ft) · ${activePackage.name} · ${homeInput.wardrobeCount} Wardrobes`;
    }
    if (mode === 'kitchen') {
      return `${kitchenInput.layout} Modular Kitchen (${kitchenInput.lengthFt}×${kitchenInput.widthFt} ft) · ${activePackage.name}`;
    }
    return `${wardrobeInput.type} Wardrobe (${wardrobeInput.widthFt}×${wardrobeInput.heightFt} ft) · ${activePackage.name}`;
  };

  const handleSave = () => {
    onSaveEstimate({
      id: `est-${Date.now()}`,
      title:
        mode === 'home'
          ? `${homeInput.bhk} Full Home BOQ`
          : mode === 'kitchen'
          ? `${kitchenInput.layout} Kitchen BOQ`
          : `${wardrobeInput.type} Wardrobe BOQ`,
      tierName: activePackage.name,
      total: result.total,
      timelineDays: result.timelineDays,
      summary: buildSummaryText(),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2400);
  };

  return (
    <section id="estimator" className="bg-arch-grid border-b border-[var(--border-travertine)] bg-[var(--bg-ivory)] py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Heading & Calculator Mode Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-travertine)] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[var(--accent-terracotta)]">
              Transparent Bill of Quantities · {selectedCity}
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium text-[var(--ink-espresso)] sm:text-5xl">
              Interactive Interior Price & BOQ Estimator
            </h2>
          </div>

          <div className="inline-flex rounded-lg border border-[var(--border-travertine)] bg-white p-1">
            {(
              [
                { id: 'home', label: 'Full Home', icon: Home },
                { id: 'kitchen', label: 'Modular Kitchen', icon: UtensilsCrossed },
                { id: 'wardrobe', label: 'Wardrobe', icon: DoorClosed },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onModeChange(tab.id)}
                  className={`flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-[var(--ink-espresso)] text-white'
                      : 'text-[var(--ink-stone)] hover:text-[var(--ink-espresso)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Estimator Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-8 rounded-xl border border-[var(--border-travertine)] bg-white p-6 sm:p-8 lg:col-span-7">
            {/* Step 1: Configuration Inputs */}
            {mode === 'home' && (
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-semibold text-[var(--ink-espresso)]">
                    1. Select Apartment / Home Configuration
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Villa / Penthouse'] as BhkSize[]).map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => {
                          const defaultArea =
                            b === '1 BHK' ? 650 : b === '2 BHK' ? 1050 : b === '3 BHK' ? 1450 : b === '4 BHK' ? 2100 : 3000;
                          const defaultWardrobes = b === '1 BHK' ? 1 : b === '2 BHK' ? 2 : b === '3 BHK' ? 3 : 4;
                          setHomeInput({ ...homeInput, bhk: b, carpetArea: defaultArea, wardrobeCount: defaultWardrobes });
                        }}
                        className={`rounded-md border px-4 py-2 text-xs font-semibold transition ${
                          homeInput.bhk === b
                            ? 'border-[var(--ink-espresso)] bg-[var(--ink-espresso)] text-white'
                            : 'border-[var(--border-travertine)] bg-[var(--bg-ivory)] text-[var(--ink-espresso)] hover:border-[var(--ink-stone)]'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink-espresso)]">
                      <span>Carpet Area</span>
                      <span className="tabular-nums text-[var(--accent-terracotta)]">
                        {homeInput.carpetArea} sq. ft.
                      </span>
                    </div>
                    <input
                      type="range"
                      min={450}
                      max={3800}
                      step={50}
                      value={homeInput.carpetArea}
                      onChange={(e) => setHomeInput({ ...homeInput, carpetArea: Number(e.target.value) })}
                      className="mt-3 w-full accent-[var(--accent-crimson)]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink-espresso)]">
                      <span>Modular Wardrobes</span>
                      <span className="tabular-nums text-[var(--accent-terracotta)]">
                        {homeInput.wardrobeCount} units
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={6}
                      step={1}
                      value={homeInput.wardrobeCount}
                      onChange={(e) => setHomeInput({ ...homeInput, wardrobeCount: Number(e.target.value) })}
                      className="mt-3 w-full accent-[var(--accent-crimson)]"
                    />
                  </div>
                </div>

                <div>
                  <span className="text-sm font-semibold text-[var(--ink-espresso)]">
                    2. Scope & Civil Inclusions
                  </span>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {(
                      [
                        { key: 'kitchenIncluded', label: 'Modular Kitchen + AquaBloc Seal' },
                        { key: 'tvAndCrockeryUnit', label: 'TV Media Wall & Crockery Unit' },
                        { key: 'falseCeiling', label: 'Gypsum False Ceiling & Rewiring' },
                        { key: 'paintingAndWall', label: 'Low-VOC Painting & Feature Wall' },
                        { key: 'smartLighting', label: 'Architectural 3000K Smart Lighting' },
                      ] as const
                    ).map((opt) => {
                      const active = homeInput[opt.key];
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setHomeInput({ ...homeInput, [opt.key]: !active })}
                          className={`flex items-center justify-between rounded-md border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                            active
                              ? 'border-[var(--accent-sage)] bg-[#eff4ef] text-[var(--ink-espresso)]'
                              : 'border-[var(--border-travertine)] bg-white text-[var(--ink-stone)]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-sm ${
                              active ? 'bg-[var(--accent-sage)] text-white' : 'border border-[var(--border-travertine)]'
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {mode === 'kitchen' && (
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-semibold text-[var(--ink-espresso)]">
                    1. Select Kitchen Layout Geometry
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(['L-Shaped', 'U-Shaped', 'Parallel', 'Straight', 'Island'] as KitchenLayout[]).map((layout) => (
                      <button
                        key={layout}
                        type="button"
                        onClick={() => setKitchenInput({ ...kitchenInput, layout })}
                        className={`rounded-md border px-4 py-2 text-xs font-semibold transition ${
                          kitchenInput.layout === layout
                            ? 'border-[var(--ink-espresso)] bg-[var(--ink-espresso)] text-white'
                            : 'border-[var(--border-travertine)] bg-[var(--bg-ivory)] text-[var(--ink-espresso)]'
                        }`}
                      >
                        {layout}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Main Wall Length</span>
                      <span className="tabular-nums text-[var(--accent-terracotta)]">{kitchenInput.lengthFt} ft</span>
                    </div>
                    <input
                      type="range"
                      min={7}
                      max={20}
                      value={kitchenInput.lengthFt}
                      onChange={(e) => setKitchenInput({ ...kitchenInput, lengthFt: Number(e.target.value) })}
                      className="mt-3 w-full accent-[var(--accent-crimson)]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Adjacent Return Width</span>
                      <span className="tabular-nums text-[var(--accent-terracotta)]">{kitchenInput.widthFt} ft</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={16}
                      value={kitchenInput.widthFt}
                      onChange={(e) => setKitchenInput({ ...kitchenInput, widthFt: Number(e.target.value) })}
                      className="mt-3 w-full accent-[var(--accent-crimson)]"
                    />
                  </div>
                </div>

                <div>
                  <span className="text-sm font-semibold text-[var(--ink-espresso)]">2. Worktop & Pantry Upgrades</span>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        { key: 'quartzCountertop', label: '20mm Quartz Counter' },
                        { key: 'tallUnit', label: 'Pantry Tall Larder' },
                        { key: 'builtInAppliances', label: 'Built-in Oven Tower' },
                      ] as const
                    ).map((opt) => {
                      const active = kitchenInput[opt.key];
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setKitchenInput({ ...kitchenInput, [opt.key]: !active })}
                          className={`flex items-center justify-between rounded-md border px-3 py-2.5 text-xs font-medium ${
                            active
                              ? 'border-[var(--accent-sage)] bg-[#eff4ef] text-[var(--ink-espresso)]'
                              : 'border-[var(--border-travertine)] bg-white text-[var(--ink-stone)]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {active && <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {mode === 'wardrobe' && (
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-semibold text-[var(--ink-espresso)]">
                    1. Select Wardrobe Mechanism
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(['Sliding', 'Hinged', 'Walk-In'] as WardrobeType[]).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setWardrobeInput({ ...wardrobeInput, type })}
                        className={`rounded-md border px-4 py-2 text-xs font-semibold transition ${
                          wardrobeInput.type === type
                            ? 'border-[var(--ink-espresso)] bg-[var(--ink-espresso)] text-white'
                            : 'border-[var(--border-travertine)] bg-[var(--bg-ivory)] text-[var(--ink-espresso)]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Wardrobe Width</span>
                      <span className="tabular-nums text-[var(--accent-terracotta)]">{wardrobeInput.widthFt} ft</span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={16}
                      value={wardrobeInput.widthFt}
                      onChange={(e) => setWardrobeInput({ ...wardrobeInput, widthFt: Number(e.target.value) })}
                      className="mt-3 w-full accent-[var(--accent-crimson)]"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Shutter Height</span>
                      <span className="tabular-nums text-[var(--accent-terracotta)]">{wardrobeInput.heightFt} ft</span>
                    </div>
                    <input
                      type="range"
                      min={6}
                      max={9}
                      value={wardrobeInput.heightFt}
                      onChange={(e) => setWardrobeInput({ ...wardrobeInput, heightFt: Number(e.target.value) })}
                      className="mt-3 w-full accent-[var(--accent-crimson)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {(
                    [
                      { key: 'loft', label: 'Overhead Storage Loft' },
                      { key: 'mirrorOrFlutedGlass', label: 'Fluted Glass / Mirror' },
                      { key: 'internalOrganizers', label: 'Sensor LED & Drawers' },
                    ] as const
                  ).map((opt) => {
                    const active = wardrobeInput[opt.key];
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setWardrobeInput({ ...wardrobeInput, [opt.key]: !active })}
                        className={`flex items-center justify-between rounded-md border px-3 py-2.5 text-xs font-medium ${
                          active
                            ? 'border-[var(--accent-sage)] bg-[#eff4ef] text-[var(--ink-espresso)]'
                            : 'border-[var(--border-travertine)] bg-white text-[var(--ink-stone)]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Material Package Tier */}
            <div className="border-t border-[var(--border-travertine)] pt-6">
              <div className="text-sm font-semibold text-[var(--ink-espresso)]">
                3. Select Material & Hardware Grade
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {(['essential', 'signature', 'luxe'] as PackageTier[]).map((t) => {
                  const pkg = PACKAGES[t];
                  const active = tier === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTier(t)}
                      className={`rounded-lg border p-4 text-left transition ${
                        active
                          ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                          : 'border-[var(--border-travertine)] bg-[var(--bg-ivory)] hover:border-[var(--ink-stone)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[var(--ink-espresso)]">{pkg.name}</span>
                        {active && (
                          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-crimson)]" />
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-stone)]">
                        {pkg.coreMaterial}
                      </p>
                      <div className="mt-2 text-[11px] font-semibold text-[var(--accent-terracotta)]">
                        {pkg.warranty}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live BOQ Summary Card */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--ink-espresso)]/15 bg-[#1c1815] p-6 text-white shadow-xl sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="text-xs font-medium text-[#e6a488]">Itemized Estimate Summary</div>
                  <div className="mt-0.5 text-xs text-white/70">{buildSummaryText()}</div>
                </div>
                <span className="rounded bg-white/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-white">
                  {result.timelineDays} Days
                </span>
              </div>

              {/* Total Display */}
              <div className="mt-5">
                <div className="font-display text-4xl font-semibold text-white tabular-nums sm:text-5xl">
                  {formatINRFull(result.total)}
                </div>
                <div className="mt-1 text-xs text-[#c8bba8] tabular-nums">
                  Typical variance range: {formatINRFull(result.minRange)} – {formatINRFull(result.maxRange)}
                </div>
              </div>

              {/* Itemized BOQ Table */}
              <div className="mt-6 max-h-[260px] space-y-3 overflow-y-auto pr-1">
                {result.items.map((item) => (
                  <div
                    key={item.category}
                    className="flex items-start justify-between gap-4 border-b border-white/10 pb-2.5 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-white">{item.category}</div>
                      <div className="mt-0.5 text-[11px] text-[#b9afa3]">{item.description}</div>
                    </div>
                    <div className="shrink-0 font-semibold text-[#f3ece2] tabular-nums">
                      {formatINRFull(item.amount)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive EMI Simulator */}
              <div className="mt-6 rounded-lg border border-white/10 bg-[#27221e] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#c8bba8]">Zero-Hidden-Fee EMI Option</span>
                  <span className="font-semibold text-white tabular-nums">
                    {formatINRFull(monthlyEmi)} / mo · {emiMonths} mos
                  </span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={60}
                  step={12}
                  value={emiMonths}
                  aria-label="EMI tenure in months"
                  onChange={(e) => setEmiMonths(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#e6a488]"
                />
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2 text-xs text-[#b9afa3]">
                <ShieldCheck className="h-4 w-4 text-[#e6a488]" />
                <span>{activePackage.warranty} · Price locked upon 10% booking</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleSave}
                  className="flex items-center justify-center gap-1.5 rounded-md border border-white/20 bg-white/10 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <BookmarkPlus className="h-4 w-4" />
                  {savedNotice ? 'Saved to Board' : 'Save Estimate'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex items-center justify-center gap-1.5 rounded-md border border-white/20 bg-white/10 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <Printer className="h-4 w-4" />
                  Print / PDF Brief
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onBookWithEstimate(
                    `BOQ Estimate: ${buildSummaryText()} — Total ${formatINRFull(result.total)}`
                  )
                }
                className="w-full rounded-md bg-[var(--accent-crimson)] py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
              >
                Lock Quote & Meet a Designer
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
