import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MapPin,
  ChevronDown,
  Bookmark,
  X,
  Search,
  ArrowUpRight,
  Sparkles,
  Menu,
} from 'lucide-react';
import { BRAND } from '../data/brand';
import { CalculatorMode } from '../data/estimator';
import { AppRoute, OfferingSubTab } from '../types/routes';
import { DESIGN_IDEAS, PORTFOLIO_HOMES } from '../data/catalog';

interface NavbarProps {
  currentRoute: AppRoute;
  selectedCity: string;
  savedCount: number;
  onNavigate: (route: AppRoute, options?: { offering?: OfferingSubTab; calcMode?: CalculatorMode }) => void;
  onOpenCities: () => void;
  onOpenBoard: () => void;
  onOpenQuote: (context?: string) => void;
}

const FULL_MENU_ROUTES: {
  num: string;
  label: string;
  route: AppRoute;
  offering?: OfferingSubTab;
  calcMode?: CalculatorMode;
}[] = [
  { num: '01', label: 'Studio Overview', route: 'home' },
  { num: '02', label: 'Offerings & Craft', route: 'offerings', offering: 'full-home' },
  { num: '03', label: 'Design Ideas', route: 'design-ideas' },
  { num: '04', label: 'Price Calculators', route: 'calculators', calcMode: 'home' },
  { num: '05', label: 'Delivered Residences', route: 'portfolio' },
  { num: '06', label: 'Experience Centres', route: 'experience-centres' },
  { num: '07', label: 'Process & Team', route: 'how-it-works' },
  { num: '08', label: 'Editorial Journal', route: 'magazine' },
];

