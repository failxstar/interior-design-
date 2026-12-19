import { useState } from 'react';
import {
  Check,
  Minus,
  Plus,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  Printer,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  BhkSize,
  CalculatorMode,
  KitchenLayout,
  PACKAGES,
  PackageTier,
  WardrobeType,
  computeHomeEstimate,
  computeKitchenEstimate,
  computeMonthlyEmi,
  computeWardrobeEstimate,
  formatINRFull,
} from '../data/estimator';
import { SavedEstimateItem } from '../components/PriceEstimator';

interface CalculatorsPageProps {
  mode: CalculatorMode;
  selectedCity: string;
  onModeChange: (mode: CalculatorMode) => void;
  onSaveEstimate: (item: SavedEstimateItem) => void;
  onOpenQuote: (context?: string) => void;
}

export function CalculatorsPage({
  mode,
  selectedCity,
  onModeChange,
  onSaveEstimate,
  onOpenQuote,
}: CalculatorsPageProps) {
  const [step, setStep] = useState(1);
  const [emiMonths, setEmiMonths] = useState(24);
  const [savedFlag, setSavedFlag] = useState(false);

  // Home wizard state
  const [bhk, setBhk] = useState<BhkSize>('3 BHK');
  const [sizeBracket, setSizeBracket] = useState<'small' | 'large'>('large');
  const [rooms, setRooms] = useState({
    living: 1,
    kitchen: 1,
    bedroom: 3,
    bathroom: 2,
    dining: 1,
  });
  const [tier, setTier] = useState<PackageTier>('signature');

  // Kitchen wizard state
  const [layout, setLayout] = useState<KitchenLayout>('L-Shaped');
  const [wallA, setWallA] = useState(10);
  const [wallB, setWallB] = useState(8);
  const [wallC, setWallC] = useState(8);
  const [tallUnit, setTallUnit] = useState(true);
  const [quartzCountertop, setQuartzCountertop] = useState(true);
  const [builtInAppliances, setBuiltInAppliances] = useState(false);

  // Wardrobe wizard state
  const [wardrobeHeight, setWardrobeHeight] = useState(7);
  const [wardrobeWidth, setWardrobeWidth] = useState(8);
  const [wardrobeType, setWardrobeType] = useState<WardrobeType>('Sliding');
  const [wardrobeFinish, setWardrobeFinish] = useState<'laminate' | 'membrane' | 'acrylic'>('membrane');
  const [wardrobeCore, setWardrobeCore] = useState<'MDF' | 'HDF-HMR' | 'BWR Marine Ply'>('HDF-HMR');
  const [wardrobeAddons, setWardrobeAddons] = useState({
    loft: true,
    fullDrawer: true,
    wickerBasket: false,
    flutedGlass: true,
  });

  const totalSteps = mode === 'wardrobe' ? 6 : 4;

  const switchMode = (newMode: CalculatorMode) => {
    onModeChange(newMode);
    setStep(1);
    setSavedFlag(false);
  };

  // Compute estimate for final unlocked BOQ step
  const carpetArea =
    (bhk === '1 BHK' ? 620 : bhk === '2 BHK' ? 980 : bhk === '3 BHK' ? 1380 : bhk === '4 BHK' ? 1950 : 2800) +
    (sizeBracket === 'large' ? 180 : 0);

  const effectiveWardrobeTier: PackageTier =
    wardrobeFinish === 'acrylic' || wardrobeCore === 'BWR Marine Ply'
      ? 'luxe'
      : wardrobeFinish === 'membrane'
      ? 'signature'
      : 'essential';

  const result =
    mode === 'home'
      ? computeHomeEstimate({
          bhk,
          carpetArea,
          tier,
          kitchenIncluded: rooms.kitchen > 0,
          wardrobeCount: rooms.bedroom,
          falseCeiling: rooms.living > 0,
          paintingAndWall: true,
          tvAndCrockeryUnit: rooms.dining > 0 || rooms.living > 0,
          smartLighting: tier === 'luxe',
        })
      : mode === 'kitchen'
      ? computeKitchenEstimate({
          layout,
          lengthFt: wallA,
          widthFt: layout === 'U-Shaped' ? Math.round((wallB + wallC) / 1.5) : wallB,
          tier,
          tallUnit,
          builtInAppliances,
          quartzCountertop,
        })
      : computeWardrobeEstimate({
          type: wardrobeType,
          widthFt: wardrobeWidth,
          heightFt: wardrobeHeight,
          tier: effectiveWardrobeTier,
          loft: wardrobeAddons.loft,
          mirrorOrFlutedGlass: wardrobeAddons.flutedGlass,
          internalOrganizers: wardrobeAddons.fullDrawer || wardrobeAddons.wickerBasket,
        });

  const monthlyEmi = computeMonthlyEmi(result.total, emiMonths);

  const summaryLabel =
    mode === 'home'
      ? `${bhk} (${sizeBracket === 'large' ? 'Large' : 'Compact'}, ~${carpetArea} sq.ft) · ${PACKAGES[tier].name}`
      : mode === 'kitchen'
      ? `${layout} Kitchen (${wallA}×${wallB} ft) · ${PACKAGES[tier].name}`
      : `${wardrobeType} Wardrobe (${wardrobeWidth}×${wardrobeHeight} ft) · ${wardrobeFinish} on ${wardrobeCore}`;

  const handleSave = () => {
    onSaveEstimate({
      id: `wiz-${Date.now()}`,
      title:
        mode === 'home'
          ? `${bhk} Guided BOQ`
          : mode === 'kitchen'
          ? `${layout} Kitchen BOQ`
          : `${wardrobeType} Wardrobe BOQ`,
      tierName: mode === 'wardrobe' ? PACKAGES[effectiveWardrobeTier].name : PACKAGES[tier].name,
      total: result.total,
      timelineDays: result.timelineDays,
      summary: summaryLabel,
    });
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 2500);
  };

  const stepLabels =
    mode === 'home'
      ? ['BHK Type', 'Rooms to Design', 'Package', 'Unlocked BOQ']
      : mode === 'kitchen'
      ? ['Kitchen Layout', 'Measurements', 'Package', 'Unlocked BOQ']
      : ['Dimensions', 'Type', 'Finish', 'Core Material', 'Accessories', 'Unlocked BOQ'];

  return (
    <div className="min-h-[82vh] bg-[#faf8f5] py-12">
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6">
        {/* Top Mode Tabs */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-center">
          <div>
            <span className="ui-eyebrow text-[var(--accent-terracotta)]">
              Guided Price Wizard · {selectedCity}
            </span>
            <h1 className="font-display mt-1 text-3xl font-normal text-[var(--ink-espresso)] sm:text-4xl">
              Interior <em className="italic text-[var(--accent-terracotta)]">Price Calculator</em>
            </h1>
          </div>

          <div className="inline-flex rounded-md border border-[var(--border-travertine)] bg-white p-1">
            {(
              [
                { id: 'home', label: 'Full Home' },
                { id: 'kitchen', label: 'Kitchen' },
                { id: 'wardrobe', label: 'Wardrobe' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchMode(tab.id)}
                className={`rounded px-4 py-1.5 text-xs font-semibold transition ${
                  mode === tab.id
                    ? 'bg-[var(--ink-espresso)] text-white'
                    : 'text-[var(--ink-stone)] hover:text-[var(--ink-espresso)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stepper Header */}
        <div className="mt-6 flex items-center justify-between gap-2 overflow-x-auto pb-2">
          {stepLabels.map((lbl, idx) => {
            const num = idx + 1;
            const active = step === num;
            const done = step > num;
            return (
              <button
                key={lbl}
                type="button"
                onClick={() => setStep(num)}
                className="flex shrink-0 items-center gap-2 text-left"
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold tabular-nums ${
                    active
                      ? 'bg-[var(--accent-crimson)] text-white'
                      : done
                      ? 'bg-[var(--accent-sage)] text-white'
                      : 'border border-[var(--border-travertine)] bg-white text-[var(--ink-stone)]'
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : num}
                </span>
                <span
                  className={`text-xs ${
                    active ? 'font-bold text-[var(--ink-espresso)]' : 'text-[var(--ink-stone)]'
                  }`}
                >
                  {lbl}
                </span>
              </button>
            );
          })}
        </div>

        {/* Wizard Card Container */}
        <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-white shadow-sm">
          <div className="p-6 sm:p-10">
            {/* ---------------- HOME WIZARD ---------------- */}
            {mode === 'home' && step === 1 && (
              <div>
                <div className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                  STEP 1 OF 4 · BHK TYPE
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                  Select your BHK type
                </h2>
                <div className="mt-6 space-y-3">
                  {(['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Villa / Penthouse'] as BhkSize[]).map((b) => {
                    const selected = bhk === b;
                    return (
                      <div
                        key={b}
                        className={`rounded-lg border transition ${
                          selected
                            ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                            : 'border-[var(--border-subtle)] bg-white'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setBhk(b);
                            const beds = b === '1 BHK' ? 1 : b === '2 BHK' ? 2 : b === '3 BHK' ? 3 : 4;
                            setRooms((prev) => ({ ...prev, bedroom: beds }));
                          }}
                          className="flex w-full items-center justify-between px-5 py-4 text-left"
                        >
                          <span className="text-sm font-semibold text-[var(--ink-espresso)]">{b}</span>
                          <span
                            className={`h-4 w-4 rounded-full border-2 ${
                              selected
                                ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)]'
                                : 'border-[var(--border-travertine)]'
                            }`}
                          />
                        </button>
                        {selected && b !== '1 BHK' && (
                          <div className="flex flex-wrap gap-3 border-t border-[var(--border-subtle)] px-5 py-3">
                            <button
                              type="button"
                              onClick={() => setSizeBracket('small')}
                              className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                                sizeBracket === 'small'
                                  ? 'border-[var(--ink-espresso)] bg-[var(--ink-espresso)] text-white'
                                  : 'border-[var(--border-subtle)] bg-white text-[var(--ink-stone)]'
                              }`}
                            >
                              Small — Below 1,200 sq. ft.
                            </button>
                            <button
                              type="button"
                              onClick={() => setSizeBracket('large')}
                              className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                                sizeBracket === 'large'
                                  ? 'border-[var(--ink-espresso)] bg-[var(--ink-espresso)] text-white'
                                  : 'border-[var(--border-subtle)] bg-white text-[var(--ink-stone)]'
                              }`}
                            >
                              Large — Above 1,200 sq. ft.
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {mode === 'home' && step === 2 && (
              <div>
                <div className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                  STEP 2 OF 4 · ROOMS TO DESIGN
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                  Select the rooms you'd like us to design
                </h2>
                <div className="mt-6 divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)]">
                  {(
                    [
                      { key: 'living', label: 'Living Room', max: 2 },
                      { key: 'kitchen', label: 'Kitchen', max: 2 },
                      { key: 'bedroom', label: 'Bedroom', max: 6 },
                      { key: 'bathroom', label: 'Bathroom', max: 5 },
                      { key: 'dining', label: 'Dining', max: 2 },
                    ] as const
                  ).map((row) => (
                    <div key={row.key} className="flex items-center justify-between px-5 py-4">
                      <span className="text-sm font-semibold text-[var(--ink-espresso)]">{row.label}</span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setRooms((prev) => ({
                              ...prev,
                              [row.key]: Math.max(0, prev[row.key] - 1),
                            }))
                          }
                          className="flex h-8 w-8 items-center justify-center rounded border border-[var(--border-travertine)] hover:bg-[var(--bg-ivory)]"
                          aria-label={`Decrease ${row.label}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold tabular-nums">
                          {rooms[row.key]}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setRooms((prev) => ({
                              ...prev,
                              [row.key]: Math.min(row.max, prev[row.key] + 1),
                            }))
                          }
                          className="flex h-8 w-8 items-center justify-center rounded border border-[var(--border-travertine)] hover:bg-[var(--bg-ivory)]"
                          aria-label={`Increase ${row.label}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ---------------- KITCHEN WIZARD ---------------- */}
            {mode === 'kitchen' && step === 1 && (
              <div>
                <div className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                  STEP 1 OF 4 · KITCHEN LAYOUT
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                  Select the layout of your kitchen
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {(['L-Shaped', 'Straight', 'U-Shaped', 'Parallel', 'Island'] as KitchenLayout[]).map(
                    (l) => {
                      const active = layout === l;
                      return (
                        <button
                          key={l}
                          type="button"
                          onClick={() => setLayout(l)}
                          className={`flex flex-col items-center rounded-lg border p-5 text-center transition ${
                            active
                              ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-ivory)] hover:border-[var(--ink-stone)]'
                          }`}
                        >
                          {/* Clean architectural floorplan SVG icon */}
                          <svg viewBox="0 0 80 60" className="h-16 w-20 text-[var(--ink-espresso)]">
                            {l === 'L-Shaped' && (
                              <path d="M12 10 H68 V24 H26 V52 H12 Z" fill="currentColor" opacity="0.82" />
                            )}
                            {l === 'Straight' && (
                              <rect x="10" y="18" width="60" height="16" fill="currentColor" opacity="0.82" />
                            )}
                            {l === 'U-Shaped' && (
                              <path
                                d="M12 10 H68 V50 H54 V24 H26 V50 H12 Z"
                                fill="currentColor"
                                opacity="0.82"
                              />
                            )}
                            {l === 'Parallel' && (
                              <>
                                <rect x="12" y="10" width="56" height="13" fill="currentColor" opacity="0.82" />
                                <rect x="12" y="37" width="56" height="13" fill="currentColor" opacity="0.82" />
                              </>
                            )}
                            {l === 'Island' && (
                              <>
                                <rect x="12" y="10" width="56" height="13" fill="currentColor" opacity="0.82" />
                                <rect x="22" y="34" width="36" height="15" fill="var(--accent-terracotta)" />
                              </>
                            )}
                          </svg>
                          <span className="mt-3 text-sm font-semibold text-[var(--ink-espresso)]">{l}</span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            )}

            {mode === 'kitchen' && step === 2 && (
              <div>
                <div className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                  STEP 2 OF 4 · MEASUREMENTS
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                  Now review the measurements for accuracy
                </h2>
                <div className="mt-4 rounded-md bg-[#fff9e6] px-4 py-2.5 text-xs font-medium text-[#7b580c]">
                  Standard size has been set for your convenience — adjust walls A, B{layout === 'U-Shaped' ? ', C' : ''} below.
                </div>

                {/* Blueprint Diagram */}
                <div className="mt-6 flex flex-col items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ivory)] p-6">
                  <div className="relative flex h-44 w-72 items-center justify-center border-2 border-dashed border-[var(--border-travertine)] bg-white p-4">
                    <div className="text-center text-xs text-[var(--ink-stone)]">
                      <div className="font-bold text-[var(--ink-espresso)]">{layout} Plan</div>
                      <div className="mt-1 tabular-nums">
                        Wall A: {wallA} ft · Wall B: {wallB} ft
                        {layout === 'U-Shaped' ? ` · Wall C: ${wallC} ft` : ''}
                      </div>
                    </div>
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded bg-[var(--ink-espresso)] px-2 py-0.5 text-[10px] font-bold text-white tabular-nums">
                      A = {wallA} ft
                    </span>
                    <span className="absolute -left-5 top-1/2 -translate-y-1/2 -rotate-90 rounded bg-[var(--accent-terracotta)] px-2 py-0.5 text-[10px] font-bold text-white tabular-nums">
                      B = {wallB} ft
                    </span>
                  </div>

                  <div className="mt-6 grid w-full max-w-md grid-cols-2 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs font-semibold text-[var(--ink-espresso)]">
                        Wall A (ft.)
                      </label>
                      <select
                        value={wallA}
                        onChange={(e) => setWallA(Number(e.target.value))}
                        className="mt-1.5 w-full rounded border border-[var(--border-travertine)] bg-white px-3 py-2 text-xs font-semibold"
                      >
                        {[6, 7, 8, 9, 10, 11, 12, 14, 16, 18].map((n) => (
                          <option key={n} value={n}>
                            {n} ft.
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[var(--ink-espresso)]">
                        Wall B (ft.)
                      </label>
                      <select
                        value={wallB}
                        onChange={(e) => setWallB(Number(e.target.value))}
                        className="mt-1.5 w-full rounded border border-[var(--border-travertine)] bg-white px-3 py-2 text-xs font-semibold"
                      >
                        {[5, 6, 7, 8, 9, 10, 11, 12, 14].map((n) => (
                          <option key={n} value={n}>
                            {n} ft.
                          </option>
                        ))}
                      </select>
                    </div>
                    {layout === 'U-Shaped' && (
                      <div>
                        <label className="block text-xs font-semibold text-[var(--ink-espresso)]">
                          Wall C (ft.)
                        </label>
                        <select
                          value={wallC}
                          onChange={(e) => setWallC(Number(e.target.value))}
                          className="mt-1.5 w-full rounded border border-[var(--border-travertine)] bg-white px-3 py-2 text-xs font-semibold"
                        >
                          {[5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                            <option key={n} value={n}>
                              {n} ft.
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ---------------- SHARED PACKAGE STEP (Home & Kitchen Step 3) ---------------- */}
            {(mode === 'home' || mode === 'kitchen') && step === 3 && (
              <div>
                <div className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                  STEP 3 OF 4 · PACKAGE TIER
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                  Pick your finish & material package
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {(['essential', 'signature', 'luxe'] as PackageTier[]).map((t) => {
                    const pkg = PACKAGES[t];
                    const active = tier === t;
                    const priceTags = t === 'essential' ? '₹₹' : t === 'signature' ? '₹₹₹' : '₹₹₹₹';
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTier(t)}
                        className={`flex flex-col justify-between rounded-lg border p-5 text-left transition ${
                          active
                            ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-ivory)] hover:border-[var(--ink-stone)]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-[var(--ink-espresso)]">
                              {pkg.name}
                            </span>
                            <span className="text-xs font-bold text-[var(--accent-terracotta)]">
                              {priceTags}
                            </span>
                          </div>
                          <p className="mt-2 text-xs text-[var(--ink-stone)]">{pkg.subtitle}</p>
                          <ul className="mt-4 space-y-1.5 text-[11px] text-[var(--ink-espresso)]">
                            <li className="flex items-center gap-1.5">
                              <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                              {pkg.coreMaterial}
                            </li>
                            <li className="flex items-center gap-1.5">
                              <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                              {pkg.hardwareSpec}
                            </li>
                            <li className="flex items-center gap-1.5">
                              <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                              {pkg.warranty}
                            </li>
                          </ul>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {mode === 'kitchen' && (
                  <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
                    {[
                      { label: '20mm Quartz Countertop', val: quartzCountertop, set: setQuartzCountertop },
                      { label: '2100mm Tall Pantry Unit', val: tallUnit, set: setTallUnit },
                      { label: 'Built-in Hob & Oven Tower', val: builtInAppliances, set: setBuiltInAppliances },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => opt.set(!opt.val)}
                        className={`flex items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold ${
                          opt.val
                            ? 'border-[var(--accent-sage)] bg-[#eff4ef] text-[var(--ink-espresso)]'
                            : 'border-[var(--border-subtle)] bg-white text-[var(--ink-stone)]'
                        }`}
                      >
                        {opt.val && <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" />}
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ---------------- WARDROBE 6-STEP WIZARD ---------------- */}
            {mode === 'wardrobe' && step === 1 && (
              <div>
                <div className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                  STEP 1 OF 6 · DIMENSIONS
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                  What is the height & width of your wardrobe?
                </h2>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[4, 6, 7, 9].map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setWardrobeHeight(h)}
                      className={`rounded-lg border p-4 text-center text-sm font-semibold tabular-nums ${
                        wardrobeHeight === h
                          ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-ivory)]'
                      }`}
                    >
                      {h} ft Height
                    </button>
                  ))}
                </div>
                <div className="mt-6 max-w-sm">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Wardrobe Width</span>
                    <span className="tabular-nums text-[var(--accent-terracotta)]">{wardrobeWidth} ft</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={16}
                    value={wardrobeWidth}
                    onChange={(e) => setWardrobeWidth(Number(e.target.value))}
                    className="mt-2 w-full accent-[var(--accent-crimson)]"
                  />
                </div>
              </div>
            )}

            {mode === 'wardrobe' && step === 2 && (
              <div>
                <div className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                  STEP 2 OF 6 · TYPE
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                  Select the type of wardrobe
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {(
                    [
                      { id: 'Sliding', desc: 'Space-saving doors on smooth Hettich top-hung tracks' },
                      { id: 'Hinged', desc: 'Full-access swing shutters with 110° soft-close hinges' },
                      { id: 'Walk-In', desc: 'Open modular dressing zone with island & sensor lighting' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setWardrobeType(item.id)}
                      className={`rounded-lg border p-5 text-left ${
                        wardrobeType === item.id
                          ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-ivory)]'
                      }`}
                    >
                      <div className="text-sm font-bold text-[var(--ink-espresso)]">{item.id}</div>
                      <p className="mt-1.5 text-xs text-[var(--ink-stone)]">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === 'wardrobe' && step === 3 && (
              <div>
                <div className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                  STEP 3 OF 6 · SHUTTER FINISH
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                  Select your preferred shutter finish
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {(
                    [
                      { id: 'laminate', title: 'Standard — Laminate (₹₹)', tip: 'AntiBubble matte scratch shield' },
                      { id: 'membrane', title: 'Premium — Membrane (₹₹₹)', tip: 'Seamless wrapped edges & routed grooves' },
                      { id: 'acrylic', title: 'Luxe — High-Gloss Acrylic / PU (₹₹₹₹)', tip: 'Mirror sheen & deep UV depth' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setWardrobeFinish(f.id)}
                      className={`rounded-lg border p-5 text-left ${
                        wardrobeFinish === f.id
                          ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-ivory)]'
                      }`}
                    >
                      <div className="text-sm font-bold text-[var(--ink-espresso)]">{f.title}</div>
                      <p className="mt-1.5 text-xs text-[var(--ink-stone)]">{f.tip}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === 'wardrobe' && step === 4 && (
              <div>
                <div className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                  STEP 4 OF 6 · CORE MATERIAL
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                  Select carcass core material
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {(
                    [
                      { id: 'MDF', note: 'Smooth calibrated fiberboard for dry bedrooms (₹₹)' },
                      { id: 'HDF-HMR', note: 'High-moisture-resistant core with DuraBuild screw strength (₹₹₹)' },
                      { id: 'BWR Marine Ply', note: 'Boiling-water-resistant hardwood ply for coastal climates (₹₹₹₹)' },
                    ] as const
                  ).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setWardrobeCore(c.id)}
                      className={`rounded-lg border p-5 text-left ${
                        wardrobeCore === c.id
                          ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-ivory)]'
                      }`}
                    >
                      <div className="text-sm font-bold text-[var(--ink-espresso)]">{c.id}</div>
                      <p className="mt-1.5 text-xs text-[var(--ink-stone)]">{c.note}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === 'wardrobe' && step === 5 && (
              <div>
                <div className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                  STEP 5 OF 6 · ACCESSORIES
                </div>
                <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                  Add storage lofts & internal organizers
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(
                    [
                      { key: 'loft', label: 'Overhead Storage Loft (matching shutters)' },
                      { key: 'fullDrawer', label: 'Soft-Close Full-Size Drawer + Lockbox' },
                      { key: 'wickerBasket', label: 'Breathable Wicker / Trouser Pull-Out' },
                      { key: 'flutedGlass', label: 'Tinted Fluted Glass / Mirror Panel' },
                    ] as const
                  ).map((a) => {
                    const active = wardrobeAddons[a.key];
                    return (
                      <button
                        key={a.key}
                        type="button"
                        onClick={() =>
                          setWardrobeAddons((prev) => ({ ...prev, [a.key]: !prev[a.key] }))
                        }
                        className={`flex items-center justify-between rounded-lg border px-4 py-3.5 text-left text-xs font-semibold ${
                          active
                            ? 'border-[var(--accent-sage)] bg-[#eff4ef] text-[var(--ink-espresso)]'
                            : 'border-[var(--border-subtle)] bg-white text-[var(--ink-stone)]'
                        }`}
                      >
                        <span>{a.label}</span>
                        {active && <Check className="h-4 w-4 text-[var(--accent-sage)]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ---------------- FINAL STEP: UNLOCKED ITEMIZED BOQ (All Modes) ---------------- */}
            {step === totalSteps && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#e8f3e8] px-2.5 py-1 text-xs font-semibold text-[#2f5e35]">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Instant Unlocked Estimate — No Lead Gate Required
                  </span>
                  <span className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                    Estimated Handover: {result.timelineDays} Days
                  </span>
                </div>

                <div className="mt-4 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
                  <div>
                    <div className="text-xs text-[var(--ink-stone)]">{summaryLabel}</div>
                    <div className="font-display mt-1 text-4xl font-semibold text-[var(--ink-espresso)] tabular-nums sm:text-5xl">
                      {formatINRFull(result.total)}
                    </div>
                    <div className="mt-1 text-xs text-[var(--ink-stone)] tabular-nums">
                      Expected range: {formatINRFull(result.minRange)} – {formatINRFull(result.maxRange)}
                    </div>
                  </div>

                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ivory)] p-3.5 sm:min-w-[260px]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[var(--ink-stone)]">EMI ({emiMonths} mos)</span>
                      <span className="font-bold text-[var(--ink-espresso)] tabular-nums">
                        {formatINRFull(monthlyEmi)} / mo
                      </span>
                    </div>
                    <input
                      type="range"
                      min={12}
                      max={60}
                      step={12}
                      value={emiMonths}
                      onChange={(e) => setEmiMonths(Number(e.target.value))}
                      className="mt-2 w-full accent-[var(--accent-crimson)]"
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {result.items.map((item) => (
                    <div
                      key={item.category}
                      className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-3 text-xs"
                    >
                      <div>
                        <div className="font-bold text-[var(--ink-espresso)]">{item.category}</div>
                        <div className="mt-0.5 text-[var(--ink-stone)]">{item.description}</div>
                      </div>
                      <span className="shrink-0 font-bold text-[var(--ink-espresso)] tabular-nums">
                        {formatINRFull(item.amount)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-[var(--ink-stone)]">
                    <ShieldCheck className="h-4 w-4 text-[var(--accent-sage)]" />
                    <span>Backed by DuraBuild™ & AquaBloc™ structural protection</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleSave}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-travertine)] bg-[var(--bg-ivory)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-espresso)]"
                    >
                      <BookmarkPlus className="h-3.5 w-3.5" />
                      {savedFlag ? 'Saved to Board' : 'Save Estimate'}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-travertine)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--ink-espresso)]"
                    >
                      <Printer className="h-3.5 w-3.5" />
                      Print Brief
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuote(`Guided Wizard BOQ: ${summaryLabel} (${formatINRFull(result.total)})`)
                      }
                      className="rounded-md bg-[var(--accent-crimson)] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-crimson-hover)]"
                    >
                      Lock Quote With Architect
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Step Navigation Bar */}
          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-linen)] px-6 py-4">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-1.5 rounded px-4 py-2 text-xs font-semibold text-[var(--ink-espresso)] disabled:opacity-35"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              BACK
            </button>

            <span className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
              {step} / {totalSteps}
            </span>

            {step < totalSteps ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
                className="inline-flex items-center gap-1.5 rounded bg-[var(--accent-crimson)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-crimson-hover)]"
              >
                NEXT
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded border border-[var(--border-travertine)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink-espresso)]"
              >
                RECALCULATE
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
