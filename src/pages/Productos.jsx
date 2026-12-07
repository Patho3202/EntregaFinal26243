import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import CarritoCompras from "./Carrito";
import { useCartContext } from "../context/CartContext";
import { useAuthContext } from "../context/AuthContext";
import { useProducts } from "../context/ProductsContext";

const STORAGE_FAVORITOS = "compumundo_favoritos";

const normalizarTexto = (texto = "") =>
  texto
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

export default function Productos() {
  const { productos, cargando, error } = useProducts();
  const {
    carrito,
    agregarAlCarrito,
    quitarCantidad,
  } = useCartContext();
  const { esAdmin } = useAuthContext();
  const navigate = useNavigate();

  const [busqueda, setBusqueda] = useState("");

  const [favoritos, setFavoritos] = useState(() => {
    try {
      const guardados = localStorage.getItem(STORAGE_FAVORITOS);
      return guardados ? JSON.parse(guardados) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVORITOS, JSON.stringify(favoritos));
    } catch {
      // Ignorar errores de almacenamiento si el navegador los bloquea
    }
  }, [favoritos]);

  const productosConNumero = useMemo(
    () =>
      productos.map((producto, index) => ({
        producto,
        numeroId: index + 1,
      })),
    [productos]
  );

  const productosFiltrados = useMemo(() => {
    const termino = normalizarTexto(busqueda);
    if (!termino) return productosConNumero;

    return productosConNumero.filter(({ producto, numeroId }) => {
      const nombre = normalizarTexto(producto.nombre);
      const descripcion = normalizarTexto(producto.descripcion);
      const idVisual = String(numeroId);

      return (
        nombre.includes(termino) ||
        descripcion.includes(termino) ||
        idVisual === termino
      );
    });
  }, [productosConNumero, busqueda]);

  const toggleFavorito = (idProducto) => {
    const idStr = String(idProducto);
    setFavoritos((prev) =>
      prev.includes(idStr)
        ? prev.filter((id) => id !== idStr)
        : [...prev, idStr]
    );
  };

  const manejarEliminar = (producto) => {
    navigate("/eliminar-producto", { state: { producto } });
  };

  const manejarEditar = (producto) => {
    navigate("/formulario-producto", { state: { producto } });
  };

  if (cargando) return <p style={{ padding: "1.5rem" }}>Cargando productos...</p>;
  if (error) return <p style={{ padding: "1.5rem", color: "#b22222" }}>{error}</p>;

  return (
    <section
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "1.5rem 1rem",
        boxSizing: "border-box",
      }}
    >
      {/* Barra de búsqueda en tiempo real */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
          marginBottom: "1.5rem",
          padding: "0.9rem 1rem",
          backgroundColor: "#fafafa",
          border: "1px solid #ddd",
          borderRadius: "8px",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            minWidth: "240px",
            gap: "0.5rem",
            alignItems: "center",
          }}
        >
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar productos por nombre o descripción..."
            aria-label="Buscar productos"
            style={{
              flex: 1,
              padding: "0.65rem 0.85rem",
              border: "1px solid #ccc",
              borderRadius: "6px",
              fontSize: "0.95rem",
              backgroundColor: "#fff",
              color: "#222",
              boxSizing: "border-box",
            }}
          />

          {busqueda && (
            <button
              type="button"
              onClick={() => setBusqueda("")}
              style={{
                padding: "0.65rem 1rem",
                backgroundColor: "#6c757d",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Limpiar
            </button>
          )}
        </div>

        <span style={{ fontSize: "0.9rem", color: "#555" }}>
          Mostrando <strong>{productosFiltrados.length}</strong> de{" "}
          <strong>{productos.length}</strong> productos
        </span>
      </div>

      {productosFiltrados.length === 0 ? (
        <div
          style={{
            padding: "2rem",
            textAlign: "center",
            backgroundColor: "#fafafa",
            border: "1px solid #e5e5e5",
            borderRadius: "8px",
            color: "#555",
          }}
        >
          <p style={{ margin: "0 0 0.75rem 0" }}>
            No se encontraron productos que coincidan con <strong>"{busqueda}"</strong>.
          </p>
          <button
            type="button"
            onClick={() => setBusqueda("")}
            style={{
              padding: "0.55rem 1.1rem",
              backgroundColor: "#b22222",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Ver todos los productos
          </button>
        </div>
      ) : (
        <ul
          id="lista-productos"
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1rem",
          }}
        >
          {productosFiltrados.map(({ producto, numeroId }) => {
            const itemEnCarrito = carrito.find(
              (prodCarrito) => String(prodCarrito.id) === String(producto.id)
            );
            const cantidadEnCarrito = itemEnCarrito
              ? Number(itemEnCarrito.cantidad) || 0
              : 0;
            const esFavorito = favoritos.includes(String(producto.id));

            return (
              <ProductoItem
                key={producto.id}
                numeroId={numeroId}
                producto={producto}
                esFavorito={esFavorito}
                cantidadEnCarrito={cantidadEnCarrito}
                esAdmin={esAdmin}
                onToggleFavorito={() => toggleFavorito(producto.id)}
                onEditar={() => manejarEditar(producto)}
                onEliminar={() => manejarEliminar(producto)}
                onSumarCantidad={() => agregarAlCarrito(producto)}
                onRestarCantidad={() => quitarCantidad(producto.id)}
              />
            );
          })}
        </ul>
      )}

      <CarritoCompras />
    </section>
  );
}

