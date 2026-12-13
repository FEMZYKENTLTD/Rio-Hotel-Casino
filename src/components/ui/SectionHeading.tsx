import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <p className="eyebrow flex items-center gap-3 text-gold" aria-hidden={false}>
        {index && <span className="text-mist/70">{index}</span>}
        <span className={`h-px w-8 bg-gold/50 ${centered ? 'hidden' : ''}`} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="display-lg mt-4 text-cream">{title}</h2>
      {intro && (
        <p className={`mt-5 text-base leading-relaxed text-mist md:text-lg ${centered ? 'mx-auto' : 'max-w-2xl'}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
