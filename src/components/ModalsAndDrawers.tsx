import { useState, FormEvent } from 'react';
import { X, Search, MapPin, Trash2, CheckCircle2, Sparkles } from 'lucide-react';
import { CITIES, Region } from '../data/cities';
import { DesignIdea } from '../data/catalog';
import { SavedEstimateItem } from './PriceEstimator';
import { formatINRFull } from '../data/estimator';
import { BRAND } from '../data/brand';

/* ---------------- Cities Explorer Modal ---------------- */
interface CitiesModalProps {
  open: boolean;
  selectedCity: string;
  onSelectCity: (city: string) => void;
  onClose: () => void;
}

export function CitiesModal({ open, selectedCity, onSelectCity, onClose }: CitiesModalProps) {
  const [region, setRegion] = useState<'All' | Region>('All');
  const [query, setQuery] = useState('');
  const [letter, setLetter] = useState<string>('All');

  if (!open) return null;

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const filtered = CITIES.filter((c) => {
    if (region !== 'All' && c.region !== region) return false;
    if (letter !== 'All' && !c.name.toUpperCase().startsWith(letter)) return false;
    if (query.trim() && !c.name.toLowerCase().includes(query.trim().toLowerCase())) return false;
    return true;
  });

  const counts = {
    All: CITIES.length,
    North: CITIES.filter((c) => c.region === 'North').length,
    East: CITIES.filter((c) => c.region === 'East').length,
    West: CITIES.filter((c) => c.region === 'West').length,
    South: CITIES.filter((c) => c.region === 'South').length,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="overscroll-contain flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-[var(--bg-ivory)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border-travertine)] bg-white px-6 py-4">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[var(--ink-espresso)]">
              Select Your City ({CITIES.length} Serviceable Locations)
            </h3>
            <p className="text-xs text-[var(--ink-stone)]">
              Pricing, Experience Centres, and architect availability adapt to your city.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close city selector"
            className="rounded-md p-1.5 text-[var(--ink-stone)] hover:bg-[var(--bg-linen)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 border-b border-[var(--border-travertine)] bg-white px-6 py-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-stone)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any city (e.g., Bengaluru, Mumbai, Jaipur, Kochi)..."
              className="w-full rounded-md border border-[var(--border-travertine)] bg-[var(--bg-ivory)] py-2.5 pl-9 pr-4 text-sm text-[var(--ink-espresso)] focus:border-[var(--ink-espresso)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', 'North', 'East', 'West', 'South'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  region === r
                    ? 'bg-[var(--ink-espresso)] text-white'
                    : 'border border-[var(--border-travertine)] bg-[var(--bg-ivory)] text-[var(--ink-stone)]'
                }`}
              >
                {r} ({counts[r]})
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setLetter('All')}
              className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                letter === 'All' ? 'bg-[var(--accent-crimson)] text-white' : 'text-[var(--ink-stone)] hover:bg-[var(--bg-linen)]'
              }`}
            >
              All
            </button>
            {letters.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLetter(l)}
                className={`rounded px-1.5 py-0.5 text-[11px] font-semibold ${
                  letter === l ? 'bg-[var(--accent-crimson)] text-white' : 'text-[var(--ink-stone)] hover:bg-[var(--bg-linen)]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 overflow-y-auto p-6 sm:grid-cols-3 md:grid-cols-4">
          {filtered.map((city) => {
            const active = city.name === selectedCity;
            return (
              <button
                key={`${city.region}-${city.name}`}
                type="button"
                onClick={() => {
                  onSelectCity(city.name);
                  onClose();
                }}
                className={`flex items-center justify-between rounded-md border px-3 py-2.5 text-left text-xs transition ${
                  active
                    ? 'border-[var(--accent-crimson)] bg-[#fdf6f5] font-bold text-[var(--ink-espresso)]'
                    : 'border-[var(--border-travertine)] bg-white text-[var(--ink-espresso)] hover:border-[var(--ink-stone)]'
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <MapPin className="h-3 w-3 shrink-0 text-[var(--accent-terracotta)]" />
                  <span className="truncate">{city.name}</span>
                </span>
                {city.experienceCentres && (
                  <span className="ml-1 shrink-0 rounded bg-[var(--bg-linen)] px-1.5 py-0.5 text-[10px] text-[var(--ink-stone)]">
                    {city.experienceCentres}
                  </span>
                )}
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full py-10 text-center text-sm text-[var(--ink-stone)]">
              No cities match your filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Saved Design Board Drawer ---------------- */
interface DesignBoardDrawerProps {
  open: boolean;
  savedIdeas: DesignIdea[];
  savedEstimates: SavedEstimateItem[];
  onClose: () => void;
  onRemoveIdea: (id: string) => void;
  onRemoveEstimate: (id: string) => void;
  onBookBoard: () => void;
}

export function DesignBoardDrawer({
  open,
  savedIdeas,
  savedEstimates,
  onClose,
  onRemoveIdea,
  onRemoveEstimate,
  onBookBoard,
}: DesignBoardDrawerProps) {
  if (!open) return null;

  const totalItems = savedIdeas.length + savedEstimates.length;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm">
      <div className="overscroll-contain flex h-full w-full max-w-md flex-col bg-[var(--bg-ivory)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border-travertine)] bg-white px-6 py-4">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[var(--ink-espresso)]">
              My Design Board
            </h3>
            <p className="text-xs text-[var(--ink-stone)]">
              {totalItems} saved item{totalItems === 1 ? '' : 's'} ready to share with your architect
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close design board"
            className="rounded-md p-1.5 text-[var(--ink-stone)] hover:bg-[var(--bg-linen)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {totalItems === 0 ? (
            <div className="rounded-lg border border-dashed border-[var(--border-travertine)] bg-white p-8 text-center">
              <Sparkles className="mx-auto h-7 w-7 text-[var(--accent-terracotta)]" />
              <div className="mt-3 text-sm font-semibold text-[var(--ink-espresso)]">
                Your Design Board is empty
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-stone)]">
                Save rooms from the Inspiration Gallery or save an itemized BOQ from the Price
                Estimator to compare options here.
              </p>
            </div>
          ) : (
            <>
              {savedEstimates.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold tracking-wider text-[var(--ink-stone)] uppercase">
                    Saved BOQ Estimates ({savedEstimates.length})
                  </h4>
                  <div className="mt-3 space-y-2.5">
                    {savedEstimates.map((est) => (
                      <div
                        key={est.id}
                        className="flex items-start justify-between gap-3 rounded-lg border border-[var(--border-travertine)] bg-white p-3.5"
                      >
                        <div>
                          <div className="text-sm font-bold text-[var(--ink-espresso)]">{est.title}</div>
                          <div className="mt-0.5 text-xs text-[var(--ink-stone)]">{est.summary}</div>
                          <div className="mt-1.5 text-sm font-semibold text-[var(--accent-crimson)] tabular-nums">
                            {formatINRFull(est.total)} · {est.timelineDays} days
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveEstimate(est.id)}
                          aria-label="Remove saved estimate"
                          className="rounded p-1 text-[var(--ink-stone)] hover:bg-[var(--bg-linen)] hover:text-[var(--accent-crimson)]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {savedIdeas.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold tracking-wider text-[var(--ink-stone)] uppercase">
                    Shortlisted Room Designs ({savedIdeas.length})
                  </h4>
                  <div className="mt-3 space-y-2.5">
                    {savedIdeas.map((idea) => (
                      <div
                        key={idea.id}
                        className="flex items-center gap-3 rounded-lg border border-[var(--border-travertine)] bg-white p-2.5"
                      >
                        <img
                          src={idea.image}
                          alt={idea.title}
                          className="h-16 w-20 shrink-0 rounded object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-bold text-[var(--ink-espresso)]">
                            {idea.title}
                          </div>
                          <div className="text-[11px] text-[var(--ink-stone)]">
                            {idea.room} · {idea.estimatedCost}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveIdea(idea.id)}
                          aria-label="Remove saved design"
                          className="rounded p-1.5 text-[var(--ink-stone)] hover:bg-[var(--bg-linen)] hover:text-[var(--accent-crimson)]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="border-t border-[var(--border-travertine)] bg-white p-5">
          <button
            type="button"
            onClick={onBookBoard}
            className="w-full rounded-md bg-[var(--accent-crimson)] py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
          >
            {totalItems > 0
              ? `Book Free Consultation With ${totalItems} Item${totalItems > 1 ? 's' : ''}`
              : 'Book Free 3D Design Consultation'}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Consultation Booking Modal ---------------- */
interface QuoteModalProps {
  open: boolean;
  selectedCity: string;
  contextNote: string;
  onClose: () => void;
}

export function QuoteModal({ open, selectedCity, contextNote, onClose }: QuoteModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyName, setPropertyName] = useState('');
  const [possession, setPossession] = useState('Ready for possession');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setPropertyName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="overscroll-contain w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-[var(--bg-ivory)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border-travertine)] bg-white px-6 py-4">
          <div>
            <h3 className="font-display text-2xl font-semibold text-[var(--ink-espresso)]">
              Meet a {BRAND.name} Architect
            </h3>
            <p className="text-xs text-[var(--ink-stone)]">
              Free 3D floorplan concept & itemized quote · {selectedCity}
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close booking dialog"
            className="rounded-md p-1.5 text-[var(--ink-stone)] hover:bg-[var(--bg-linen)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--accent-sage)]" />
            <h4 className="font-display mt-4 text-2xl font-semibold text-[var(--ink-espresso)]">
              Consultation Request Confirmed
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-stone)]">
              Thank you, <span className="font-semibold text-[var(--ink-espresso)]">{name}</span>. A
              senior residential architect in <span className="font-semibold">{selectedCity}</span>{' '}
              will contact <span className="tabular-nums">{phone}</span> within 2 business hours with
              your customized floorplan & BOQ brief.
            </p>
            {contextNote && (
              <div className="mt-4 rounded-md border border-[var(--border-travertine)] bg-white p-3 text-left text-xs text-[var(--ink-stone)]">
                <span className="font-semibold text-[var(--ink-espresso)]">Attached Brief: </span>
                {contextNote}
              </div>
            )}
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full rounded-md bg-[var(--ink-espresso)] py-3 text-sm font-semibold text-white"
            >
              Return to Studio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            {contextNote && (
              <div className="rounded-md border border-[var(--border-travertine)] bg-white px-3.5 py-2.5 text-xs text-[var(--ink-stone)]">
                <span className="font-semibold text-[var(--accent-terracotta)]">Selected Context: </span>
                {contextNote}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[var(--ink-espresso)]">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ananya Sharma"
                className="mt-1.5 w-full rounded-md border border-[var(--border-travertine)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink-espresso)] focus:border-[var(--ink-espresso)] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[var(--ink-espresso)]">
                  Mobile / WhatsApp *
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1.5 w-full rounded-md border border-[var(--border-travertine)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink-espresso)] focus:border-[var(--ink-espresso)] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--ink-espresso)]">
                  Property Status
                </label>
                <select
                  value={possession}
                  onChange={(e) => setPossession(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[var(--border-travertine)] bg-white px-3 py-2.5 text-sm text-[var(--ink-espresso)] focus:border-[var(--ink-espresso)] focus:outline-none"
                >
                  <option>Ready for possession</option>
                  <option>Possession in 1–3 months</option>
                  <option>Possession in 3–6 months</option>
                  <option>Existing home renovation</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--ink-espresso)]">
                Apartment / Locality in {selectedCity}
              </label>
              <input
                type="text"
                value={propertyName}
                onChange={(e) => setPropertyName(e.target.value)}
                placeholder="e.g., Prestige Lakeside Habitat, Whitefield"
                className="mt-1.5 w-full rounded-md border border-[var(--border-travertine)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink-espresso)] focus:border-[var(--ink-espresso)] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-md bg-[var(--accent-crimson)] py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
            >
              Book Free Design Consultation
            </button>
            <p className="text-center text-[11px] text-[var(--ink-stone)]">
              Includes complimentary 3D layout discussion & locked BOQ estimate.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
