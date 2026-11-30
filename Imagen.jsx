const respaldo =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'><rect width='100%' height='100%' fill='#12372a'/><text x='50%' y='50%' fill='#f3f7fa' font-size='60' text-anchor='middle' dominant-baseline='middle'>🎄</text></svg>`
  );

export default function Imagen({ src, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = respaldo;
      }}
    />
  );
}
