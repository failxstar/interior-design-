import { useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  X,
  ShieldCheck,
  Clock,
  Star,
  Sparkles,
} from 'lucide-react';
import { DESIGN_IDEAS, DesignIdea, RoomCategory } from '../data/catalog';
import { CalculatorMode } from '../data/estimator';

interface DesignIdeasPageProps {
  savedIds: string[];
  onToggleSave: (idea: DesignIdea) => void;
  onOpenQuote: (context?: string) => void;
  onGoCalculator: (mode: CalculatorMode) => void;
}

const CATEGORY_CARDS: { room: RoomCategory; count: string; image: string }[] = [
  { room: 'Kitchen', count: '3,521 Designs', image: '/images/kitchen-studio.jpg' },
  { room: 'Master Bedroom', count: '3,391 Designs', image: '/images/bedroom-wardrobe.jpg' },
  { room: 'Living Room', count: '2,355 Designs', image: '/images/hero-living.jpg' },
  { room: 'Wardrobe', count: '1,850 Designs', image: '/images/bedroom-wardrobe.jpg' },
  { room: 'Dining Room', count: '860 Designs', image: '/images/dining-study.jpg' },
  { room: 'False Ceiling', count: '940 Designs', image: '/images/after-finished.jpg' },
  { room: 'Home Office', count: '410 Designs', image: '/images/dining-study.jpg' },
  { room: 'Foyer', count: '380 Designs', image: '/images/experience-centre.jpg' },
];

