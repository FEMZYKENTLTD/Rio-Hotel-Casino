import { ArrowUpRight, CalendarDays, Info, Mail, Ticket } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { business } from '../data/business';
import { shows, boxOffice, showPolicies } from '../data/content';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { RatingBadge } from '../components/ui/RatingBadge';
import { Accordion } from '../components/ui/Accordion';
import { CTABook } from '../components/ui/CTABook';
import { asset } from '../lib/asset';

const policiesFaq = [
  { question: 'What should I know before attending a Rio show?', answer: showPolicies.join(' ') },
  { question: 'How do I request sign language (ASL) interpreter services?', answer: boxOffice.asl },
  { question: 'How do I purchase accessible tickets?', answer: 'Accessible tickets are available for purchase online or at the box office. For assistance, email the box office directly.' },
  { question: 'Can I get a refund if I cannot attend?', answer: boxOffice.payment },
];

export function Entertainment() {
  useSeo(
    'Entertainment & Shows — Penn & Teller, WOW & Comedy | Rio Hotel & Casino',
    'The rhythm of Vegas: Penn & Teller, WOW – The Vegas Spectacular, Comedy Cellar, The Empire Strips Back and more at Rio Hotel & Casino — the longest running headliners in Las Vegas history.',
    '/entertainment',
  );

  return (
    <>
      <PageHero
        eyebrow="Entertainment"
        title="The rhythm of Vegas."
        lede="Surprise yourself with music, magic, cheeky thrills — and the longest running headliners in Las Vegas history."
        image={asset('images/show-wow-stage.jpg')}
        imageAlt="Performers flying mid-air on stage during WOW – The Vegas Spectacular"
      >
        <a
          href={business.links.events}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
        >
          Live music & events
        </a>
      </PageHero>

      {/* ------------------------------------------------------------- shows */}
      <section className="shell py-16 md:py-24">
        <SectionHeading
          index="01"
          eyebrow="Now showing"
          title="Shows at the Rio."
          intro="Ratings shown are from the property’s Google Maps listing. Showtimes and tickets are managed on riolasvegas.com."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {shows.map((show, i) => (
            <Reveal key={show.id} delay={Math.min(i * 0.07, 0.3)}>
              <a
                href={show.detailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-coal transition-colors duration-300 hover:border-gold/40"
                aria-label={`${show.name} — official show page`}
              >
                {show.image ? (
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
                ) : (
                  <div
                    className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-smoke via-coal to-noir"
                    aria-hidden="true"
                  >
                    <span className="bg-gradient-to-r from-gold to-flamingo bg-clip-text font-display text-6xl font-black text-transparent opacity-80">
                      {show.name.charAt(0)}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <p className="eyebrow text-gold">{show.tag ?? 'Live entertainment'}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-cream">{show.name}</h3>
                  {show.description && (
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{show.description}</p>
                  )}
                  <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
                    <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                    Details & tickets
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- box office */}
      <section className="border-y border-cream/10 bg-ink py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              index="02"
              eyebrow="Box office"
              title="Know before you go."
              intro="Box office hours, locations and policies — exactly as published by the resort."
            />
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-5">
                <li className="rounded-xl border border-cream/10 bg-coal p-5">
                  <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-gold">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    WOW box office
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">{boxOffice.wow}</p>
                </li>
                <li className="rounded-xl border border-cream/10 bg-coal p-5">
                  <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-gold">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    Penn &amp; Teller box office
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">{boxOffice.penn}</p>
                </li>
                <li className="rounded-xl border border-cream/10 bg-coal p-5">
                  <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-gold">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Accessibility &amp; exchanges
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">{boxOffice.asl}</p>
                </li>
              </ul>
            </Reveal>
          </div>

          <div>
            <SectionHeading index="03" eyebrow="Show policies" title="House rules." />
            <Reveal delay={0.1} className="mt-8">
              <ul className="space-y-3">
                {showPolicies.map((policy) => (
                  <li
                    key={policy}
                    className="flex items-start gap-3 border-b border-cream/10 pb-3 text-sm text-cream/85"
                  >
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    {policy}
                  </li>
                ))}
              </ul>
              <a
                href="https://www.riolasvegas.com/entertainment"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
              >
                All showtimes
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- faq */}
      <section className="shell py-16 md:py-24">
        <SectionHeading index="04" eyebrow="Show FAQ" title="Ticket questions, answered." />
        <Reveal delay={0.1} className="mt-10">
          <Accordion items={policiesFaq} idPrefix="show-faq" />
        </Reveal>
      </section>

      <CTABook
        title="Make it a night out."
        text="Pair a show with dinner at High Stakes Vegas — then head back to your remodeled suite, one mile from the Strip."
        image={asset('images/show-penn-teller.jpg')}
      />
    </>
  );
}
