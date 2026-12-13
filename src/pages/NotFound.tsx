import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';
import { Reveal } from '../components/ui/Reveal';

export function NotFound() {
  useSeo(
    'Page not found — Rio Hotel & Casino',
    'The page you requested could not be found. Return to the Rio Hotel & Casino homepage.',
    '/404',
  );

  return (
    <section className="shell flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <Reveal>
        <p className="eyebrow text-gold">404</p>
        <h1 className="display-lg mt-4 text-cream">Wrong turn, right city.</h1>
        <p className="mx-auto mt-5 max-w-md text-mist">
          The page you’re looking for isn’t here. Head back to the resort — everything starts at the
          homepage.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-full bg-gold px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-noir transition-all hover:bg-gold-deep hover:text-cream"
          >
            Back to homepage
          </Link>
          <Link
            to="/suites"
            className="rounded-full border border-cream/30 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-cream transition-all hover:border-gold hover:text-gold"
          >
            Explore suites
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
