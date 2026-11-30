import { Routes, Route } from "react-router-dom";
import Titulos from "./components/Titulos.jsx";
import Menu from "./components/Menu.jsx";
import Redes from "./components/Redes.jsx";
import Footer from "./components/Footer.jsx";
import Inicio from "./pages/Inicio.jsx";
import Carrusel from "./pages/Carrusel.jsx";
import Galeria from "./pages/Galeria.jsx";
import Regalos from "./pages/Regalos.jsx";
import Villancicos from "./pages/Villancicos.jsx";

export default function App() {
  return (
    <div className="sitio">
      <Titulos />
      <Menu />
      <div className="cuerpo container-fluid">
        <div className="row g-3">
          {/* Sección de contenido */}
          <main className="col-12 col-md-9">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/carrusel" element={<Carrusel />} />
              <Route path="/galeria" element={<Galeria />} />
              <Route path="/regalos" element={<Regalos />} />
              <Route path="/villancicos" element={<Villancicos />} />
            </Routes>
          </main>
          {/* Sección de redes sociales */}
          <aside className="col-12 col-md-3">
            <Redes />
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
