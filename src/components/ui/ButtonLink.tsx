import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

type Variant = 'gold' | 'outline' | 'ghost';
type Size = 'md' | 'lg';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

const variants: Record<Variant, string> = {
  gold: 'bg-gold text-noir hover:bg-gold-deep hover:text-cream',
  outline: 'border border-cream/25 text-cream hover:border-gold hover:text-gold bg-transparent',
  ghost: 'text-cream hover:text-gold bg-transparent',
};

const sizes: Record<Size, string> = {
  md: 'px-5 py-2.5 text-[13px]',
  lg: 'px-7 py-3.5 text-sm',
};

export function ButtonLink({
  to,
  children,
  variant = 'gold',
  size = 'md',
  external = false,
  className = '',
  ariaLabel,
}: ButtonLinkProps) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`;

  const inner = (
    <>
      {children}
      {external ? (
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link to={to} className={classes} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
