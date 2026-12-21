import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Plane, Mountain, Star, Clock, Phone } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { business } from '../data/business';
import { stats, shows, offers } from '../data/content';
import { Marquee } from '../components/ui/Marquee';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { StatCounter } from '../components/ui/StatCounter';
import { RatingBadge } from '../components/ui/RatingBadge';
import { asset } from '../lib/asset';

const heroFacts = [
  { icon: Star, text: `${business.listing.rating} ★ · ${business.listing.reviewCount.toLocaleString()} Google reviews` },
  { icon: MapPin, text: business.listing.starClass },
  { icon: Clock, text: `Check-in ${business.listing.checkIn}` },
];

const experiences = [
  {
    to: '/suites',
    title: 'Suites & Villas',
    text: '1,500+ newly remodeled suites from 582 sq. ft. up to rooftop retreats with private pools.',
    image: asset('images/suite-strip-view.jpg'),
    alt: 'Remodeled king suite with Strip-view windows and corner tub',
    span: 'lg:col-span-7 lg:row-span-2',
    height: 'h-[420px] lg:h-full lg:min-h-[560px]',
  },
  {
    to: '/casino',
    title: 'The Casino',
    text: 'A 150,000 sq. ft. floor with 800+ new slots, table games 24/7 and Nevada’s largest sports wagering menu.',
    image: asset('images/casino-baccarat.jpg'),
    alt: 'Guests laughing at a baccarat table on the Rio casino floor',
    span: 'lg:col-span-5',
    height: 'h-[380px] lg:h-[270px]',
  },
  {
    to: '/dining',
    title: 'Dining & Nightlife',
    text: 'From chef-driven steakhouse High Stakes Vegas to the Canteen Food Hall and rooftop VooDoo Lounge.',
    image: asset('images/dining-highstakes-table.jpg'),
    alt: 'Table setting at High Stakes Vegas steakhouse',
    span: 'lg:col-span-5',
    height: 'h-[380px] lg:h-[270px]',
  },
];

const featuredShows = shows.filter((s) => s.image).slice(0, 3);

