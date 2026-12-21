import { useMemo, useState } from 'react';
import { ArrowUpRight, BedDouble, Check, PawPrint, Clock } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { business } from '../data/business';
import { rooms, roomCategories, type RoomCategory } from '../data/content';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FilterTabs } from '../components/ui/FilterTabs';
import { Reveal } from '../components/ui/Reveal';
import { Accordion } from '../components/ui/Accordion';
import { CTABook } from '../components/ui/CTABook';
import { asset } from '../lib/asset';

const faqs = [
  {
    question: 'What is Rio’s resort fee?',
    answer: `${business.resortFee.amount} per night, unless otherwise noted in a promotional offer. It includes: ${business.resortFee.includes.join('; ')}.`,
  },
  {
    question: 'What are the check-in and check-out times?',
    answer: `Check-in begins at ${business.listing.checkIn} and check-out is at ${business.listing.checkOut}. Late checkout can be requested on the day of departure for an additional fee, based on availability.`,
  },
  {
    question: 'Are pets allowed at Rio?',
    answer: business.policies.pets,
  },
  {
    question: 'Can I opt out of housekeeping during my stay?',
    answer: business.policies.housekeeping,
  },
  {
    question: 'What are the room service hours?',
    answer: `Room service is available from ${business.policies.roomService}. Orders can be placed, checked out and paid ahead of time through the resort’s online ordering system.`,
  },
  {
    question: 'What is the cancellation policy?',
    answer: business.policies.cancellation,
  },
  {
    question: 'Does Rio accept cash at the front desk?',
    answer: business.policies.cashless,
  },
];

const includedAmenities = [
  'Free Wi-Fi',
  'Free parking',
  'Outdoor pool',
  'Fitness center',
  'Restaurant',
  'Bar',
  'Room service',
  'Accessible',
  'Pet-friendly',
  'Laundry service',
  'Business center',
  'Hot tub',
];

export function Suites() {
  useSeo(
    'Rooms & Suites — Rio Hotel & Casino, Las Vegas',
    '1,500+ newly remodeled suites at Rio Hotel & Casino: 582 sq. ft. remodeled suites, 1,100+ sq. ft. premier suites, rooftop Chairman & Presidential suites and Palazzo Villas. Free parking and free Wi-Fi.',
    '/suites',
  );

  const [active, setActive] = useState<RoomCategory | 'all'>('all');
  const visible = useMemo(
    () => (active === 'all' ? rooms : rooms.filter((r) => r.category === active)),
    [active],
  );

  const tabs = [
    { id: 'all', label: 'All rooms' },
    ...roomCategories.map((c) => ({ id: c.id, label: c.label })),
  ];

  const activeBlurb =
    active === 'all'
      ? 'More than 1,500 suites have been newly remodeled — new beds, new carpet, new everything.'
      : roomCategories.find((c) => c.id === active)?.blurb ?? '';

  return (
    <>
      <PageHero
        eyebrow="Stay"
        title="Go beyond."
        lede="More than 1,500 rooms and suites have been newly remodeled for you to enjoy — from 582 sq. ft. suites to rooftop retreats with private pools."
        image={asset('images/suite-strip-view.jpg')}
        imageAlt="Remodeled king suite with corner tub and floor-to-ceiling Strip-view windows"
      >
        <a
          href={business.links.book}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
        >
          Check availability
        </a>
        <a
          href={business.links.offers}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-cream/35 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-cream transition-all hover:border-gold hover:text-gold"
        >
          See offers
        </a>
      </PageHero>

      {/* ------------------------------------------------------------ catalogue */}
      <section className="shell py-16 md:py-24">
        <SectionHeading
          index="01"
          eyebrow="Rooms & suites"
          title="Find your room."
          intro={activeBlurb}
        />

        <Reveal delay={0.1} className="mt-8">
          <FilterTabs tabs={tabs} active={active} onChange={(id) => setActive(id as RoomCategory | 'all')} label="Filter rooms by category" />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((room, i) => (
            <Reveal key={room.id} delay={Math.min(i * 0.07, 0.3)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-coal transition-colors duration-300 hover:border-gold/40">
                <div className="relative overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-noir/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-gold backdrop-blur">
                    {roomCategories.find((c) => c.id === room.category)?.label}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-cream">{room.name}</h3>
                  {room.description && (
                    <p className="mt-3 text-sm leading-relaxed text-mist">{room.description}</p>
                  )}

                  {room.features && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {room.features.map((f) => (
                        <li
                          key={f}
                          className="rounded-full border border-cream/15 px-2.5 py-1 text-[11px] text-cream/80"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}

                  <a
                    href={room.detailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-[12px] font-bold uppercase tracking-[0.16em] text-gold"
                  >
                    View room
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- included */}
      <section className="border-y border-cream/10 bg-ink py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              index="02"
              eyebrow="Included with your stay"
              title="Everything you need, already handled."
              intro={`Nightly resort fee: ${business.resortFee.amount}. What it covers:`}
            />
            <Reveal delay={0.1}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {business.resortFee.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-cream/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-cream/10 bg-coal p-6">
                <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-cream">
                  Arrival
                </p>
                <p className="mt-2 text-sm text-mist">
                  Check-in {business.listing.checkIn} · Check-out {business.listing.checkOut}
                </p>
              </div>
              <div className="rounded-2xl border border-cream/10 bg-coal p-6">
                <BedDouble className="h-5 w-5 text-gold" aria-hidden="true" />
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-cream">
                  Suite-sized rooms
                </p>
                <p className="mt-2 text-sm text-mist">
                  Remodeled suites start at 582 sq. ft. — roughly double a standard Vegas hotel room.
                </p>
              </div>
              <div className="rounded-2xl border border-cream/10 bg-coal p-6">
                <PawPrint className="h-5 w-5 text-gold" aria-hidden="true" />
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-cream">
                  Pet-friendly
                </p>
                <p className="mt-2 text-sm text-mist">Dogs ≤ 50 lbs, up to 2 per room. $150 per night, per dog.</p>
              </div>
              <div className="rounded-2xl border border-cream/10 bg-coal p-6">
                <Check className="h-5 w-5 text-gold" aria-hidden="true" />
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-cream">
                  Stay green
                </p>
                <p className="mt-2 text-sm text-mist">{business.policies.housekeeping}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- amenities */}
      <section className="shell py-16 md:py-24">
        <SectionHeading
          index="03"
          eyebrow="Hotel amenities"
          title="Listed on the Google listing."
          intro="Amenities exactly as published on the property’s Google Maps listing."
        />
        <Reveal delay={0.1}>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {includedAmenities.map((a) => (
              <li
                key={a}
                className="rounded-xl border border-cream/10 bg-coal px-4 py-4 text-center text-sm text-cream/90 transition-colors hover:border-gold/40"
              >
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ---------------------------------------------------------------- faq */}
      <section className="border-t border-cream/10 bg-ink py-16 md:py-24">
        <div className="shell">
          <SectionHeading
            index="04"
            eyebrow="Good to know"
            title="Stay FAQs."
            intro="Straight from the resort’s own hotel FAQ."
          />
          <Reveal delay={0.1} className="mt-10">
            <Accordion items={faqs} idPrefix="stay-faq" />
          </Reveal>
          <Reveal delay={0.15} className="mt-8">
            <a
              href={business.links.faq}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
            >
              Full FAQ on riolasvegas.com
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>

      <CTABook />
    </>
  );
}
