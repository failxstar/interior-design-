import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Home, UtensilsCrossed, DoorClosed, ArrowUpRight, ShieldCheck, MapPin, Users, Award } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { OfferingsSection } from './components/OfferingsSection';
import { InteractiveStudioHub } from './components/InteractiveStudioHub';
import { DesignGallery } from './components/DesignGallery';
import { PortfolioAndReviews } from './components/PortfolioAndReviews';
import { AiConciergeWidget } from './components/AiConciergeWidget';
import { MobileBottomNav } from './components/MobileBottomNav';
import {
  ArchitecturalPreloader,
  EditorialCursor,
  RevealBlock,
  ScrollProgressHairline,
} from './components/MotionEffects';
import {
  CitiesModal,
  DesignBoardDrawer,
  QuoteModal,
} from './components/ModalsAndDrawers';
import { OfferingsPage } from './pages/OfferingsPage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { DesignIdeasPage } from './pages/DesignIdeasPage';
import {
  ExperienceCentresPage,
  HowItWorksPage,
  MagazinePage,
  PortfolioPage,
} from './pages/SecondaryPages';
import { SavedEstimateItem } from './components/PriceEstimator';
import { DesignIdea } from './data/catalog';
import { BhkSize, CalculatorMode } from './data/estimator';
import { AppRoute, OfferingSubTab } from './types/routes';
import { BRAND } from './data/brand';

