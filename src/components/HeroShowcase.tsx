import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck, Clock, Award, Sparkles } from 'lucide-react';
import { BRAND } from '../data/brand';
import { BhkSize, CalculatorMode, formatINR } from '../data/estimator';

interface HeroShowcaseProps {
  selectedCity: string;
  onOpenQuote: (context?: string) => void;
  onQuickEstimate: (bhk: BhkSize, mode: CalculatorMode) => void;
}

const HERO_SLIDES = [
  {
    id: 'interiors',
    eyebrow: 'Turnkey Architectural Interiors',
    headline: 'Home to beautiful, precision-built interiors',
    subcopy:
      'From photorealistic 3D modeling to factory-sealed modular kitchens and wardrobes — designed, engineered, and handed over in 45 days.',
    image: '/images/hero-living.jpg',
    primaryLabel: 'Book Free 3D Design Session',
    secondaryLabel: 'Launch Material Studio',
    secondaryTarget: 'studio',
  },
  {
    id: 'cost',
    eyebrow: 'Transparent Itemized Costing',
    headline: 'Know the exact cost of your home before you commit',
    subcopy:
      'Generate a room-by-room Bill of Quantities with Essential, Signature, and Select Luxe material tiers — zero contractor surprises.',
    image: '/images/kitchen-studio.jpg',
    primaryLabel: 'Calculate Your Interior Cost',
    secondaryLabel: 'Explore Design Ideas',
    secondaryTarget: 'gallery',
  },
  {
    id: 'warranty',
    eyebrow: 'Engineered for Decades',
    headline: "Introducing India's first Lifetime* structural warranty",
    subcopy:
      'Powered by DuraBuild™ CNC carcasses, AquaBloc™ 4-side moisture sealing, and AntiBubble™ vacuum lamination across 136 cities.',
    image: '/images/bedroom-wardrobe.jpg',
    primaryLabel: 'Explore Engineering Tech',
    secondaryLabel: 'View Real Home Tours',
    secondaryTarget: 'portfolio',
  },
];

const QUICK_RATES: Record<BhkSize, [number, number]> = {
  '1 BHK': [380000, 620000],
  '2 BHK': [560000, 980000],
  '3 BHK': [890000, 1580000],
  '4 BHK': [1350000, 2450000],
  'Villa / Penthouse': [2200000, 4200000],
};

