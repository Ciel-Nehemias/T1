import Imagen from "../components/Imagen.jsx";

// Coloca tus fotos en public/img/ (galeria1.jpg ... galeria6.jpg)
const fotos = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/img/galeria${n}.jpg`,
  alt: `Imagen navideña ${n}`,
}));

export default function Galeria() {
  return (
    <section>
      <h2>Galería</h2>
      <div className="row g-3">
        {fotos.map((f) => (
          <div className="col-6 col-lg-4" key={f.src}>
            <Imagen src={f.src} alt={f.alt} className="galeria-img" />
          </div>
        ))}
      </div>
    </section>
  );
}
