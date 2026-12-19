import { useState } from 'react';
import { Bookmark, Check, ArrowUpRight } from 'lucide-react';
import { DESIGN_IDEAS, DesignIdea, RoomCategory } from '../data/catalog';
import { ImageVeil, RevealBlock } from './MotionEffects';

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

export function DesignGallery({
  savedIds,
  onToggleSave,
  onBookDesign,
  onViewAll,
}: DesignGalleryProps) {
  const [activeRoom, setActiveRoom] = useState<'All' | RoomCategory>('All');

  const filtered =
    activeRoom === 'All'
      ? DESIGN_IDEAS
      : DESIGN_IDEAS.filter((item) => item.room === activeRoom);

  return (
    <section id="gallery" className="border-b border-[var(--line)] bg-[var(--cream)] py-14 md:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="section-topline">
          <div className="ui-eyebrow text-[var(--charcoal)]">
            <span className="text-[var(--gold-deep)]">04</span>
            <span>Curated Spaces</span>
          </div>
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
            {filtered.length} Architectural Concepts
          </span>
        </div>

        <RevealBlock className="flex flex-col justify-between gap-4 pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="statement text-3xl text-[var(--charcoal)] sm:text-5xl">
              Inspiration for <em>considered</em> homes
            </h2>
            <p className="mt-2 max-w-xl text-xs text-[var(--muted)] sm:text-sm">
              Explore room compositions crafted around natural stone, fluted veneer, and warm light.
            </p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[var(--burgundy)] md:hidden">Swipe →</span>
            {onViewAll && (
              <button
                type="button"
                onClick={onViewAll}
                className="btn-pill btn-outline-dark px-4 py-2"
              >
                Explore All Spaces
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </RevealBlock>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible md:pb-0">
          {ROOM_FILTERS.map((room) => (
            <button
              key={room}
              type="button"
              onClick={() => setActiveRoom(room)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.08em] transition-colors ${
                activeRoom === room
                  ? 'bg-[var(--burgundy)] text-[var(--gold)]'
                  : 'border border-[var(--line)] bg-[#faf7f2] text-[var(--charcoal)] hover:border-[var(--burgundy)]'
              }`}
            >
              {room}
            </button>
          ))}
        </div>

        {/* Horizontal Swipe on Mobile, Architectural Bento Grid on Desktop */}
        <div className="mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 md:mt-10 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-6">
          {filtered.map((idea, idx) => {
            const isSaved = savedIds.includes(idea.id);
            const isWide = activeRoom === 'All' && (idea.featuredWide || idx === 0 || idx === 1);
            return (
              <RevealBlock
                key={idea.id}
                delay={Math.min(idx * 0.05, 0.2)}
                className={`w-[82vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none ${
                  isWide ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <article
                  data-cursor="Inspect"
                  className="card-editorial group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[#faf7f2]"
                >
                  <ImageVeil
                    className={`relative overflow-hidden bg-[var(--wine)] ${
                      isWide ? 'aspect-[16/9]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={idea.image}
                      alt={idea.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <button
                      type="button"
                      onClick={() => onToggleSave(idea)}
                      aria-label={isSaved ? 'Remove from design board' : 'Save to design board'}
                      className={`absolute right-3.5 top-3.5 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold shadow-md transition-colors ${
                        isSaved
                          ? 'bg-[var(--gold)] text-[var(--wine)]'
                          : 'bg-[var(--wine)]/85 text-[var(--ivory)] backdrop-blur-sm hover:bg-[var(--burgundy)]'
                      }`}
                    >
                      {isSaved ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{isSaved ? 'Saved' : 'Save'}</span>
                    </button>
                    <span className="absolute bottom-3.5 left-3.5 rounded-full bg-[var(--wine)]/88 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[var(--gold)] uppercase backdrop-blur-sm">
                      {idea.room} · {idea.style}
                    </span>
                  </ImageVeil>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl font-medium text-[var(--charcoal)] sm:text-2xl">
                          {idea.title}
                        </h3>
                        <span className="shrink-0 rounded-full bg-[var(--cream)] px-2.5 py-0.5 text-xs font-bold text-[var(--burgundy)] tabular-nums">
                          {idea.estimatedCost}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                        {idea.designerNote}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {idea.materials.map((mat) => (
                          <span
                            key={mat}
                            className="rounded-full border border-[var(--line-soft)] bg-white px-2.5 py-0.5 text-[10px] font-medium text-[var(--muted)]"
                          >
                            {mat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--line-soft)] pt-3.5 text-xs">
                      <span className="text-[var(--muted)] tabular-nums">Approx. {idea.sizeSqFt}</span>
                      <button
                        type="button"
                        onClick={() => onBookDesign(idea)}
                        className="font-bold text-[var(--burgundy)] hover:text-[var(--gold-deep)]"
                      >
                        Get Quote →
                      </button>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
