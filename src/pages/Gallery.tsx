import { useCallback, useState } from 'react';
import { Camera, Expand } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { galleryImages } from '../data/content';
import { PageHero } from '../components/ui/PageHero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Lightbox } from '../components/ui/Lightbox';
import { asset } from '../lib/asset';

export function Gallery() {
  useSeo(
    'Photo Gallery — Rio Hotel & Casino, Las Vegas',
    'Photos of Rio Hotel & Casino: the neon marquee, remodeled suites, casino floor, Ipanema Pool, High Stakes Vegas and live shows.',
    '/gallery',
  );

  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const navigate = useCallback((i: number) => setIndex(i), []);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="See the Rio."
        lede="A look across the resort — the marquee, the suites, the floor, the pool and the shows."
        image={asset('images/hero-exterior.jpg')}
        imageAlt="The glowing Rio marquee at dusk with a guest in the foreground"
      />

      <section className="shell py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="01"
            eyebrow="Photography"
            title="Across the resort."
            intro="Select any photo to view it full screen. Use the arrow keys to move between images."
          />
          <Reveal>
            <p className="flex items-center gap-2 text-sm text-mist">
              <Camera className="h-4 w-4 text-gold" aria-hidden="true" />
              {galleryImages.length} photos
            </p>
          </Reveal>
        </div>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {galleryImages.map((img, i) => (
            <Reveal key={img.src} delay={Math.min((i % 3) * 0.08, 0.24)}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-cream/10 bg-coal text-left"
                aria-label={`View photo: ${img.caption}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading={i > 5 ? 'lazy' : 'eager'}
                  className="w-full transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span
                  className="absolute inset-0 bg-gradient-to-t from-noir/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-sm font-medium text-cream">{img.caption}</span>
                  <span className="rounded-full bg-gold p-1.5 text-noir" aria-hidden="true">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-3xl rounded-xl border border-cream/10 bg-coal p-5 text-xs leading-relaxed text-mist">
            Photography is drawn from the property’s public web presence and press imagery for this
            concept proposal. For the official photo library, visit the resort’s photo gallery on
            riolasvegas.com.
          </p>
        </Reveal>
      </section>

      <Lightbox images={galleryImages} index={index} onClose={close} onNavigate={navigate} />
    </>
  );
}
