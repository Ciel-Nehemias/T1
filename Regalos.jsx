import { useState } from "react";

export default function Regalos() {
  const [texto, setTexto] = useState("");
  const [regalos, setRegalos] = useState([
    { id: 1, nombre: "Bufanda de lana", comprado: false },
    { id: 2, nombre: "Libro de cuentos", comprado: true },
  ]);

  const agregar = (e) => {
    e.preventDefault();
    const nombre = texto.trim();
    if (!nombre) return;
    setRegalos([...regalos, { id: Date.now(), nombre, comprado: false }]);
    setTexto("");
  };

  const alternar = (id) =>
    setRegalos(regalos.map((r) => (r.id === id ? { ...r, comprado: !r.comprado } : r)));

  const quitar = (id) => setRegalos(regalos.filter((r) => r.id !== id));

  const comprados = regalos.filter((r) => r.comprado).length;

  return (
    <section>
      <h2>Lista de regalos</h2>
      <form onSubmit={agregar} className="d-flex gap-2 mb-3">
        <input
          className="form-control"
          placeholder="Escribe un regalo"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button className="btn btn-boton" type="submit">Agregar</button>
      </form>

      {regalos.length === 0 && <p>Aún no hay regalos. Agrega el primero.</p>}

      <ul className="list-group mb-3">
        {regalos.map((r) => (
          <li key={r.id} className="list-group-item d-flex justify-content-between align-items-center">
            <label className="d-flex align-items-center gap-2 mb-0">
              <input type="checkbox" checked={r.comprado} onChange={() => alternar(r.id)} />
              <span className={r.comprado ? "tachado" : ""}>{r.nombre}</span>
            </label>
            <button className="btn btn-sm btn-outline-danger" onClick={() => quitar(r.id)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>

      <p><strong>{comprados}</strong> de <strong>{regalos.length}</strong> regalos comprados.</p>
    </section>
  );
}