export function HeroShowcase({ selectedCity, onOpenQuote, onQuickEstimate }: HeroShowcaseProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [quickBhk, setQuickBhk] = useState<BhkSize>('3 BHK');
  const [quickScope, setQuickScope] = useState<CalculatorMode>('home');

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[slideIdx];
  const [minEst, maxEst] = QUICK_RATES[quickBhk];

  return (
    <section id="top" className="relative border-b border-[var(--border-travertine)] bg-[var(--surface-dark)]">
      {/* Panoramic Background Image */}
      <div className="relative min-h-[520px] w-full overflow-hidden lg:min-h-[660px]">
        {HERO_SLIDES.map((item, idx) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.headline}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              idx === slideIdx ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          />
        ))}
        {/* Refined dark gradient scrim for crisp legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#171411]/90 via-[#171411]/62 to-[#171411]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171411]/85 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1360px] flex-col justify-between px-4 pb-8 pt-10 sm:px-6 lg:min-h-[660px] lg:px-8 lg:pb-24 lg:pt-16">
          {/* Editorial Headline Block */}
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-[#f3ece2] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#e6a488]" />
              <span>{slide.eyebrow} · {selectedCity}</span>
            </div>

            <h1 className="font-display text-4xl font-medium leading-[1.06] text-white sm:text-5xl lg:text-[64px]">
              {slide.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#e3dcd2] sm:text-lg">
              {slide.subcopy}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  if (slide.id === 'cost') {
                    onQuickEstimate(quickBhk, 'home');
                  } else if (slide.id === 'warranty') {
                    document.getElementById('engineering')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    onOpenQuote(slide.headline);
                  }
                }}
                className="rounded-md bg-[var(--accent-crimson)] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[var(--accent-crimson-hover)]"
              >
                {slide.primaryLabel}
              </button>

              <button
                type="button"
                onClick={() =>
                  document.getElementById(slide.secondaryTarget)?.scrollIntoView({ behavior: 'smooth' })
                }
                className="rounded-md border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                {slide.secondaryLabel}
              </button>
            </div>
          </div>

          {/* Bottom Bar: Trust Metrics + Floating Quick Estimator */}
          <div className="mt-8 grid grid-cols-1 items-end gap-5 lg:mt-10 lg:grid-cols-12">
            {/* Trust Strip (hidden on small mobile because Trust USP strip sits right below hero) */}
            <div className="hidden flex-wrap items-center gap-6 text-white/90 sm:flex lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-[#e6a488]" />
                <div>
                  <div className="text-sm font-semibold tabular-nums">{BRAND.deliveryDays}-Day Move-In</div>
                  <div className="text-xs text-white/70">Guaranteed timeline</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#e6a488]" />
                <div>
                  <div className="text-sm font-semibold">{BRAND.warrantyYears} Warranty</div>
                  <div className="text-xs text-white/70">DuraBuild structural cover</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#e6a488]" />
                <div>
                  <div className="text-sm font-semibold tabular-nums">{BRAND.homesDelivered} Homes</div>
                  <div className="text-xs text-white/70">Across {BRAND.citiesCount} cities</div>
                </div>
              </div>
            </div>

            {/* Interactive Quick Estimator Console */}
            <div className="rounded-lg border border-white/15 bg-[#1f1b18]/90 p-4 shadow-2xl backdrop-blur-md lg:col-span-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-xs font-medium text-[#d6cabe]">
                    Instant Project Range in {selectedCity}
                  </div>
                  <div className="mt-0.5 text-lg font-semibold text-white tabular-nums">
                    {quickScope === 'home'
                      ? `${formatINR(minEst)} – ${formatINR(maxEst)}`
                      : quickScope === 'kitchen'
                      ? '₹1.65L – ₹5.80L'
                      : '₹78,000 – ₹3.20L'}
                    <span className="ml-2 text-xs font-normal text-white/65">est. turnkey range</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Home configuration"
                    value={quickBhk}
                    onChange={(e) => setQuickBhk(e.target.value as BhkSize)}
                    className="rounded-md border border-white/20 bg-[#2c2621] px-3 py-2 text-xs font-medium text-white focus:border-[var(--accent-terracotta)] focus:outline-none"
                  >
                    {(['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Villa / Penthouse'] as BhkSize[]).map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Calculator scope"
                    value={quickScope}
                    onChange={(e) => setQuickScope(e.target.value as CalculatorMode)}
                    className="rounded-md border border-white/20 bg-[#2c2621] px-3 py-2 text-xs font-medium text-white focus:border-[var(--accent-terracotta)] focus:outline-none"
                  >
                    <option value="home">Full Home</option>
                    <option value="kitchen">Modular Kitchen</option>
                    <option value="wardrobe">Wardrobes</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => onQuickEstimate(quickBhk, quickScope)}
                    className="rounded-md bg-white px-4 py-2 text-xs font-semibold text-[var(--ink-espresso)] transition hover:bg-[var(--bg-linen)]"
                  >
                    Open Full BOQ
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Switcher Controls */}
        <div className="absolute right-6 top-6 z-20 flex items-center gap-2">
          <div className="mr-2 flex items-center gap-1.5">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Show slide ${idx + 1}`}
                onClick={() => setSlideIdx(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === slideIdx ? 'w-7 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setSlideIdx((slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm hover:bg-black/50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setSlideIdx((slideIdx + 1) % HERO_SLIDES.length)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-sm hover:bg-black/50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
