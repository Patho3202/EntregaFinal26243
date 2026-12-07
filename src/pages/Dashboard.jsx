import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { useProducts } from "../context/ProductsContext";
import "./Dashboard.css";

export default function Dashboard() {
  const { usuario, rol, cerrarSesion } = useAuthContext();
  const { productos } = useProducts();
  const navigate = useNavigate();

  const [accionPendiente, setAccionPendiente] = useState(null); // "modificar" | "eliminar" | null
  const [productoSeleccionadoId, setProductoSeleccionadoId] = useState("");

  const nombreUsuario =
    typeof usuario === "string"
      ? usuario
      : usuario?.nombre || usuario?.email || "admin";

  const etiquetaRol = typeof rol === "string" && rol ? ` (${rol})` : "";

  const manejarCerrarSesion = async () => {
    await cerrarSesion();
    navigate("/iniciar-sesion");
  };

  const irAAgregar = () => {
    navigate("/formulario-producto", {
      state: { producto: null, modo: "agregar" },
    });
  };

  const prepararSeleccion = (tipoAccion) => {
    setAccionPendiente(tipoAccion);
    if (!productoSeleccionadoId && productos.length > 0) {
      setProductoSeleccionadoId(String(productos[0].id));
    }
  };

  const confirmarProducto = () => {
    const prod = productos.find(
      (item) => String(item.id) === String(productoSeleccionadoId)
    );
    if (!prod) return;

    if (accionPendiente === "modificar") {
      navigate("/formulario-producto", {
        state: { producto: prod, modo: "editar" },
      });
    } else if (accionPendiente === "eliminar") {
      navigate("/eliminar-producto", {
        state: { producto: prod },
      });
    }
  };

  return (
    <section className="dashboard-container">
      <h1 className="dashboard-titulo">Dashboard Administrativo</h1>

      <div className="dashboard-card">
        <p className="dashboard-sesion">
          <strong>Sesión iniciada como:</strong> {nombreUsuario}
          {etiquetaRol}
        </p>

        <h2 className="dashboard-subtitulo">Acciones de Productos:</h2>

        <div className="dashboard-acciones">
          <button
            type="button"
            onClick={irAAgregar}
            className="dashboard-btn dashboard-btn-rojo"
          >
            + Agregar
          </button>

          <button
            type="button"
            onClick={() => prepararSeleccion("modificar")}
            className="dashboard-btn dashboard-btn-naranja"
          >
            ✎ Modificar
          </button>

          <button
            type="button"
            onClick={() => prepararSeleccion("eliminar")}
            className="dashboard-btn dashboard-btn-oscuro"
          >
            🗑 Eliminar
          </button>
        </div>

        {accionPendiente && (
          <div className="dashboard-selector-box">
            <p className="dashboard-selector-titulo">
              {accionPendiente === "modificar"
                ? "Elegí el producto que querés modificar:"
                : "Elegí el producto que querés eliminar:"}
            </p>

            {productos.length === 0 ? (
              <p className="dashboard-vacio">No hay productos cargados.</p>
            ) : (
              <div className="dashboard-selector-fila">
                <select
                  value={productoSeleccionadoId}
                  onChange={(e) => setProductoSeleccionadoId(e.target.value)}
                  className="dashboard-select"
                >
                  {productos.map((prod, idx) => (
                    <option key={prod.id} value={String(prod.id)}>
                      #{idx + 1} - {prod.nombre} (Stock: {prod.stock ?? 0})
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={confirmarProducto}
                  className="dashboard-btn dashboard-btn-verde"
                >
                  Continuar
                </button>

                <button
                  type="button"
                  onClick={() => setAccionPendiente(null)}
                  className="dashboard-btn dashboard-btn-gris"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        )}

        <hr className="dashboard-divisor" />

        <button
          type="button"
          onClick={manejarCerrarSesion}
          className="dashboard-btn dashboard-btn-rojo"
        >
          Cerrar sesión
        </button>
      </div>
    </section>
  );
}