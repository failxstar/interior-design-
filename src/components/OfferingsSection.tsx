import { Check, ArrowUpRight } from 'lucide-react';
import { OFFERINGS } from '../data/catalog';
import { CalculatorMode } from '../data/estimator';
import { AppRoute, OfferingSubTab } from '../types/routes';
import { ImageVeil, RevealBlock } from './MotionEffects';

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
    <section id="offerings" className="border-b border-[var(--line)] bg-[var(--ivory)] py-14 md:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="section-topline">
          <div className="ui-eyebrow text-[var(--charcoal)]">
            <span className="text-[var(--gold-deep)]">01</span>
            <span>End-to-End Offerings</span>
          </div>
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[var(--muted)] uppercase">
            Turnkey · Modular · Bespoke
          </span>
        </div>

        <RevealBlock className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
          <h2 className="statement text-3xl text-[var(--charcoal)] sm:text-5xl">
            One-stop studio for <em>all things interiors</em>
          </h2>
          <div className="flex items-center justify-between gap-4">
            <p className="max-w-md text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              End-to-end interiors, precision modular kitchens, or turnkey renovations under one
              fixed-price architectural contract.
            </p>
            <span className="shrink-0 text-[11px] font-semibold text-[var(--burgundy)] md:hidden">
              Swipe →
            </span>
          </div>
        </RevealBlock>

        <div className="mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 md:mt-8 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:grid-cols-3">
          {OFFERINGS.map((item, idx) => (
            <RevealBlock
              key={item.id}
              delay={Math.min(idx * 0.06, 0.24)}
              className="w-[82vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <article
                data-cursor="Explore"
                className="card-editorial group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[#faf7f2]"
              >
                <ImageVeil className="relative aspect-[16/10] overflow-hidden bg-[var(--cream)]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[var(--wine)]/90 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[var(--gold)] uppercase backdrop-blur-sm">
                    {item.badge}
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 rounded-full bg-[var(--ivory)]/95 px-3 py-1 text-xs font-bold text-[var(--burgundy)] tabular-nums shadow-sm">
                    {item.startingAt}
                  </span>
                </ImageVeil>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-[var(--charcoal)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[var(--gold-deep)]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[var(--line-soft)] pt-4">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2 text-xs text-[var(--charcoal)]">
                          <Check className="h-3.5 w-3.5 shrink-0 text-[var(--gold-deep)]" aria-hidden="true" />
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
                      className="btn-pill btn-outline-dark px-4 py-2"
                    >
                      <span>{item.id === 'experience-centres' ? 'Locate Studios' : 'Explore'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(item.title)}
                      className="text-[11px] font-bold tracking-[0.14em] text-[var(--burgundy)] uppercase hover:text-[var(--gold-deep)]"
                    >
                      Consult
                    </button>
                  </div>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
