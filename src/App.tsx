import { useState, useEffect } from 'react';
import { Home, UtensilsCrossed, DoorClosed, ArrowRight, ShieldCheck, MapPin, Users, Award } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { OfferingsSection } from './components/OfferingsSection';
import { InteractiveStudioHub } from './components/InteractiveStudioHub';
import { DesignGallery } from './components/DesignGallery';
import { PortfolioAndReviews } from './components/PortfolioAndReviews';
import { AiConciergeWidget } from './components/AiConciergeWidget';
import { MobileBottomNav } from './components/MobileBottomNav';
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
      }, 120);
    } else {
      document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-ivory)] pb-14 text-[var(--ink-espresso)] md:pb-0">
      <Navbar
        currentRoute={route}
        selectedCity={selectedCity}
        savedCount={savedIdeas.length + savedEstimates.length}
        onNavigate={handleNavigate}
        onOpenCities={() => setCitiesOpen(true)}
        onOpenBoard={() => setBoardOpen(true)}
        onOpenQuote={openQuoteWithContext}
      />

      <main>
        {route === 'home' && (
          <>
            <HeroShowcase
              selectedCity={selectedCity}
              onOpenQuote={openQuoteWithContext}
              onQuickEstimate={handleQuickEstimate}
            />

            {/* Trust USP Strip */}
            <section className="border-b border-[var(--border-subtle)] bg-white py-5">
              <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-4 px-4 sm:px-6 md:grid-cols-4 md:gap-6 lg:px-8">
                {[
                  { icon: Award, stat: '1.5 Lakh+', label: 'HOMES DELIVERED' },
                  { icon: MapPin, stat: `${BRAND.citiesCount} Cities`, label: 'ACROSS INDIA' },
                  { icon: Users, stat: BRAND.designersCount, label: 'DESIGNERS' },
                  { icon: ShieldCheck, stat: 'Lifetime*', label: 'WARRANTY' },
                ].map((usp) => {
                  const Icon = usp.icon;
                  return (
                    <div key={usp.label} className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[var(--bg-linen)] text-[var(--accent-terracotta)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="font-display text-lg font-semibold text-[var(--ink-espresso)] tabular-nums sm:text-xl">
                          {usp.stat}
                        </div>
                        <div className="text-[10px] font-semibold tracking-[0.12em] text-[var(--ink-stone)] uppercase">
                          {usp.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Horizontal Swipe Offerings on Mobile, Grid on Desktop */}
            <OfferingsSection
              onSelectCalculator={(mode) => handleNavigate('calculators', { calcMode: mode })}
              onOpenQuote={openQuoteWithContext}
              onNavigate={handleNavigate}
            />

            {/* Dark Price Estimator Launchpad (directs into guided /calculators wizards) */}
            <section className="border-b border-[var(--border-dark)] bg-[#2e2824] py-12 text-white md:py-16">
              <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <span className="ui-eyebrow text-[#e6a488]">Transparent Planning</span>
                    <h2 className="font-display mt-1.5 text-3xl font-normal text-white sm:text-5xl">
                      Interior <em className="italic text-[#e6a488]">Price Estimator</em>
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigate('calculators', { calcMode: 'home' })}
                    className="inline-flex items-center gap-2 self-start rounded-sm border border-white/25 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 md:self-auto"
                  >
                    Open Unlocked BOQ Wizard
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:mt-8 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0">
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
                  ).map((card) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={card.mode}
                        className="flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col justify-between rounded-lg bg-white p-5 text-[var(--ink-espresso)] md:w-auto md:max-w-none md:p-6"
                      >
                        <div>
                          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[var(--bg-linen)] text-[var(--accent-terracotta)]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <h3 className="font-display mt-3 text-2xl font-medium">{card.title}</h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-stone)]">
                            {card.desc}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleNavigate('calculators', { calcMode: card.mode })}
                          className="mt-5 w-full rounded-sm border border-[var(--ink-espresso)] py-2 text-xs font-semibold text-[var(--ink-espresso)] transition hover:bg-[var(--ink-espresso)] hover:text-white"
                        >
                          CALCULATE
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Compact Tabbed Interactive Studio Hub (Replaces 4 tall stacked walls!) */}
            <InteractiveStudioHub onOpenQuote={openQuoteWithContext} />

            {/* Horizontal Swipe Design Ideas on Mobile */}
            <DesignGallery
              savedIds={savedIdeas.map((i) => i.id)}
              onToggleSave={handleToggleSaveIdea}
              onBookDesign={(idea) =>
                openQuoteWithContext(`Room Design: ${idea.title} (${idea.estimatedCost})`)
              }
              onViewAll={() => handleNavigate('design-ideas')}
            />

            {/* Tabbed Delivered Homes / Studios / Reviews / Warranty + Compact FAQs + Banner + Collapsible Footer */}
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
  );
}
