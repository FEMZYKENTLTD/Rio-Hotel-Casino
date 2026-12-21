import { useMemo, useState } from 'react';
import { ArrowUpRight, PartyPopper, Utensils } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { business } from '../data/business';
import { venues, diningKinds, type DiningKind } from '../data/content';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FilterTabs } from '../components/ui/FilterTabs';
import { Reveal } from '../components/ui/Reveal';
import { CTABook } from '../components/ui/CTABook';
import { asset } from '../lib/asset';

const kindMeta: Record<DiningKind, string> = {
  restaurant: 'Restaurant',
  'food-hall': 'Food hall',
  bar: 'Bar & lounge',
  quick: 'Quick bite',
};

export function Dining() {
  useSeo(
    'Dining & Nightlife — Restaurants at Rio Hotel & Casino',
    'Rio restaurants are flavorful and flat-out fun: High Stakes Vegas by chef James Trees, The Kitchen Table, Canteen Food Hall, VooDoo Lounge and more — 19 food & drink destinations on the Google listing.',
    '/dining',
  );

  const [active, setActive] = useState<DiningKind | 'all'>('all');
  const visible = useMemo(
    () => (active === 'all' ? venues : venues.filter((v) => v.kind === active)),
    [active],
  );

  const tabs = [
    { id: 'all', label: 'All' },
    ...diningKinds.map((k) => ({ id: k.id, label: k.label })),
  ];

  return (
    <>
      <PageHero
        eyebrow="Food & drink"
        title="Flavor, flat-out fun."
        lede="Rio restaurants have something for everyone — casual classics to new favorites. The Google listing records 19 food & drink destinations inside the resort."
        image={asset('images/dining-kitchen-table.jpg')}
        imageAlt="Dishes served at The Kitchen Table at Rio Hotel & Casino"
      >
        <a
          href="https://www.riolasvegas.com/restaurants"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
        >
          Official dining page
        </a>
      </PageHero>

      <section className="shell py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="01"
            eyebrow="Venues"
            title="Where to eat & drink."
            intro="Every venue below is listed on riolasvegas.com. Tap through for hours, menus and reservations."
          />
          <Reveal>
            <p className="flex items-center gap-2 text-sm text-mist">
              <Utensils className="h-4 w-4 text-gold" aria-hidden="true" />
              Showing {visible.length} of {venues.length}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-8">
          <FilterTabs
            tabs={tabs}
            active={active}
            onChange={(id) => setActive(id as DiningKind | 'all')}
            label="Filter venues by type"
          />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((venue, i) => (
            <Reveal key={venue.id} delay={Math.min(i * 0.06, 0.3)}>
              <a
                href={venue.detailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-coal transition-colors duration-300 hover:border-gold/40"
              >
                {venue.image ? (
                  <div className="overflow-hidden">
                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div
                    className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-smoke to-coal"
                    aria-hidden="true"
                  >
                    <span className="font-display text-5xl font-black text-gold/30">
                      {venue.name.charAt(0)}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <p className="eyebrow text-gold">{kindMeta[venue.kind]}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-cream">{venue.name}</h3>
                  {venue.tag && <p className="mt-1.5 text-xs text-mist">{venue.tag}</p>}
                  {venue.description && (
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{venue.description}</p>
                  )}
                  <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                    Venue details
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

      {/* ----------------------------------------------------- group dining */}
      <section className="border-y border-cream/10 bg-ink py-16 md:py-24">
        <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-2xl">
              <img
                src={asset('images/dining-luckleys.jpg')}
                alt="Sliders served at the resort’s tavern grill"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              index="02"
              eyebrow="Group dining"
              title="Bring your own party."
              intro="From birthdays to bachelor parties, host your next best get-together in Vegas — the resort’s group dining team plans it with you."
            />
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.riolasvegas.com/group-dining"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
                >
                  <PartyPopper className="h-4 w-4" aria-hidden="true" />
                  Plan it
                </a>
                <a
                  href="https://www.riolasvegas.com/groups-and-events"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-cream transition-all hover:border-gold hover:text-gold"
                >
                  Groups & events
                </a>
              </div>
              <p className="mt-8 rounded-xl border border-gold/25 bg-gold/[0.04] p-5 text-sm leading-relaxed text-mist">
                <strong className="text-cream">Resort fee perk:</strong> 2-for-1 mimosas at The Kitchen
                Table are included nightly with the {business.resortFee.amount} resort fee.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABook
        title="Dinner with a view."
        text="High Stakes Vegas sits atop the Masquerade Tower with 180-degree views — reserve through the official venue page."
        image={asset('images/dining-highstakes-view.jpg')}
      />
    </>
  );
}
