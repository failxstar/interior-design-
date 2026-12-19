import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { BRAND } from '../data/brand';
import { BhkSize, CalculatorMode, formatINR } from '../data/estimator';

gsap.registerPlugin(ScrollTrigger);

const EASE_CALVERA = [0.22, 1, 0.36, 1] as const;

interface HeroShowcaseProps {
  selectedCity: string;
  onOpenQuote: (context?: string) => void;
  onQuickEstimate: (bhk: BhkSize, mode: CalculatorMode) => void;
}

const HERO_SLIDES = [
  {
    id: 'interiors',
    num: '01',
    eyebrow: 'Turnkey Architectural Interiors',
    headlineLead: 'Spaces that hold their',
    headlineEm: 'light & craft',
    subcopy:
      'From photorealistic 3D spatial modeling to factory-sealed modular joinery — designed, engineered, and handed over in 45 days.',
    image: '/images/hero-living.jpg',
    primaryLabel: 'Book Free 3D Session',
    secondaryLabel: 'Enter Material Studio',
    secondaryTarget: 'studio',
  },
  {
    id: 'cost',
    num: '02',
    eyebrow: 'Transparent Itemized Costing',
    headlineLead: 'Know the exact cost of your',
    headlineEm: 'home interiors',
    subcopy:
      'Generate an unlocked, room-by-room Bill of Quantities across Essential, Signature, and Select Luxe finishes with zero escalations.',
    image: '/images/kitchen-studio.jpg',
    primaryLabel: 'Calculate Your Cost',
    secondaryLabel: 'Explore Design Ideas',
    secondaryTarget: 'gallery',
  },
  {
    id: 'warranty',
    num: '03',
    eyebrow: 'Engineered for Decades',
    headlineLead: "India's first lifetime",
    headlineEm: 'structural warranty',
    subcopy:
      'Powered by DuraBuild™ CNC carcasses, AquaBloc™ 4-side PUR moisture sealing, and AntiBubble™ vacuum lamination across 136 cities.',
    image: '/images/bedroom-wardrobe.jpg',
    primaryLabel: 'Explore Engineering',
    secondaryLabel: 'Delivered Homes',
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
  const heroRef = useRef<HTMLElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  // GSAP ScrollTrigger subtle depth parallax on hero backdrop
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const heroEl = heroRef.current;
    const mediaEl = mediaLayerRef.current;
    if (!heroEl || !mediaEl) return;

    const ctx = gsap.context(() => {
      gsap.to(mediaEl, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  const slide = HERO_SLIDES[slideIdx];
  const [minEst, maxEst] = QUICK_RATES[quickBhk];

  return (
    <section ref={heroRef} id="top" className="relative bg-[var(--wine)]">
      <div className="relative min-h-[540px] w-full overflow-hidden lg:min-h-[670px]">
        <div ref={mediaLayerRef} className="absolute -inset-y-8 inset-x-0 will-change-transform">
          {HERO_SLIDES.map((item, idx) => (
            <img
              key={item.id}
              src={item.image}
              alt={`${item.headlineLead} ${item.headlineEm}`}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-1000 ease-out ${
                idx === slideIdx ? 'scale-100 opacity-100' : 'pointer-events-none scale-105 opacity-0'
              }`}
            />
          ))}
        </div>

        {/* Monumental Burgundy-Wine Gradient Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(48,16,25,0.92) 0%, rgba(72,21,34,0.68) 48%, rgba(18,6,10,0.34) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(48,16,25,0.88) 0%, transparent 45%)',
          }}
        />

        {/* Delicate Architectural Frame */}
        <div className="pointer-events-none absolute inset-4 hidden rounded-xl border border-[var(--gold)]/20 lg:block" />

        <div className="relative z-10 mx-auto flex min-h-[540px] max-w-[1360px] flex-col justify-between px-4 pb-8 pt-6 sm:px-6 lg:min-h-[670px] lg:px-10 lg:pb-24 lg:pt-12">
          {/* Top Bar: Slide Controls Aligned Cleanly Without Overlap */}
          <div className="mb-5 flex min-w-0 items-center justify-between gap-2.5">
            <div className="inline-flex min-w-0 max-w-full items-center gap-2 rounded-full border border-[var(--gold)]/35 bg-[var(--wine)]/75 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[var(--gold)] uppercase backdrop-blur-md">
              <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {slide.num} · {slide.eyebrow} · {selectedCity}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <div className="mr-1 hidden items-center gap-1.5 sm:flex">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Show slide ${idx + 1}`}
                    onClick={() => setSlideIdx(idx)}
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                      idx === slideIdx ? 'w-7 bg-[var(--gold)]' : 'w-2 bg-white/35 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => setSlideIdx((slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[var(--wine)]/70 text-[var(--ivory)] backdrop-blur-sm transition-[border-color,color] hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setSlideIdx((slideIdx + 1) % HERO_SLIDES.length)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[var(--wine)]/70 text-[var(--ivory)] backdrop-blur-sm transition-[border-color,color] hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Animated Slide Display Block */}
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease: EASE_CALVERA }}
              >
                <h1 className="statement statement-light text-4xl text-[var(--ivory)] sm:text-6xl lg:text-[72px]">
                  {slide.headlineLead} <em>{slide.headlineEm}</em>
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--ivory)]/80 sm:text-base">
                  {slide.subcopy}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (slide.id === 'cost') {
                        onQuickEstimate(quickBhk, 'home');
                      } else if (slide.id === 'warranty') {
                        document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        onOpenQuote(`${slide.headlineLead} ${slide.headlineEm}`);
                      }
                    }}
                    className="btn-pill btn-gold px-6 py-3.5"
                  >
                    {slide.primaryLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById(slide.secondaryTarget)?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="btn-pill btn-outline-light px-5 py-3.5"
                  >
                    {slide.secondaryLabel}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Row: Architectural Credentials + Frosted Wine Quick Estimator */}
          <div className="mt-8 grid grid-cols-1 items-end gap-5 lg:mt-10 lg:grid-cols-12">
            <div className="hidden items-center gap-7 text-[var(--ivory)]/85 sm:flex lg:col-span-5">
              <div className="border-l border-[var(--gold)]/40 pl-3.5">
                <div className="font-display text-2xl text-[var(--gold)] tabular-nums">
                  {BRAND.deliveryDays} Days
                </div>
                <div className="text-[10px] font-semibold tracking-[0.18em] uppercase opacity-75">
                  Move-in Guarantee
                </div>
              </div>
              <div className="border-l border-[var(--gold)]/40 pl-3.5">
                <div className="font-display text-2xl text-[var(--gold)]">
                  {BRAND.warrantyYears}
                </div>
                <div className="text-[10px] font-semibold tracking-[0.18em] uppercase opacity-75">
                  Structural Cover
                </div>
              </div>
              <div className="border-l border-[var(--gold)]/40 pl-3.5">
                <div className="font-display text-2xl text-[var(--gold)] tabular-nums">
                  {BRAND.homesDelivered}
                </div>
                <div className="text-[10px] font-semibold tracking-[0.18em] uppercase opacity-75">
                  Homes Delivered
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--gold)]/30 bg-[#301019]/88 p-4 shadow-[var(--shadow-deep)] backdrop-blur-md lg:col-span-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.18em] text-[var(--gold)] uppercase">
                    Instant Project Range · {selectedCity}
                  </div>
                  <div className="mt-1 font-display text-2xl font-medium text-[var(--ivory)] tabular-nums">
                    {quickScope === 'home'
                      ? `${formatINR(minEst)} – ${formatINR(maxEst)}`
                      : quickScope === 'kitchen'
                      ? '₹1.65L – ₹5.80L'
                      : '₹78,000 – ₹3.20L'}
                    <span className="ml-2 font-sans text-[11px] font-normal text-[var(--ivory)]/65">
                      turnkey est.
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Home configuration"
                    value={quickBhk}
                    onChange={(e) => setQuickBhk(e.target.value as BhkSize)}
                    className="rounded-full border border-[var(--gold)]/35 bg-[var(--burgundy)] px-3.5 py-2 text-xs font-semibold text-[var(--ivory)] focus:border-[var(--gold)] focus:outline-none"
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
                    className="rounded-full border border-[var(--gold)]/35 bg-[var(--burgundy)] px-3.5 py-2 text-xs font-semibold text-[var(--ivory)] focus:border-[var(--gold)] focus:outline-none"
                  >
                    <option value="home">Full Home</option>
                    <option value="kitchen">Modular Kitchen</option>
                    <option value="wardrobe">Wardrobes</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => onQuickEstimate(quickBhk, quickScope)}
                    className="btn-pill btn-gold px-4 py-2.5"
                  >
                    Open Full BOQ
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
