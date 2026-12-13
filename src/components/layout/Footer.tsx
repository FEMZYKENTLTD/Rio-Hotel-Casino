import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Phone } from 'lucide-react';
import { business } from '../../data/business';

const exploreLinks = [
  { to: '/suites', label: 'Suites & Villas' },
  { to: '/casino', label: 'Casino' },
  { to: '/dining', label: 'Dining' },
  { to: '/entertainment', label: 'Entertainment' },
  { to: '/recreation', label: 'Pool & Recreation' },
  { to: '/offers', label: 'Offers' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const officialLinks = [
  { href: business.links.website, label: 'riolasvegas.com' },
  { href: business.links.listing, label: 'Google Maps listing' },
  { href: business.links.faq, label: 'Official FAQ' },
  { href: business.links.rioRewards, label: 'Rio Rewards' },
  { href: business.links.events, label: 'Live events' },
  { href: business.links.responsibleGaming, label: 'Responsible gaming' },
];

export function Footer() {
  return (
    <footer className="relative border-t border-cream/10 bg-ink">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-display text-4xl font-black tracking-tight text-cream">RIO</span>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.4em] text-gold">
              Hotel &amp; Casino
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
              {business.tagline}
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-mist">
              <a
                href={business.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-gold"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {business.address.formatted}
              </a>
              <a
                href={`tel:${business.phones[0]?.tel ?? ''}`}
                className="flex items-center gap-2.5 transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {business.phones[0]?.label}: {business.phones[0]?.number}
              </a>
            </div>
          </motion.div>

          <nav aria-label="Footer explore">
            <h3 className="eyebrow text-gold">Explore</h3>
            <ul className="mt-5 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-mist transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow text-gold">Stay</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-mist">
              <li>Check-in: {business.listing.checkIn}</li>
              <li>Check-out: {business.listing.checkOut}</li>
              <li>{business.listing.starClass}</li>
              <li>
                <span className="text-gold">★</span> {business.listing.rating} ·{' '}
                {business.listing.reviewCount.toLocaleString()} Google reviews
              </li>
              <li>Free parking · Free Wi-Fi</li>
              <li>LGBTQ+ friendly</li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow text-gold">Official resources</h3>
            <ul className="mt-5 space-y-2.5">
              {officialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-mist transition-colors hover:text-gold"
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 rounded-2xl border border-gold/25 bg-gold/[0.04] p-6 md:p-8">
          <h3 className="eyebrow text-gold">Project disclaimer</h3>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-mist">
            This website is a proposed commercial concept by <strong className="text-cream">KERIFEM DIGITAL VENTURES</strong>.
            It has not been commissioned, endorsed or approved by Rio Hotel &amp; Casino, its owners or
            operators. All business facts — name, address, phone numbers, hours, ratings, amenities,
            offers and policies — are sourced from the property’s{' '}
            <a
              href={business.links.listing}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline-offset-2 hover:underline"
            >
              Google Maps listing
            </a>{' '}
            and{' '}
            <a
              href={business.links.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline-offset-2 hover:underline"
            >
              riolasvegas.com
            </a>
            . Photography is drawn from the property’s public web presence for concept purposes only.
            Bookings, tickets and rewards are handled exclusively on the official channels linked
            throughout this site.
          </p>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="shell flex flex-col items-center justify-between gap-3 py-6 text-xs text-mist/70 md:flex-row">
          <p>© 2026 KERIFEM DIGITAL VENTURES. Proposed concept — not affiliated with the property.</p>
          <p>Business data verified {business.provenance.researchedOn}</p>
        </div>
      </div>
    </footer>
  );
}
