import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { business } from '../../data/business';

const primaryLinks = [
  { to: '/suites', label: 'Suites' },
  { to: '/casino', label: 'Casino' },
  { to: '/dining', label: 'Dining' },
  { to: '/entertainment', label: 'Entertainment' },
];

const moreLinks = [
  { to: '/recreation', label: 'Pool & Recreation' },
  { to: '/offers', label: 'Offers' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const allMobileLinks = [...primaryLinks, ...moreLinks];

function Wordmark() {
  return (
    <span className="flex items-baseline gap-2">
      <span className="font-display text-2xl font-black leading-none tracking-tight text-cream">
        RIO
      </span>
      <span className="hidden text-[9px] font-semibold uppercase leading-tight tracking-[0.3em] text-gold sm:block">
        Hotel
        <br />
        &amp; Casino
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-[13px] font-medium tracking-wide transition-colors duration-200 ${
      isActive ? 'text-gold' : 'text-cream/85 hover:text-gold'
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-cream/10 bg-noir/90 py-3 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-noir/80 to-transparent py-5'
        }`}
      >
        <div className="shell flex items-center justify-between gap-6">
          <Link to="/" aria-label="Rio Hotel & Casino — home" className="shrink-0">
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {primaryLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            ))}

            <div className="relative" onMouseLeave={() => setMoreOpen(false)}>
              <button
                type="button"
                className="flex items-center gap-1 text-[13px] font-medium tracking-wide text-cream/85 transition-colors hover:text-gold"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((v) => !v)}
                onMouseEnter={() => setMoreOpen(true)}
              >
                Discover
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-4 w-56 overflow-hidden rounded-xl border border-cream/10 bg-coal/95 p-2 shadow-2xl backdrop-blur-xl"
                  >
                    {moreLinks.map((link) => (
                      <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) =>
                          `block rounded-lg px-4 py-2.5 text-sm transition-colors ${
                            isActive
                              ? 'bg-gold/10 text-gold'
                              : 'text-cream/85 hover:bg-cream/5 hover:text-gold'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${business.phones[0]?.tel ?? ''}`}
              className="hidden items-center gap-2 text-[13px] text-mist transition-colors hover:text-gold xl:flex"
              aria-label={`Call ${business.phones[0]?.label ?? ''} ${business.phones[0]?.number ?? ''}`}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {business.phones[0]?.number}
            </a>
            <a
              href={business.links.book}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-gold px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-noir transition-all duration-300 hover:bg-gold-deep hover:text-cream sm:block"
            >
              Book a stay
            </a>
            <button
              type="button"
              className="rounded-full border border-cream/20 p-2.5 text-cream transition-colors hover:border-gold hover:text-gold lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] overflow-y-auto bg-noir/98 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="shell flex min-h-full flex-col">
              <div className="flex items-center justify-between py-5">
                <Wordmark />
                <button
                  type="button"
                  className="rounded-full border border-cream/20 p-2.5 text-cream hover:border-gold hover:text-gold"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1 py-6">
                {allMobileLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `block border-b border-cream/10 py-4 font-display text-3xl font-semibold transition-colors ${
                          isActive ? 'text-gold' : 'text-cream hover:text-gold'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="flex flex-col gap-4 pb-10">
                <a
                  href={business.links.book}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gold px-6 py-4 text-center text-sm font-bold uppercase tracking-[0.16em] text-noir"
                >
                  Book a stay
                </a>
                <a
                  href={`tel:${business.phones[0]?.tel ?? ''}`}
                  className="flex items-center justify-center gap-2 text-sm text-mist hover:text-gold"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {business.phones[0]?.number}
                </a>
                <p className="text-center text-xs leading-relaxed text-mist/70">
                  {business.address.formatted}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
