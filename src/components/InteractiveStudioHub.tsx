import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles, MoveHorizontal, LayoutGrid, Compass } from 'lucide-react';
import { InteractiveMaterialStudio } from './InteractiveMaterialStudio';
import { RenovationSlider } from './RenovationSlider';
import { FloorplanPlanner } from './FloorplanPlanner';
import { StyleDnaQuiz } from './StyleDnaQuiz';
import { RevealBlock } from './MotionEffects';

export type StudioTab = 'materials' | 'renovation' | 'floorplan' | 'style-dna';
const EASE_CALVERA = [0.22, 1, 0.36, 1] as const;

interface InteractiveStudioHubProps {
  onOpenQuote: (context?: string) => void;
}

export function InteractiveStudioHub({ onOpenQuote }: InteractiveStudioHubProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('materials');

  const tabs: { id: StudioTab; label: string; shortLabel: string; icon: typeof Sparkles }[] = [
    { id: 'materials', label: 'Material & Lighting Studio', shortLabel: 'Materials', icon: Sparkles },
    { id: 'renovation', label: 'Before / After Renovation', shortLabel: 'Before/After', icon: MoveHorizontal },
    { id: 'floorplan', label: '2D Floorplan Planner', shortLabel: 'Floorplan', icon: LayoutGrid },
    { id: 'style-dna', label: 'Design DNA Quiz', shortLabel: 'Style DNA', icon: Compass },
  ];

  return (
    <section id="studio" className="border-b border-[var(--line)] bg-[var(--ivory)]">
      {/* Compact Architectural Tool Switcher */}
      <div className="border-b border-[var(--line)] bg-[#faf7f2]">
        <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-10">
          <div className="section-topline mb-4 pt-3">
            <div className="ui-eyebrow text-[var(--charcoal)]">
              <span className="text-[var(--gold-deep)]">03</span>
              <span>Interactive Atelier</span>
            </div>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
              Material · Spatial · Style
            </span>
          </div>

          <RevealBlock className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="statement text-3xl text-[var(--charcoal)] sm:text-4xl">
              Architectural <em>planning suite</em>
            </h2>

            <div
              role="tablist"
              aria-label="Interactive design tools"
              className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:pb-0"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-bold tracking-[0.14em] uppercase transition-colors ${
                      active
                        ? 'text-[var(--gold)]'
                        : 'border border-[var(--line)] bg-white text-[var(--charcoal)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="studioActivePill"
                        transition={{ duration: 0.35, ease: EASE_CALVERA }}
                        className="absolute inset-0 rounded-full bg-[var(--burgundy)] shadow-sm"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                    <span className="relative z-10 sm:hidden">{tab.shortLabel}</span>
                    <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </div>

      {/* Animated Tab Content Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.34, ease: EASE_CALVERA }}
        >
          {activeTab === 'materials' && (
            <InteractiveMaterialStudio onBookWithSpec={onOpenQuote} />
          )}
          {activeTab === 'renovation' && <RenovationSlider onOpenQuote={onOpenQuote} />}
          {activeTab === 'floorplan' && <FloorplanPlanner onBookFloorplan={onOpenQuote} />}
          {activeTab === 'style-dna' && <StyleDnaQuiz onApplyRecommendation={onOpenQuote} />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
