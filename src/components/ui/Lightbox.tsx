import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryImage } from '../../data/content';

interface LightboxProps {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/** Keyboard-accessible fullscreen image viewer. */
export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(((index ?? 0) + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate(((index ?? 0) - 1 + images.length) % images.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, index, images.length, onClose, onNavigate]);

  const current = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[90] flex flex-col bg-noir/97 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${current.caption}`}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <p className="text-sm text-mist">
              <span className="text-gold">{(index ?? 0) + 1}</span> / {images.length}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-cream/20 p-2.5 text-cream transition-colors hover:border-gold hover:text-gold"
              aria-label="Close photo viewer"
              autoFocus
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-3 pb-4 md:px-16">
            <button
              type="button"
              onClick={() => onNavigate(((index ?? 0) - 1 + images.length) % images.length)}
              className="absolute left-2 z-10 rounded-full border border-cream/20 bg-noir/70 p-2.5 text-cream transition-colors hover:border-gold hover:text-gold md:left-5"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-h-full max-w-full rounded-lg object-contain"
            />

            <button
              type="button"
              onClick={() => onNavigate(((index ?? 0) + 1) % images.length)}
              className="absolute right-2 z-10 rounded-full border border-cream/20 bg-noir/70 p-2.5 text-cream transition-colors hover:border-gold hover:text-gold md:right-5"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <p className="px-6 pb-8 text-center text-sm text-mist md:text-base">{current.caption}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
