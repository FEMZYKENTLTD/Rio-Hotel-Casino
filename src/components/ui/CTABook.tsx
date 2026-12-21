import { Phone, CalendarCheck } from 'lucide-react';
import { business } from '../../data/business';
import { asset } from '../../lib/asset';

interface CTABookProps {
  title?: string;
  text?: string;
  image?: string;
}

/** Closing call-to-action band pointing at the official booking engine. */
export function CTABook({
  title = 'Your Vegas moment starts here.',
  text = 'Check live availability directly with the resort — free parking, remodeled suites and rates up to 45% off when offers apply.',
  image = asset('images/skyline-rio.jpg'),
}: CTABookProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={image}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-noir/80" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-noir via-noir/70 to-transparent"
        aria-hidden="true"
      />

      <div className="shell py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold">Book direct</p>
          <h2 className="display-lg mt-4 text-cream">{title}</h2>
          <p className="mt-5 text-base leading-relaxed text-cream/80 md:text-lg">{text}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={business.links.book}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-noir transition-all duration-300 hover:bg-gold-deep hover:text-cream"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Check availability
            </a>
            <a
              href={`tel:${business.phones[0]?.tel ?? ''}`}
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-cream transition-all duration-300 hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {business.phones[0]?.number}
            </a>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-mist">
            Opens the official Rio Las Vegas reservation engine · Check-in {business.listing.checkIn} ·
            Check-out {business.listing.checkOut}
          </p>
        </div>
      </div>
    </section>
  );
}
