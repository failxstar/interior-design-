import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ENGINEERING_TECH, JOURNEY_STEPS } from '../data/catalog';

interface EngineeringSectionProps {
  onOpenQuote: (context?: string) => void;
}

export function EngineeringSection({ onOpenQuote }: EngineeringSectionProps) {
  return (
    <>
      {/* Proprietary Engineering Technology */}
      <section
        id="engineering"
        className="border-b border-[var(--border-dark)] bg-[var(--surface-dark)] py-20 text-white"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-dark)] pb-8 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#e6a488]">
                <ShieldCheck className="h-4 w-4" />
                Factory-Precision Quality Standards
              </div>
              <h2 className="font-display mt-2 text-3xl font-medium text-white sm:text-5xl">
                Built to outlast decades of daily living
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#b9afa3]">
              Every modular unit is fabricated on German CNC lines, sealed against humidity, and
              audited through 146 checkpoints before handover.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ENGINEERING_TECH.map((tech) => (
              <div
                key={tech.id}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                    <span className="font-display text-3xl font-semibold text-[#e6a488] tabular-nums">
                      {tech.metric}
                    </span>
                    <span className="text-[11px] font-medium text-[#b9afa3]">{tech.metricLabel}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{tech.name}</h3>
                  <p className="mt-0.5 text-xs font-medium text-[#e6a488]">{tech.tagline}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#c7bdb1]">{tech.description}</p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4">
                  {tech.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-xs text-[#e5ddd2]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#86aa8a]" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Turnkey Journey (Genuine Sequence) */}
      <section className="border-b border-[var(--border-travertine)] bg-[var(--bg-ivory)] py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-travertine)] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-[var(--accent-terracotta)]">
                Milestone-Tracked Execution
              </p>
              <h2 className="font-display mt-2 text-3xl font-medium text-[var(--ink-espresso)] sm:text-5xl">
                Your 45-day journey from sketch to keys
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote('Start 5-Step Turnkey Journey')}
              className="rounded-md bg-[var(--accent-crimson)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
            >
              Book Step 01 Consultation
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-5">
            {JOURNEY_STEPS.map((s) => (
              <div
                key={s.step}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-travertine)] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-semibold text-[var(--accent-terracotta)] tabular-nums">
                      {s.step}
                    </span>
                    <span className="rounded bg-[var(--bg-linen)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-espresso)] tabular-nums">
                      {s.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[var(--ink-espresso)]">{s.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-stone)]">{s.summary}</p>
                </div>

                <div className="mt-5 border-t border-[var(--border-travertine)] pt-3 text-[11px] font-semibold text-[var(--accent-sage)]">
                  {s.milestone}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