export function Navbar({
  currentRoute,
  selectedCity,
  savedCount,
  onNavigate,
  onOpenCities,
  onOpenBoard,
  onOpenQuote,
}: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<'offerings' | 'calculators' | null>(null);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const searchResults =
    searchQuery.trim().length > 1
      ? [
          ...DESIGN_IDEAS.filter(
            (d) =>
              d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              d.room.toLowerCase().includes(searchQuery.toLowerCase())
          ).map((d) => ({ label: d.title, tag: d.room, route: 'design-ideas' as AppRoute })),
          ...PORTFOLIO_HOMES.filter(
            (p) =>
              p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.location.toLowerCase().includes(searchQuery.toLowerCase())
          ).map((p) => ({ label: p.title, tag: p.location, route: 'portfolio' as AppRoute })),
          { label: 'Modular Kitchen Price Calculator', tag: 'Calculator', route: 'calculators' as AppRoute },
          { label: 'Know Your Kitchen Anatomy (11 Zones)', tag: 'Guide', route: 'offerings' as AppRoute },
        ].slice(0, 6)
      : [];

  const navTo = (
    route: AppRoute,
    options?: { offering?: OfferingSubTab; calcMode?: CalculatorMode }
  ) => {
    setOpenMenu(null);
    setOverlayOpen(false);
    setSearchFocused(false);
    onNavigate(route, options);
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 border-b border-[var(--line)] bg-[#f5f0e8]/92 backdrop-blur-lg"
        onMouseLeave={() => setOpenMenu(null)}
      >
        {/* Monumental Burgundy & Gold Top Strip */}
        <div className="bg-[var(--wine)] px-4 py-1.5 text-center text-[10px] font-semibold tracking-[0.22em] text-[var(--ivory)] uppercase">
          <span className="text-[var(--gold)]">Atelier Edit</span>
          <span className="mx-2 opacity-40">·</span>
          <span className="opacity-90">45-Day Turnkey Delivery &amp; Lifetime* Structural Warranty</span>
          <button
            type="button"
            onClick={() => navTo('calculators', { calcMode: 'home' })}
            className="ml-2.5 inline-flex items-center gap-1 text-[var(--gold)] underline decoration-[var(--gold)]/50 underline-offset-2 hover:text-[var(--gold-soft)]"
          >
            Estimate Cost
            <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>

        {/* Main Architectural Header Bar */}
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Brand Wordmark */}
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => navTo('home')}
              className="group flex flex-col items-start text-left"
            >
              <span className="font-display text-2xl font-medium tracking-[0.14em] text-[var(--burgundy)] uppercase sm:text-[26px]">
                {BRAND.name}
              </span>
              <span className="flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.24em] text-[var(--gold-deep)] uppercase">
                <span className="gold-dot h-1 w-1" />
                Architecture &amp; Interiors
              </span>
            </button>

            {/* Primary Nav Links (Desktop) */}
            <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary categories">
              {/* Offerings Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onMouseEnter={() => setOpenMenu('offerings')}
                  onClick={() => setOpenMenu(openMenu === 'offerings' ? null : 'offerings')}
                  className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition ${
                    currentRoute === 'offerings'
                      ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                      : 'text-[var(--charcoal)] hover:text-[var(--burgundy)]'
                  }`}
                >
                  Offerings
                  <ChevronDown className="h-3 w-3 opacity-70" />
                </button>
                {openMenu === 'offerings' && (
                  <div className="absolute left-0 top-full mt-2 grid w-[520px] grid-cols-2 gap-4 rounded-2xl border border-[var(--line)] bg-[#faf7f2] p-5 shadow-[var(--shadow-soft)]">
                    <div>
                      <div className="ui-eyebrow mb-2.5 text-[var(--gold-deep)]">
                        <span className="gold-dot" />
                        Interiors
                      </div>
                      <div className="space-y-1">
                        {(
                          [
                            { label: 'Full Home Interiors (Vesta)', sub: 'End-to-end 45-day execution', tab: 'full-home' },
                            { label: 'Modular Interiors (Select)', sub: 'DuraBuild™ & AquaBloc™', tab: 'modular' },
                            { label: 'Luxury Atelier (Vinciago)', sub: 'Bespoke veneers & natural stone', tab: 'luxury' },
                            { label: 'Value Interiors (Bello)', sub: 'Smart homes starting ₹99,000', tab: 'value' },
                            { label: 'Home Renovations', sub: 'Bare shell to finished home', tab: 'renovation' },
                          ] as const
                        ).map((item) => (
                          <button
                            key={item.tab}
                            type="button"
                            onClick={() => navTo('offerings', { offering: item.tab })}
                            className="block w-full rounded-lg px-2.5 py-2 text-left transition hover:bg-[var(--cream)]"
                          >
                            <div className="text-xs font-semibold text-[var(--charcoal)]">{item.label}</div>
                            <div className="text-[11px] text-[var(--muted)]">{item.sub}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="border-l border-[var(--line-soft)] pl-4">
                      <div className="ui-eyebrow mb-2.5 text-[var(--gold-deep)]">
                        <span className="gold-dot" />
                        Technical Guides
                      </div>
                      <div className="space-y-1">
                        <button
                          type="button"
                          onClick={() => navTo('offerings', { offering: 'know-kitchen' })}
                          className="block w-full rounded-lg px-2.5 py-2 text-left transition hover:bg-[var(--cream)]"
                        >
                          <div className="text-xs font-semibold text-[var(--charcoal)]">Know your Kitchen</div>
                          <div className="text-[11px] text-[var(--muted)]">11-zone anatomy &amp; layouts</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => navTo('offerings', { offering: 'know-wardrobe' })}
                          className="block w-full rounded-lg px-2.5 py-2 text-left transition hover:bg-[var(--cream)]"
                        >
                          <div className="text-xs font-semibold text-[var(--charcoal)]">Know your Wardrobe</div>
                          <div className="text-[11px] text-[var(--muted)]">Shutters, channels &amp; trays</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => navTo('how-it-works')}
                          className="block w-full rounded-lg px-2.5 py-2 text-left transition hover:bg-[var(--cream)]"
                        >
                          <div className="text-xs font-semibold text-[var(--charcoal)]">Process &amp; Team</div>
                          <div className="text-[11px] text-[var(--muted)]">5-step milestones &amp; order types</div>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => navTo('design-ideas')}
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition ${
                  currentRoute === 'design-ideas'
                    ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                    : 'text-[var(--charcoal)] hover:text-[var(--burgundy)]'
                }`}
              >
                Design Ideas
              </button>

              {/* Calculators Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onMouseEnter={() => setOpenMenu('calculators')}
                  onClick={() => setOpenMenu(openMenu === 'calculators' ? null : 'calculators')}
                  className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition ${
                    currentRoute === 'calculators'
                      ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                      : 'text-[var(--charcoal)] hover:text-[var(--burgundy)]'
                  }`}
                >
                  Calculators
                  <ChevronDown className="h-3 w-3 opacity-70" />
                </button>
                {openMenu === 'calculators' && (
                  <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-[var(--line)] bg-[#faf7f2] p-2.5 shadow-[var(--shadow-soft)]">
                    {(
                      [
                        { mode: 'home', label: 'Full Home BOQ Wizard', desc: '4-step wizard + unlocked itemized BOQ' },
                        { mode: 'kitchen', label: 'Kitchen Price Calculator', desc: 'Live A×B blueprint & layout wizard' },
                        { mode: 'wardrobe', label: 'Wardrobe Price Calculator', desc: '6-step finish, core & accessories' },
                      ] as const
                    ).map((c) => (
                      <button
                        key={c.mode}
                        type="button"
                        onClick={() => navTo('calculators', { calcMode: c.mode })}
                        className="block w-full rounded-lg px-3 py-2.5 text-left transition hover:bg-[var(--cream)]"
                      >
                        <div className="text-xs font-semibold text-[var(--charcoal)]">{c.label}</div>
                        <div className="text-[11px] text-[var(--muted)]">{c.desc}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => navTo('portfolio')}
                className={`rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition ${
                  currentRoute === 'portfolio'
                    ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                    : 'text-[var(--charcoal)] hover:text-[var(--burgundy)]'
                }`}
              >
                Portfolio
              </button>

              <button
                type="button"
                onClick={() => navTo('experience-centres')}
                className={`rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition ${
                  currentRoute === 'experience-centres'
                    ? 'bg-[var(--burgundy)] text-[var(--ivory)]'
                    : 'text-[var(--charcoal)] hover:text-[var(--burgundy)]'
                }`}
              >
                Studios
              </button>
            </nav>
          </div>

          {/* Search Combobox (Desktop) */}
          <div className="relative hidden max-w-xs flex-1 lg:block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search kitchens, villas, 3 BHK..."
              className="w-full rounded-full border border-[var(--line)] bg-white/75 py-1.5 pl-9 pr-4 text-xs text-[var(--charcoal)] placeholder:text-[var(--muted)] focus:border-[var(--burgundy)] focus:bg-white focus:outline-none"
            />
            {searchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl border border-[var(--line)] bg-[#faf7f2] p-2 shadow-[var(--shadow-soft)]">
                {searchResults.map((res) => (
                  <button
                    key={res.label}
                    type="button"
                    onMouseDown={() => navTo(res.route)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs hover:bg-[var(--cream)]"
                  >
                    <span className="truncate font-medium text-[var(--charcoal)]">{res.label}</span>
                    <span className="ml-2 shrink-0 rounded-full bg-[var(--burgundy)]/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--burgundy)]">
                      {res.tag}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Utility Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenCities}
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--line)] bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-[var(--charcoal)] transition hover:border-[var(--burgundy)] sm:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--burgundy)]" />
              <span>{selectedCity}</span>
              <span className="text-[10px] text-[var(--gold-deep)]">· 136</span>
            </button>

            <button
              type="button"
              onClick={onOpenBoard}
              className="flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white/75 px-3 py-1.5 text-[11px] font-semibold text-[var(--charcoal)] transition hover:border-[var(--burgundy)]"
              aria-label="Open saved design board"
            >
              <Bookmark className="h-3.5 w-3.5 text-[var(--gold-deep)]" />
              <span className="hidden md:inline">Board</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--burgundy)] px-1 text-[10px] font-bold text-[var(--ivory)] tabular-nums">
                {savedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenQuote('Header Consultation CTA')}
              className="btn-pill btn-burgundy hidden px-4 py-2.5 sm:inline-flex"
            >
              Book Consultation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            {/* Calvera Editorial Menu Trigger */}
            <button
              type="button"
              onClick={() => setOverlayOpen(true)}
              aria-label="Open architectural menu"
              className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--burgundy)] px-3.5 py-2 text-[10px] font-bold tracking-[0.18em] text-[var(--ivory)] uppercase transition hover:border-[var(--gold)] hover:bg-[var(--wine)] hover:text-[var(--gold)]"
            >
              <Menu className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Calvera-Style Full-Screen Wine & Gold Architectural Menu Overlay */}
      <AnimatePresence>
        {overlayOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="overscroll-contain fixed inset-0 z-50 flex flex-col overflow-y-auto text-[var(--ivory)]"
            style={{
              background:
                'radial-gradient(circle at 82% 8%, rgba(198,164,106,0.16), transparent 38%), radial-gradient(circle at 12% 92%, rgba(72,21,34,0.9), transparent 46%), #301019',
            }}
          >
            <div className="mx-auto flex h-20 w-full max-w-[1360px] flex-none items-center justify-between px-4 sm:px-6 lg:px-10">
              <span className="font-display text-2xl tracking-[0.14em] text-[var(--gold)] uppercase">
                {BRAND.name}
              </span>
              <button
                type="button"
                onClick={() => setOverlayOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-[var(--ivory)] uppercase transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--wine)]"
              >
                <span>Close</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mx-auto grid w-full max-w-[1360px] flex-1 grid-cols-1 items-end gap-10 px-4 pb-12 pt-4 sm:px-6 lg:grid-cols-12 lg:px-10">
              <nav className="flex flex-col lg:col-span-7" aria-label="Full architectural navigation">
                {FULL_MENU_ROUTES.map((item, idx) => {
                  const isActive = currentRoute === item.route;
                  return (
                    <motion.button
                      key={item.num}
                      type="button"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + idx * 0.035, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() =>
                        navTo(item.route, {
                          offering: item.offering,
                          calcMode: item.calcMode,
                        })
                      }
                      className={`group flex items-baseline gap-4 border-b border-white/10 py-2.5 text-left transition-[color,padding] duration-300 hover:pl-3 ${
                        isActive ? 'text-[var(--gold)]' : 'text-[var(--ivory)] hover:text-[var(--gold)]'
                      }`}
                    >
                      <span className="text-[11px] font-semibold tracking-[0.2em] text-[var(--gold)] opacity-85 tabular-nums">
                        {item.num}
                      </span>
                      <span className="font-display text-3xl font-normal sm:text-5xl">
                        {item.label}
                      </span>
                      <ArrowUpRight className="ml-auto h-5 w-5 opacity-40 transition-[transform,opacity] duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                    </motion.button>
                  );
                })}
              </nav>

              <div className="space-y-6 pb-2 lg:col-span-5">
                <div>
                  <div className="ui-eyebrow text-[var(--gold)]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Selected Studio Location
                  </div>
                  <p className="mt-2 text-sm text-[var(--ivory)]/80">
                    Serving {selectedCity} &amp; 136 cities across India · 28 flagship Experience
                    Centres open Tue–Sun.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOverlayOpen(false);
                      onOpenCities();
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 border-b border-[var(--gold)] pb-1 text-[11px] font-semibold tracking-[0.16em] text-[var(--gold)] uppercase hover:text-white"
                  >
                    Switch City ({selectedCity})
                  </button>
                </div>

                <div className="border-t border-white/15 pt-5">
                  <div className="ui-eyebrow text-[var(--gold)]">Private Consultation</div>
                  <p className="mt-2 text-sm text-[var(--ivory)]/80">
                    Begin with a complimentary 3D spatial plan and transparent itemized BOQ from a
                    Principal Architect.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOverlayOpen(false);
                      onOpenQuote('Editorial Menu Overlay Consultation');
                    }}
                    className="btn-pill btn-gold mt-4 px-6 py-3"
                  >
                    Schedule Free Session
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
