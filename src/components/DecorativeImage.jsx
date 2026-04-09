export default function DecorativeImage({
  src,
  alt,
  variant = 'petal',
  mode = 'feature',
  fit = 'cover',
  natural = false,
  wrapperClassName = '',
  innerClassName = '',
  imageClassName = '',
}) {
  return (
    <div className={`decorative-media decorative-media--${mode} decorative-media--${variant} ${natural ? 'decorative-media--natural' : ''} ${wrapperClassName}`}>
      <div className={`decorative-media__inner decorative-media__inner--${fit} ${innerClassName}`}>
        <img src={src} alt={alt} className={`decorative-media__image decorative-media__image--${fit} ${imageClassName}`} />
      </div>
    </div>
  );
}
