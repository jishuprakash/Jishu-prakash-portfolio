import ScrollReveal from './ScrollReveal';

/**
 * SectionHeading
 * eyebrow: optional small mono label (e.g. a greeting or emoji tag) — most
 * sections now omit this to avoid duplicate/decorative headings
 * title: the large display headline for the section
 * align: 'left' | 'center'
 */
export default function SectionHeading({ eyebrow, title, description, align = 'left', dark = false }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';
  const titleColor = dark ? 'text-white' : 'text-ink';
  const descColor = dark ? 'text-white/60' : 'text-ink-muted';
  const eyebrowColor = dark ? 'text-violet-glow/90' : '';

  return (
    <ScrollReveal className={`flex flex-col ${alignment} max-w-2xl gap-4`}>
      {eyebrow && <span className={`eyebrow ${eyebrowColor}`}>{eyebrow}</span>}
      <h2 className={`font-display text-3xl font-semibold leading-tight sm:text-4xl ${titleColor}`}>
        {title}
      </h2>
      {description && <p className={`text-base leading-relaxed ${descColor}`}>{description}</p>}
    </ScrollReveal>
  );
}
