export default function Card({ titulo, texto, icono, color = "rojo" }) {
  return (
    <article className={`tarjeta tarjeta-${color}`}>
      <div className="tarjeta-icono" aria-hidden="true">{icono}</div>
      <h3>{titulo}</h3>
      <p>{texto}</p>
    </article>
  );
}
