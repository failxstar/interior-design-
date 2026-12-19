import { useState, FormEvent } from 'react';
import { MessageSquare, X, Send, Sparkles, Calculator, Compass } from 'lucide-react';
import { BRAND } from '../data/brand';
import { CalculatorMode } from '../data/estimator';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  actionLabel?: string;
  actionType?: 'calc-home' | 'calc-kitchen' | 'studio' | 'quote';
}

interface AiConciergeWidgetProps {
  selectedCity: string;
  onJumpCalculator: (mode: CalculatorMode) => void;
  onOpenQuote: (context?: string) => void;
}

const QUICK_PROMPTS = [
  'What is the cost for a 3 BHK home?',
  'How does AquaBloc waterproofing work?',
  'Can I finish within 45 days?',
  'Compare Select Luxe vs Essential',
];

function getBotReply(query: string, city: string): Omit<ChatMessage, 'id' | 'sender'> {
  const q = query.toLowerCase();
  if (q.includes('kitchen') || q.includes('aquabloc') || q.includes('water')) {
    return {
      text: `Our modular kitchens use 18mm BWR marine ply & HDHMR sealed on all four edges with German PUR AquaBloc™ adhesive (72-hr zero-swell tested). Typical turnkey kitchens in ${city} range from ₹1.65L to ₹5.80L.`,
      actionLabel: 'Open Kitchen Calculator',
      actionType: 'calc-kitchen',
    };
  }
  if (q.includes('3 bhk') || q.includes('2 bhk') || q.includes('cost') || q.includes('price')) {
    return {
      text: `In ${city}, Essential 2 BHK homes start around ₹5.6L and Signature 3 BHK turnkey interiors typically fall between ₹10.5L and ₹16.5L including kitchen, wardrobes, ceiling, and lighting. Want an itemized BOQ?`,
      actionLabel: 'Launch Home BOQ Estimator',
      actionType: 'calc-home',
    };
  }
  if (q.includes('45') || q.includes('time') || q.includes('days')) {
    return {
      text: `Modular-only scopes complete in 30–35 days, and full home interiors carry a 45-day installation guarantee after 3D design sign-off (146-point QC checked before handover).`,
      actionLabel: 'Book Free 3D Session',
      actionType: 'quote',
    };
  }
  if (q.includes('luxe') || q.includes('select') || q.includes('essential') || q.includes('material')) {
    return {
      text: `Essential (Vesta) uses calibrated HDHMR + AntiBubble matte laminates with a 10-year warranty, while Select Luxe pairs birch ply, fluted walnut veneers, PU lacquer, and Blum Legrabox motion with a Lifetime* warranty.`,
      actionLabel: 'Try Live Material Studio',
      actionType: 'studio',
    };
  }
  return {
    text: `I can help estimate your home in ${city}, compare materials like DuraBuild™ vs site carpentry, or schedule a complimentary Experience Centre tour with an architect.`,
    actionLabel: 'Meet a Designer in ' + city,
    actionType: 'quote',
  };
}

export function AiConciergeWidget({
  selectedCity,
  onJumpCalculator,
  onOpenQuote,
}: AiConciergeWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hello! I'm your ${BRAND.name} Interior Concierge for ${selectedCity}. Ask me about turnkey pricing, AquaBloc™ kitchen specs, or 45-day timelines.`,
    },
  ]);

  const sendPrompt = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: text.trim() };
    const replyData = getBotReply(text, selectedCity);
    const botMsg: ChatMessage = { id: `b-${Date.now() + 1}`, sender: 'assistant', ...replyData };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendPrompt(input);
  };

  const handleAction = (type?: ChatMessage['actionType']) => {
    setOpen(false);
    if (type === 'calc-home') {
      onJumpCalculator('home');
      document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
    } else if (type === 'calc-kitchen') {
      onJumpCalculator('kitchen');
      document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
    } else if (type === 'studio') {
      document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      onOpenQuote('AI Interior Concierge Inquiry');
    }
  };

  return (
    <div className="fixed bottom-16 right-3 z-40 md:bottom-5 md:right-5">
      {open ? (
        <div className="flex h-[480px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[var(--gold)]/35 bg-[var(--ivory)] shadow-[var(--shadow-deep)]">
          {/* Header */}
          <div className="flex items-center justify-between bg-[var(--wine)] px-4 py-3.5 text-[var(--ivory)]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--gold)] text-[var(--wine)]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <div className="text-sm font-semibold">{BRAND.name} Design Concierge</div>
                <div className="text-[11px] text-[var(--gold)]">Instant specs & BOQ guidance</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize assistant"
              className="rounded p-1 text-white/75 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[var(--ink-espresso)] text-white'
                      : 'border border-[var(--border-subtle)] bg-white text-[var(--ink-espresso)]'
                  }`}
                >
                  {m.text}
                </div>
                {m.actionLabel && (
                  <button
                    type="button"
                    onClick={() => handleAction(m.actionType)}
                    className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-crimson)] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[var(--accent-crimson-hover)]"
                  >
                    {m.actionType?.startsWith('calc') ? (
                      <Calculator className="h-3 w-3" />
                    ) : (
                      <Compass className="h-3 w-3" />
                    )}
                    {m.actionLabel}
                  </button>
                )}
              </div>
            ))}

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  onClick={() => sendPrompt(qp)}
                  className="rounded-full border border-[var(--border-travertine)] bg-white px-2.5 py-1 text-[11px] font-medium text-[var(--ink-espresso)] hover:border-[var(--accent-crimson)]"
                >
                  {qp}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about cost, materials, timelines..."
              className="flex-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-ivory)] px-3 py-2 text-xs text-[var(--ink-espresso)] focus:border-[var(--ink-espresso)] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--accent-crimson)] text-white hover:bg-[var(--accent-crimson-hover)]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ask Interior Concierge"
          className="flex items-center gap-2 rounded-full border border-[var(--gold)]/45 bg-[var(--wine)] p-2 text-xs font-semibold text-[var(--ivory)] shadow-[var(--shadow-deep)] transition hover:border-[var(--gold)] hover:bg-[var(--burgundy)] sm:px-4 sm:py-2"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--gold)] text-[var(--wine)]">
            <MessageSquare className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">Ask Concierge</span>
        </button>
      )}
    </div>
  );
}
