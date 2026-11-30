import { NavLink } from "react-router-dom";

const enlaces = [
  { a: "/", texto: "Inicio" },
  { a: "/carrusel", texto: "Carrusel" },
  { a: "/galeria", texto: "Galería" },
  { a: "/regalos", texto: "Lista de regalos" },
  { a: "/villancicos", texto: "Villancicos" },
];

export default function Menu() {
  return (
    <nav className="menu">
      <ul className="nav justify-content-center">
        {enlaces.map((e) => (
          <li className="nav-item" key={e.a}>
            <NavLink
              to={e.a}
              end={e.a === "/"}
              className={({ isActive }) => "nav-link" + (isActive ? " activo" : "")}
            >
              {e.texto}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
