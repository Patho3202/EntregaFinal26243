import React, { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";

export default function DetalleProductos() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { productos, cargando } = useProducts();
  const [hoverVolver, setHoverVolver] = useState(false);

  const productoDesdeState = location.state?.producto;
  const productoEncontrado =
    productoDesdeState ||
    productos.find((item) => String(item.id) === String(id));

  const indiceEnLista = productos.findIndex(
    (item) => String(item.id) === String(productoEncontrado?.id ?? id)
  );
  const numeroId =
    location.state?.numeroId || (indiceEnLista >= 0 ? indiceEnLista + 1 : 1);

  if (cargando && !productoEncontrado) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <p>Cargando detalles del producto...</p>
      </div>
    );
  }

  if (!productoEncontrado) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>Producto no encontrado</h2>
        <button
          type="button"
          onClick={() => navigate("/productos")}
          onMouseEnter={() => setHoverVolver(true)}
          onMouseLeave={() => setHoverVolver(false)}
          style={{
            marginTop: "1rem",
            padding: "0.6rem 1.5rem",
            backgroundColor: hoverVolver ? "#8e1919" : "#b22222",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontWeight: "600",
            fontSize: "0.95rem",
            cursor: "pointer",
            transition: "background-color 0.2s ease",
          }}
        >
          Volver
        </button>
      </div>
    );
  }

  const precioNumerico = Number(productoEncontrado.precio ?? 0);
  const precioFormateado = Number.isNaN(precioNumerico)
    ? productoEncontrado.precio
    : precioNumerico.toLocaleString("es-AR");

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "2rem auto",
        padding: "1.5rem",
        backgroundColor: "#fff",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: "1.25rem", color: "#222" }}>
        Detalles del Producto: {productoEncontrado.nombre}
      </h2>

      {productoEncontrado.imagen && (
        <div style={{ marginBottom: "1.25rem" }}>
          <img
            src={productoEncontrado.imagen}
            alt={productoEncontrado.nombre}
            style={{
              maxWidth: "280px",
              width: "100%",
              height: "auto",
              borderRadius: "6px",
              display: "block",
            }}
          />
        </div>
      )}

      <div style={{ lineHeight: "1.7", color: "#333", fontSize: "0.95rem" }}>
        <p style={{ margin: "0.35rem 0" }}>
          <strong>Nombre:</strong> {productoEncontrado.nombre}
        </p>
        <p style={{ margin: "0.35rem 0" }}>
          <strong>ID:</strong> {numeroId}
        </p>
        <p style={{ margin: "0.35rem 0" }}>
          <strong>Descripción:</strong> {productoEncontrado.descripcion}
        </p>
        <p style={{ margin: "0.35rem 0", color: "#b22222" }}>
          <strong>Precio:</strong> ${precioFormateado}
        </p>
        <p style={{ margin: "0.35rem 0" }}>
          <strong>Stock:</strong> {productoEncontrado.stock ?? 0}
        </p>
      </div>

      <hr
        style={{
          border: "none",
          borderTop: "1px solid #e5e5e5",
          margin: "1.5rem 0 1.25rem 0",
        }}
      />

      <button
        type="button"
        onClick={() => navigate(-1)}
        onMouseEnter={() => setHoverVolver(true)}
        onMouseLeave={() => setHoverVolver(false)}
        style={{
          padding: "0.6rem 1.6rem",
          backgroundColor: hoverVolver ? "#8e1919" : "#b22222",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          fontWeight: "600",
          fontSize: "0.95rem",
          cursor: "pointer",
          transition: "background-color 0.2s ease",
        }}
      >
        Volver
      </button>
    </div>
  );
}