interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
}

/** Infinite horizontal ribbon of verified highlights. */
export function Marquee({ items, reverse = false, className = '' }: MarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div
      className={`relative overflow-hidden border-y border-cream/10 bg-ink py-4 ${className}`}
      aria-label={items.join(' · ')}
    >
      <div
        className={`flex w-max gap-10 whitespace-nowrap ${
          reverse ? 'animate-marquee-slow' : 'animate-marquee'
        }`}
        aria-hidden="true"
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 font-display text-lg font-semibold text-cream/85 md:text-xl"
          >
            {item}
            <span className="text-gold">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
