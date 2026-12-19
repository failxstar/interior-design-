import { useState } from 'react';
import { Check, ShieldCheck, ArrowRight, Sparkles, Layers } from 'lucide-react';
import { OfferingSubTab } from '../types/routes';
import { CalculatorMode } from '../data/estimator';
import { RenovationSlider } from '../components/RenovationSlider';

interface OfferingsPageProps {
  activeTab: OfferingSubTab;
  onTabChange: (tab: OfferingSubTab) => void;
  onOpenQuote: (context?: string) => void;
  onGoCalculator: (mode: CalculatorMode) => void;
}

const KITCHEN_ANATOMY = [
  { num: 1, x: 22, y: 24, name: 'Overhead Lift-Up Wall Cabinets', spec: 'Aventos HF bi-fold soft-close stays · 18mm AquaBloc HDHMR' },
  { num: 2, x: 46, y: 28, name: 'Concealed Ducted Chimney Zone', spec: '1,400 m³/hr suction routing hidden behind matching fascia' },
  { num: 3, x: 78, y: 36, name: 'Double Oven & Microwave Tower', spec: 'Rear ventilated heat-shielded tall cabinet carcass' },
  { num: 4, x: 35, y: 43, name: '3000K Task Grazing LED Strip', spec: 'Recessed aluminum channel with touch-free wave dimmer' },
  { num: 5, x: 52, y: 52, name: '20mm Calacatta Quartz Countertop', spec: 'Non-porous, stain-proof slab with 45° mitered waterfall edge' },
  { num: 6, x: 26, y: 66, name: 'Handleless Gola Base Drawers', spec: 'Blum Legrabox 40–70kg full-extension tandem runners' },
  { num: 7, x: 64, y: 62, name: 'Waterfall Island Breakfast Ledge', spec: '300mm cantilevered seating overhang with concealed power pop-up' },
  { num: 8, x: 84, y: 64, name: 'Pull-Out Pantry Larder (2100mm)', spec: '6-tier adjustable anthracite baskets with soft-return damper' },
  { num: 9, x: 16, y: 74, name: 'Corner Magic Carousel Unit', spec: 'Zero dead-space kidney swing trays rated to 25kg/tray' },
  { num: 10, x: 42, y: 78, name: 'AquaBloc™ Sink Base Cabinet', spec: 'Aluminum drip tray liner + 4-side PUR moisture-locked carcass' },
  { num: 11, x: 55, y: 90, name: 'PVC Moisture-Proof Skirting Plinth', spec: 'Removable 100mm anodized plinth keeping mop water away' },
];

const WARDROBE_ANATOMY = [
  { num: 1, x: 32, y: 18, name: 'Overhead Storage Loft', spec: 'Hydraulic stay-assisted seasonal luggage & bedding zone' },
  { num: 2, x: 54, y: 38, name: 'Anodized Fluted Glass Sliding Shutters', spec: '5mm toughened smoked glass on silent Hettich TopLine tracks' },
  { num: 3, x: 45, y: 52, name: 'Motion-Sensor 3000K Hanging Rail', spec: 'Illuminates automatically on door slide; holds 35kg/meter' },
  { num: 4, x: 66, y: 66, name: 'Velvet Jewellery & Watch Organiser', spec: 'Compartmentalized pull-out tray with concealed digital lockbox' },
  { num: 5, x: 38, y: 78, name: 'Trouser Pull-Out & Wicker Hampers', spec: 'Anti-slip anodized rods + breathable ventilated laundry baskets' },
];

