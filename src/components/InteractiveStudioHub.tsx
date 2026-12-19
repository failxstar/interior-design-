import { useState } from 'react';
import { Sparkles, MoveHorizontal, LayoutGrid, Compass } from 'lucide-react';
import { InteractiveMaterialStudio } from './InteractiveMaterialStudio';
import { RenovationSlider } from './RenovationSlider';
import { FloorplanPlanner } from './FloorplanPlanner';
import { StyleDnaQuiz } from './StyleDnaQuiz';

export type StudioTab = 'materials' | 'renovation' | 'floorplan' | 'style-dna';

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
    <section id="studio" className="border-b border-[var(--border-travertine)] bg-[var(--bg-ivory)]">
      {/* Compact Sticky Tool Switcher */}
      <div className="border-b border-[var(--border-subtle)] bg-white">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <span className="ui-eyebrow text-[var(--accent-terracotta)]">
              Interactive Design Suite
            </span>
            <h2 className="font-display text-2xl font-normal text-[var(--ink-espresso)] sm:text-3xl">
              Try our live <em className="italic text-[var(--accent-terracotta)]">planning tools</em>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Interactive design tools"
            className="flex gap-1.5 overflow-x-auto pb-1 lg:pb-0"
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
                  className={`flex shrink-0 items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-[var(--ink-espresso)] text-white shadow-sm'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-ivory)] text-[var(--ink-stone)] hover:text-[var(--ink-espresso)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Render only the active interactive studio panel */}
      <div>
        {activeTab === 'materials' && (
          <InteractiveMaterialStudio onBookWithSpec={onOpenQuote} />
        )}
        {activeTab === 'renovation' && <RenovationSlider onOpenQuote={onOpenQuote} />}
        {activeTab === 'floorplan' && <FloorplanPlanner onBookFloorplan={onOpenQuote} />}
        {activeTab === 'style-dna' && <StyleDnaQuiz onApplyRecommendation={onOpenQuote} />}
      </div>
    </section>
  );
}
