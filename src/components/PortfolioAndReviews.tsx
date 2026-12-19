import { useState, FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MapPin,
  Star,
  Clock,
  ChevronDown,
  Building2,
  Phone,
  Mail,
  Check,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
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
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'ok' | 'err'>('idle');

  const activeHome = PORTFOLIO_HOMES.find((h) => h.id === activeHomeId) ?? PORTFOLIO_HOMES[0];
  const activeCentre =
    EXPERIENCE_CENTRES.find((c) => c.id === selectedCentreId) ?? EXPERIENCE_CENTRES[0];

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      setNewsletterStatus('err');
      return;
    }
    setNewsletterStatus('ok');
    setNewsletterEmail('');
  };

  return (
    <>
      {/* Unified Proof & Physical Studios Hub */}
      <section id="portfolio" className="border-b border-[var(--line)] bg-[var(--ivory)] py-14 md:py-24">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="section-topline">
            <div className="ui-eyebrow text-[var(--charcoal)]">
              <span className="text-[var(--gold-deep)]">05</span>
              <span>Built Residences &amp; Studios</span>
            </div>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
              Proof · Studios · Engineering
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 pb-6 lg:flex-row lg:items-end">
            <h2 className="statement text-3xl text-[var(--charcoal)] sm:text-5xl">
              Delivered homes, studios &amp; <em>craft</em>
            </h2>

            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:pb-0">
              {(
                [
                  { id: 'homes', label: 'Real Homes' },
                  { id: 'centres', label: 'Experience Centres' },
                  { id: 'reviews', label: 'Client Reviews' },
                  { id: 'engineering', label: 'Warranty & Tech' },
                ] as const
              ).map((tab) => {
                const active = showcaseTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setShowcaseTab(tab.id)}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-[11px] font-bold tracking-[0.12em] uppercase transition-colors ${
                      active
                        ? 'text-[var(--gold)]'
                        : 'border border-[var(--line)] bg-[#faf7f2] text-[var(--charcoal)] hover:border-[var(--burgundy)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="proofActivePill"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 rounded-full bg-[var(--burgundy)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={showcaseTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >

          {/* TAB 1: REAL HOMES */}
          {showcaseTab === 'homes' && (
            <div className="mt-4">
              <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
                {PORTFOLIO_HOMES.map((home) => (
                  <button
                    key={home.id}
                    type="button"
                    onClick={() => setActiveHomeId(home.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      home.id === activeHome.id
                        ? 'bg-[var(--gold)] text-[var(--wine)]'
                        : 'border border-[var(--line)] bg-white text-[var(--muted)] hover:text-[var(--charcoal)]'
                    }`}
                  >
                    {home.config} · {home.location}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--line)] bg-[#faf7f2] shadow-[var(--shadow-soft)] lg:grid-cols-12">
                <div className="relative aspect-[16/10] bg-[var(--wine)] lg:col-span-7 lg:aspect-auto">
                  <img
                    src={activeHome.image}
                    alt={activeHome.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[var(--wine)]/90 px-3 py-1 text-[11px] font-semibold text-[var(--gold)] backdrop-blur-sm tabular-nums">
                      {activeHome.area}
                    </span>
                    <span className="rounded-full bg-[var(--wine)]/90 px-3 py-1 text-[11px] font-semibold text-[var(--ivory)] backdrop-blur-sm tabular-nums">
                      {activeHome.budget}
                    </span>
                    <span className="rounded-full bg-[var(--ivory)]/95 px-3 py-1 text-[11px] font-bold text-[var(--burgundy)] tabular-nums">
                      {activeHome.timeline}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[var(--gold-deep)] uppercase">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{activeHome.location}</span>
                      <span>·</span>
                      <span>{activeHome.style}</span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl font-medium text-[var(--charcoal)] sm:text-3xl">
                      {activeHome.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                      {activeHome.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-2">
                      {activeHome.deliverables.map((d) => (
                        <div key={d} className="flex items-center gap-1.5 text-xs text-[var(--charcoal)]">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[var(--gold-deep)]" />
                          <span className="truncate">{d}</span>
                        </div>
                      ))}
                    </div>

                    <blockquote className="mt-5 rounded-xl border border-[var(--line-soft)] bg-white p-4">
                      <p className="font-display text-base italic leading-relaxed text-[var(--charcoal)]">
                        “{activeHome.homeownerQuote}”
                      </p>
                      <footer className="mt-1.5 text-[11px] font-semibold tracking-[0.1em] text-[var(--gold-deep)] uppercase">
                        — {activeHome.homeownerName}
                      </footer>
                    </blockquote>
                  </div>

                  <div className="mt-6 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenQuote(`Similar to ${activeHome.title}`)}
                      className="btn-pill btn-burgundy flex-1 py-3"
                    >
                      Request Similar Design
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('portfolio')}
                        className="btn-pill btn-outline-dark px-4 py-3"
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
            <div id="centres" className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[#faf7f2] lg:col-span-6">
                <img
                  src="/images/experience-centre.jpg"
                  alt="Livora Experience Centre"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold tracking-[0.14em] text-[var(--gold-deep)] uppercase">
                        {activeCentre.city} · {activeCentre.areaSqFt}
                      </div>
                      <h3 className="font-display mt-1 text-2xl font-medium text-[var(--charcoal)]">
                        {activeCentre.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(`Visit ${activeCentre.name} (${activeCentre.city})`)}
                      className="btn-pill btn-burgundy shrink-0 px-4 py-2.5"
                    >
                      Schedule Visit
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-[var(--muted)]">{activeCentre.address}</p>
                  <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[var(--charcoal)]">
                    <Clock className="h-3.5 w-3.5 text-[var(--gold-deep)]" />
                    <span>{activeCentre.hours}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0">
                  {EXPERIENCE_CENTRES.map((centre) => {
                    const selected = centre.id === activeCentre.id;
                    return (
                      <button
                        key={centre.id}
                        type="button"
                        onClick={() => setSelectedCentreId(centre.id)}
                        className={`w-[68vw] max-w-[260px] shrink-0 rounded-xl border p-4 text-left transition sm:w-auto sm:max-w-none ${
                          selected
                            ? 'border-[var(--burgundy)] bg-[#faf7f2] shadow-sm'
                            : 'border-[var(--line)] bg-white hover:border-[var(--gold-deep)]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[var(--burgundy)]">{centre.city}</span>
                          <Building2 className="h-3.5 w-3.5 text-[var(--gold-deep)]" />
                        </div>
                        <div className="mt-1 text-xs text-[var(--muted)]">{centre.name}</div>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={onOpenCities}
                  className="mt-5 inline-flex items-center gap-1 border-b border-[var(--gold-deep)] pb-1 text-[11px] font-bold tracking-[0.16em] text-[var(--burgundy)] uppercase hover:text-[var(--gold-deep)]"
                >
                  Browse all {BRAND.citiesCount} serviceable cities
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: CUSTOMER REVIEWS */}
          {showcaseTab === 'reviews' && (
            <div className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
              {CUSTOMER_REVIEWS.map((rev) => (
                <article
                  key={rev.id}
                  className="flex w-[82vw] max-w-[330px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[var(--line)] bg-[#faf7f2] p-6 md:w-auto md:max-w-none"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5 text-[var(--gold-deep)]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="rounded-full bg-[var(--cream)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--burgundy)] tabular-nums">
                        {rev.budgetRange}
                      </span>
                    </div>
                    <p className="font-display mt-4 text-xl italic leading-relaxed text-[var(--charcoal)]">
                      “{rev.quote}”
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[var(--line-soft)] pt-3.5">
                    <div className="text-xs font-bold text-[var(--charcoal)]">{rev.homeowner}</div>
                    <div className="text-[11px] text-[var(--muted)]">
                      {rev.projectType} · {rev.city}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* TAB 4: ENGINEERING & LIFETIME WARRANTY */}
          {showcaseTab === 'engineering' && (
            <div
              id="engineering"
              className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:grid-cols-4"
            >
              {ENGINEERING_TECH.map((tech) => (
                <div
                  key={tech.id}
                  className="flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[var(--gold)]/25 bg-[var(--burgundy)] p-6 text-[var(--ivory)] md:w-auto md:max-w-none"
                >
                  <div>
                    <div className="flex items-baseline justify-between border-b border-white/15 pb-3">
                      <span className="font-display text-3xl font-medium text-[var(--gold)] tabular-nums">
                        {tech.metric}
                      </span>
                      <span className="text-[10px] tracking-[0.12em] text-[var(--ivory)]/70 uppercase">
                        {tech.metricLabel}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-white">{tech.name}</h3>
                    <p className="mt-0.5 text-xs text-[var(--gold)]">{tech.tagline}</p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--ivory)]/80">
                      {tech.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 border-t border-white/15 pt-3 text-[11px] text-[var(--gold-soft)]">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span>{tech.specs[0]}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Compact FAQs (Collapsed by default) */}
      <section id="faqs" className="border-b border-[var(--line)] bg-[var(--cream)] py-12 md:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="ui-eyebrow text-[var(--gold-deep)]">
                <span className="gold-dot" />
                Questions
              </span>
              <h2 className="statement mt-2 text-3xl text-[var(--charcoal)] sm:text-4xl">
                Clarity on cost &amp; <em>handover</em>
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                Tap any question for details on price locks, 45-day timelines, and structural coverage.
              </p>
            </div>

            <div className="space-y-2.5 lg:col-span-8">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-[var(--line)] bg-[#faf7f2] transition hover:border-[var(--gold-deep)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-xs font-semibold text-[var(--charcoal)] sm:text-sm"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--gold-deep)] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[var(--line-soft)] px-5 py-4 text-xs leading-relaxed text-[var(--muted)]">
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

      {/* Monumental Burgundy Pre-Footer Editorial Banner */}
      <section className="relative overflow-hidden bg-[var(--burgundy)]">
        <div className="relative min-h-[320px] w-full sm:min-h-[430px]">
          <img
            src="/images/after-finished.jpg"
            alt="Cosy warm finished home interior"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(48,16,25,0.94) 0%, rgba(72,21,34,0.72) 55%, rgba(48,16,25,0.35) 100%)',
            }}
          />
          <div className="relative z-10 mx-auto flex min-h-[320px] max-w-[1360px] flex-col justify-center px-4 py-14 sm:min-h-[430px] sm:px-6 lg:px-10">
            <span className="ui-eyebrow text-[var(--gold)]">
              <span className="gold-dot" />
              Begin Your Residence
            </span>
            <h2 className="statement statement-light mt-3 max-w-xl text-4xl text-[var(--ivory)] sm:text-6xl">
              Cosy home <em>interiors.</em>
            </h2>
            <p className="mt-4 max-w-lg text-xs leading-relaxed text-[var(--ivory)]/80 sm:text-base">
              From the first pencil sketch of a full home interior to the single ceramic vase on
              your shelf — {BRAND.name} is the gateway to a more considered home.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onOpenQuote('Cosy Home Interiors Consultation')}
                className="btn-pill btn-gold px-7 py-3.5"
              >
                Book Private Consultation
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Calvera-Style Wine Footer with Giant Translucent Wordmark */}
      <footer className="relative overflow-hidden bg-[var(--wine)] pb-16 pt-14 text-[var(--ivory)]/80 md:pb-6 md:pt-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 border-b border-white/12 pb-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Coordinates */}
            <div className="lg:col-span-4">
              <div className="font-display text-3xl font-medium tracking-[0.14em] text-[var(--ivory)] uppercase">
                {BRAND.name}
              </div>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[var(--ivory)]/65">
                Architectural home interiors, factory-precision modular kitchens, and turnkey
                residences delivered in {BRAND.deliveryDays} days.
              </p>
              <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[var(--gold)] uppercase">
                <MapPin className="h-3.5 w-3.5" />
                <span>Bengaluru · Mumbai · Gurugram · {BRAND.citiesCount} Cities</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-[var(--ivory)]/75">
                <span className="flex items-center gap-1.5 tabular-nums">
                  <Phone className="h-3.5 w-3.5 text-[var(--gold)]" />
                  {BRAND.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[var(--gold)]" />
                  {BRAND.email}
                </span>
              </div>
            </div>

            {/* Collapsible Link Columns */}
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
              ] as const
            ).map((col) => {
              const isOpen = openFooterGroup === col.id;
              return (
                <div
                  key={col.id}
                  className="border-t border-white/10 pt-3 md:border-t-0 md:pt-0 lg:col-span-2"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFooterGroup(isOpen ? null : col.id)}
                    className="flex w-full items-center justify-between text-left text-[10px] font-bold tracking-[0.22em] text-[var(--gold)] uppercase md:pointer-events-none"
                  >
                    <span>{col.title}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform md:hidden ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <ul className={`mt-3.5 space-y-2 text-xs ${isOpen ? 'block' : 'hidden md:block'}`}>
                    {col.links.map((lbl) => (
                      <li key={lbl}>
                        <button
                          type="button"
                          onClick={() => {
                            if (onNavigate && col.id === 'tools') onNavigate('calculators');
                            else if (onNavigate && col.id === 'offerings') onNavigate('offerings');
                            else window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="text-left transition hover:pl-1 hover:text-[var(--gold)]"
                        >
                          {lbl}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {/* Gold-Underline Newsletter Dispatch */}
            <div className="border-t border-white/10 pt-4 md:border-t-0 md:pt-0 lg:col-span-4">
              <div className="text-[10px] font-bold tracking-[0.22em] text-[var(--gold)] uppercase">
                Studio Monograph &amp; Guides
              </div>
              <form
                onSubmit={handleSubscribe}
                className="mt-3 flex items-center gap-2 border-b border-white/30 pb-1 focus-within:border-[var(--gold)]"
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    setNewsletterStatus('idle');
                  }}
                  placeholder="Your email for architectural briefs"
                  className="w-full bg-transparent py-2 text-xs text-[var(--ivory)] placeholder:text-[var(--ivory)]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to architectural monograph"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/60 text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--wine)]"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
              {newsletterStatus === 'ok' && (
                <p className="mt-2 text-[11px] text-[var(--gold)]">
                  Subscribed — seasonal material guides will arrive shortly.
                </p>
              )}
              {newsletterStatus === 'err' && (
                <p className="mt-2 text-[11px] text-[#f0b7a4]">Please enter a valid email address.</p>
              )}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={onOpenCities}
                  className="text-[11px] font-semibold text-[var(--gold)]/85 hover:text-[var(--gold)]"
                >
                  View all {BRAND.citiesCount} serviceable cities →
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-2 text-[11px] text-[var(--ivory)]/50 sm:flex-row sm:items-center">
            <span>© 2026 {BRAND.name} Architectural Interiors. *Lifetime warranty subject to terms.</span>
            <span>Crafted for considered living.</span>
          </div>
        </div>

        {/* Monumental Calvera Watermark */}
        <div className="footer-wordmark mt-4 select-none" aria-hidden="true">
          LIV<span style={{ color: 'rgba(198,164,106,0.28)' }}>O</span>RA
        </div>
      </footer>
    </>
  );
}
