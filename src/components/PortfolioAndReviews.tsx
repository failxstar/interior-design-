import { useState } from 'react';
import {
  MapPin,
  Star,
  Clock,
  ChevronDown,
  Building2,
  Compass,
  Phone,
  Mail,
  Check,
  ShieldCheck,
} from 'lucide-react';
import {
  CUSTOMER_REVIEWS,
  ENGINEERING_TECH,
  FAQS,
  PORTFOLIO_HOMES,
} from '../data/catalog';
import { EXPERIENCE_CENTRES } from '../data/cities';
import { BRAND } from '../data/brand';
import { AppRoute } from '../types/routes';

interface PortfolioAndReviewsProps {
  onOpenQuote: (context?: string) => void;
  onOpenCities: () => void;
  onNavigate?: (route: AppRoute) => void;
}

export function PortfolioAndReviews({
  onOpenQuote,
  onOpenCities,
  onNavigate,
}: PortfolioAndReviewsProps) {
  const [showcaseTab, setShowcaseTab] = useState<'homes' | 'centres' | 'reviews' | 'engineering'>('homes');
  const [activeHomeId, setActiveHomeId] = useState(PORTFOLIO_HOMES[0].id);
  const [selectedCentreId, setSelectedCentreId] = useState(EXPERIENCE_CENTRES[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [openFooterGroup, setOpenFooterGroup] = useState<string | null>(null);

  const activeHome = PORTFOLIO_HOMES.find((h) => h.id === activeHomeId) ?? PORTFOLIO_HOMES[0];
  const activeCentre =
    EXPERIENCE_CENTRES.find((c) => c.id === selectedCentreId) ?? EXPERIENCE_CENTRES[0];

  return (
    <>
      {/* Unified Compact Trust & Showcase Hub (Homes | Experience Centres | Reviews | Engineering) */}
      <section id="portfolio" className="border-b border-[var(--border-travertine)] bg-[var(--bg-linen)] py-12 md:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-travertine)] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="ui-eyebrow text-[var(--accent-terracotta)]">
                Proof & Physical Studios
              </p>
              <h2 className="font-display mt-1.5 text-3xl font-normal text-[var(--ink-espresso)] sm:text-5xl">
                Delivered homes, studios & <em className="italic text-[var(--accent-terracotta)]">craft</em>
              </h2>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
              {(
                [
                  { id: 'homes', label: 'Real Homes' },
                  { id: 'centres', label: 'Experience Centres' },
                  { id: 'reviews', label: 'Customer Reviews' },
                  { id: 'engineering', label: 'Warranty & Tech' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setShowcaseTab(tab.id)}
                  className={`shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                    showcaseTab === tab.id
                      ? 'bg-[var(--ink-espresso)] text-white'
                      : 'border border-[var(--border-subtle)] bg-white text-[var(--ink-stone)] hover:text-[var(--ink-espresso)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* TAB 1: REAL HOMES */}
          {showcaseTab === 'homes' && (
            <div className="mt-8">
              <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
                {PORTFOLIO_HOMES.map((home) => (
                  <button
                    key={home.id}
                    type="button"
                    onClick={() => setActiveHomeId(home.id)}
                    className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                      home.id === activeHome.id
                        ? 'bg-[var(--accent-crimson)] text-white'
                        : 'border border-[var(--border-subtle)] bg-white text-[var(--ink-stone)]'
                    }`}
                  >
                    {home.config} · {home.location}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-white lg:grid-cols-12">
                <div className="relative aspect-[16/10] bg-[var(--surface-dark)] lg:col-span-7 lg:aspect-auto">
                  <img
                    src={activeHome.image}
                    alt={activeHome.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                    <span className="rounded bg-[#1c1815]/85 px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums">
                      {activeHome.area}
                    </span>
                    <span className="rounded bg-[#1c1815]/85 px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums">
                      {activeHome.budget}
                    </span>
                    <span className="rounded bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-espresso)] tabular-nums">
                      {activeHome.timeline}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-terracotta)]">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{activeHome.location}</span>
                      <span>·</span>
                      <span>{activeHome.style}</span>
                    </div>
                    <h3 className="font-display mt-1.5 text-2xl font-semibold text-[var(--ink-espresso)]">
                      {activeHome.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-stone)] sm:text-sm">
                      {activeHome.summary}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {activeHome.deliverables.map((d) => (
                        <div key={d} className="flex items-center gap-1.5 text-xs text-[var(--ink-espresso)]">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]" />
                          <span className="truncate">{d}</span>
                        </div>
                      ))}
                    </div>

                    <blockquote className="mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ivory)] p-3.5">
                      <p className="text-xs italic leading-relaxed text-[var(--ink-espresso)]">
                        “{activeHome.homeownerQuote}”
                      </p>
                      <footer className="mt-1.5 text-[11px] font-semibold text-[var(--ink-stone)]">
                        — {activeHome.homeownerName}
                      </footer>
                    </blockquote>
                  </div>

                  <div className="mt-5 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenQuote(`Similar to ${activeHome.title}`)}
                      className="flex-1 rounded-sm bg-[var(--accent-crimson)] py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-crimson-hover)]"
                    >
                      Request Similar Design
                    </button>
                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('portfolio')}
                        className="rounded-sm border border-[var(--border-travertine)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink-espresso)]"
                      >
                        All Homes
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: EXPERIENCE CENTRES */}
          {showcaseTab === 'centres' && (
            <div id="centres" className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-white lg:col-span-6">
                <img
                  src="/images/experience-centre.jpg"
                  alt="Livora Experience Centre"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-[var(--accent-terracotta)]">
                        {activeCentre.city} · {activeCentre.areaSqFt}
                      </div>
                      <h3 className="font-display mt-0.5 text-2xl font-semibold text-[var(--ink-espresso)]">
                        {activeCentre.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(`Visit ${activeCentre.name} (${activeCentre.city})`)}
                      className="shrink-0 rounded-sm bg-[var(--ink-espresso)] px-4 py-2 text-xs font-semibold text-white"
                    >
                      Schedule Visit
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-[var(--ink-stone)]">{activeCentre.address}</p>
                  <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[var(--ink-espresso)]">
                    <Clock className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                    <span>{activeCentre.hours}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="flex gap-2.5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0">
                  {EXPERIENCE_CENTRES.map((centre) => {
                    const selected = centre.id === activeCentre.id;
                    return (
                      <button
                        key={centre.id}
                        type="button"
                        onClick={() => setSelectedCentreId(centre.id)}
                        className={`w-[68vw] max-w-[260px] shrink-0 rounded-lg border p-3.5 text-left transition sm:w-auto sm:max-w-none ${
                          selected
                            ? 'border-[var(--accent-crimson)] bg-[#fdf6f5]'
                            : 'border-[var(--border-subtle)] bg-white hover:border-[var(--ink-stone)]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[var(--ink-espresso)]">{centre.city}</span>
                          <Building2 className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                        </div>
                        <div className="mt-1 text-xs text-[var(--ink-stone)]">{centre.name}</div>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={onOpenCities}
                  className="mt-4 text-xs font-semibold text-[var(--accent-crimson)] hover:underline"
                >
                  Browse all {BRAND.citiesCount} serviceable cities →
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOMER REVIEWS */}
          {showcaseTab === 'reviews' && (
            <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
              {CUSTOMER_REVIEWS.map((rev) => (
                <article
                  key={rev.id}
                  className="flex w-[82vw] max-w-[330px] shrink-0 snap-start flex-col justify-between rounded-lg border border-[var(--border-travertine)] bg-white p-5 md:w-auto md:max-w-none"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5 text-[#d18b3d]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="rounded bg-[var(--bg-linen)] px-2 py-0.5 text-[11px] font-semibold tabular-nums">
                        {rev.budgetRange}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--ink-espresso)] sm:text-sm">
                      “{rev.quote}”
                    </p>
                  </div>
                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                    <div className="text-xs font-bold text-[var(--ink-espresso)]">{rev.homeowner}</div>
                    <div className="text-[11px] text-[var(--ink-stone)]">
                      {rev.projectType} · {rev.city}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* TAB 4: ENGINEERING & LIFETIME WARRANTY */}
          {showcaseTab === 'engineering' && (
            <div id="engineering" className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:grid-cols-4">
              {ENGINEERING_TECH.map((tech) => (
                <div
                  key={tech.id}
                  className="flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col justify-between rounded-lg border border-[var(--border-dark)] bg-[#2e2824] p-5 text-white md:w-auto md:max-w-none"
                >
                  <div>
                    <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                      <span className="font-display text-2xl font-semibold text-[#e6a488] tabular-nums">
                        {tech.metric}
                      </span>
                      <span className="text-[10px] text-[#c8bba8]">{tech.metricLabel}</span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold">{tech.name}</h3>
                    <p className="mt-0.5 text-xs text-[#e6a488]">{tech.tagline}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#d4cbc0]">{tech.description}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 border-t border-white/10 pt-3 text-[11px] text-[#a9cfb0]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span>{tech.specs[0]}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Compact FAQs (All collapsed by default to keep mobile height lean) */}
      <section id="faqs" className="border-b border-[var(--border-travertine)] bg-[var(--bg-ivory)] py-12 md:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="ui-eyebrow text-[var(--accent-terracotta)]">Questions</span>
              <h2 className="font-display mt-1.5 text-3xl font-normal text-[var(--ink-espresso)]">
                FAQs about home interiors
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-stone)] sm:text-sm">
                Tap any question for clear answers on pricing locks, 45-day timelines, and warranty coverage.
              </p>
            </div>

            <div className="space-y-2.5 lg:col-span-8">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-lg border border-[var(--border-subtle)] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-xs font-semibold text-[var(--ink-espresso)] sm:px-5 sm:text-sm"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--ink-stone)] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[var(--border-subtle)] px-4 py-3.5 text-xs leading-relaxed text-[var(--ink-stone)] sm:px-5">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Cosy Home Interiors Pre-Footer Banner */}
      <section className="relative overflow-hidden border-t border-[var(--border-dark)] bg-[var(--surface-dark)]">
        <div className="relative min-h-[300px] w-full sm:min-h-[400px]">
          <img
            src="/images/after-finished.jpg"
            alt="Cosy warm finished home interior"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1f1a17]/90 via-[#1f1a17]/65 to-[#1f1a17]/30" />
          <div className="relative z-10 mx-auto flex min-h-[300px] max-w-[1360px] flex-col justify-center px-4 py-12 sm:min-h-[400px] sm:px-6 lg:px-8">
            <h2 className="font-display max-w-xl text-3xl font-normal text-white sm:text-6xl">
              Cosy home <em className="italic text-[#e6a488]">interiors.</em>
            </h2>
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-[#e8e0d5] sm:text-base">
              From the first pencil sketch of a full home interior to the single ceramic vase on
              your shelf — {BRAND.name} is the gateway to a more considered home.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenQuote('Cosy Home Interiors Consultation')}
                className="rounded-sm bg-[var(--accent-crimson)] px-6 py-3 text-xs font-semibold text-white shadow-lg transition hover:bg-[var(--accent-crimson-hover)] sm:text-sm"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer (Collapsible groups on mobile + bottom-bar clearance) */}
      <footer className="bg-[#181512] pb-24 pt-12 text-[#d5ccc0] md:py-16">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5 text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-white text-[#181512]">
                  <Compass className="h-4 w-4" />
                </span>
                <span className="font-display text-2xl font-semibold">{BRAND.name}</span>
              </div>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#a89f93]">
                Architectural home interiors, factory-precision modular kitchens, and turnkey
                residences delivered in {BRAND.deliveryDays} days across {BRAND.citiesCount} cities.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs">
                <span className="flex items-center gap-1.5 tabular-nums">
                  <Phone className="h-3.5 w-3.5 text-[#e6a488]" />
                  {BRAND.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#e6a488]" />
                  {BRAND.email}
                </span>
              </div>
            </div>

            {(
              [
                {
                  id: 'offerings',
                  title: 'Offerings',
                  links: ['Full Home Interiors', 'Modular Kitchens', 'Modular Wardrobes', 'Home Renovations'],
                },
                {
                  id: 'tools',
                  title: 'Planning Tools',
                  links: ['Full Home BOQ Wizard', 'Kitchen Price Calculator', '2D Floorplan Planner', 'Material Studio'],
                },
                {
                  id: 'company',
                  title: 'Company',
                  links: ['DuraBuild & AquaBloc', 'Experience Centres', '136 Serviceable Cities', 'Warranty & FAQs'],
                },
              ] as const
            ).map((col) => {
              const isOpen = openFooterGroup === col.id;
              return (
                <div key={col.id} className="border-t border-white/10 pt-3 md:border-t-0 md:pt-0">
                  <button
                    type="button"
                    onClick={() => setOpenFooterGroup(isOpen ? null : col.id)}
                    className="flex w-full items-center justify-between text-left text-xs font-bold tracking-wider text-white uppercase md:pointer-events-none"
                  >
                    <span>{col.title}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform md:hidden ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <ul className={`mt-3 space-y-2 text-xs ${isOpen ? 'block' : 'hidden md:block'}`}>
                    {col.links.map((lbl) => (
                      <li key={lbl}>
                        <button
                          type="button"
                          onClick={() => {
                            if (lbl === '136 Serviceable Cities') onOpenCities();
                            else if (onNavigate && col.id === 'tools') onNavigate('calculators');
                            else if (onNavigate && col.id === 'offerings') onNavigate('offerings');
                            else window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="text-left hover:text-white"
                        >
                          {lbl}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-2 text-[11px] text-[#8d8478] sm:flex-row sm:items-center">
            <span>© 2026 {BRAND.name} Architectural Interiors. *Lifetime warranty subject to terms.</span>
            <span>Interactive architectural planning sample.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
