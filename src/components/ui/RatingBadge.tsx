interface RatingBadgeProps {
  value: number;
  reviews?: number;
  className?: string;
}

/** Compact star rating, e.g. “4.6 ★ (5,028)”. */
export function RatingBadge({ value, reviews, className = '' }: RatingBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-noir/60 px-3 py-1 text-xs font-semibold text-cream backdrop-blur ${className}`}
    >
      <span className="text-gold" aria-hidden="true">
        ★
      </span>
      <span className="sr-only">Rated {value} out of 5</span>
      {value.toFixed(1)}
      {reviews !== undefined && <span className="text-mist">({reviews.toLocaleString()})</span>}
    </span>
  );
}
