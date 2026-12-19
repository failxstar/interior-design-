import { useState } from 'react';
import { Layers, Check, RotateCcw } from 'lucide-react';
import { PACKAGES, PackageTier, formatINRFull } from '../data/estimator';

interface FloorplanZone {
  id: string;
  label: string;
  dimensions: string;
  areaSqFt: number;
  baseCost: number;
  scopeSummary: string;
  gridClass: string;
}

const INITIAL_ZONES: FloorplanZone[] = [
  {
    id: 'foyer',
    label: 'Foyer & Entry',
    dimensions: '6 × 8 ft',
    areaSqFt: 48,
    baseCost: 78000,
    scopeSummary: 'Floating shoe console, travertine ledge & concealed halo mirror',
    gridClass: 'col-span-12 sm:col-span-6 md:col-span-4 row-span-1',
  },
  {
    id: 'kitchen',
    label: 'Modular Kitchen',
    dimensions: '10 × 12 ft',
    areaSqFt: 120,
    baseCost: 265000,
    scopeSummary: 'AquaBloc BWR carcass, quartz countertop, pantry tall unit & Blum drawers',
    gridClass: 'col-span-12 sm:col-span-6 md:col-span-4 row-span-1',
  },
  {
    id: 'study',
    label: 'Home Office / Study',
    dimensions: '9 × 10 ft',
    areaSqFt: 90,
    baseCost: 132000,
    scopeSummary: 'Ribbed glass acoustic partition, fluted oak desk & overhead bookcase',
    gridClass: 'col-span-12 sm:col-span-12 md:col-span-4 row-span-1',
  },
  {
    id: 'living',
    label: 'Living & Dining Hall',
    dimensions: '14 × 22 ft',
    areaSqFt: 308,
    baseCost: 345000,
    scopeSummary: 'Fluted walnut media wall, cove false ceiling, crockery bar & ambient lighting',
    gridClass: 'col-span-12 md:col-span-6 md:row-span-2',
  },
  {
    id: 'master',
    label: 'Master Suite & Wardrobe',
    dimensions: '13 × 15 ft',
    areaSqFt: 195,
    baseCost: 295000,
    scopeSummary: 'Smoked-glass sliding wardrobe with sensor LEDs, upholstered headboard & limewash wall',
    gridClass: 'col-span-12 sm:col-span-6 md:col-span-6 row-span-1',
  },
  {
    id: 'guest',
    label: 'Bedroom 2 + Storage',
    dimensions: '11 × 12 ft',
    areaSqFt: 132,
    baseCost: 168000,
    scopeSummary: 'Floor-to-loft hinged wardrobe, compact wall desk & recessed spots',
    gridClass: 'col-span-12 sm:col-span-6 md:col-span-6 row-span-1',
  },
];

interface FloorplanPlannerProps {
  onBookFloorplan: (summary: string) => void;
}

