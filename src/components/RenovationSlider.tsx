import { useState, useRef } from 'react';
import { MoveHorizontal, CheckCircle2 } from 'lucide-react';

interface RenovationSliderProps {
  onOpenQuote: (context?: string) => void;
}

export function RenovationSlider({ onOpenQuote }: RenovationSliderProps) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section id="renovation" className="border-b border-[var(--border-travertine)] bg-[var(--bg-linen)] py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Left Column */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[var(--accent-terracotta)]">
              Bare Shell to Turnkey Handover
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium text-[var(--ink-espresso)] sm:text-5xl">
              Drag to inspect a 45-day transformation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-stone)]">
              We take raw builder handover apartments or dated residences through concealed
              electricals, acoustic false ceilings, wide-plank oak flooring, and precision CNC
              joinery—without you managing multiple vendors.
            </p>

            <div className="mt-6 space-y-3 border-t border-[var(--border-travertine)] pt-6">
              {[
                { label: 'Scope', val: 'False ceiling, flooring, fluted media wall & dining cabinetry' },
                { label: 'Timeline', val: '45 days from design freeze to deep-clean handover' },
                { label: 'Turnkey Cost', val: '₹8.40 Lakhs (locked fixed-price BOQ)' },
              ].map((row) => (
                <div key={row.label} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                  <div>
                    <span className="font-semibold text-[var(--ink-espresso)]">{row.label}: </span>
                    <span className="text-[var(--ink-stone)]">{row.val}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenQuote('Bare Shell / Home Renovation Transformation')}
                className="rounded-md bg-[var(--ink-espresso)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#38302b]"
              >
                Plan My Renovation
              </button>
              <button
                type="button"
                onClick={() => setPosition(position > 50 ? 15 : 85)}
                className="rounded-md border border-[var(--border-travertine)] bg-white px-4 py-3 text-sm font-medium text-[var(--ink-espresso)] transition hover:bg-[var(--bg-ivory)]"
              >
                Toggle Full View
              </button>
            </div>
          </div>

          {/* Interactive Comparison Viewport */}
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              onPointerMove={(e) => {
                if (e.buttons === 1) updateFromClientX(e.clientX);
              }}
              onClick={(e) => updateFromClientX(e.clientX)}
              className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-[#231e1b] shadow-lg"
            >
              {/* After Layer (Full Base) */}
              <img
                src="/images/after-finished.jpg"
                alt="Completed turnkey living and dining interior"
                className="h-full w-full object-cover"
                draggable={false}
              />

              {/* Before Layer (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <img
                  src="/images/before-shell.jpg"
                  alt="Bare concrete apartment shell before renovation"
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[var(--wine)]/85 px-3 py-1 text-xs font-semibold text-[var(--gold)] backdrop-blur-sm">
                Day 01 · Bare Concrete Shell
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-sm bg-white/92 px-3 py-1 text-xs font-semibold text-[var(--ink-espresso)] backdrop-blur-sm">
                Day 45 · Turnkey Handover
              </span>

              {/* Divider Handle */}
              <div
                style={{ left: `${position}%` }}
                className="pointer-events-none absolute bottom-0 top-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
              >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[var(--accent-crimson)] text-white shadow-xl">
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>
            </div>

            {/* Accessible Range Slider Fallback */}
            <div className="mt-3 flex items-center gap-3 px-1">
              <span className="text-xs font-medium text-[var(--ink-stone)]">Before</span>
              <input
                type="range"
                min={4}
                max={96}
                value={Math.round(position)}
                aria-label="Before and after renovation comparison slider"
                onChange={(e) => setPosition(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-[var(--accent-crimson)]"
              />
              <span className="text-xs font-medium text-[var(--ink-stone)]">After</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
