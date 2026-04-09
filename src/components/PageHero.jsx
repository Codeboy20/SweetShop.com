import DecorativeImage from './DecorativeImage';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  actions = [],
  badge,
  sectionClassName = '',
  gridClassName = '',
  contentClassName = '',
  titleClassName = '',
  subtitleClassName = '',
  actionsClassName = '',
  imageClassName = '',
  imageWrapperClassName = '',
  imageVariant = 'petal',
  imageInnerClassName = '',
  badgeFirst = false,
  badgeClassName = '',
}) {
  return (
    <section className={`relative px-4 pb-12 pt-8 md:px-6 md:pt-6 ${sectionClassName}`}>
      <div className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(circle_at_top_left,_rgba(244,180,67,0.3),_transparent_46%),radial-gradient(circle_at_top_right,_rgba(141,43,43,0.16),_transparent_32%)] md:h-[560px]" />

      <div className={`mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.18fr_0.82fr] ${gridClassName}`}>
        <div className={contentClassName}>
          <p className="festive-pill">{eyebrow}</p>
          <h1 className={`mt-6 max-w-2xl text-4xl font-extrabold leading-[1.05] text-[var(--color-maroon)] sm:text-5xl md:text-7xl ${titleClassName}`}>
            {title}
          </h1>
          <p className={`mt-6 max-w-xl text-base leading-8 text-[var(--color-muted)] md:text-xl ${subtitleClassName}`}>{subtitle}</p>

          {badge && badgeFirst ? (
            <div className={`mt-6 inline-flex rounded-full bg-white/80 px-5 py-3 text-sm text-[var(--color-muted)] shadow-[0_18px_30px_rgba(109,45,30,0.08)] ${badgeClassName}`}>
              {badge}
            </div>
          ) : null}

          <div className={`mt-8 flex flex-wrap gap-4 ${actionsClassName}`}>
            {actions.map((action) => (
              action.kind === 'secondary' ? (
                <button
                  key={action.label}
                  type="button"
                  onClick={action.onClick}
                  className="secondary-button"
                >
                  {action.label}
                </button>
              ) : (
                <a key={action.label} href={action.href} className="cta-button">
                  {action.label}
                </a>
              )
            ))}
          </div>

          {badge && !badgeFirst ? (
            <div className={`mt-8 inline-flex rounded-full bg-white/80 px-5 py-3 text-sm text-[var(--color-muted)] shadow-[0_18px_30px_rgba(109,45,30,0.08)] ${badgeClassName}`}>
              {badge}
            </div>
          ) : null}
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-8 h-28 w-28 rounded-full bg-[rgba(244,180,67,0.32)] blur-2xl" />
          <div className="absolute -right-3 bottom-4 h-24 w-24 rounded-full bg-[rgba(141,43,43,0.2)] blur-2xl" />
          <DecorativeImage
            src={image}
            alt={title}
            mode="hero"
            variant={imageVariant}
            natural
            fit="cover"
            wrapperClassName={imageWrapperClassName}
            innerClassName={imageInnerClassName}
            imageClassName={imageClassName}
          />
        </div>
      </div>
    </section>
  );
}
