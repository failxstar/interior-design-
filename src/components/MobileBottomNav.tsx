import { Home, Sparkles, Calculator, LayoutGrid, PhoneCall } from 'lucide-react';
import { AppRoute } from '../types/routes';

interface MobileBottomNavProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenStudio: () => void;
  onOpenQuote: (context?: string) => void;
}

export function MobileBottomNav({
  currentRoute,
  onNavigate,
  onOpenStudio,
  onOpenQuote,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--border-travertine)] bg-white/95 px-2 py-1.5 backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-5 items-center gap-1">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center justify-center rounded-md py-1 text-[10px] font-semibold ${
            currentRoute === 'home' ? 'text-[var(--accent-crimson)]' : 'text-[var(--ink-stone)]'
          }`}
        >
          <Home className="mb-0.5 h-4 w-4" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={onOpenStudio}
          className="flex flex-col items-center justify-center rounded-md py-1 text-[10px] font-semibold text-[var(--ink-stone)] hover:text-[var(--ink-espresso)]"
        >
          <Sparkles className="mb-0.5 h-4 w-4" />
          <span>Studio</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('calculators')}
          className={`flex flex-col items-center justify-center rounded-md py-1 text-[10px] font-semibold ${
            currentRoute === 'calculators' ? 'text-[var(--accent-crimson)]' : 'text-[var(--ink-stone)]'
          }`}
        >
          <Calculator className="mb-0.5 h-4 w-4" />
          <span>Calculate</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('design-ideas')}
          className={`flex flex-col items-center justify-center rounded-md py-1 text-[10px] font-semibold ${
            currentRoute === 'design-ideas' ? 'text-[var(--accent-crimson)]' : 'text-[var(--ink-stone)]'
          }`}
        >
          <LayoutGrid className="mb-0.5 h-4 w-4" />
          <span>Ideas</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenQuote('Mobile Bottom Bar CTA')}
          className="flex flex-col items-center justify-center rounded-md bg-[var(--accent-crimson)] py-1.5 text-[10px] font-semibold text-white"
        >
          <PhoneCall className="mb-0.5 h-4 w-4" />
          <span>Book</span>
        </button>
      </div>
    </nav>
  );
}
