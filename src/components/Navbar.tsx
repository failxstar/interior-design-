import { useState } from 'react';
import {
  MapPin,
  ChevronDown,
  Bookmark,
  Menu,
  X,
  Compass,
  Search,
  Phone,
  ArrowRight,
  Sparkles,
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

export function Navbar({
  currentRoute,
  selectedCity,
  savedCount,
  onNavigate,
  onOpenCities,
  onOpenBoard,
  onOpenQuote,
}: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<'offerings' | 'calculators' | 'more' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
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
    setMobileOpen(false);
    setSearchFocused(false);
    onNavigate(route, options);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#faf8f5]/95 backdrop-blur-md"
      onMouseLeave={() => setOpenMenu(null)}
    >
      {/* Top Maroon Promo Strip (matches livspace.com/in) */}
      <div className="bg-[#4a0e17] px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.14em] text-white uppercase">
        <span className="opacity-90">The Studio Winter Edit · Up to 20% off Select Modular Upgrades · </span>
        <button
          type="button"
          onClick={() => navTo('calculators', { calcMode: 'home' })}
          className="inline-flex items-center gap-1 font-semibold underline decoration-white/60 underline-offset-2 hover:text-[#f6d5c7]"
        >
          Calculate Estimate
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      {/* Tier 1: Brand, Primary Mode Switcher, Global Search & Actions */}
      <div className="border-b border-[var(--border-subtle)]/80">
        <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navTo('home')}
              className="flex items-center gap-2 text-left text-[var(--ink-espresso)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[var(--ink-espresso)] text-[var(--bg-ivory)]">
                <Compass className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight uppercase">
                {BRAND.name}
              </span>
            </button>

            <div className="hidden items-center gap-5 text-xs font-medium md:flex">
              <button
                type="button"
                onClick={() => navTo('home')}
                className={`border-b-2 py-4 transition ${
                  currentRoute === 'home'
                    ? 'border-[var(--accent-terracotta)] font-semibold text-[var(--accent-terracotta)]'
                    : 'border-transparent text-[var(--ink-espresso)] hover:text-[var(--accent-terracotta)]'
                }`}
              >
                Interiors
              </button>
              <button
                type="button"
                onClick={() => navTo('offerings', { offering: 'luxury' })}
                className="py-4 text-[var(--ink-espresso)] hover:text-[var(--accent-terracotta)]"
              >
                Select Atelier
              </button>
              <button
                type="button"
                onClick={() => navTo('experience-centres')}
                className={`py-4 transition ${
                  currentRoute === 'experience-centres'
                    ? 'font-semibold text-[var(--accent-terracotta)]'
                    : 'text-[var(--ink-espresso)] hover:text-[var(--accent-terracotta)]'
                }`}
              >
                Find a Store
              </button>
              <button
                type="button"
                onClick={() => navTo('how-it-works')}
                className={`py-4 transition ${
                  currentRoute === 'how-it-works'
                    ? 'font-semibold text-[var(--accent-terracotta)]'
                    : 'text-[var(--accent-crimson-hover)] hover:underline'
                }`}
              >
                Hire a Designer
              </button>
            </div>
          </div>

          {/* Search Combobox */}
          <div className="relative hidden max-w-sm flex-1 lg:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-stone)]" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search kitchens, wardrobes, 3 BHK homes..."
              className="w-full rounded-md border border-[var(--border-subtle)] bg-white py-1.5 pl-8 pr-3 text-xs text-[var(--ink-espresso)] placeholder:text-[var(--ink-muted)] focus:border-[var(--ink-espresso)] focus:outline-none"
            />
            {searchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 rounded-lg border border-[var(--border-travertine)] bg-white p-1.5 shadow-xl">
                {searchResults.map((res) => (
                  <button
                    key={res.label}
                    type="button"
                    onMouseDown={() => navTo(res.route)}
                    className="flex w-full items-center justify-between rounded px-2.5 py-2 text-left text-xs hover:bg-[var(--bg-ivory)]"
                  >
                    <span className="truncate font-medium text-[var(--ink-espresso)]">{res.label}</span>
                    <span className="ml-2 shrink-0 rounded bg-[var(--bg-linen)] px-1.5 py-0.5 text-[10px] text-[var(--ink-stone)]">
                      {res.tag}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${BRAND.phone}`}
              className="hidden items-center gap-1.5 text-xs font-medium text-[var(--ink-stone)] hover:text-[var(--ink-espresso)] xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
              <span className="tabular-nums">{BRAND.phone}</span>
            </a>

            <button
              type="button"
              onClick={onOpenBoard}
              className="flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-white px-2.5 py-1.5 text-xs font-medium text-[var(--ink-espresso)] hover:border-[var(--ink-stone)]"
              aria-label="Open saved design board"
            >
              <Bookmark className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
              <span className="hidden sm:inline">Board</span>
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--ink-espresso)] px-1 text-[10px] font-semibold text-white tabular-nums">
                {savedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenQuote('Header Consultation CTA')}
              className="hidden rounded-sm bg-[var(--ink-espresso)] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#3f3731] sm:inline-flex"
            >
              Book Free Consultation
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-md border border-[var(--border-subtle)] p-1.5 text-[var(--ink-espresso)] lg:hidden"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Mega-Menus Navigation Row (Desktop) */}
      <div className="hidden bg-white/75 lg:block">
        <div className="mx-auto flex h-11 max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1" aria-label="Primary categories">
            {/* Offerings Mega Menu */}
            <div className="relative">
              <button
                type="button"
                onMouseEnter={() => setOpenMenu('offerings')}
                onClick={() => setOpenMenu(openMenu === 'offerings' ? null : 'offerings')}
                className={`flex items-center gap-1 rounded px-3 py-1.5 text-xs font-medium transition hover:bg-[var(--bg-linen)] ${
                  currentRoute === 'offerings' ? 'font-semibold text-[var(--accent-terracotta)]' : 'text-[var(--ink-espresso)]'
                }`}
              >
                Offerings
                <ChevronDown className="h-3.5 w-3.5 text-[var(--ink-stone)]" />
              </button>
              {openMenu === 'offerings' && (
                <div className="absolute left-0 top-full mt-0.5 grid w-[520px] grid-cols-2 gap-4 rounded-lg border border-[var(--border-travertine)] bg-white p-5 shadow-2xl">
                  <div>
                    <div className="ui-eyebrow mb-2 text-[var(--accent-terracotta)]">Interiors</div>
                    <div className="space-y-1">
                      {(
                        [
                          { label: 'Full Home Interiors (Vesta)', sub: 'End-to-end 45-day execution', tab: 'full-home' },
                          { label: 'Modular Interiors (Select)', sub: 'DuraBuild™ & AquaBloc™', tab: 'modular' },
                          { label: 'Luxury Interiors (Vinciago)', sub: 'Bespoke veneers & stone', tab: 'luxury' },
                          { label: 'Value Interiors (Bello)', sub: 'Smart homes starting ₹99,000', tab: 'value' },
                          { label: 'Home Renovations', sub: 'Bare shell to finished home', tab: 'renovation' },
                        ] as const
                      ).map((item) => (
                        <button
                          key={item.tab}
                          type="button"
                          onClick={() => navTo('offerings', { offering: item.tab })}
                          className="block w-full rounded px-2.5 py-2 text-left hover:bg-[var(--bg-ivory)]"
                        >
                          <div className="text-xs font-semibold text-[var(--ink-espresso)]">{item.label}</div>
                          <div className="text-[11px] text-[var(--ink-stone)]">{item.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="border-l border-[var(--border-subtle)] pl-4">
                    <div className="ui-eyebrow mb-2 text-[var(--accent-terracotta)]">Interior Guides</div>
                    <div className="space-y-1">
                      <button
                        type="button"
                        onClick={() => navTo('offerings', { offering: 'know-kitchen' })}
                        className="block w-full rounded px-2.5 py-2 text-left hover:bg-[var(--bg-ivory)]"
                      >
                        <div className="text-xs font-semibold text-[var(--ink-espresso)]">Know your Kitchen</div>
                        <div className="text-[11px] text-[var(--ink-stone)]">11-zone anatomy & layouts</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => navTo('offerings', { offering: 'know-wardrobe' })}
                        className="block w-full rounded px-2.5 py-2 text-left hover:bg-[var(--bg-ivory)]"
                      >
                        <div className="text-xs font-semibold text-[var(--ink-espresso)]">Know your Wardrobe</div>
                        <div className="text-[11px] text-[var(--ink-stone)]">Shutters, channels & accessories</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => navTo('how-it-works')}
                        className="block w-full rounded px-2.5 py-2 text-left hover:bg-[var(--bg-ivory)]"
                      >
                        <div className="text-xs font-semibold text-[var(--ink-espresso)]">How it works</div>
                        <div className="text-[11px] text-[var(--ink-stone)]">5-step milestones & order types</div>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenCities}
              className="flex items-center gap-1 rounded px-3 py-1.5 text-xs font-medium text-[var(--ink-espresso)] hover:bg-[var(--bg-linen)]"
            >
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" />
              <span>Cities: {selectedCity}</span>
              <span className="rounded bg-[var(--bg-linen)] px-1.5 py-0.5 text-[10px] text-[var(--ink-stone)]">
                136
              </span>
            </button>

            <button
              type="button"
              onClick={() => navTo('design-ideas')}
              className={`rounded px-3 py-1.5 text-xs font-medium transition hover:bg-[var(--bg-linen)] ${
                currentRoute === 'design-ideas' ? 'font-semibold text-[var(--accent-terracotta)]' : 'text-[var(--ink-espresso)]'
              }`}
            >
              Design Ideas
            </button>

            <button
              type="button"
              onClick={() => navTo('magazine')}
              className={`rounded px-3 py-1.5 text-xs font-medium transition hover:bg-[var(--bg-linen)] ${
                currentRoute === 'magazine' ? 'font-semibold text-[var(--accent-terracotta)]' : 'text-[var(--ink-espresso)]'
              }`}
            >
              Magazine
            </button>

            {/* Price Calculators Mega Menu */}
            <div className="relative">
              <button
                type="button"
                onMouseEnter={() => setOpenMenu('calculators')}
                onClick={() => setOpenMenu(openMenu === 'calculators' ? null : 'calculators')}
                className={`flex items-center gap-1 rounded px-3 py-1.5 text-xs font-medium transition hover:bg-[var(--bg-linen)] ${
                  currentRoute === 'calculators' ? 'font-semibold text-[var(--accent-terracotta)]' : 'text-[var(--ink-espresso)]'
                }`}
              >
                Price Calculators
                <ChevronDown className="h-3.5 w-3.5 text-[var(--ink-stone)]" />
              </button>
              {openMenu === 'calculators' && (
                <div className="absolute left-0 top-full mt-0.5 w-72 rounded-lg border border-[var(--border-travertine)] bg-white p-2 shadow-2xl">
                  {(
                    [
                      { mode: 'home', label: 'Full Home Price Calculator', desc: '4-step wizard + instant itemized BOQ' },
                      { mode: 'kitchen', label: 'Kitchen Price Calculator', desc: 'Live A×B blueprint & layout wizard' },
                      { mode: 'wardrobe', label: 'Wardrobe Price Calculator', desc: '6-step finish, core & add-ons wizard' },
                    ] as const
                  ).map((c) => (
                    <button
                      key={c.mode}
                      type="button"
                      onClick={() => navTo('calculators', { calcMode: c.mode })}
                      className="block w-full rounded px-3 py-2 text-left hover:bg-[var(--bg-ivory)]"
                    >
                      <div className="text-xs font-semibold text-[var(--ink-espresso)]">{c.label}</div>
                      <div className="text-[11px] text-[var(--ink-stone)]">{c.desc}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navTo('portfolio')}
              className={`rounded px-3 py-1.5 text-xs font-medium transition hover:bg-[var(--bg-linen)] ${
                currentRoute === 'portfolio' ? 'font-semibold text-[var(--accent-terracotta)]' : 'text-[var(--ink-espresso)]'
              }`}
            >
              Portfolio
            </button>

            <div className="relative">
              <button
                type="button"
                onMouseEnter={() => setOpenMenu('more')}
                onClick={() => setOpenMenu(openMenu === 'more' ? null : 'more')}
                className="flex items-center gap-1 rounded px-3 py-1.5 text-xs font-medium text-[var(--ink-espresso)] hover:bg-[var(--bg-linen)]"
              >
                More
                <ChevronDown className="h-3.5 w-3.5 text-[var(--ink-stone)]" />
              </button>
              {openMenu === 'more' && (
                <div className="absolute left-0 top-full mt-0.5 w-60 rounded-lg border border-[var(--border-travertine)] bg-white p-2 shadow-2xl">
                  <button
                    type="button"
                    onClick={() => navTo('how-it-works')}
                    className="block w-full rounded px-3 py-2 text-left text-xs font-medium text-[var(--ink-espresso)] hover:bg-[var(--bg-ivory)]"
                  >
                    How It Works & Milestones
                  </button>
                  <button
                    type="button"
                    onClick={() => navTo('experience-centres')}
                    className="block w-full rounded px-3 py-2 text-left text-xs font-medium text-[var(--ink-espresso)] hover:bg-[var(--bg-ivory)]"
                  >
                    Experience Centres (28 Studios)
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote('Refer a Friend Program (Earn 3%)')}
                    className="block w-full rounded px-3 py-2 text-left text-xs font-medium text-[var(--ink-espresso)] hover:bg-[var(--bg-ivory)]"
                  >
                    Refer a Friend (Earn 3%)
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenQuote('Franchise / Channel Partner Inquiry')}
                    className="block w-full rounded px-3 py-2 text-left text-xs font-medium text-[var(--ink-espresso)] hover:bg-[var(--bg-ivory)]"
                  >
                    Become a Partner
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* Right Advanced Studio Shortcut */}
          <button
            type="button"
            onClick={() => {
              if (currentRoute !== 'home') {
                navTo('home');
                setTimeout(() => document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' }), 120);
              } else {
                document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-terracotta)] hover:text-[var(--ink-espresso)]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>3D Material & Floorplan Studio</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCities();
              }}
              className="flex items-center justify-between rounded-md bg-[var(--bg-ivory)] px-3 py-2.5 text-xs font-semibold"
            >
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--accent-terracotta)]" />
                City: {selectedCity}
              </span>
              <span className="text-[var(--ink-stone)]">136 cities</span>
            </button>
            {(
              [
                { label: 'Home', route: 'home' },
                { label: 'Offerings & Kitchen/Wardrobe Guides', route: 'offerings' },
                { label: 'Design Ideas Gallery', route: 'design-ideas' },
                { label: 'Guided Price Calculators', route: 'calculators' },
                { label: 'Delivered Portfolio', route: 'portfolio' },
                { label: 'Experience Centres', route: 'experience-centres' },
                { label: 'How It Works & Hire a Designer', route: 'how-it-works' },
                { label: 'Magazine', route: 'magazine' },
              ] as const
            ).map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => navTo(item.route)}
                className="rounded-md px-3 py-2 text-left text-xs font-medium text-[var(--ink-espresso)] hover:bg-[var(--bg-ivory)]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote('Mobile Consultation Request');
              }}
              className="mt-2 w-full rounded-sm bg-[var(--ink-espresso)] py-2.5 text-xs font-semibold text-white"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
