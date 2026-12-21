import { ArrowUpRight, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { business } from '../data/business';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Accordion } from '../components/ui/Accordion';
import { asset } from '../lib/asset';

const boxOfficeEmail = 'rioboxoffice@riolasvegas.com';

const contactFaq = [
  {
    question: 'What are the check-in and check-out times?',
    answer: `Check-in begins at ${business.listing.checkIn}; check-out is at ${business.listing.checkOut}. Late checkout may be requested on the day of departure for an additional fee, subject to availability.`,
  },
  {
    question: 'Where is the resort located?',
    answer: `${business.address.formatted} — plus code ${business.address.plusCode}. ${business.listing.description}`,
  },
  {
    question: 'How do I reach guest services?',
    answer:
      'Call the numbers listed here, use the 24/7 Rio Rita virtual assistant on the official site, or open the official contact page for email and chat options.',
  },
  {
    question: 'How do I contact the show box office?',
    answer: `${boxOfficeEmail} — for Penn & Teller, Comedy Cellar, The Empire Strips Back and WOW – The Vegas Spectacular. Provide at least 48 hours’ notice for accessible-seating and interpreter requests.`,
  },
];

export function Contact() {
  useSeo(
    'Contact & Directions — Rio Hotel & Casino, 3700 W Flamingo Rd',
    'Contact Rio Hotel & Casino: 3700 W Flamingo Rd, Las Vegas, NV 89103. Call (702) 777-7777 or 866.746.7671. Check-in 4:00 PM, check-out 11:00 AM. Free parking.',
    '/contact',
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Come find us."
        lede={`${business.address.formatted} — a mile from The Strip, four miles from Harry Reid International Airport.`}
        image={asset('images/casino-dragon-lair.jpg')}
        imageAlt="Interior detail of the Rio casino floor"
      >
        <a
          href={business.links.directions}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
        >
          Get directions
        </a>
        <a
          href={`tel:${business.phones[0]?.tel ?? ''}`}
          className="rounded-full border border-cream/35 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-cream transition-all hover:border-gold hover:text-gold"
        >
          Call now
        </a>
      </PageHero>

      {/* ----------------------------------------------------------- channels */}
      <section className="shell py-16 md:py-24">
        <SectionHeading
          index="01"
          eyebrow="Reach us"
          title="How to get in touch."
          intro="Phone lines, chat and email channels exactly as published by the resort."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {business.phones.map((phone, i) => (
            <Reveal key={phone.tel} delay={i * 0.08}>
              <a
                href={`tel:${phone.tel}`}
                className="group flex h-full flex-col rounded-2xl border border-cream/10 bg-coal p-7 transition-colors duration-300 hover:border-gold/40"
              >
                <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
                <p className="eyebrow mt-5 text-mist">{phone.label}</p>
                <p className="mt-2 font-display text-2xl font-semibold text-cream transition-colors group-hover:text-gold">
                  {phone.number}
                </p>
                <span className="mt-auto pt-5 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                  Tap to call
                </span>
              </a>
            </Reveal>
          ))}

          <Reveal delay={0.24}>
            <a
              href={business.links.chat}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-cream/10 bg-coal p-7 transition-colors duration-300 hover:border-gold/40"
            >
              <MessageSquare className="h-5 w-5 text-gold" aria-hidden="true" />
              <p className="eyebrow mt-5 text-mist">Rio Rita · 24/7 chat</p>
              <p className="mt-2 font-display text-2xl font-semibold text-cream transition-colors group-hover:text-gold">
                Instant answers
              </p>
              <p className="mt-2 text-sm text-mist">
                The resort’s virtual assistant covers check-in times, parking, resort fees and more.
              </p>
              <span className="mt-auto pt-5 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                Start chatting
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.32}>
            <a
              href={`mailto:${boxOfficeEmail}`}
              className="group flex h-full flex-col rounded-2xl border border-cream/10 bg-coal p-7 transition-colors duration-300 hover:border-gold/40"
            >
              <Mail className="h-5 w-5 text-gold" aria-hidden="true" />
              <p className="eyebrow mt-5 text-mist">Show box office</p>
              <p className="mt-2 break-all font-display text-lg font-semibold text-cream transition-colors group-hover:text-gold">
                {boxOfficeEmail}
              </p>
              <p className="mt-2 text-sm text-mist">
                Tickets, accessible seating and ASL interpreter requests (48 hours’ notice).
              </p>
              <span className="mt-auto pt-5 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                Compose email
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.4}>
            <a
              href={business.links.contact}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-gold/25 bg-gold/[0.04] p-7 transition-colors duration-300 hover:border-gold/60"
            >
              <ArrowUpRight className="h-5 w-5 text-gold" aria-hidden="true" />
              <p className="eyebrow mt-5 text-mist">Official contact page</p>
              <p className="mt-2 font-display text-2xl font-semibold text-cream transition-colors group-hover:text-gold">
                riolasvegas.com
              </p>
              <p className="mt-2 text-sm text-mist">
                Full contact options, FAQ sections and property information.
              </p>
              <span className="mt-auto pt-5 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                Visit official site
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.48}>
            <div className="flex h-full flex-col rounded-2xl border border-cream/10 bg-coal p-7">
              <Clock className="h-5 w-5 text-gold" aria-hidden="true" />
              <p className="eyebrow mt-5 text-mist">Hours</p>
              <ul className="mt-2 space-y-1.5 text-sm text-cream">
                <li>Check-in: {business.listing.checkIn}</li>
                <li>Check-out: {business.listing.checkOut}</li>
                <li>Table games: 24 hours, 7 days</li>
                <li className="text-mist">WOW box office: 4:00 PM – 10:00 PM daily*</li>
                <li className="text-mist">P&amp;T box office: 7:00 – 8:30 PM on show nights*</li>
              </ul>
              <p className="mt-auto pt-4 text-[11px] text-mist/70">*Subject to change.</p>
            </div>
          </Reveal>

          <Reveal delay={0.56}>
            <div className="flex h-full flex-col rounded-2xl border border-cream/10 bg-coal p-7">
              <MapPin className="h-5 w-5 text-gold" aria-hidden="true" />
              <p className="eyebrow mt-5 text-mist">Address</p>
              <p className="mt-2 font-display text-xl font-semibold text-cream">
                {business.address.formatted}
              </p>
              <p className="mt-2 text-sm text-mist">Plus code: {business.address.plusCode}</p>
              <a
                href={business.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-5 text-[12px] font-bold uppercase tracking-[0.16em] text-gold hover:underline"
              >
                Open in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------------- map */}
      <section className="border-y border-cream/10 bg-ink py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div>
            <SectionHeading
              index="02"
              eyebrow="Directions"
              title="A mile from the Strip."
              intro="Just off Flamingo Road with free self and valet parking. Four miles from Harry Reid International Airport and twelve miles from Red Rock Canyon."
            />
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-3 text-sm text-cream/85">
                {business.distances.map((d) => (
                  <li key={d.place} className="flex items-center justify-between border-b border-cream/10 pb-3">
                    <span className="text-mist">{d.place}</span>
                    <span className="font-display font-semibold text-cream">{d.value}</span>
                  </li>
                ))}
              </ul>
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
                  href={`tel:${business.phones[1]?.tel ?? ''}`}
                  className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-cream transition-all hover:border-gold hover:text-gold"
                >
                  Toll free: {business.phones[1]?.number}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <iframe
              title="Map showing Rio Hotel & Casino at 3700 W Flamingo Rd, Las Vegas"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-115.1987%2C36.1127%2C-115.1747%2C36.1247&layer=mapnik&marker=36.1187296%2C-115.1866684"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[400px] w-full rounded-2xl border border-cream/10 grayscale-[0.35] lg:h-[480px]"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- faq */}
      <section className="shell py-16 md:py-24">
        <SectionHeading index="03" eyebrow="Quick answers" title="Before you arrive." />
        <Reveal delay={0.1} className="mt-10">
          <Accordion items={contactFaq} idPrefix="contact-faq" />
        </Reveal>
        <Reveal delay={0.15} className="mt-8">
          <a
            href={business.links.faq}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
          >
            Browse the full FAQ on riolasvegas.com
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </section>
    </>
  );
}
