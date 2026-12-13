import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  sub?: string;
}

function formatValue(n: number): string {
  if (n >= 1000) return Math.round(n).toLocaleString('en-US');
  return Math.round(n).toString();
}

/** Animated numeric stat, triggered when scrolled into view. */
export function StatCounter({ value, suffix = '', label, sub }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div ref={ref} className="border-t border-cream/15 pt-5">
      <p className="font-display text-4xl font-black leading-none text-gold md:text-5xl">
        {formatValue(display)}
        <span className="text-cream">{suffix}</span>
      </p>
      <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-cream">{label}</p>
      {sub && <p className="mt-1 text-sm text-mist">{sub}</p>}
    </div>
  );
}
