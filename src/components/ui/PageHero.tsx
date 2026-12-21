import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lede?: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}

/** Shared interior-page hero with parallax-style image and editorial type. */
export function PageHero({ eyebrow, title, lede, image, imageAlt, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <motion.img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-noir via-noir/80 to-noir/30"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-noir to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="shell flex min-h-[62vh] flex-col justify-end pb-14 pt-36 md:min-h-[68vh] md:pb-20 md:pt-44">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="eyebrow text-gold"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="display-xl mt-4 max-w-4xl text-cream"
        >
          {title}
        </motion.h1>
        {lede && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-cream/80 md:text-lg"
          >
            {lede}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