export function Home() {
  useSeo(
    'Rio Hotel & Casino — Las Vegas Suites, Casino & Shows | Off-Strip on Flamingo Rd',
    'Rio Hotel & Casino: a 4-star casino resort one mile from the Las Vegas Strip at 3700 W Flamingo Rd. 1,500+ remodeled suites, a 150,000 sq ft casino, award-winning shows, dining and a 3-acre pool. Free parking.',
    '/',
  );

  return (
    <>
      {/* ------------------------------------------------------------- hero */}
      <section className="relative isolate min-h-[94vh] overflow-hidden">
        <motion.img
          src={asset('images/hero-exterior.jpg')}
          alt="A guest in front of the glowing Rio marquee at dusk in Las Vegas"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-noir via-noir/85 to-noir/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 -z-10 h-52 bg-gradient-to-t from-noir via-noir/70 to-transparent"
          aria-hidden="true"
        />

        <div className="shell flex min-h-[94vh] flex-col justify-end pb-16 pt-36 md:pb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="eyebrow flex flex-wrap items-center gap-3 text-gold"
          >
            <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
            Las Vegas · 3700 W Flamingo Rd
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="display-xl mt-5 max-w-[16ch] text-cream"
          >
            An icon,{' '}
            <span className="italic font-semibold text-gold" style={{ fontVariationSettings: '"SOFT" 40' }}>
              reborn.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 md:text-lg"
          >
            With 1,500 newly remodeled suites plus new restaurants, shows, casino and more — there’s
            never been a better time to rediscover Rio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/suites"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-noir transition-all duration-300 hover:bg-gold-deep hover:text-cream"
            >
              Explore the resort
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <a
              href={business.links.book}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/35 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-cream backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold"
            >
              Book a stay
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-cream/15 pt-6 text-sm text-cream/80"
          >
            {heroFacts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
                {text}
              </li>
            ))}
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
              Free parking
            </li>
          </motion.ul>
        </div>
      </section>

      <Marquee
        items={[
          '1,500+ remodeled suites',
          '150,000 sq ft casino',
          '800+ new slots',
          'Penn & Teller',
          'WOW – The Vegas Spectacular',
          'Comedy Cellar',
          '3-acre Ipanema Pool',
          'William Hill Sportsbook',
          'Free parking',
          'Destination by Hyatt',
          'High Stakes Vegas',
          'Rio Rewards',
        ]}
      />

      {/* ----------------------------------------------------------- intro */}
      <section className="shell py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-2xl">
              <motion.img
                src={asset('images/skyline-rio-led.jpg')}
                alt="Rio’s towers illuminated in pink LED light against the evening Las Vegas sky"
                className="aspect-[4/3] w-full object-cover"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.6 }}
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden rounded-xl border border-gold/30 bg-coal/95 px-6 py-4 shadow-2xl backdrop-blur md:block">
              <p className="eyebrow text-gold">Verified</p>
              <p className="mt-1.5 text-sm text-cream">{business.listing.starClass} · Google listing</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              index="01"
              eyebrow="Just off the Strip"
              title="Right on value."
              intro={business.listing.description}
            />
            <Reveal delay={0.15}>
              <ul className="mt-8 space-y-4">
                {business.distances.map((distance, i) => {
                  const Icon = [MapPin, Plane, Mountain][i] ?? MapPin;
                  const { place, value } = distance;
                  return (
                    <li
                      key={place}
                      className="flex items-center justify-between gap-4 border-b border-cream/10 pb-4"
                    >
                      <span className="flex items-center gap-3 text-sm text-mist md:text-base">
                        <Icon className="h-4 w-4 text-gold" aria-hidden="true" />
                        {place}
                      </span>
                      <span className="font-display text-lg font-semibold text-cream">{value}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-cream transition-all hover:border-gold hover:text-gold"
                >
                  About the resort
                </Link>
                <a
                  href={business.links.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
                >
                  Get directions
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ stats */}
      <section className="border-y border-cream/10 bg-ink">
        <div className="shell grid grid-cols-2 gap-x-8 gap-y-10 py-16 md:py-20 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <StatCounter {...stat} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------ experiences */}
      <section className="shell py-20 md:py-28">
        <SectionHeading
          index="02"
          eyebrow="Experience it all"
          title="One resort. Every kind of night."
          intro="Stay, play, dine and catch a show — the full Las Vegas experience, one mile from the Strip."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {experiences.map((exp, i) => (
            <Reveal key={exp.to} delay={i * 0.12} className={`${exp.span} group`}>
              <Link
                to={exp.to}
                className={`relative block overflow-hidden rounded-2xl ${exp.height}`}
                aria-label={`${exp.title} — learn more`}
              >
                <img
                  src={exp.image}
                  alt={exp.alt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-noir via-noir/45 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                  <h3 className="font-display text-2xl font-semibold text-cream md:text-3xl">
                    {exp.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/80">{exp.text}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                    Discover
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-5">
          <Link
            to="/entertainment"
            className="group relative block overflow-hidden rounded-2xl"
            aria-label="Entertainment — learn more"
          >
            <img
              src={asset('images/show-wow-stage.jpg')}
              alt="Performers mid-air on stage during WOW – The Vegas Spectacular"
              className="h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-[360px]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-noir via-noir/60 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex flex-col justify-center p-6 md:p-10">
              <p className="eyebrow text-gold">Now showing</p>
              <h3 className="mt-3 max-w-lg font-display text-3xl font-semibold text-cream md:text-4xl">
                Entertainment
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/80 md:text-base">
                The longest running headliners in Las Vegas history — plus magic, comedy and cheeky
                thrills.
              </p>
              <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-noir">
                All shows
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* -------------------------------------------------------- shows rail */}
      <section className="border-y border-cream/10 bg-ink py-20 md:py-28">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              index="03"
              eyebrow="Live entertainment"
              title="The rhythm of Vegas."
              intro="Surprise yourself with music, magic, cheeky thrills — and the longest running headliners in Las Vegas history."
            />
            <Reveal>
              <Link
                to="/entertainment"
                className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-cream transition-all hover:border-gold hover:text-gold"
              >
                All entertainment
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredShows.map((show, i) => (
              <Reveal key={show.id} delay={i * 0.12}>
                <a
                  href={show.detailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-coal transition-colors duration-300 hover:border-gold/40"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={show.image}
                      alt={show.name}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {show.rating && (
                      <RatingBadge
                        value={show.rating.value}
                        reviews={show.rating.reviews}
                        className="absolute bottom-3 left-3"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="eyebrow text-gold">{show.tag}</p>
                    <h3 className="mt-3 font-display text-xl font-semibold text-cream">{show.name}</h3>
                    {show.description && (
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{show.description}</p>
                    )}
                    <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                      Details
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- offers */}
      <section className="shell py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="04"
            eyebrow="Hotel offers"
            title="Save up to 45%."
            intro="Seasonal offers published on riolasvegas.com — always booked through the resort’s official engine."
          />
          <Reveal>
            <Link
              to="/offers"
              className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-cream transition-all hover:border-gold hover:text-gold"
            >
              All offers
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
          {offers.slice(0, 4).map((offer, i) => (
            <Reveal
              key={offer.id}
              delay={i * 0.08}
              className="w-[82vw] shrink-0 snap-start sm:w-[380px]"
            >
              <a
                href={offer.detailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-coal transition-colors hover:border-gold/40"
              >
                <div className="overflow-hidden">
                  <img
                    src={offer.image}
                    alt=""
                    aria-hidden="true"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-semibold text-cream">{offer.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{offer.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                    {offer.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ pool */}
      <section className="relative isolate overflow-hidden">
        <img
          src={asset('images/pool-hero.jpg')}
          alt="A guest walking past colorful umbrellas at the Ipanema Pool"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-noir via-noir/75 to-transparent"
          aria-hidden="true"
        />
        <div className="shell py-24 md:py-32">
          <div className="max-w-xl">
            <p className="eyebrow text-gold">Pool & recreation</p>
            <h2 className="display-lg mt-4 text-cream">A 3-acre pool paradise.</h2>
            <p className="mt-5 text-base leading-relaxed text-cream/85 md:text-lg">
              A newly revamped, Brazilian-inspired pool oasis with four distinct pool areas, hot
              tubs, all-new cabanas, plush daybeds and loungers — open seasonally.
            </p>
            <Link
              to="/recreation"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-noir transition-all duration-300 hover:bg-gold"
            >
              Explore recreation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- visit */}
      <section className="shell py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              index="05"
              eyebrow="Visit"
              title="Find the Rio."
              intro="3700 W Flamingo Rd, Las Vegas, NV 89103 — plus code 4R97+F8. A mile from The Strip, four miles from Harry Reid International Airport."
            />
            <Reveal delay={0.1}>
              <dl className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-cream/10 bg-coal p-5">
                  <dt className="eyebrow text-gold">Call</dt>
                  <dd className="mt-2 space-y-1 text-sm text-cream">
                    {business.phones.map((p) => (
                      <a
                        key={p.tel}
                        href={`tel:${p.tel}`}
                        className="block transition-colors hover:text-gold"
                      >
                        {p.label}: {p.number}
                      </a>
                    ))}
                  </dd>
                </div>
                <div className="rounded-xl border border-cream/10 bg-coal p-5">
                  <dt className="eyebrow text-gold">Hours</dt>
                  <dd className="mt-2 space-y-1 text-sm text-cream">
                    <p>Check-in: {business.listing.checkIn}</p>
                    <p>Check-out: {business.listing.checkOut}</p>
                    <p className="text-mist">Table games: 24/7</p>
                  </dd>
                </div>
                <div className="rounded-xl border border-cream/10 bg-coal p-5">
                  <dt className="eyebrow text-gold">Rating</dt>
                  <dd className="mt-2 text-sm text-cream">
                    {business.listing.rating} ★ · {business.listing.reviewCount.toLocaleString()}{' '}
                    Google reviews
                  </dd>
                </div>
                <div className="rounded-xl border border-cream/10 bg-coal p-5">
                  <dt className="eyebrow text-gold">Parking</dt>
                  <dd className="mt-2 text-sm text-cream">Free self &amp; valet parking</dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={business.links.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Directions
                </a>
                <a
                  href={`tel:${business.phones[0]?.tel ?? ''}`}
                  className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-cream transition-all hover:border-gold hover:text-gold"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call the resort
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="relative">
            <iframe
              title="Map showing Rio Hotel & Casino at 3700 W Flamingo Rd, Las Vegas"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-115.1987%2C36.1127%2C-115.1747%2C36.1247&layer=mapnik&marker=36.1187296%2C-115.1866684"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full rounded-2xl border border-cream/10 grayscale-[0.35] contrast-[1.05] lg:h-full lg:min-h-[460px]"
            />
            <a
              href={business.links.listing}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 rounded-full bg-noir/90 px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-gold shadow-xl backdrop-blur transition-colors hover:bg-gold hover:text-noir"
            >
              Open in Google Maps
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
