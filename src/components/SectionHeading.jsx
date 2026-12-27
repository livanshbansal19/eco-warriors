import { useScrollReveal } from '../hooks/useScrollReveal';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
}) {
  const { ref, isVisible } = useScrollReveal();
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div
      ref={ref}
      className={`max-w-3xl mb-12 md:mb-14 reveal ${isVisible ? 'is-visible' : ''} ${alignment}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 ${
            dark
              ? 'bg-white/15 text-eco-mint border border-white/20'
              : 'bg-eco-mint text-forest'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${dark ? 'bg-eco-leaf' : 'bg-eco-primary'}`}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight tracking-tight ${
          dark ? 'text-white' : 'text-forest'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-eco-mint/90' : 'text-eco-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
