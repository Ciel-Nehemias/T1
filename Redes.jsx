const redes = [
  { nombre: "Facebook", url: "https://www.facebook.com" },
  { nombre: "Instagram", url: "https://www.instagram.com" },
  { nombre: "WhatsApp", url: "https://www.whatsapp.com" },
  { nombre: "YouTube", url: "https://www.youtube.com" },
];

export default function Redes() {
  return (
    <div className="redes">
      <h2>Síguenos</h2>
      <ul className="list-unstyled mb-0">
        {redes.map((r) => (
          <li key={r.nombre}>
            <a href={r.url} target="_blank" rel="noreferrer">
              {r.nombre}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