const BELLO_COMPARISON = [
  { aspect: 'Pricing Transparency', livora: 'Itemized fixed BOQ locked on day 1', carpenter: 'Lump-sum estimates with mid-way escalations' },
  { aspect: 'Core Material', livora: 'HydraTUF BWR Plywood & AquaBloc HDHMR', carpenter: 'Inconsistent local ply grades & manual cuts' },
  { aspect: 'Edge Sealing', livora: 'Automated 0.8mm PUR moisture-lock', carpenter: 'Hand-pasted edge tape that peels in steam' },
  { aspect: 'Delivery Timeline', livora: 'Guaranteed 30–45 day move-in', carpenter: '90–150+ days with zero delay penalty' },
  { aspect: 'Manufacturing', livora: 'CNC ±0.2mm factory finish', carpenter: 'Sawdust & manual drilling inside your home' },
  { aspect: 'Warranty Coverage', livora: 'Written 10-Year to Lifetime* warranty', carpenter: 'Verbal assurance; hard to reach post-handover' },
];

export function OfferingsPage({
  activeTab,
  onTabChange,
  onOpenQuote,
  onGoCalculator,
}: OfferingsPageProps) {
  const [selectedKitchenPin, setSelectedKitchenPin] = useState(1);
  const [selectedWardrobePin, setSelectedWardrobePin] = useState(2);
  const [journeyStage, setJourneyStage] = useState(0);

  const kitchenPin = KITCHEN_ANATOMY.find((k) => k.num === selectedKitchenPin) ?? KITCHEN_ANATOMY[0];
  const wardrobePin = WARDROBE_ANATOMY.find((w) => w.num === selectedWardrobePin) ?? WARDROBE_ANATOMY[0];

  const tabs: { id: OfferingSubTab; label: string }[] = [
    { id: 'full-home', label: 'Full Home (Vesta)' },
    { id: 'modular', label: 'Modular (Select)' },
    { id: 'know-kitchen', label: 'Know Your Kitchen' },
    { id: 'know-wardrobe', label: 'Know Your Wardrobe' },
    { id: 'luxury', label: 'Luxury (Vinciago)' },
    { id: 'value', label: 'Value (Bello)' },
    { id: 'renovation', label: 'Renovations' },
  ];

  return (
    <div className="bg-[var(--bg-ivory)]">
      {/* Sub-navigation bar */}
      <div className="border-b border-[var(--border-subtle)] bg-white">
        <div className="mx-auto flex max-w-[1360px] items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onTabChange(t.id)}
              className={`shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === t.id
                  ? t.id === 'luxury'
                    ? 'bg-[#2d172b] text-[#e5c976]'
                    : t.id === 'value'
                    ? 'bg-[#1d4b9e] text-[#ffd100]'
                    : 'bg-[var(--ink-espresso)] text-white'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-stone)] hover:text-[var(--ink-espresso)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* KNOW YOUR KITCHEN (Interactive 1–11 Anatomy + 5 Zones) */}
      {activeTab === 'know-kitchen' && (
        <section className="py-16">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-travertine)] pb-8 lg:flex-row lg:items-end">
              <div>
                <span className="ui-eyebrow text-[var(--accent-terracotta)]">Know Your Kitchen</span>
                <h1 className="font-display mt-2 text-4xl font-normal text-[var(--ink-espresso)] sm:text-5xl">
                  Your kitchen <em className="italic text-[var(--accent-terracotta)]">deconstructed</em>
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-[var(--ink-stone)]">
                  Click any numbered architectural zone (1–11) to inspect core carpentry, Blum/Hettich
                  hardware, and AquaBloc™ moisture protection.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onGoCalculator('kitchen')}
                className="rounded-sm bg-[var(--ink-espresso)] px-5 py-3 text-xs font-semibold text-white hover:bg-[#3f3731]"
              >
                Launch Kitchen Price Calculator
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="relative overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-[var(--surface-dark)] lg:col-span-8">
                <div className="relative aspect-[16/10]">
                  <img
                    src="/images/kitchen-studio.jpg"
                    alt="Deconstructed modular kitchen diagram"
                    className="h-full w-full object-cover"
                  />
                  {KITCHEN_ANATOMY.map((pin) => {
                    const active = pin.num === selectedKitchenPin;
                    return (
                      <button
                        key={pin.num}
                        type="button"
                        onClick={() => setSelectedKitchenPin(pin.num)}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold shadow-lg transition tabular-nums ${
                          active
                            ? 'z-20 scale-115 border-white bg-[var(--accent-crimson)] text-white'
                            : 'z-10 border-white bg-[var(--wine)]/90 text-[var(--gold)] hover:bg-[var(--burgundy)]'
                        }`}
                      >
                        {pin.num}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[var(--border-travertine)] bg-white p-6 lg:col-span-4">
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                    <span className="ui-eyebrow text-[var(--accent-terracotta)]">
                      Zone {kitchenPin.num} of 11
                    </span>
                    <span className="rounded bg-[var(--bg-linen)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-espresso)]">
                      Engineering Spec
                    </span>
                  </div>
                  <h2 className="font-display mt-4 text-2xl font-medium text-[var(--ink-espresso)]">
                    {kitchenPin.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-stone)]">
                    {kitchenPin.spec}
                  </p>

                  <div className="mt-6 grid max-h-[250px] grid-cols-1 gap-1.5 overflow-y-auto pr-1">
                    {KITCHEN_ANATOMY.map((item) => (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => setSelectedKitchenPin(item.num)}
                        className={`flex items-center gap-2.5 rounded px-2.5 py-2 text-left text-xs transition ${
                          item.num === selectedKitchenPin
                            ? 'bg-[#fdeeef] font-semibold text-[var(--ink-espresso)]'
                            : 'hover:bg-[var(--bg-ivory)] text-[var(--ink-stone)]'
                        }`}
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ink-espresso)] text-[10px] font-bold text-white tabular-nums">
                          {item.num}
                        </span>
                        <span className="truncate">{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenQuote(`Kitchen Consultation — Interested in ${kitchenPin.name}`)}
                  className="mt-6 w-full rounded-sm bg-[var(--accent-crimson)] py-3 text-xs font-semibold text-white hover:bg-[var(--accent-crimson-hover)]"
                >
                  Talk to Our Kitchen Specialist
                </button>
              </div>
            </div>

            {/* 5 Kitchen Zones */}
            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { zone: '01 · Consumables', desc: 'Refrigerator, tall pantry larder & dry spice pull-outs' },
                { zone: '02 · Non-Consumables', desc: 'Deep tandem drawers for plates, bowls & glassware' },
                { zone: '03 · Cleaning Zone', desc: 'AquaBloc™ sink cabinet, dishwasher & concealed bin' },
                { zone: '04 · Preparation', desc: 'Clear 900mm quartz counter stretch with knife/cutlery tray' },
                { zone: '05 · Cooking Zone', desc: 'Hob, silent baffle chimney & heat-shielded oven tower' },
              ].map((z) => (
                <div key={z.zone} className="rounded-lg border border-[var(--border-subtle)] bg-white p-5">
                  <div className="text-xs font-bold text-[var(--accent-terracotta)]">{z.zone}</div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-stone)]">{z.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* KNOW YOUR WARDROBE */}
      {activeTab === 'know-wardrobe' && (
        <section className="py-16">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-travertine)] pb-8 lg:flex-row lg:items-end">
              <div>
                <span className="ui-eyebrow text-[var(--accent-terracotta)]">Know Your Wardrobe</span>
                <h1 className="font-display mt-2 text-4xl font-normal text-[var(--ink-espresso)] sm:text-5xl">
                  Know your wardrobe <em className="italic text-[var(--accent-terracotta)]">inside-out</em>
                </h1>
              </div>
              <button
                type="button"
                onClick={() => onGoCalculator('wardrobe')}
                className="rounded-sm bg-[var(--ink-espresso)] px-5 py-3 text-xs font-semibold text-white"
              >
                Launch Wardrobe Calculator
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="relative overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-[var(--surface-dark)] lg:col-span-8">
                <div className="relative aspect-[16/10]">
                  <img
                    src="/images/bedroom-wardrobe.jpg"
                    alt="Modular wardrobe anatomy"
                    className="h-full w-full object-cover"
                  />
                  {WARDROBE_ANATOMY.map((pin) => {
                    const active = pin.num === selectedWardrobePin;
                    return (
                      <button
                        key={pin.num}
                        type="button"
                        onClick={() => setSelectedWardrobePin(pin.num)}
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                        className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-bold shadow-lg transition tabular-nums ${
                          active
                            ? 'z-20 scale-115 border-white bg-[var(--accent-crimson)] text-white'
                            : 'z-10 border-white bg-[var(--wine)]/90 text-[var(--gold)] hover:bg-[var(--burgundy)]'
                        }`}
                      >
                        {pin.num}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-[var(--border-travertine)] bg-white p-6 lg:col-span-4">
                <div>
                  <span className="ui-eyebrow text-[var(--accent-terracotta)]">
                    Component {wardrobePin.num} of 5
                  </span>
                  <h2 className="font-display mt-2 text-2xl font-medium text-[var(--ink-espresso)]">
                    {wardrobePin.name}
                  </h2>
                  <p className="mt-2 text-sm text-[var(--ink-stone)]">{wardrobePin.spec}</p>

                  <div className="mt-6 space-y-2">
                    {WARDROBE_ANATOMY.map((item) => (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => setSelectedWardrobePin(item.num)}
                        className={`flex w-full items-center gap-2.5 rounded px-3 py-2.5 text-left text-xs ${
                          item.num === selectedWardrobePin
                            ? 'bg-[#fdeeef] font-semibold text-[var(--ink-espresso)]'
                            : 'bg-[var(--bg-ivory)] text-[var(--ink-stone)]'
                        }`}
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ink-espresso)] text-[10px] font-bold text-white tabular-nums">
                          {item.num}
                        </span>
                        <span>{item.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenQuote(`Wardrobe Inquiry: ${wardrobePin.name}`)}
                  className="mt-6 w-full rounded-sm bg-[var(--accent-crimson)] py-3 text-xs font-semibold text-white"
                >
                  Book Wardrobe Consultation
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* LUXURY INTERIORS (Vinciago Deep Plum & Gold Sub-Brand) */}
      {activeTab === 'luxury' && (
        <section className="bg-[#2d172b] py-20 text-[#f6eef2]">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="ui-eyebrow text-[#c2a652]">Vinciago by {BRAND_NAME_FALLBACK} Select</span>
                <h1 className="font-display mt-3 text-4xl font-normal leading-tight text-white sm:text-6xl">
                  Experience the majesty of <em className="italic text-[#c2a652]">bespoke</em> homes
                </h1>
                <p className="mt-5 text-sm leading-relaxed text-[#dfd3da]">
                  Dedicated to penthouses, private villas, and luxury residences. Natural
                  Italian marbles, quarter-cut walnut veneers, custom lighting sculpture, and
                  white-glove art curation.
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/15 py-5">
                  <div>
                    <div className="font-display text-2xl text-[#c2a652]">Nordic</div>
                    <div className="text-[11px] text-[#dfd3da]">Minimalist calm</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl text-[#c2a652]">Tropical</div>
                    <div className="text-[11px] text-[#dfd3da]">Cane, teak & stone</div>
                  </div>
                  <div>
                    <div className="font-display text-2xl text-[#c2a652]">Modern</div>
                    <div className="text-[11px] text-[#dfd3da]">Gallery luxury</div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenQuote('Vinciago Luxury Bespoke Consultation')}
                    className="rounded-full bg-[#c2a652] px-6 py-3 text-xs font-bold tracking-wider text-[#2d172b] uppercase hover:bg-[#d4b864]"
                  >
                    Begin Your Journey
                  </button>
                  <button
                    type="button"
                    onClick={() => onGoCalculator('home')}
                    className="rounded-full border border-[#c2a652]/60 px-6 py-3 text-xs font-semibold text-[#c2a652] hover:bg-white/5"
                  >
                    Estimate Select Luxe Budget
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-t-full border-2 border-[#c2a652]/40 p-3">
                  <img
                    src="/images/hero-living.jpg"
                    alt="Bespoke luxury penthouse interior"
                    className="aspect-[4/3] w-full rounded-t-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* VALUE INTERIORS (Bello Blue & Gold + Comparison Table) */}
      {activeTab === 'value' && (
        <section className="py-16">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#1d4b9e] p-8 text-white sm:p-12">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-block rounded bg-[#ffd100] px-3 py-1 text-xs font-bold text-[#1d4b9e] uppercase">
                    Value Interiors · Essential Series
                  </span>
                  <h1 className="font-display mt-4 text-4xl font-normal sm:text-5xl">
                    Smart modular interiors starting at <span className="text-[#ffd100]">₹99,000</span>
                  </h1>
                  <p className="mt-4 max-w-xl text-sm text-white/85">
                    Factory-made precision using HydraTUF BWR plywood & AquaBloc sealing, backed by a
                    flat 10-year warranty and 30-day delivery.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenQuote('Value Interiors (Bello) Package')}
                      className="rounded-md bg-[#ffd100] px-5 py-3 text-xs font-bold text-[#1d4b9e] hover:bg-[#ffe14d]"
                    >
                      Talk to a Value Designer
                    </button>
                    <button
                      type="button"
                      onClick={() => onGoCalculator('home')}
                      className="rounded-md border border-white/30 px-5 py-3 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Calculate Essential Quote
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <img
                    src="/images/after-finished.jpg"
                    alt="Smart value home interior"
                    className="aspect-[16/10] w-full rounded-xl object-cover shadow-xl"
                  />
                </div>
              </div>
            </div>

            {/* 7-Row Comparison Table */}
            <div className="mt-14 overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-white">
              <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-linen)] px-6 py-4">
                <h2 className="font-display text-2xl font-medium text-[var(--ink-espresso)]">
                  Factory Value Interiors vs. Local Carpenters
                </h2>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {BELLO_COMPARISON.map((row) => (
                  <div key={row.aspect} className="grid grid-cols-1 gap-2 px-6 py-4 text-xs sm:grid-cols-12 sm:items-center">
                    <div className="font-bold text-[var(--ink-espresso)] sm:col-span-3">{row.aspect}</div>
                    <div className="flex items-center gap-2 font-medium text-[#2f5e35] sm:col-span-5">
                      <Check className="h-4 w-4 shrink-0" />
                      <span>{row.livora}</span>
                    </div>
                    <div className="text-[var(--ink-stone)] sm:col-span-4">{row.carpenter}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* RENOVATIONS */}
      {activeTab === 'renovation' && <RenovationSlider onOpenQuote={onOpenQuote} />}

      {/* FULL HOME (Vesta) & MODULAR (Select) */}
      {(activeTab === 'full-home' || activeTab === 'modular') && (
        <section className="py-16">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="ui-eyebrow text-[var(--accent-terracotta)]">
                  {activeTab === 'full-home' ? 'Livora Vesta · Turnkey' : 'Livora Select · Modular'}
                </span>
                <h1 className="font-display mt-3 text-4xl font-normal text-[var(--ink-espresso)] sm:text-6xl">
                  {activeTab === 'full-home'
                    ? 'Dream interiors made possible'
                    : 'The finest choice in modular solutions'}
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-stone)]">
                  {activeTab === 'full-home'
                    ? 'End-to-end civil, false ceiling, painting, lighting, and custom modular carpentry managed by a Principal Architect and dedicated Operations Lead.'
                    : 'Engineered with DuraBuild™ CNC tolerances, AquaBloc™ 4-side edge sealing, and AntiBubble™ vacuum laminates—backed by our 45-day move-in guarantee.'}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(activeTab === 'full-home' ? 'Full Home (Vesta)' : 'Modular Select')}
                    className="rounded-sm bg-[var(--ink-espresso)] px-5 py-3 text-xs font-semibold text-white"
                  >
                    Book Online Consultation
                  </button>
                  <button
                    type="button"
                    onClick={() => onGoCalculator(activeTab === 'full-home' ? 'home' : 'kitchen')}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-travertine)] bg-white px-5 py-3 text-xs font-semibold text-[var(--ink-espresso)]"
                  >
                    <span>Calculate Estimate</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6">
                <img
                  src={activeTab === 'full-home' ? '/images/hero-living.jpg' : '/images/kitchen-studio.jpg'}
                  alt="Livora interiors"
                  className="aspect-[16/10] w-full rounded-xl border border-[var(--border-travertine)] object-cover"
                />
              </div>
            </div>

            {/* Interactive 4-Stage Milestone Tabs (matches Livspace Vesta) */}
            <div className="mt-16 rounded-xl border border-[var(--border-travertine)] bg-white p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center">
                <h2 className="font-display text-2xl font-medium text-[var(--ink-espresso)] sm:text-3xl">
                  From booking to move-in
                </h2>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-sage)]">
                  <ShieldCheck className="h-4 w-4" />
                  45-Day Move-In Guarantee on Modular Scope
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { title: '1 · Booking', time: 'Typically 1–2 weeks · 10%' },
                  { title: '2 · Design Phase', time: 'Typically 3–4 weeks · 40%' },
                  { title: '3 · Factory & Site', time: '45 Days Guarantee · 45%' },
                  { title: '4 · Move-In', time: '146-Point QC · 5%' },
                ].map((st, idx) => (
                  <button
                    key={st.title}
                    type="button"
                    onClick={() => setJourneyStage(idx)}
                    className={`rounded-lg border p-3.5 text-left transition ${
                      journeyStage === idx
                        ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-ivory)]'
                    }`}
                  >
                    <div className="text-xs font-bold text-[var(--ink-espresso)]">{st.title}</div>
                    <div className="mt-1 text-[11px] text-[var(--ink-stone)]">{st.time}</div>
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-lg bg-[var(--bg-linen)] p-5 text-sm text-[var(--ink-espresso)]">
                {[
                  'Freeze raw material rates with a 10% booking fee, meet your assigned Principal Architect & Operations Manager, and complete laser floorplan measurements.',
                  'Iterate on 3D walkthroughs, physically inspect veneer/quartz kits at an Experience Centre, and sign off on your frozen itemized Bill of Quantities.',
                  'CNC production runs in parallel with site civil, ceiling, and electrical prep. Track weekly Friday progress photos directly from your site supervisor.',
                  '146-point laser alignment & torque inspection, deep clean handover, and digital activation of your written Lifetime* Structural Warranty.',
                ][journeyStage]}
              </div>
            </div>

            {/* Experts at Every Step */}
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {[
                {
                  role: 'Your Principal Designer',
                  exp: '6+ Years Avg. Architectural Experience',
                  projects: '45+ Homes Handed Over',
                  skills: ['Spatial Ergonomics', 'Lighting Layers', 'Material & Colour Curation'],
                },
                {
                  role: 'Your Operations & Quality Lead',
                  exp: '8+ Years Site Engineering',
                  projects: '146-Point QC Certified',
                  skills: ['Civil & MEP Sequencing', 'CNC Tolerance Alignment', 'On-Time Handover'],
                },
              ].map((expert) => (
                <div key={expert.role} className="rounded-xl border border-[var(--border-travertine)] bg-white p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-terracotta)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Dedicated Project Team
                  </div>
                  <h3 className="font-display mt-2 text-2xl font-medium text-[var(--ink-espresso)]">
                    {expert.role}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-[var(--ink-stone)]">
                    <span>{expert.exp}</span>
                    <span>·</span>
                    <span>{expert.projects}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {expert.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-espresso)]"
                      >
                        <Layers className="mr-1 inline h-3 w-3 text-[var(--accent-terracotta)]" />
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

const BRAND_NAME_FALLBACK = 'Livora';
