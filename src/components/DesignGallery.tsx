import { useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import { DESIGN_IDEAS, DesignIdea, RoomCategory } from '../data/catalog';

interface DesignGalleryProps {
  savedIds: string[];
  onToggleSave: (idea: DesignIdea) => void;
  onBookDesign: (idea: DesignIdea) => void;
  onViewAll?: () => void;
}

const ROOM_FILTERS: ('All' | RoomCategory)[] = [
  'All',
  'Living Room',
  'Master Bedroom',
  'Kitchen',
  'Wardrobe',
  'False Ceiling',
  'Dining Room',
  'Home Office',
  'Foyer',
  'Guest Bedroom',
];

export function DesignGallery({ savedIds, onToggleSave, onBookDesign, onViewAll }: DesignGalleryProps) {
  const [activeRoom, setActiveRoom] = useState<'All' | RoomCategory>('All');

  const filtered =
    activeRoom === 'All'
      ? DESIGN_IDEAS
      : DESIGN_IDEAS.filter((item) => item.room === activeRoom);

  return (
    <section id="gallery" className="border-b border-[var(--border-travertine)] bg-[var(--bg-ivory)] py-12 md:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-travertine)] pb-6 md:gap-6 md:pb-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="ui-eyebrow text-[var(--accent-terracotta)]">Design Ideas</p>
              <h2 className="font-display mt-1.5 text-3xl font-normal text-[var(--ink-espresso)] sm:text-5xl">
                Inspiration for home interior designs
              </h2>
              <p className="mt-1.5 max-w-2xl text-xs text-[var(--ink-stone)] sm:text-sm">
                Curated room concepts with live material specs and per-room cost estimates.
              </p>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[var(--ink-stone)] tabular-nums">
                {filtered.length} concepts · <span className="md:hidden">Swipe →</span>
              </span>
              {onViewAll && (
                <button
                  type="button"
                  onClick={onViewAll}
                  className="rounded-sm border border-[var(--ink-espresso)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-espresso)] hover:bg-[var(--ink-espresso)] hover:text-white"
                >
                  View All
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0">
            {ROOM_FILTERS.map((room) => (
              <button
                key={room}
                type="button"
                onClick={() => setActiveRoom(room)}
                className={`shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                  activeRoom === room
                    ? 'bg-[var(--ink-espresso)] text-white'
                    : 'border border-[var(--border-subtle)] bg-white text-[var(--ink-stone)] hover:border-[var(--ink-stone)] hover:text-[var(--ink-espresso)]'
                }`}
              >
                {room}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Swipe on Mobile, Architectural Bento Grid on Desktop */}
        <div className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-6">
          {filtered.map((idea, idx) => {
            const isSaved = savedIds.includes(idea.id);
            const isWide = activeRoom === 'All' && (idea.featuredWide || idx === 0 || idx === 1);
            return (
              <article
                key={idea.id}
                className={`group flex w-[82vw] max-w-[330px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-white transition hover:border-[var(--ink-stone)] md:w-auto md:max-w-none ${
                  isWide ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[var(--bg-linen)] ${
                    isWide ? 'aspect-[16/9]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={idea.image}
                    alt={idea.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <button
                    type="button"
                    onClick={() => onToggleSave(idea)}
                    aria-label={isSaved ? 'Remove from design board' : 'Save to design board'}
                    className={`absolute right-3.5 top-3.5 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-md transition ${
                      isSaved
                        ? 'bg-[var(--accent-crimson)] text-white'
                        : 'bg-white/95 text-[var(--ink-espresso)] hover:bg-white'
                    }`}
                  >
                    {isSaved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                  <span className="absolute bottom-3.5 left-3.5 rounded-sm bg-[#2e2824]/88 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {idea.room} · {idea.style}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-medium text-[var(--ink-espresso)]">
                        {idea.title}
                      </h3>
                      <span className="shrink-0 rounded bg-[var(--bg-linen)] px-2 py-0.5 text-xs font-semibold text-[var(--ink-espresso)] tabular-nums">
                        {idea.estimatedCost}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-stone)]">
                      {idea.designerNote}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {idea.materials.map((mat) => (
                        <span
                          key={mat}
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-2 py-0.5 text-[11px] text-[var(--ink-stone)]"
                        >
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs">
                    <span className="text-[var(--ink-stone)] tabular-nums">Approx. {idea.sizeSqFt}</span>
                    <button
                      type="button"
                      onClick={() => onBookDesign(idea)}
                      className="font-semibold text-[var(--accent-crimson)] hover:underline"
                    >
                      Get Quote for This Room
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
