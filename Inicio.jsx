import Card from "../components/Card.jsx";

export default function Inicio() {
  return (
    <section>
      <div className="bienvenida">
        <h2>¡Bienvenido a nuestra Navidad!</h2>
        <p>
          Recorre el sitio: mira el carrusel, la galería de fotos, arma tu
          lista de regalos y descubre los villancicos de siempre.
        </p>
      </div>
      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <Card
            icono="🎁"
            color="rojo"
            titulo="Tiempo de compartir"
            texto="La Navidad se disfruta más en compañía: cenas, abrazos y regalos para todos."
          />
        </div>
        <div className="col-12 col-lg-6">
          <Card
            icono="🌟"
            color="verde"
            titulo="Luces y tradición"
            texto="Armar el árbol y el pesebre es una costumbre que une a toda la familia."
          />
        </div>
      </div>
    </section>
  );
}
