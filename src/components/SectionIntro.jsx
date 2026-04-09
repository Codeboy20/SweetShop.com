export default function SectionIntro({ eyebrow, title, text, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow ? (
        <p className="festive-pill mb-4 inline-flex">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="fancy-title text-3xl font-bold text-[var(--color-maroon)] md:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-[var(--color-muted)] md:text-lg">{text}</p>
    </div>
  );
}
