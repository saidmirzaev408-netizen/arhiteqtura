export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <span
          className={`section-eyebrow mb-4 ${
            isCentered ? 'justify-center before:hidden' : ''
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="heading-display text-3xl leading-[1.15] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-ivory-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

