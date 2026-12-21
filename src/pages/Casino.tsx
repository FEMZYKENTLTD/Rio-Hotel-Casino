import { ArrowUpRight, Dices, Gift, ShieldCheck, Sparkles } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { business } from '../data/business';
import { casinoGames, rioRewardsFacts } from '../data/content';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { StatCounter } from '../components/ui/StatCounter';
import { Accordion } from '../components/ui/Accordion';
import { CTABook } from '../components/ui/CTABook';
import { asset } from '../lib/asset';

const faqs = [
  {
    question: 'What are the table game hours at Rio?',
    answer: business.policies.tableGames,
  },
  {
    question: 'Can I smoke in the casino?',
    answer: business.policies.smoking,
  },
  {
    question: 'Do I need a rewards card to play?',
    answer:
      'No, but signing up for Rio Rewards is free and unlocks exclusive perks. You can pre-register for Rio Rewards online or sign up at the Rewards Desk when you arrive.',
  },
  {
    question: 'Is there an invitation requirement for the Baccarat Room?',
    answer: 'No — everyone is welcome to play in Rio’s new Baccarat Room.',
  },
  {
    question: 'How do I check my Rio Rewards points balance?',
    answer:
      'Check your balance anytime at a Rio Rewards kiosk located throughout the casino, by speaking with a representative at Player Services (casino cashier), or by logging into your account on riolasvegas.com.',
  },
  {
    question: 'How can I request my win/loss statement?',
    answer:
      'Casino players can request a win/loss statement by emailing casinocagesupervisors@riolasvegas.com, including their full name and any relevant account information.',
  },
];

export function Casino() {
  useSeo(
    'Casino — Slots, Table Games & Sportsbook | Rio Hotel & Casino',
    'A 150,000 sq ft casino at Rio Hotel & Casino: 800+ new slots, table games 24/7 from baccarat to craps, the William Hill Sportsbook and Rio Rewards earning up to 8X faster.',
    '/casino',
  );

  return (
    <>
      <PageHero
        eyebrow="Casino"
        title="Play your way."
        lede="An energetic 150,000 square-foot casino floor — more new games, more ways to play, and more ways to earn with Rio Rewards."
        image={asset('images/casino-table.jpg')}
        imageAlt="Guests playing at a table on the Rio casino floor"
      >
        <a
          href={business.links.rioRewards}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
        >
          Join Rio Rewards
        </a>
        <a
          href={business.links.responsibleGaming}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-cream/35 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-cream transition-all hover:border-gold hover:text-gold"
        >
          Responsible gaming
        </a>
      </PageHero>

      {/* ------------------------------------------------------------ stats */}
      <section className="border-b border-cream/10 bg-ink">
        <div className="shell grid grid-cols-2 gap-x-8 gap-y-10 py-14 lg:grid-cols-4">
          <Reveal>
            <StatCounter value={150000} label="Sq. ft. casino floor" sub="Energetic and newly refreshed" />
          </Reveal>
          <Reveal delay={0.1}>
            <StatCounter value={800} suffix="+" label="New slot machines" sub="Classic reels to newest titles" />
          </Reveal>
          <Reveal delay={0.2}>
            <StatCounter value={24} suffix="/7" label="Table games" sub="Every day of the week" />
          </Reveal>
          <Reveal delay={0.3}>
            <StatCounter value={8} suffix="X" label="Faster rewards" sub="Rio Rewards earning rate" />
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------- games */}
      <section className="shell py-16 md:py-24">
        <SectionHeading
          index="01"
          eyebrow="On the floor"
          title="Games for every player."
          intro="From baccarat to blackjack, roulette to craps — plus Nevada’s largest sports wagering menu."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {casinoGames.map((game, i) => (
            <Reveal key={game.id} delay={i * 0.1}>
              <article className="group relative h-full overflow-hidden rounded-2xl">
                <img
                  src={game.image}
                  alt={game.name}
                  className="h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-[340px]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-noir via-noir/55 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-7">
                  <h3 className="font-display text-2xl font-semibold text-cream">{game.name}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/85">{game.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------- rewards */}
      <section className="border-y border-cream/10 bg-ink py-16 md:py-24">
        <div className="shell grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              index="02"
              eyebrow="Rio Rewards"
              title="Join the club that gives you more."
              intro="Stay more, play more — the all-new Rio Rewards program recognizes both gaming and non-gaming spend across the resort."
            />
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-4">
                {rioRewardsFacts.map((fact) => (
                  <li key={fact} className="flex items-start gap-3 border-b border-cream/10 pb-4 text-sm text-cream/85 md:text-base">
                    <Gift className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    {fact}
                  </li>
                ))}
              </ul>
              <a
                href={business.links.rioRewards}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
              >
                Rio Rewards details
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="grid gap-5">
            <div className="rounded-2xl border border-cream/10 bg-coal p-7">
              <Sparkles className="h-5 w-5 text-gold" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold text-cream">Casino Hosts</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Connect with a Casino Host for customized offers, exclusive comps and elevated service
                every time you hit the floor — from dining and resort perks to priority access.
              </p>
              <a
                href="https://www.riolasvegas.com/casino-hosts"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-gold hover:underline"
              >
                Learn more <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-2xl border border-cream/10 bg-coal p-7">
              <Dices className="h-5 w-5 text-gold" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold text-cream">Casino promotions</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Weekly giveaways, slot tournaments and special events for Rio Rewards members — see
                what’s running on the official casino promotions page.
              </p>
              <a
                href="https://www.riolasvegas.com/casino/promotions"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-gold hover:underline"
              >
                Current promotions <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-2xl border border-gold/25 bg-gold/[0.04] p-7">
              <ShieldCheck className="h-5 w-5 text-gold" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold text-cream">Play responsibly</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                Gambling problem? Nevada offers resources through the property’s responsible gaming
                page. Must be 21 or older to gamble.
              </p>
              <a
                href={business.links.responsibleGaming}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-gold hover:underline"
              >
                Responsible gaming <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- faq */}
      <section className="shell py-16 md:py-24">
        <SectionHeading index="03" eyebrow="Casino FAQ" title="Straight answers." />
        <Reveal delay={0.1} className="mt-10">
          <Accordion items={faqs} idPrefix="casino-faq" />
        </Reveal>
      </section>

      <CTABook
        title="Ready to play?"
        text="Book your stay direct — free parking, remodeled suites and the casino floor open 24/7."
        image={asset('images/casino-baccarat.jpg')}
      />
    </>
  );
}
