import React from "react";

export function Contacto({ contacto, eliminarContacto, agregarDato, eliminarDato }) {
  return (
    <li className="list-group-item shadow-sm mb-3">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span>
          <strong>{contacto.nombre}</strong> {contacto.apellido}
        </span>
        <button
          onClick={() => eliminarContacto(contacto.id_contacto)}
          className="btn btn-danger btn-sm"
        >
          Eliminar
        </button>
      </div>

      <form
        onSubmit={(e) => agregarDato(e, contacto.id_contacto)}
        className="mt-3 border-top pt-2 w-100"
      >
        <span className="text-muted" style={{ fontSize: "0.85em" }}>
          Agregar dato de contacto:
        </span>
        <div className="input-group input-group-sm mt-1 mb-2">
          <select name="tipo" className="form-select" style={{ maxWidth: "100px" }}>
            <option value="Personal">Personal</option>
            <option value="Trabajo">Trabajo</option>
            <option value="Casa">Casa</option>
          </select>

          <select name="clasificacion" className="form-select" style={{ maxWidth: "100px" }}>
            <option value="telefono">Teléfono</option>
            <option value="correo">Correo</option>
            <option value="direccion">Dirección</option>
          </select>

          <input
            name="valor"
            type="text"
            className="form-control"
            placeholder="Ej: +569..."
          />

          <button type="submit" className="btn btn-outline-primary">
            Guardar
          </button>
        </div>
      </form>

      <ul className="list-group list-group-flush mt-3" style={{ fontSize: "0.9em" }}>
        {contacto.dato_contacto &&
          contacto.dato_contacto.map((dato) => (
            <li
              key={dato.id_dato_contacto}
              className="list-group-item d-flex justify-content-between align-items-center bg-light px-2 py-1 mb-1 border rounded"
            >
              <span>
                <strong>{dato.tipo}:</strong>{" "}
                {dato.telefono || dato.correo || dato.direccion}
              </span>

              <button
                onClick={() => eliminarDato(dato.id_dato_contacto)}
                className="btn btn-outline-danger btn-sm py-0 px-2"
                title="Quitar dato"
              >
                x
              </button>
            </li>
          ))}
      </ul>
    </li>
  );
}