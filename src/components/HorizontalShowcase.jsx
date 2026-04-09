import DecorativeImage from './DecorativeImage';

export default function HorizontalShowcase({ items, mode = 'sweet', continuous = false }) {
  const mediaVariants = ['petal', 'wave', 'tilt', 'leaf'];

  const renderItem = (item, index, duplicate = false) => (
    <article
      key={`${item.name || item.title}-${index}-${duplicate ? 'copy' : 'main'}`}
      className={`group min-w-[240px] max-w-[240px] shrink-0 sm:min-w-[280px] sm:max-w-[280px] ${
        mode === 'quote' ? 'soft-panel p-6' : 'soft-panel overflow-hidden p-3'
      }`}
    >
      {mode === 'quote' ? (
        <>
          <p className="text-base leading-8 text-[var(--color-muted)]">"{item.text}"</p>
          <p className="mt-4 text-sm font-semibold text-[var(--color-maroon)]">{item.name}</p>
        </>
      ) : (
        <>
          <DecorativeImage
            src={item.image}
            alt={item.name || item.title}
            mode="card"
            variant={mediaVariants[index % mediaVariants.length]}
            imageClassName="group-hover:scale-[1.03]"
          />
          <div className="px-2 pb-2 pt-4">
            <h3 className="text-xl font-semibold text-[var(--color-maroon)]">{item.name || item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">{item.note || item.detail || item.text}</p>
          </div>
        </>
      )}
    </article>
  );

  if (continuous && mode !== 'quote') {
    const sliderItems = [...items, ...items];

    return (
      <div className="continuous-slider mt-8 overflow-hidden pb-4">
        <div className="continuous-slider-track">
          {sliderItems.map((item, index) => renderItem(item, index, index >= items.length))}
        </div>
      </div>
    );
  }

  return (
    <div className="sweet-scroll mt-8 flex gap-5 overflow-x-auto pb-4">
      {items.map((item, index) => renderItem(item, index))}
    </div>
  );
}