export function DesignIdeasPage({
  savedIds,
  onToggleSave,
  onOpenQuote,
  onGoCalculator,
}: DesignIdeasPageProps) {
  const [selectedRoom, setSelectedRoom] = useState<'All' | RoomCategory>('All');
  const [detailIdx, setDetailIdx] = useState<number | null>(null);

  const filtered =
    selectedRoom === 'All'
      ? DESIGN_IDEAS
      : DESIGN_IDEAS.filter((d) => d.room === selectedRoom);

  const detailIdea = detailIdx !== null ? filtered[detailIdx] ?? filtered[0] : null;

  return (
    <div className="bg-[var(--bg-ivory)] pb-20">
      {/* Top Category Sub-Nav */}
      <div className="border-b border-[var(--border-subtle)] bg-white">
        <div className="mx-auto flex max-w-[1360px] items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {(['All', ...CATEGORY_CARDS.map((c) => c.room), 'Guest Bedroom'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedRoom(cat);
                setDetailIdx(null);
              }}
              className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                selectedRoom === cat
                  ? 'bg-[var(--ink-espresso)] text-white'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-stone)] hover:text-[var(--ink-espresso)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-4 pt-12 sm:px-6 lg:px-8">
        {/* Editorial Heading */}
        <div className="border-b border-[var(--border-travertine)] pb-8">
          <span className="ui-eyebrow text-[var(--accent-terracotta)]">Design Wonderland</span>
          <h1 className="font-display mt-2 text-4xl font-normal text-[var(--ink-espresso)] sm:text-6xl">
            Home <em className="italic text-[var(--accent-terracotta)]">Interior Design</em> Ideas
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[var(--ink-stone)]">
            Explore curated residential rooms engineered for real Indian homes. Click any design
            for full material specifications, dimensions, and instant room estimation.
          </p>
        </div>

        {/* Category Count Cards (when viewing All) */}
        {selectedRoom === 'All' && (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CATEGORY_CARDS.map((c) => (
              <button
                key={c.room}
                type="button"
                onClick={() => setSelectedRoom(c.room)}
                className="group overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-white text-left transition hover:border-[var(--ink-stone)]"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-linen)]">
                  <img
                    src={c.image}
                    alt={c.room}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5">
                  <div className="text-sm font-bold text-[var(--ink-espresso)]">{c.room}</div>
                  <div className="text-xs text-[var(--accent-terracotta)] tabular-nums">{c.count}</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Inline Promo Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--gold)]/30 bg-[var(--burgundy)] p-6 text-white sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-semibold text-[var(--gold)]">
              Modular Kitchens starting at ₹1.65 Lakh* · Zero-Cost EMI Options
            </div>
            <div className="font-display mt-1 text-2xl">
              Want an itemized quote tailored to your floorplan?
            </div>
          </div>
          <button
            type="button"
            onClick={() => onGoCalculator('home')}
            className="shrink-0 rounded-sm bg-[var(--accent-crimson)] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-crimson-hover)]"
          >
            Calculate Estimate
          </button>
        </div>

        {/* Design Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((idea, idx) => {
            const isSaved = savedIds.includes(idea.id);
            return (
              <article
                key={idea.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-white transition hover:border-[var(--ink-stone)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-linen)]">
                  <img
                    src={idea.image}
                    alt={idea.title}
                    onClick={() => setDetailIdx(idx)}
                    className="h-full w-full cursor-pointer object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <button
                    type="button"
                    onClick={() => onToggleSave(idea)}
                    className={`absolute right-3 top-3 flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold shadow-md ${
                      isSaved
                        ? 'bg-[var(--accent-crimson)] text-white'
                        : 'bg-white/95 text-[var(--ink-espresso)]'
                    }`}
                  >
                    {isSaved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                  <span className="absolute bottom-3 left-3 rounded-full bg-[var(--wine)]/88 px-2.5 py-1 text-[11px] font-medium text-[var(--gold)]">
                    {idea.room} · {idea.sizeSqFt}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        onClick={() => setDetailIdx(idx)}
                        className="font-display cursor-pointer text-xl font-medium text-[var(--ink-espresso)] hover:text-[var(--accent-terracotta)]"
                      >
                        {idea.title}
                      </h3>
                      <span className="shrink-0 rounded bg-[var(--bg-linen)] px-2 py-0.5 text-xs font-bold tabular-nums">
                        {idea.estimatedCost}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[var(--ink-stone)]">{idea.designerNote}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setDetailIdx(idx)}
                      className="font-semibold text-[var(--ink-espresso)] hover:underline"
                    >
                      Inspect Full Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(`Design Idea: ${idea.title} (${idea.estimatedCost})`)}
                      className="font-semibold text-[var(--accent-crimson)] hover:underline"
                    >
                      Book Free Consultation
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Split Room Detail Inspector Modal (matches livspace.com/in/design-ideas/.../designs/<slug>) */}
      {detailIdea && detailIdx !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-white shadow-2xl lg:grid-cols-12">
            {/* Left Image + Prev/Next */}
            <div className="relative flex flex-col justify-between bg-[var(--wine)] lg:col-span-7">
              <img
                src={detailIdea.image}
                alt={detailIdea.title}
                className="h-72 w-full object-cover lg:h-[480px]"
              />
              <div className="flex items-center justify-between border-t border-white/10 bg-[var(--burgundy)] px-5 py-3 text-xs text-white">
                <button
                  type="button"
                  onClick={() => setDetailIdx((detailIdx - 1 + filtered.length) % filtered.length)}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--gold)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous Project
                </button>
                <span className="text-white/60 tabular-nums">
                  {detailIdx + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={() => setDetailIdx((detailIdx + 1) % filtered.length)}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--gold)]"
                >
                  Next Project
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Spec Sheet */}
            <div className="flex flex-col justify-between overflow-y-auto p-6 lg:col-span-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="ui-eyebrow text-[var(--accent-terracotta)]">
                      {detailIdea.room} · {detailIdea.style}
                    </span>
                    <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink-espresso)]">
                      {detailIdea.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDetailIdx(null)}
                    aria-label="Close design details"
                    className="rounded p-1 text-[var(--ink-stone)] hover:bg-[var(--bg-linen)]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* 5 USP Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {[
                    { icon: Sparkles, label: 'CUSTOMISABLE' },
                    { icon: ShieldCheck, label: 'LIFETIME WARRANTY*' },
                    { icon: Clock, label: '45 DAY DELIVERY' },
                    { icon: Star, label: '4.8 RATING' },
                  ].map((u) => {
                    const Icon = u.icon;
                    return (
                      <span
                        key={u.label}
                        className="inline-flex items-center gap-1 rounded bg-[var(--bg-ivory)] px-2 py-1 text-[10px] font-bold text-[var(--ink-espresso)]"
                      >
                        <Icon className="h-3 w-3 text-[var(--accent-terracotta)]" />
                        {u.label}
                      </span>
                    );
                  })}
                </div>

                {/* Structured Details Table */}
                <div className="mt-5 divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-xs">
                  {[
                    { k: 'Room Dimension', v: detailIdea.sizeSqFt },
                    { k: 'Style', v: detailIdea.style },
                    { k: 'Estimated Turnkey Cost', v: detailIdea.estimatedCost },
                    { k: 'Primary Materials', v: detailIdea.materials.join(' · ') },
                    { k: 'Hardware Spec', v: 'Soft-Close Blum / Hettich Tandem' },
                    { k: 'Designer Note', v: detailIdea.designerNote },
                  ].map((row) => (
                    <div key={row.k} className="grid grid-cols-12 gap-2 px-3.5 py-2.5">
                      <span className="col-span-5 font-semibold text-[var(--ink-stone)]">{row.k}</span>
                      <span className="col-span-7 font-medium text-[var(--ink-espresso)]">{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onToggleSave(detailIdea)}
                    className="rounded-sm border border-[var(--border-travertine)] bg-white py-2.5 text-xs font-semibold text-[var(--ink-espresso)]"
                  >
                    {savedIds.includes(detailIdea.id) ? 'Saved on Board' : 'Save to Board'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDetailIdx(null);
                      onGoCalculator(detailIdea.room === 'Kitchen' ? 'kitchen' : detailIdea.room === 'Wardrobe' ? 'wardrobe' : 'home');
                    }}
                    className="rounded-sm border border-[var(--ink-espresso)] bg-[var(--bg-ivory)] py-2.5 text-xs font-semibold text-[var(--ink-espresso)]"
                  >
                    Calculate Room Cost
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDetailIdx(null);
                    onOpenQuote(`Design Detail Request: ${detailIdea.title} (${detailIdea.estimatedCost})`);
                  }}
                  className="w-full rounded-sm bg-[var(--ink-espresso)] py-3 text-xs font-semibold text-white hover:bg-[#3f3731]"
                >
                  GET FREE QUOTE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
