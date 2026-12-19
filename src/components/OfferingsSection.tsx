import { Check, ArrowRight } from 'lucide-react';
import { OFFERINGS } from '../data/catalog';
import { CalculatorMode } from '../data/estimator';
import { AppRoute, OfferingSubTab } from '../types/routes';

interface OfferingsSectionProps {
  onSelectCalculator: (mode: CalculatorMode) => void;
  onOpenQuote: (context?: string) => void;
  onNavigate?: (route: AppRoute, options?: { offering?: OfferingSubTab; calcMode?: CalculatorMode }) => void;
}

export function OfferingsSection({ onSelectCalculator, onOpenQuote, onNavigate }: OfferingsSectionProps) {
  const offeringMap: Record<string, OfferingSubTab> = {
    'full-home': 'full-home',
    'modular-kitchens': 'know-kitchen',
    wardrobes: 'know-wardrobe',
    'select-luxury': 'luxury',
    renovations: 'renovation',
  };
  return (
    <section id="offerings" className="border-b border-[var(--border-travertine)] bg-[var(--bg-ivory)] py-12 md:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-travertine)] pb-6 md:flex-row md:items-end md:pb-8">
          <div>
            <p className="text-sm font-medium text-[var(--accent-terracotta)]">
              End-to-End Interior Solutions
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-medium text-[var(--ink-espresso)] sm:text-5xl">
              One-stop shop for all things interiors
            </h2>
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="max-w-md text-xs leading-relaxed text-[var(--ink-stone)] sm:text-sm">
              End-to-end interiors, modular kitchens, or turnkey renovations under one fixed-price contract.
            </p>
            <span className="shrink-0 text-[11px] font-semibold text-[var(--accent-terracotta)] md:hidden">
              Swipe →
            </span>
          </div>
        </div>

        <div className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:mt-12 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3">
          {OFFERINGS.map((item) => (
            <article
              key={item.id}
              className="group flex w-[82vw] max-w-[330px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-[var(--border-travertine)] bg-white transition hover:border-[var(--ink-stone)] md:w-auto md:max-w-none"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-linen)]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3.5 top-3.5 rounded-sm bg-[#1c1815]/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {item.badge}
                </span>
                <span className="absolute bottom-3.5 right-3.5 rounded-sm bg-white/95 px-2.5 py-1 text-xs font-semibold text-[var(--ink-espresso)] tabular-nums">
                  {item.startingAt}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[var(--ink-espresso)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--accent-terracotta)]">
                    {item.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-stone)]">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border-travertine)] pt-4">
                    {item.highlights.map((hl) => (
                      <li key={hl} className="flex items-center gap-2 text-xs text-[var(--ink-espresso)]">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (item.id === 'experience-centres' && onNavigate) {
                        onNavigate('experience-centres');
                      } else if (offeringMap[item.id] && onNavigate) {
                        onNavigate('offerings', { offering: offeringMap[item.id] });
                      } else {
                        onSelectCalculator(item.calculatorTarget);
                        document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-travertine)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-espresso)] transition hover:bg-[var(--bg-ivory)]"
                  >
                    <span>{item.id === 'experience-centres' ? 'Locate Studios' : 'Explore Offering'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(item.title)}
                    className="text-xs font-semibold text-[var(--accent-crimson)] hover:underline"
                  >
                    Consult Specialist
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
