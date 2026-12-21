import { ArrowUpRight, Building2, History, Star } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { business } from '../data/business';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { StatCounter } from '../components/ui/StatCounter';
import { CTABook } from '../components/ui/CTABook';
import { asset } from '../lib/asset';

const storyParagraphs = [
  'An icon reborn! Rio Hotel & Casino is a vibrant oasis a mile from the famed Las Vegas Strip on Flamingo Road. Boasting newly renovated 580 square-foot guest rooms, a new 3-acre pool paradise, an energetic 150,000 square-foot casino, and a massive convention and meeting complex, Rio delivers the complete Las Vegas experience to its guests.',
  'In 2023, Rio began a total transformation of the resort, heralding a new era of glamour and excitement. New management embarked on a journey to reimagine this iconic resort while preserving its timeless architecture and honoring its storied legacy.',
  'Over 1,500 suite-sized rooms have been newly remodeled in the Ipanema Tower, the all-new Rio Rewards loyalty program lets players earn rewards up to 8X faster than other Las Vegas casinos, and the resort has officially joined the family of independent hotels as a Destination by Hyatt.',
];

export function About() {
  useSeo(
    'About — Rio Hotel & Casino, Las Vegas',
    'Rio Hotel & Casino: a vibrant casino resort a mile from the Las Vegas Strip at 3700 W Flamingo Rd. 1,500+ remodeled suites, a 3-acre pool, a 150,000 sq ft casino — a total transformation begun in 2023.',
    '/about',
  );

  return (
    <>
      <PageHero
        eyebrow="About"
        title="Dreaming up a new Rio."
        lede={business.listing.description}
        image={asset('images/skyline-rio.jpg')}
        imageAlt="Aerial view of the Rio towers on the Las Vegas skyline"
      />

      {/* ------------------------------------------------------------ story */}
      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <SectionHeading index="01" eyebrow="The story" title="An icon reborn." />
            <Reveal delay={0.1}>
              <a
                href="https://www.riolasvegas.com/about-the-rio/timeline"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
              >
                <History className="h-4 w-4" aria-hidden="true" />
                Renovation timeline on riolasvegas.com
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="space-y-6">
              {storyParagraphs.map((p, i) => (
                <p
                  key={i}
                  className={`leading-relaxed text-mist md:text-lg ${i === 0 ? 'text-cream/90' : ''}`}
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ stats */}
      <section className="border-y border-cream/10 bg-ink">
        <div className="shell grid grid-cols-2 gap-x-8 gap-y-10 py-14 lg:grid-cols-4">
          <Reveal>
            <StatCounter value={1500} suffix="+" label="Remodeled suites" sub="Ipanema Tower" />
          </Reveal>
          <Reveal delay={0.1}>
            <StatCounter value={580} suffix=" sq ft" label="Guest rooms" sub="Newly renovated" />
          </Reveal>
          <Reveal delay={0.2}>
            <StatCounter value={48166} label="Google reviews" sub="3.8 average rating" />
          </Reveal>
          <Reveal delay={0.3}>
            <StatCounter value={86688} label="Listing photos" sub="On Google Maps" />
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- ratings */}
      <section className="shell py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              index="02"
              eyebrow="Reputation"
              title="What the sources say."
              intro="Review scores exactly as shown on the Google Maps listing — aggregated across four platforms."
            />
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-4">
                {business.listing.reviewSources.map((source) => (
                  <li
                    key={source.name}
                    className="flex items-center justify-between gap-4 rounded-xl border border-cream/10 bg-coal px-5 py-4"
                  >
                    <span className="flex items-center gap-3 text-sm font-medium text-cream">
                      <Star className="h-4 w-4 text-gold" aria-hidden="true" />
                      {source.name}
                    </span>
                    <span className="text-sm text-mist">
                      <strong className="text-cream">{source.score}</strong> · {source.reviews} reviews
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-mist">
                Ratings are recorded from the listing on {business.provenance.researchedOn} and will
                change over time.
              </p>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              index="03"
              eyebrow="The listing"
              title="Verified facts."
              intro="Core details from the property’s Google Maps listing."
            />
            <Reveal delay={0.15}>
              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  { t: 'Category', d: business.listing.starClass },
                  { t: 'LGBTQ+ friendly', d: 'Yes — as listed' },
                  { t: 'Check-in', d: business.listing.checkIn },
                  { t: 'Check-out', d: business.listing.checkOut },
                  { t: 'Plus code', d: business.address.plusCode },
                  { t: 'Photos on listing', d: business.listing.photoCount },
                ].map((row) => (
                  <div key={row.t} className="rounded-xl border border-cream/10 bg-coal px-5 py-4">
                    <dt className="eyebrow text-gold">{row.t}</dt>
                    <dd className="mt-1.5 text-sm text-cream">{row.d}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- directory */}
      <section className="border-t border-cream/10 bg-ink py-16 md:py-24">
        <div className="shell">
          <SectionHeading
            index="04"
            eyebrow="Inside the resort"
            title="The directory."
            intro="Category counts from the listing’s directory, including featured destinations like the Penn & Teller Theater (4.6★) and KISS World Mini Golf (4.6★)."
          />
          <Reveal delay={0.1}>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {business.listing.directory.map((row) => (
                <li
                  key={row.label}
                  className="rounded-xl border border-cream/10 bg-coal px-4 py-5 text-center"
                >
                  <p className="font-display text-3xl font-black text-gold">{row.count}</p>
                  <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-mist">
                    {row.label}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 text-sm text-cream">
                <Building2 className="h-4 w-4 text-gold" aria-hidden="true" />
                A Destination by Hyatt hotel
              </span>
              <a
                href={business.links.listing}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-cream transition-all hover:border-gold hover:text-gold"
              >
                View the Google listing
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABook
        title="Let’s get reacquainted."
        text="Everyone in Vegas knows Rio — fresh changes are underway. Book direct and see the new resort for yourself."
        image={asset('images/skyline-rio-led.jpg')}
      />
    </>
  );
}
