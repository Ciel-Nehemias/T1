const villancicos = [
  { nombre: "Noche de paz", origen: "Austria, 1818" },
  { nombre: "Campana sobre campana", origen: "Tradición española" },
  { nombre: "Los peces en el río", origen: "Tradición española" },
  { nombre: "Din Don Dan", origen: "Tradición popular" },
];

export default function Villancicos() {
  return (
    <section>
      <h2>Villancicos clásicos</h2>
      <p>Canciones que no pueden faltar en la noche buena.</p>
      <ul className="list-group">
        {villancicos.map((v) => (
          <li className="list-group-item" key={v.nombre}>
            <strong>{v.nombre}</strong> — {v.origen}
          </li>
        ))}
      </ul>
    </section>
  );
}