const ProductoItem = ({
  numeroId,
  producto,
  esFavorito,
  cantidadEnCarrito,
  esAdmin,
  onToggleFavorito,
  onEditar,
  onEliminar,
  onSumarCantidad,
  onRestarCantidad,
}) => {
  const precioNumerico = Number(producto.precio ?? 0);
  const precioFormateado = Number.isNaN(precioNumerico)
    ? producto.precio
    : precioNumerico.toLocaleString("es-AR");

  const stockOriginal = Number(producto.stock ?? 0);
  const stockRestante = Number.isNaN(stockOriginal)
    ? 0
    : Math.max(stockOriginal - cantidadEnCarrito, 0);
  const sinStock = stockRestante <= 0;

  return (
    <li
      className="card"
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        overflow: "hidden",
        padding: "1rem",
        backgroundColor: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        minWidth: 0,
      }}
    >
      <div>
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="card-img-top"
          style={{
            width: "100%",
            height: "160px",
            objectFit: "cover",
            borderRadius: "4px",
          }}
        />

        <div className="card-body" style={{ marginTop: "0.8rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "0.5rem",
              marginBottom: "0.3rem",
            }}
          >
            <h5
              className="card-title"
              style={{ fontSize: "1.1rem", margin: 0 }}
            >
              {producto.nombre}
            </h5>

            <button
              type="button"
              onClick={onToggleFavorito}
              aria-pressed={esFavorito}
              aria-label={
                esFavorito
                  ? `Quitar ${producto.nombre} de favoritos`
                  : `Marcar ${producto.nombre} como favorito`
              }
              title={esFavorito ? "Favorito" : "Marcar como favorito"}
              style={{
                background: "transparent",
                border: "none",
                padding: "0.1rem 0.25rem",
                cursor: "pointer",
                fontSize: "1.35rem",
                lineHeight: 1,
                color: esFavorito ? "#f5b301" : "#bbb",
              }}
            >
              {esFavorito ? "★" : "☆"}
            </button>
          </div>

          <p
            style={{
              fontSize: "0.75rem",
              color: "#888",
              margin: "0 0 0.5rem 0",
            }}
          >
            <strong>ID:</strong> {numeroId}
          </p>

          <p
            className="card-text"
            style={{
              fontSize: "0.85rem",
              color: "#555",
              margin: "0 0 0.6rem 0",
              lineHeight: "1.4",
            }}
          >
            {producto.descripcion}
          </p>

          <p
            className="card-text-price"
            style={{ color: "#b22222", fontSize: "1.1rem", margin: "0.4rem 0" }}
          >
            <strong>Precio: ${precioFormateado}</strong>
          </p>

          <p
            style={{
              fontSize: "0.85rem",
              color: sinStock ? "#b22222" : "#333",
              margin: "0.2rem 0 0.8rem 0",
            }}
          >
            <strong>Stock:</strong> {stockRestante} {sinStock && "(Sin stock)"}
          </p>
        </div>
      </div>

      <div>
        <div
          className="card-buttons-main"
          style={{ display: "flex", justifyContent: "center", marginTop: "0.5rem" }}
        >
          <Link
            to={`/productos/${producto.id}`}
            state={{ producto, numeroId }}
            className="btn btn-details"
            style={{
              width: "100%",
              padding: "0.55rem",
              textAlign: "center",
              background: "#eee",
              textDecoration: "none",
              color: "#333",
              borderRadius: "4px",
              fontSize: "0.88rem",
              fontWeight: "500",
            }}
          >
            Ver detalles
          </Link>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "0.75rem",
            paddingTop: "0.65rem",
            borderTop: "1px solid #eee",
          }}
        >
          <span style={{ fontSize: "0.85rem", color: "#444" }}>
            <strong>En carrito:</strong> {cantidadEnCarrito}
          </span>

          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
            <button
              type="button"
              onClick={onRestarCantidad}
              disabled={cantidadEnCarrito <= 0}
              aria-label="Quitar unidad"
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                background: cantidadEnCarrito <= 0 ? "#f2f2f2" : "#fff",
                cursor: cantidadEnCarrito <= 0 ? "not-allowed" : "pointer",
                fontWeight: "bold",
              }}
            >
              -
            </button>

            <span
              style={{
                minWidth: "20px",
                textAlign: "center",
                fontWeight: "bold",
                fontSize: "0.9rem",
              }}
            >
              {cantidadEnCarrito}
            </span>

            <button
              type="button"
              onClick={onSumarCantidad}
              disabled={sinStock}
              aria-label="Agregar unidad"
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "4px",
                border: "none",
                background: sinStock ? "#aaa" : "#b22222",
                color: "#fff",
                cursor: sinStock ? "not-allowed" : "pointer",
                fontWeight: "bold",
              }}
            >
              +
            </button>
          </div>
        </div>

        {esAdmin && (
          <div className="btn-admin-container" style={{ marginTop: "0.8rem" }}>
            <hr className="admin-hr" />
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                onClick={onEditar}
                className="btn-editar"
                style={{
                  flex: 1,
                  background: "#f39c12",
                  color: "#fff",
                  border: "none",
                  padding: "0.35rem",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Editar
              </button>
              <button
                onClick={onEliminar}
                className="btn-eliminar"
                style={{
                  flex: 1,
                  background: "#e74c3c",
                  color: "#fff",
                  border: "none",
                  padding: "0.35rem",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Eliminar
              </button>
            </div>
          </div>
        )}
      </div>
    </li>
  );
};