import { useState } from 'react';
import {
  MapPin,
  Clock,
  ShieldCheck,
  X,
  ArrowRight,
  Star,
} from 'lucide-react';
import { EDITORIAL_GUIDES, PORTFOLIO_HOMES } from '../data/catalog';
import { EXPERIENCE_CENTRES } from '../data/cities';
import { BRAND } from '../data/brand';

/* ---------------- PORTFOLIO PAGE ---------------- */
interface PortfolioPageProps {
  onOpenQuote: (context?: string) => void;
}

export function PortfolioPage({ onOpenQuote }: PortfolioPageProps) {
  const [cityFilter, setCityFilter] = useState('All');
  const [bhkFilter, setBhkFilter] = useState('All');
  const [styleFilter, setStyleFilter] = useState('All');

  const cities = ['All', ...new Set(PORTFOLIO_HOMES.map((p) => p.location))];
  const bhks = ['All', '2 BHK', '3 BHK', '4 BHK'];
  const styles = ['All', ...new Set(PORTFOLIO_HOMES.map((p) => p.style))];

  const filtered = PORTFOLIO_HOMES.filter((p) => {
    if (cityFilter !== 'All' && p.location !== cityFilter) return false;
    if (bhkFilter !== 'All' && !p.config.includes(bhkFilter)) return false;
    if (styleFilter !== 'All' && p.style !== styleFilter) return false;
    return true;
  });

  return (
    <div className="bg-[var(--bg-ivory)] py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[var(--border-travertine)] pb-8">
          <span className="ui-eyebrow text-[var(--accent-terracotta)]">Livora Portfolio</span>
          <h1 className="font-display mt-2 text-4xl font-normal text-[var(--ink-espresso)] sm:text-6xl">
            Delivered <em className="italic text-[var(--accent-terracotta)]">Projects</em> & Residences
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[var(--ink-stone)]">
            Browse completed turnkey residences with verified scope, floorplan area, execution
            timeline, and transparent project budgets.
          </p>

          {/* Multi-axis filter bar */}
          <div className="mt-6 flex flex-wrap gap-3">
            <select
              aria-label="Filter by city"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="rounded-md border border-[var(--border-travertine)] bg-white px-3.5 py-2 text-xs font-semibold"
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  City: {c}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by BHK"
              value={bhkFilter}
              onChange={(e) => setBhkFilter(e.target.value)}
              className="rounded-md border border-[var(--border-travertine)] bg-white px-3.5 py-2 text-xs font-semibold"
            >
              {bhks.map((b) => (
                <option key={b} value={b}>
                  BHK: {b}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by style"
              value={styleFilter}
              onChange={(e) => setStyleFilter(e.target.value)}
              className="rounded-md border border-[var(--border-travertine)] bg-white px-3.5 py-2 text-xs font-semibold"
            >
              {styles.map((s) => (
                <option key={s} value={s}>
                  Style: {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filtered.map((home) => (
            <article
              key={home.id}
              className="overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-white"
            >
              <div className="relative aspect-[16/10] bg-[var(--surface-dark)]">
                <img src={home.image} alt={home.title} className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-[var(--wine)]/90 px-3 py-1 text-[11px] font-semibold text-[var(--gold)]">
                  COMPLETED · {home.timeline}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs text-[var(--accent-terracotta)]">
                  <span className="font-semibold">{home.location} · {home.style}</span>
                  <span className="font-bold text-[var(--ink-espresso)] tabular-nums">{home.area}</span>
                </div>
                <h2 className="font-display mt-2 text-2xl font-medium text-[var(--ink-espresso)]">
                  {home.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-stone)]">{home.summary}</p>

                <div className="mt-4 grid grid-cols-3 gap-3 border-y border-[var(--border-subtle)] py-3 text-xs">
                  <div>
                    <div className="text-[10px] font-semibold text-[var(--ink-stone)] uppercase">BHK</div>
                    <div className="font-bold text-[var(--ink-espresso)]">{home.config}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-[var(--ink-stone)] uppercase">Pricing</div>
                    <div className="font-bold text-[var(--ink-espresso)] tabular-nums">{home.budget}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-[var(--ink-stone)] uppercase">Scope</div>
                    <div className="font-bold text-[var(--ink-espresso)]">Full Turnkey</div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {home.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-2 py-0.5 text-[11px] text-[var(--ink-espresso)]"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenQuote(`Portfolio Project: ${home.title} (${home.budget})`)}
                  className="mt-5 w-full rounded-sm bg-[var(--ink-espresso)] py-3 text-xs font-semibold text-white hover:bg-[#3f3731]"
                >
                  GET THIS DESIGN
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- EXPERIENCE CENTRES PAGE ---------------- */
interface ExperienceCentresPageProps {
  onOpenQuote: (context?: string) => void;
}

export function ExperienceCentresPage({ onOpenQuote }: ExperienceCentresPageProps) {
  const [cityQuery, setCityQuery] = useState('');
  const [appointmentType, setAppointmentType] = useState<'30-min EC Tour' | '60-min Design Consultation'>(
    '60-min Design Consultation'
  );

  const filtered = EXPERIENCE_CENTRES.filter(
    (c) =>
      !cityQuery.trim() ||
      c.city.toLowerCase().includes(cityQuery.toLowerCase()) ||
      c.name.toLowerCase().includes(cityQuery.toLowerCase())
  );

  return (
    <div className="bg-[var(--bg-ivory)] pb-20">
      <div className="bg-[var(--burgundy)] py-16 text-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <span className="ui-eyebrow text-[var(--gold)]">28 Experience Centres Across India</span>
          <h1 className="font-display mt-2 text-4xl font-normal sm:text-6xl">
            Find the best <em className="italic text-[var(--gold)]">interior designers</em> near you
          </h1>
          <div className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="Search city or studio..."
              className="flex-1 rounded-md border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/60 focus:border-[var(--gold)] focus:outline-none"
            />
            <select
              aria-label="Appointment type"
              value={appointmentType}
              onChange={(e) =>
                setAppointmentType(
                  e.target.value as '30-min EC Tour' | '60-min Design Consultation'
                )
              }
              className="rounded-md border border-white/20 bg-[var(--wine)] px-3.5 py-3 text-xs font-semibold text-white"
            >
              <option>30-min EC Tour</option>
              <option>60-min Design Consultation</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((centre) => (
            <div
              key={centre.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-travertine)] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-terracotta)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {centre.city}
                  </span>
                  <span className="rounded bg-[var(--bg-linen)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-espresso)] tabular-nums">
                    {centre.areaSqFt}
                  </span>
                </div>
                <h2 className="font-display mt-2 text-2xl font-medium text-[var(--ink-espresso)]">
                  {centre.name}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-stone)]">{centre.address}</p>
                <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[var(--ink-espresso)]">
                  <Clock className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
                  {centre.hours}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {centre.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-2 py-0.5 text-[11px]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenQuote(`${appointmentType} at ${centre.name} (${centre.city})`)}
                className="mt-6 w-full rounded-sm bg-[var(--accent-crimson)] py-3 text-xs font-semibold text-white hover:bg-[var(--accent-crimson-hover)]"
              >
                SCHEDULE VISIT
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- HOW IT WORKS & HIRE A DESIGNER PAGE ---------------- */
interface HowItWorksPageProps {
  onOpenQuote: (context?: string) => void;
}

export function HowItWorksPage({ onOpenQuote }: HowItWorksPageProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'Meet Designer',
      payment: '₹0 · Complimentary',
      detail:
        'Discuss floorplan possibilities, material sensibilities, and realistic budget brackets with a dedicated Design Lead online or at our Experience Centre.',
    },
    {
      num: '02',
      title: 'Book Livora',
      payment: '10% or ₹25,000 Booking Fee',
      detail:
        'Lock raw material prices, assign your Operations & Project Manager, and initiate laser-accurate site measurements.',
    },
    {
      num: '03',
      title: 'Execution Begins',
      payment: '50% Cumulative at Production Sign-off',
      detail:
        'Approve final 3D walkthroughs & frozen BOQ. Civil, false ceiling, and electrical prep begin on-site while CNC modules fabricate in parallel.',
    },
    {
      num: '04',
      title: 'Final Installations',
      payment: '100% Before Factory Dispatch',
      detail:
        'Modular kitchens, wardrobes, and loose furniture arrive pre-finished for dust-free assembly and hardware torque calibration.',
    },
    {
      num: '05',
      title: 'Move In',
      payment: 'Handover & Lifetime* Warranty',
      detail:
        '146-point quality audit sign-off, professional deep cleaning, and key handover within our 45-day guarantee.',
    },
  ];

  return (
    <div className="bg-[var(--bg-ivory)] pb-20">
      <div className="border-b border-[var(--border-travertine)] bg-white py-14">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="ui-eyebrow text-[var(--accent-terracotta)]">
                How It Works & Hire a Designer
              </span>
              <h1 className="font-display mt-2 text-4xl font-normal text-[var(--ink-espresso)] sm:text-6xl">
                Let's get started with your <em className="italic text-[var(--accent-terracotta)]">dream interiors</em>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-stone)]">
                Backed by {BRAND.homesDelivered} homes, a 4.8★ rating, and transparent milestone
                billing across Design, Civil/MEP, Custom Factory Modular, and Site Handover.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { label: '2 BHK Starting', val: '₹3.57L*' },
                  { label: '3 BHK Starting', val: '₹4.23L*' },
                  { label: '4 BHK Starting', val: '₹4.81L*' },
                  { label: 'Modular Kitchen', val: '₹1.49L*' },
                  { label: 'Bedroom Suite', val: '₹1.37L*' },
                  { label: 'Living Room', val: '₹1.20L*' },
                ].map((b) => (
                  <div key={b.label} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ivory)] p-3">
                    <div className="text-[11px] text-[var(--ink-stone)]">{b.label}</div>
                    <div className="font-display text-xl font-semibold text-[var(--ink-espresso)] tabular-nums">
                      {b.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-travertine)] bg-[var(--surface-dark)] p-7 text-white lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--gold)]">
                <Star className="h-4 w-4 fill-current" />
                The Livora Edge
              </div>
              <h2 className="font-display mt-2 text-3xl font-normal">
                3 Specialists Dedicated to Your Home
              </h2>
              <div className="mt-5 space-y-4 text-xs">
                {[
                  { role: 'Design Lead', desc: 'Owns spatial planning, 3D renders, lighting & finishes' },
                  { role: 'Business Manager', desc: 'Keeps BOQ transparent, schedules reviews & milestone billing' },
                  { role: 'Project Manager', desc: 'Executes 146-point QC, MEP coordination & 45-day handover' },
                ].map((t) => (
                  <div key={t.role} className="rounded-lg border border-white/10 bg-white/5 p-3.5">
                    <div className="font-bold text-white">{t.role}</div>
                    <div className="mt-1 text-[#d0c7bc]">{t.desc}</div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onOpenQuote('Hire a Designer Consultation')}
                className="mt-6 w-full rounded-sm bg-[var(--accent-crimson)] py-3 text-xs font-semibold text-white hover:bg-[var(--accent-crimson-hover)]"
              >
                Book Your Free Design Session
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 5-Step Progress Strip */}
      <div className="mx-auto max-w-[1360px] px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {steps.map((s, idx) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`rounded-lg border p-4 text-left transition ${
                activeStep === idx
                  ? 'border-[var(--accent-crimson)] bg-white shadow-sm'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-linen)]'
              }`}
            >
              <div className="font-display text-2xl font-semibold text-[var(--accent-terracotta)] tabular-nums">
                {s.num}
              </div>
              <div className="mt-1 text-xs font-bold text-[var(--ink-espresso)]">{s.title}</div>
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-[var(--border-travertine)] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-2xl font-medium text-[var(--ink-espresso)]">
              Step {steps[activeStep].num}: {steps[activeStep].title}
            </h3>
            <span className="inline-flex items-center gap-1.5 rounded bg-[#e8f3e8] px-3 py-1 text-xs font-semibold text-[#2f5e35]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {steps[activeStep].payment}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-stone)]">
            {steps[activeStep].detail}
          </p>
        </div>

        {/* Partner Brands */}
        <div className="mt-12 rounded-xl border border-[var(--border-subtle)] bg-white p-6">
          <div className="ui-eyebrow text-[var(--accent-terracotta)]">We Work With The Best</div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-6 text-sm font-bold text-[var(--ink-espresso)]">
            <span>Hettich</span>
            <span>Blum Austria</span>
            <span>CenturyPly</span>
            <span>Saint-Gobain</span>
            <span>Bosch Built-In</span>
            <span>Siemens</span>
            <span>Jaquar</span>
            <span>Greenlam</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- MAGAZINE PAGE ---------------- */
interface MagazinePageProps {
  onOpenQuote: (context?: string) => void;
}

export function MagazinePage({ onOpenQuote }: MagazinePageProps) {
  const [category, setCategory] = useState('All');
  const [readingIdx, setReadingIdx] = useState<number | null>(null);

  const categories = ['All', 'Turnkey Planning', 'Kitchen Architecture', 'Storage Ergonomics', 'Smart Living'];
  const filtered =
    category === 'All'
      ? EDITORIAL_GUIDES
      : EDITORIAL_GUIDES.filter((g) => g.category === category);

  const activeArticle = readingIdx !== null ? filtered[readingIdx] : null;

  return (
    <div className="bg-[var(--bg-ivory)] py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-travertine)] pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="ui-eyebrow text-[var(--accent-terracotta)]">Livora Magazine</span>
            <h1 className="font-display mt-2 text-4xl font-normal text-[var(--ink-espresso)] sm:text-6xl">
              Editorial <em className="italic text-[var(--accent-terracotta)]">Guides</em> & Trends
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  category === c
                    ? 'bg-[var(--ink-espresso)] text-white'
                    : 'border border-[var(--border-subtle)] bg-white text-[var(--ink-stone)]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((art, idx) => (
            <article
              key={art.title}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--accent-terracotta)]">{art.category}</span>
                  <span className="text-[var(--ink-stone)]">{art.readTime}</span>
                </div>
                <h2 className="font-display mt-3 text-2xl font-medium text-[var(--ink-espresso)]">
                  {art.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-stone)]">{art.excerpt}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={() => setReadingIdx(idx)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-espresso)] hover:underline"
                >
                  Read Full Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote(`Magazine Topic: ${art.title}`)}
                  className="text-xs font-semibold text-[var(--accent-crimson)] hover:underline"
                >
                  Ask Architect
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[var(--border-travertine)] bg-white p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="ui-eyebrow text-[var(--accent-terracotta)]">
                  {activeArticle.category} · {activeArticle.readTime}
                </span>
                <h3 className="font-display mt-2 text-3xl font-medium text-[var(--ink-espresso)]">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReadingIdx(null)}
                aria-label="Close article"
                className="rounded p-1 text-[var(--ink-stone)] hover:bg-[var(--bg-linen)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--ink-espresso)]">
              <p>{activeArticle.excerpt}</p>
              <p>
                Modern residential planning prioritizes factory-calibrated tolerances (±0.2mm CNC
                cutting), moisture-locked PUR edge banding around wet zones, and upfront Bill of
                Quantities transparency so homeowners avoid mid-project price escalations.
              </p>
              <p>
                Before locking your layout, evaluate traffic clearances (at least 1,050mm between
                parallel kitchen counters), natural daylight angles, and layered 3000K task plus
                ambient lighting circuits.
              </p>
            </div>
            <div className="mt-6 flex justify-end gap-3 border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={() => {
                  setReadingIdx(null);
                  onOpenQuote(`Article Inquiry: ${activeArticle.title}`);
                }}
                className="rounded-sm bg-[var(--accent-crimson)] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Consult an Architect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
