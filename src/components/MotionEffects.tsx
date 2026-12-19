import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EASE_CALVERA = [0.22, 1, 0.36, 1] as const;

/* ---------------- 1. Calvera-Style Wine & Gold Architectural Preloader ---------------- */
export function ArchitecturalPreloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('livora_intro_seen');
  });

  useEffect(() => {
    if (prefersReduced || !visible) {
      setVisible(false);
      return;
    }
    sessionStorage.setItem('livora_intro_seen', '1');
    const timer = setTimeout(() => setVisible(false), 1250);
    return () => clearTimeout(timer);
  }, [prefersReduced, visible]);

  if (!visible) return null;

  const letters = ['L', 'I', 'V', 'O', 'R', 'A'];

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ delay: 0.85, duration: 0.72, ease: EASE_CALVERA }}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2500] grid place-items-center text-[var(--ivory)]"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, rgba(72,21,34,0.92), transparent 62%), #301019',
      }}
    >
      <div className="flex flex-col items-center gap-4 px-6">
        <div className="flex overflow-hidden font-display text-5xl font-normal tracking-[0.2em] sm:text-7xl">
          {letters.map((char, i) => (
            <motion.span
              key={char + i}
              initial={{ y: '115%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ delay: 0.06 * i, duration: 0.55, ease: EASE_CALVERA }}
              className={char === 'O' ? 'text-[var(--gold)]' : 'text-[var(--ivory)]'}
            >
              {char}
            </motion.span>
          ))}
        </div>
        <div className="h-[1px] w-56 overflow-hidden bg-white/15">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, ease: EASE_CALVERA }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full bg-[var(--gold)]"
          />
        </div>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="text-[10px] font-semibold tracking-[0.3em] text-[var(--gold)] uppercase"
        >
          Architecture &amp; Interiors
        </motion.span>
      </div>
    </motion.div>
  );
}

/* ---------------- 2. Scroll Progress Gold Hairline ---------------- */
export function ScrollProgressHairline() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = barRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
        className="h-full w-full bg-gradient-to-r from-[var(--gold-deep)] via-[var(--gold)] to-[var(--gold-soft)]"
      />
    </div>
  );
}

/* ---------------- 3. Desktop Fine-Pointer Editorial Cursor Ring ---------------- */
export function EditorialCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
        dotRef.current.style.opacity = '1';
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('button, a, [role="button"], select');
      const customLabel = target?.closest('[data-cursor]')?.getAttribute('data-cursor') || '';

      if (ringRef.current && labelRef.current) {
        if (customLabel) {
          ringRef.current.dataset.state = 'label';
          labelRef.current.textContent = customLabel;
        } else if (interactive) {
          ringRef.current.dataset.state = 'active';
          labelRef.current.textContent = '';
        } else {
          ringRef.current.dataset.state = 'idle';
          labelRef.current.textContent = '';
        }
      }
    };

    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        const state = ringRef.current.dataset.state || 'idle';
        const size = state === 'label' ? 74 : state === 'active' ? 50 : 34;
        ringRef.current.style.width = `${size}px`;
        ringRef.current.style.height = `${size}px`;
        ringRef.current.style.transform = `translate3d(${ringX - size / 2}px, ${ringY - size / 2}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2200] hidden lg:block">
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[var(--gold)] transition-opacity duration-300"
      />
      <div
        ref={ringRef}
        data-state="idle"
        style={{ opacity: 0 }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border border-[var(--gold)]/75 transition-[width,height,background-color,border-color,opacity] duration-300 data-[state=active]:border-[var(--gold)] data-[state=active]:bg-[var(--gold)]/15 data-[state=label]:border-[var(--gold)] data-[state=label]:bg-[var(--burgundy)]/90"
      >
        <span
          ref={labelRef}
          className="text-[9px] font-bold tracking-[0.18em] text-[var(--ivory)] uppercase"
        />
      </div>
    </div>
  );
}

/* ---------------- 4. Reusable Motion Reveal & Image Veil ---------------- */
export function RevealBlock({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: EASE_CALVERA }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageVeil({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0.4, clipPath: 'inset(10% 0% 0% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, delay, ease: EASE_CALVERA }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
