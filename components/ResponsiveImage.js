import assets from '../src/data/assets.json';

export default function ResponsiveImage({ name, alt, className = '', sizes = '100vw', priority = false, objectPosition, crop }) {
  const asset = assets[name];
  if (!asset) throw new Error(`Unknown image: ${name}`);
  const source = crop && asset.crops?.[crop] ? asset.crops[crop] : asset;
  return (
    <img
      src={source.src}
      srcSet={crop ? undefined : source.srcSet}
      sizes={crop ? undefined : sizes}
      width={source.width}
      height={source.height}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      style={objectPosition ? { objectPosition } : undefined}
    />
  );
}
