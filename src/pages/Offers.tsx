import { ArrowUpRight, BadgePercent, Info } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { business } from '../data/business';
import { offers } from '../data/content';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { CTABook } from '../components/ui/CTABook';
import { asset } from '../lib/asset';

export function Offers() {
  useSeo(
    'Hotel Offers & Deals — Save Up to 45% | Rio Hotel & Casino',
    'Current hotel offers at Rio Hotel & Casino: the New Year Sale (up to 45% off), New Year’s Eve Package, Skip The Strip (35% off), The Perfect Blend and Breakfast On Us — booked on the official site.',
    '/offers',
  );

  return (
    <>
      <PageHero
        eyebrow="Offers"
        title="Just right off the Strip. Right on value."
        lede="Explore Rio’s hotel deals, designed with value in mind — save up to 45% on huge classic rooms and newly remodeled suites. Parking is always free."
        image={asset('images/skyline-rio-led.jpg')}
        imageAlt="Rio’s illuminated towers on the Las Vegas skyline at dusk"
      >
        <a
          href={business.links.offers}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
        >
          All official offers
        </a>
      </PageHero>

      {/* ------------------------------------------------------------- grid */}
      <section className="shell py-16 md:py-24">
        <SectionHeading
          index="01"
          eyebrow="Current deals"
          title="Published offers."
          intro="These offers are published on riolasvegas.com and linked straight to the resort’s own booking pages. Availability and terms are set by the property."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {offers.map((offer, i) => (
            <Reveal key={offer.id} delay={Math.min(i * 0.08, 0.3)}>
              <a
                href={offer.detailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-coal transition-colors duration-300 hover:border-gold/40"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={offer.image}
                    alt=""
                    aria-hidden="true"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-noir">
                    <BadgePercent className="h-3 w-3" aria-hidden="true" />
                    Official offer
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-cream">{offer.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{offer.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                    {offer.ctaLabel}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- resort fee */}
      <section className="border-y border-cream/10 bg-ink py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              index="02"
              eyebrow="Always included"
              title="The nightly resort fee."
              intro={`${business.resortFee.amount} — unless otherwise noted in a promotional offer.`}
            />
            <Reveal delay={0.1}>
              <p className="mt-6 flex items-start gap-2.5 text-sm text-mist">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                Source: {business.resortFee.source}. Offers, rates and fees change frequently —
                confirm everything at booking time on the official site.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {business.resortFee.includes.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-cream/10 bg-coal px-5 py-4 text-sm text-cream/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------- disclaimer */}
      <section className="shell py-16 md:py-20">
        <Reveal>
          <div className="rounded-2xl border border-cream/10 bg-coal p-7 md:p-9">
            <h2 className="font-display text-xl font-semibold text-cream">
              About these offers
            </h2>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-mist">
              Offer names, descriptions and discount levels were transcribed from riolasvegas.com on{' '}
              {business.provenance.researchedOn}. This concept site never processes bookings — every
              offer button opens the resort’s official page. Pricing, availability, blackout dates and
              eligibility are determined solely by Rio Hotel &amp; Casino.
            </p>
          </div>
        </Reveal>
      </section>

      <CTABook />
    </>
  );
}
