import { ArrowUpRight, CalendarClock, Dumbbell, Palmtree } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { recreationItems } from '../data/content';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { CTABook } from '../components/ui/CTABook';
import { asset } from '../lib/asset';

export function Recreation() {
  useSeo(
    'Pool & Recreation — Ipanema Pool, Mini Golf & Fitness | Rio Hotel & Casino',
    'Ipanema Pool: a 3-acre Brazilian-inspired pool oasis with four pool areas, hot tubs and cabanas, plus KISS Monster Mini Golf, a newly renovated fitness center and the Shops at Rio.',
    '/recreation',
  );

  return (
    <>
      <PageHero
        eyebrow="Recreation"
        title="Make a splash."
        lede="A newly revamped 3-acre, Brazilian-inspired pool oasis — plus mini golf, a renovated fitness center and more inside the resort."
        image={asset('images/pool-hero.jpg')}
        imageAlt="A guest walking past colorful umbrellas at the Ipanema Pool"
      />

      {/* ------------------------------------------------------ seasonal note */}
      <section className="border-b border-cream/10 bg-ink">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-5">
          <p className="flex items-center gap-2.5 text-sm text-cream">
            <CalendarClock className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>
              <strong className="text-gold">Pool hours:</strong> currently closed for the 2026 pool
              season — welcoming guests again in 2027 (per riolasvegas.com).
            </span>
          </p>
          <a
            href="https://www.resortpass.com/hotels/rio-las-vegas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gold hover:underline"
          >
            Resort day passes
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ------------------------------------------------------------- items */}
      <section className="shell py-16 md:py-24">
        <SectionHeading
          index="01"
          eyebrow="On property"
          title="Play, train, wander."
          intro="Recreations recorded on the Google listing’s directory — two recreations, plus fitness, shops and services inside the resort."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {recreationItems.map((item, i) => (
            <Reveal key={item.id} delay={Math.min(i * 0.07, 0.3)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-coal transition-colors duration-300 hover:border-gold/40">
                {item.image && (
                  <div className="overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="eyebrow text-gold">{item.tag}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-cream">{item.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{item.description}</p>
                  {item.detailUrl && (
                    <a
                      href={item.detailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gold"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ resort */}
      <section className="border-y border-cream/10 bg-ink py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-3 lg:gap-12">
          <Reveal>
            <div className="h-full rounded-2xl border border-cream/10 bg-coal p-7">
              <Palmtree className="h-5 w-5 text-gold" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold text-cream">The Ipanema Pool</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Four distinct pool areas with hot tubs, all-new spacious cabanas, plush daybeds and
                comfortable loungers — inspired by the beaches of Rio de Janeiro. Hotel guests scan
                their room key for access.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-cream/10 bg-coal p-7">
              <Dumbbell className="h-5 w-5 text-gold" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold text-cream">Fitness center</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Newly renovated with cutting-edge cardio and strength equipment — access is included
                in the nightly resort fee, along with seasonal pool access.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="h-full rounded-2xl border border-gold/25 bg-gold/[0.04] p-7">
              <span className="text-gold" aria-hidden="true">
                ♿
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-cream">Accessible stay</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Wheelchair-accessible rooms and resort features are available, subject to
                availability. Scooters and wheelchairs can be rented for a fee via the Bell Desk
                between 8:00 AM and 12:00 AM.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABook
        title="Sun, palms and cabanas."
        text="Book your stay direct — pool access is included with the nightly resort fee when the season is open."
        image={asset('images/pool-cabana.jpg')}
      />
    </>
  );
}
