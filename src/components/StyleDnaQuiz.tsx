import { useState } from 'react';
import { Sparkles, RotateCcw, Check } from 'lucide-react';

interface StyleProfile {
  id: string;
  name: string;
  tagline: string;
  description: string;
  swatches: { name: string; hex: string }[];
  recommendedTier: string;
  sampleBudget: string;
  image: string;
}

const STYLE_RESULTS: Record<string, StyleProfile> = {
  warm_minimal: {
    id: 'warm_minimal',
    name: 'Warm Architectural Minimalist',
    tagline: 'Calm travertine surfaces, fluted walnut & zero visual clutter',
    description:
      'Built around tactile natural materials, concealed storage handles, and soft 3000K perimeter grazing light that makes everyday rooms feel serene.',
    swatches: [
      { name: 'Limestone Ivory', hex: '#EFEAE1' },
      { name: 'Fluted Walnut', hex: '#6B4C3B' },
      { name: 'Honed Travertine', hex: '#CFC5B4' },
      { name: 'Brushed Brass', hex: '#C2A068' },
    ],
    recommendedTier: 'Signature / Select Luxe',
    sampleBudget: '₹11.5L – ₹18.5L (3 BHK)',
    image: '/images/hero-living.jpg',
  },
  contemporary_luxe: {
    id: 'contemporary_luxe',
    name: 'Contemporary Stone & Glass Luxe',
    tagline: 'Waterfall quartz islands, smoked bronze glass & gallery lighting',
    description:
      'Balances bold monolithic stone surfaces with tinted aluminum-framed glass wardrobes and high-contrast matte taupe lacquers.',
    swatches: [
      { name: 'Cashmere Taupe', hex: '#9B8F82' },
      { name: 'Calacatta Quartz', hex: '#F3F0EA' },
      { name: 'Smoked Bronze', hex: '#3D3530' },
      { name: 'Obsidian Matte', hex: '#1F1B18' },
    ],
    recommendedTier: 'Select Luxe',
    sampleBudget: '₹16.5L – ₹28L (3–4 BHK)',
    image: '/images/kitchen-studio.jpg',
  },
  japandi_calm: {
    id: 'japandi_calm',
    name: 'Japandi Craft & Botanical Calm',
    tagline: 'White oak joinery, limewash walls & breathable open layouts',
    description:
      'Pairs Scandinavian light-filled geometry with Japanese craftsmanship — ideal for apartments seeking effortless calm and smart space efficiency.',
    swatches: [
      { name: 'Mineral Limewash', hex: '#E5DFD5' },
      { name: 'Natural White Oak', hex: '#B99976' },
      { name: 'Botanical Sage', hex: '#6C7D6B' },
      { name: 'Warm Linen', hex: '#D8CFC2' },
    ],
    recommendedTier: 'Essential / Signature',
    sampleBudget: '₹7.5L – ₹13.5L (2–3 BHK)',
    image: '/images/bedroom-wardrobe.jpg',
  },
};

const QUIZ_QUESTIONS = [
  {
    id: 'atmosphere',
    prompt: '1. Which daily atmosphere feels most like home?',
    options: [
      { label: 'Quiet, sunlit & clutter-free with warm wood', key: 'warm_minimal' },
      { label: 'Crisp hotel-grade luxury with stone & glass', key: 'contemporary_luxe' },
      { label: 'Airy, earthy & relaxed with botanical greens', key: 'japandi_calm' },
    ],
  },
  {
    id: 'kitchen',
    prompt: '2. How do you primarily use your kitchen & living zone?',
    options: [
      { label: 'Open entertaining around an island counter', key: 'contemporary_luxe' },
      { label: 'Daily family cooking with hidden pantry storage', key: 'warm_minimal' },
      { label: 'Compact, smartly zoned layout with natural light', key: 'japandi_calm' },
    ],
  },
  {
    id: 'finish',
    prompt: '3. Which tactile material draws your eye first?',
    options: [
      { label: 'Fluted walnut veneer & honed travertine', key: 'warm_minimal' },
      { label: 'Calacatta veined quartz & smoked fluted glass', key: 'contemporary_luxe' },
      { label: 'Matte mineral limewash & white oak slats', key: 'japandi_calm' },
    ],
  },
];

interface StyleDnaQuizProps {
  onApplyRecommendation: (styleTitle: string) => void;
}

