export function Logo({ src, altText, width = 36, height = 36 }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <img src={src} alt={altText} width={width} height={height} />
      <strong>Craft Furniture</strong>
    </span>
  );
}