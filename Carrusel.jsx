import Carousel from "react-bootstrap/Carousel";
import Imagen from "../components/Imagen.jsx";

// Coloca tus fotos en public/img/ con estos nombres (o cambia las rutas).
const diapositivas = [
  { src: "/img/arbol.jpg", titulo: "El árbol de Navidad", texto: "El centro de toda casa navideña." },
  { src: "/img/pesebre.jpg", titulo: "El pesebre", texto: "Una tradición que se arma en familia." },
  { src: "/img/cena.jpg", titulo: "La cena de Nochebuena", texto: "Mesa llena y corazones contentos." },
];

export default function Carrusel() {
  return (
    <section>
      <h2>Momentos navideños</h2>
      <Carousel className="carrusel" fade>
        {diapositivas.map((d) => (
          <Carousel.Item key={d.src}>
            <Imagen src={d.src} alt={d.titulo} className="d-block w-100 carrusel-img" />
            <Carousel.Caption>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}