export function FloorplanPlanner({ onBookFloorplan }: FloorplanPlannerProps) {
  const [included, setIncluded] = useState<Record<string, boolean>>({
    foyer: true,
    kitchen: true,
    study: true,
    living: true,
    master: true,
    guest: true,
  });
  const [zoneTier, setZoneTier] = useState<Record<string, PackageTier>>({
    foyer: 'signature',
    kitchen: 'luxe',
    study: 'signature',
    living: 'signature',
    master: 'luxe',
    guest: 'essential',
  });
  const [focusedZoneId, setFocusedZoneId] = useState<string>('living');

  const focusedZone = INITIAL_ZONES.find((z) => z.id === focusedZoneId) ?? INITIAL_ZONES[0];

  const activeZones = INITIAL_ZONES.filter((z) => included[z.id]);
  const totalSqFt = activeZones.reduce((acc, z) => acc + z.areaSqFt, 0);
  const totalBudget = activeZones.reduce((acc, z) => {
    const tier = zoneTier[z.id] ?? 'signature';
    return acc + Math.round(z.baseCost * PACKAGES[tier].multiplier);
  }, 0);

  const toggleInclude = (id: string) => {
    setIncluded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="floorplan" className="border-b border-[var(--border-travertine)] bg-[var(--bg-linen)] py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-travertine)] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="ui-eyebrow text-[var(--accent-terracotta)]">
              Interactive 2D Spatial Planner
            </p>
            <h2 className="font-display mt-2 text-3xl font-normal text-[var(--ink-espresso)] sm:text-5xl">
              Mix & match finishes room by room on your floorplan
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setIncluded({
                foyer: true,
                kitchen: true,
                study: true,
                living: true,
                master: true,
                guest: true,
              });
              setZoneTier({
                foyer: 'signature',
                kitchen: 'luxe',
                study: 'signature',
                living: 'signature',
                master: 'luxe',
                guest: 'essential',
              });
            }}
            className="inline-flex items-center gap-1.5 self-start rounded-md border border-[var(--border-travertine)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--ink-espresso)] hover:bg-[var(--bg-ivory)] lg:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Recommended Mix
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Blueprint Grid */}
          <div className="rounded-xl border border-[var(--border-travertine)] bg-white p-5 sm:p-7 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between text-xs text-[var(--ink-stone)]">
              <span>Click any room on the architectural plan to customize its finish tier</span>
              <span className="font-semibold text-[var(--ink-espresso)] tabular-nums">
                {activeZones.length} / {INITIAL_ZONES.length} Zones · {totalSqFt} sq. ft.
              </span>
            </div>

            <div className="grid grid-cols-12 gap-3 rounded-lg border-2 border-[var(--ink-espresso)]/25 bg-[var(--bg-ivory)] p-3">
              {INITIAL_ZONES.map((zone) => {
                const isActive = included[zone.id];
                const tier = zoneTier[zone.id] ?? 'signature';
                const isFocused = focusedZone.id === zone.id;
                const cost = Math.round(zone.baseCost * PACKAGES[tier].multiplier);

                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setFocusedZoneId(zone.id)}
                    className={`${zone.gridClass} flex min-h-[116px] flex-col justify-between rounded-md border p-3.5 text-left transition ${
                      !isActive
                        ? 'border-dashed border-[var(--border-travertine)] bg-[#efebe3]/70 opacity-60'
                        : isFocused
                        ? 'border-2 border-[var(--accent-crimson)] bg-white shadow-md'
                        : 'border-[var(--border-travertine)] bg-white hover:border-[var(--ink-stone)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[var(--ink-espresso)] sm:text-sm">
                          {zone.label}
                        </div>
                        <div className="text-[11px] text-[var(--ink-stone)] tabular-nums">
                          {zone.dimensions} ({zone.areaSqFt} sq.ft)
                        </div>
                      </div>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                          !isActive
                            ? 'bg-[var(--bg-linen)] text-[var(--ink-stone)]'
                            : tier === 'luxe'
                            ? 'bg-[var(--burgundy)] text-[var(--gold)]'
                            : tier === 'signature'
                            ? 'bg-[#fdeeef] text-[var(--accent-crimson-hover)]'
                            : 'bg-[#e8f3e8] text-[#46694a]'
                        }`}
                      >
                        {isActive ? PACKAGES[tier].name.split(' ')[0] : 'Excluded'}
                      </span>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between border-t border-[var(--border-subtle)] pt-2">
                      <span className="text-xs font-semibold text-[var(--ink-espresso)] tabular-nums">
                        {isActive ? formatINRFull(cost) : '₹0'}
                      </span>
                      <span className="text-[10px] font-medium text-[var(--accent-terracotta)]">
                        {isFocused ? 'Editing' : 'Select'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Zone Inspector + Live Mixed-Tier Summary */}
          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-travertine)] bg-white p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <span className="ui-eyebrow text-[var(--accent-terracotta)]">Selected Zone</span>
                  <h3 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                    {focusedZone.label}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => toggleInclude(focusedZone.id)}
                  className={`flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                    included[focusedZone.id]
                      ? 'border-[var(--accent-sage)] bg-[#eff4ef] text-[var(--ink-espresso)]'
                      : 'border-[var(--border-travertine)] bg-[var(--bg-ivory)] text-[var(--ink-stone)]'
                  }`}
                >
                  {included[focusedZone.id] && <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" />}
                  {included[focusedZone.id] ? 'Included in Plan' : 'Include Zone'}
                </button>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[var(--ink-stone)]">
                {focusedZone.scopeSummary}
              </p>

              <div className="mt-5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-espresso)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                  Grade for {focusedZone.label}
                </div>
                <div className="mt-2.5 space-y-2">
                  {(['essential', 'signature', 'luxe'] as PackageTier[]).map((t) => {
                    const pkg = PACKAGES[t];
                    const active = (zoneTier[focusedZone.id] ?? 'signature') === t;
                    const zonePrice = Math.round(focusedZone.baseCost * pkg.multiplier);
                    return (
                      <button
                        key={t}
                        type="button"
                        disabled={!included[focusedZone.id]}
                        onClick={() => setZoneTier((prev) => ({ ...prev, [focusedZone.id]: t }))}
                        className={`flex w-full items-center justify-between rounded-md border px-3.5 py-2.5 text-left text-xs transition disabled:opacity-45 ${
                          active
                            ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-ivory)] hover:border-[var(--ink-stone)]'
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-[var(--ink-espresso)]">{pkg.name}</div>
                          <div className="text-[11px] text-[var(--ink-stone)]">{pkg.finishSpec}</div>
                        </div>
                        <span className="font-bold text-[var(--ink-espresso)] tabular-nums">
                          {formatINRFull(zonePrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-[var(--ink-stone)]">
                  Hybrid Floorplan Total ({activeZones.length} zones)
                </span>
                <span className="font-display text-3xl font-semibold text-[var(--ink-espresso)] tabular-nums">
                  {formatINRFull(totalBudget)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[var(--ink-stone)]">
                Smart budgeting: invest in Select Luxe for your kitchen & master suite while keeping
                guest zones Essential.
              </p>
              <button
                type="button"
                onClick={() => {
                  const breakdown = activeZones
                    .map((z) => `${z.label} (${PACKAGES[zoneTier[z.id]].name.split(' ')[0]})`)
                    .join(', ');
                  onBookFloorplan(
                    `Hybrid Floorplan Plan: ${breakdown} — Total ${formatINRFull(totalBudget)}`
                  );
                }}
                className="mt-4 w-full rounded-md bg-[var(--accent-crimson)] py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
              >
                Review Floorplan With an Architect
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