export function StyleDnaQuiz({ onApplyRecommendation }: StyleDnaQuizProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const allAnswered = Object.keys(answers).length === QUIZ_QUESTIONS.length;

  const computeWinner = (): StyleProfile => {
    const tally: Record<string, number> = { warm_minimal: 0, contemporary_luxe: 0, japandi_calm: 0 };
    Object.values(answers).forEach((val) => {
      const styleKey = val.split('::')[0];
      if (styleKey in tally) {
        tally[styleKey] += 1;
      }
    });
    const bestKey = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0];
    return STYLE_RESULTS[bestKey] ?? STYLE_RESULTS.warm_minimal;
  };

  const result = computeWinner();

  return (
    <section id="style-quiz" className="border-b border-[var(--border-travertine)] bg-[var(--bg-linen)] py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Quiz Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-travertine)] bg-white px-3 py-1 text-xs font-medium text-[var(--accent-terracotta)]">
              <Sparkles className="h-3.5 w-3.5" />
              Design DNA Advisor
            </div>
            <h2 className="font-display mt-3 text-3xl font-medium text-[var(--ink-espresso)] sm:text-5xl">
              Find your tailored interior palette in 3 clicks
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-stone)]">
              Answer three quick spatial preferences to generate a matched material palette,
              recommended tier, and realistic budget bracket.
            </p>

            <div className="mt-8 space-y-6">
              {QUIZ_QUESTIONS.map((q) => (
                <div key={q.id} className="rounded-lg border border-[var(--border-travertine)] bg-white p-5">
                  <div className="text-sm font-semibold text-[var(--ink-espresso)]">{q.prompt}</div>
                  <div className="mt-3 space-y-2">
                    {q.options.map((opt) => {
                      const val = opt.key + '::' + opt.label;
                      const isSelected = answers[q.id] === val;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setAnswers({ ...answers, [q.id]: val })}
                          className={`flex w-full items-center justify-between rounded-md border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                            isSelected
                              ? 'border-[var(--accent-crimson)] bg-[#fdf6f5] text-[var(--ink-espresso)]'
                              : 'border-[var(--border-travertine)] bg-[var(--bg-ivory)] text-[var(--ink-stone)] hover:border-[var(--ink-stone)]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {isSelected && (
                            <Check className="h-4 w-4 shrink-0 text-[var(--accent-crimson)]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Result Board */}
          <div className="lg:col-span-6">
            <div className="sticky top-24 overflow-hidden rounded-xl border border-[var(--border-travertine)] bg-white shadow-sm">
              <div className="relative aspect-[16/9] overflow-hidden bg-[var(--surface-dark)]">
                <img
                  src={result.image}
                  alt={result.name}
                  className="h-full w-full object-cover transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#301019]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <div className="text-xs font-semibold text-[var(--gold)]">
                      {allAnswered ? 'Your Matched Style DNA' : 'Live Preview — Answer all 3 to lock'}
                    </div>
                    <h3 className="font-display text-2xl font-semibold sm:text-3xl">{result.name}</h3>
                  </div>
                  {allAnswered && (
                    <button
                      type="button"
                      onClick={() => setAnswers({})}
                      className="flex items-center gap-1 rounded bg-white/15 px-2.5 py-1 text-xs text-white backdrop-blur-sm hover:bg-white/25"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="p-6">
                <p className="text-sm font-medium text-[var(--ink-espresso)]">{result.tagline}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-stone)]">
                  {result.description}
                </p>

                {/* Color & Material Swatches */}
                <div className="mt-6">
                  <div className="text-xs font-semibold text-[var(--ink-espresso)]">
                    Signature Material Swatches
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {result.swatches.map((s) => (
                      <div key={s.name} className="rounded-md border border-[var(--border-travertine)] p-2">
                        <div
                          className="h-10 w-full rounded-sm border border-black/10"
                          style={{ backgroundColor: s.hex }}
                        />
                        <div className="mt-1.5 text-[11px] font-medium text-[var(--ink-espresso)]">
                          {s.name}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-travertine)] pt-5">
                  <div>
                    <div className="text-xs text-[var(--ink-stone)]">
                      Recommended: <span className="font-semibold text-[var(--ink-espresso)]">{result.recommendedTier}</span>
                    </div>
                    <div className="text-sm font-semibold text-[var(--accent-terracotta)] tabular-nums">
                      {result.sampleBudget}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onApplyRecommendation(`Style DNA Match: ${result.name} (${result.recommendedTier})`)}
                    className="rounded-md bg-[var(--accent-crimson)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-crimson-hover)]"
                  >
                    Book Designer With This Palette
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