const STORAGE_IDEAS_KEY = 'livora_saved_ideas_v1';
const STORAGE_ESTIMATES_KEY = 'livora_saved_estimates_v1';
const STORAGE_CITY_KEY = 'livora_selected_city_v1';
const EASE_CALVERA = [0.22, 1, 0.36, 1] as const;

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [offeringTab, setOfferingTab] = useState<OfferingSubTab>('full-home');

  const [selectedCity, setSelectedCity] = useState<string>(() => {
    return localStorage.getItem(STORAGE_CITY_KEY) || 'Bengaluru';
  });

  const [savedIdeas, setSavedIdeas] = useState<DesignIdea[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_IDEAS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [savedEstimates, setSavedEstimates] = useState<SavedEstimateItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_ESTIMATES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [calculatorMode, setCalculatorMode] = useState<CalculatorMode>('home');

  const [citiesOpen, setCitiesOpen] = useState(false);
  const [boardOpen, setBoardOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteContext, setQuoteContext] = useState('');

  // Lenis inertial smooth scrolling (respecting reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_CITY_KEY, selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    localStorage.setItem(STORAGE_IDEAS_KEY, JSON.stringify(savedIdeas));
  }, [savedIdeas]);

  useEffect(() => {
    localStorage.setItem(STORAGE_ESTIMATES_KEY, JSON.stringify(savedEstimates));
  }, [savedEstimates]);

  const handleNavigate = (
    nextRoute: AppRoute,
    options?: { offering?: OfferingSubTab; calcMode?: CalculatorMode }
  ) => {
    if (options?.offering) setOfferingTab(options.offering);
    if (options?.calcMode) setCalculatorMode(options.calcMode);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openQuoteWithContext = (ctx = '') => {
    setQuoteContext(ctx);
    setQuoteOpen(true);
  };

  const handleToggleSaveIdea = (idea: DesignIdea) => {
    setSavedIdeas((prev) =>
      prev.some((i) => i.id === idea.id)
        ? prev.filter((i) => i.id !== idea.id)
        : [idea, ...prev]
    );
  };

  const handleSaveEstimate = (estimate: SavedEstimateItem) => {
    setSavedEstimates((prev) => [estimate, ...prev]);
  };

  const handleQuickEstimate = (_bhk: BhkSize, mode: CalculatorMode) => {
    handleNavigate('calculators', { calcMode: mode });
  };

  const handleBookFromBoard = () => {
    const parts: string[] = [];
    if (savedEstimates.length > 0) {
      parts.push(`${savedEstimates.length} BOQ estimate(s)`);
    }
    if (savedIdeas.length > 0) {
      parts.push(`Rooms: ${savedIdeas.map((i) => i.title).join(', ')}`);
    }
    setBoardOpen(false);
    openQuoteWithContext(
      parts.length > 0 ? `My Design Board (${parts.join(' | ')})` : 'Free 3D Design Consultation'
    );
  };

  const jumpToStudio = () => {
    if (route !== 'home') {
      setRoute('home');
      setTimeout(() => {
        document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--ivory)] pb-14 text-[var(--charcoal)] md:pb-0">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <ArchitecturalPreloader />
        <ScrollProgressHairline />
        <EditorialCursor />

        <Navbar
          currentRoute={route}
          selectedCity={selectedCity}
          savedCount={savedIdeas.length + savedEstimates.length}
          onNavigate={handleNavigate}
          onOpenCities={() => setCitiesOpen(true)}
          onOpenBoard={() => setBoardOpen(true)}
          onOpenQuote={openQuoteWithContext}
        />

        <main id="main-content" tabIndex={-1} className="overflow-x-clip">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.36, ease: EASE_CALVERA }}
            >
              {route === 'home' && (
                <>
                  <HeroShowcase
                    selectedCity={selectedCity}
                    onOpenQuote={openQuoteWithContext}
                    onQuickEstimate={handleQuickEstimate}
                  />

                  {/* Trust USP Strip */}
                  <section className="border-b border-[var(--line)] bg-[#faf7f2] py-6">
                    <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-4 px-4 sm:px-6 md:grid-cols-4 md:gap-6 lg:px-10">
                      {[
                        { icon: Award, stat: '1.5 Lakh+', label: 'HOMES DELIVERED' },
                        { icon: MapPin, stat: `${BRAND.citiesCount} Cities`, label: 'ACROSS INDIA' },
                        { icon: Users, stat: BRAND.designersCount, label: 'DESIGNERS' },
                        { icon: ShieldCheck, stat: 'Lifetime*', label: 'STRUCTURAL WARRANTY' },
                      ].map((usp) => {
                        const Icon = usp.icon;
                        return (
                          <div key={usp.label} className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/40 bg-[var(--cream)] text-[var(--burgundy)]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div>
                              <div className="font-display text-xl font-medium text-[var(--charcoal)] tabular-nums sm:text-2xl">
                                {usp.stat}
                              </div>
                              <div className="text-[10px] font-semibold tracking-[0.16em] text-[var(--muted)] uppercase">
                                {usp.label}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  <OfferingsSection
                    onSelectCalculator={(mode) => handleNavigate('calculators', { calcMode: mode })}
                    onOpenQuote={openQuoteWithContext}
                    onNavigate={handleNavigate}
                  />

                  {/* Monumental Burgundy Price Estimator Launchpad */}
                  <section className="border-b border-[var(--line-light)] bg-[var(--burgundy)] py-14 text-[var(--ivory)] md:py-24">
                    <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
                      <div className="section-topline section-topline-light">
                        <div className="ui-eyebrow text-[var(--ivory)]">
                          <span className="text-[var(--gold)]">02</span>
                          <span>Transparent Cost Engine</span>
                        </div>
                        <span className="text-[10px] font-semibold tracking-[0.2em] text-[var(--ivory)]/60 uppercase">
                          Unlocked BOQ · Zero Lead Gate
                        </span>
                      </div>

                      <RevealBlock className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-end">
                        <h2 className="statement statement-light text-3xl text-[var(--ivory)] sm:text-5xl">
                          Interior <em>Price Estimator</em>
                        </h2>
                        <button
                          type="button"
                          onClick={() => handleNavigate('calculators', { calcMode: 'home' })}
                          className="btn-pill btn-gold self-start px-5 py-2.5 md:self-auto"
                        >
                          Open Unlocked BOQ Wizard
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </RevealBlock>

                      <div className="mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
                        {(
                          [
                            {
                              mode: 'home',
                              icon: Home,
                              title: 'Full Home Interior',
                              desc: '1–4+ BHK turnkey BOQ including ceiling, painting, kitchen & wardrobes.',
                            },
                            {
                              mode: 'kitchen',
                              icon: UtensilsCrossed,
                              title: 'Modular Kitchen',
                              desc: 'L, U, Parallel, Straight or Island layout with live wall measurements.',
                            },
                            {
                              mode: 'wardrobe',
                              icon: DoorClosed,
                              title: 'Modular Wardrobe',
                              desc: 'Sliding or swing shutters, MDF/HDF-HMR cores, lofts & organizers.',
                            },
                          ] as const
                        ).map((card, i) => {
                          const Icon = card.icon;
                          return (
                            <RevealBlock
                              key={card.mode}
                              delay={i * 0.08}
                              className="w-[78vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
                            >
                              <div
                                data-cursor="Calculate"
                                className="card-editorial flex h-full flex-col justify-between rounded-2xl border border-[var(--gold)]/30 bg-[var(--ivory)] p-6 text-[var(--charcoal)] shadow-[var(--shadow-deep)] md:p-7"
                              >
                                <div>
                                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--burgundy)] text-[var(--gold)]">
                                    <Icon className="h-4 w-4" aria-hidden="true" />
                                  </span>
                                  <h3 className="font-display mt-4 text-2xl font-medium">{card.title}</h3>
                                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                                    {card.desc}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleNavigate('calculators', { calcMode: card.mode })}
                                  className="btn-pill btn-outline-dark mt-6 w-full py-2.5"
                                >
                                  Calculate Cost
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </RevealBlock>
                          );
                        })}
                      </div>
                    </div>
                  </section>

                  <InteractiveStudioHub onOpenQuote={openQuoteWithContext} />

                  <DesignGallery
                    savedIds={savedIdeas.map((i) => i.id)}
                    onToggleSave={handleToggleSaveIdea}
                    onBookDesign={(idea) =>
                      openQuoteWithContext(`Room Design: ${idea.title} (${idea.estimatedCost})`)
                    }
                    onViewAll={() => handleNavigate('design-ideas')}
                  />

                  <PortfolioAndReviews
                    onOpenQuote={openQuoteWithContext}
                    onOpenCities={() => setCitiesOpen(true)}
                    onNavigate={handleNavigate}
                  />
                </>
              )}

              {route === 'offerings' && (
                <OfferingsPage
                  activeTab={offeringTab}
                  onTabChange={setOfferingTab}
                  onOpenQuote={openQuoteWithContext}
                  onGoCalculator={(mode) => handleNavigate('calculators', { calcMode: mode })}
                />
              )}

              {route === 'calculators' && (
                <CalculatorsPage
                  mode={calculatorMode}
                  selectedCity={selectedCity}
                  onModeChange={setCalculatorMode}
                  onSaveEstimate={handleSaveEstimate}
                  onOpenQuote={openQuoteWithContext}
                />
              )}

              {route === 'design-ideas' && (
                <DesignIdeasPage
                  savedIds={savedIdeas.map((i) => i.id)}
                  onToggleSave={handleToggleSaveIdea}
                  onOpenQuote={openQuoteWithContext}
                  onGoCalculator={(mode) => handleNavigate('calculators', { calcMode: mode })}
                />
              )}

              {route === 'portfolio' && <PortfolioPage onOpenQuote={openQuoteWithContext} />}

              {route === 'experience-centres' && (
                <ExperienceCentresPage onOpenQuote={openQuoteWithContext} />
              )}

              {route === 'how-it-works' && <HowItWorksPage onOpenQuote={openQuoteWithContext} />}

              {route === 'magazine' && <MagazinePage onOpenQuote={openQuoteWithContext} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <MobileBottomNav
          currentRoute={route}
          onNavigate={(r) => handleNavigate(r)}
          onOpenStudio={jumpToStudio}
          onOpenQuote={openQuoteWithContext}
        />

        <CitiesModal
          open={citiesOpen}
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
          onClose={() => setCitiesOpen(false)}
        />

        <DesignBoardDrawer
          open={boardOpen}
          savedIdeas={savedIdeas}
          savedEstimates={savedEstimates}
          onClose={() => setBoardOpen(false)}
          onRemoveIdea={(id) => setSavedIdeas((prev) => prev.filter((i) => i.id !== id))}
          onRemoveEstimate={(id) => setSavedEstimates((prev) => prev.filter((e) => e.id !== id))}
          onBookBoard={handleBookFromBoard}
        />

        <QuoteModal
          open={quoteOpen}
          selectedCity={selectedCity}
          contextNote={quoteContext}
          onClose={() => setQuoteOpen(false)}
        />

        <AiConciergeWidget
          selectedCity={selectedCity}
          onJumpCalculator={(mode) => handleNavigate('calculators', { calcMode: mode })}
          onOpenQuote={openQuoteWithContext}
        />
      </div>
    </MotionConfig>
  );
}
