import React from "react";
import { useNavigate } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import "./Carrito.css";

export default function Carrito() {
  const {
    carrito,
    vaciarCarrito,
    agregarCantidad,
    quitarCantidad,
    eliminarDelCarrito,
    total,
  } = useCartContext();

  const navigate = useNavigate();

  const irAPagar = () => {
    navigate("/pagar", { state: { carrito } });
  };

  const formatearMoneda = (numero) => {
    const num = Math.round(Number(numero)) || 0;
    return num.toLocaleString("es-AR");
  };

  return (
    <section className="carrito-section">
      <hr className="carrito-divisor" />
      <h2 className="carrito-titulo">Carrito de Compras</h2>

      {carrito.length === 0 ? (
        <p className="carrito-vacio">El carrito está vacío. ¡Añade algunos productos!</p>
      ) : (
        <>
          <div className="carrito-lista">
            {carrito.map((item) => {
              const precioNum = Number(item.precio) || 0;
              const cantidadNum = Number(item.cantidad) || 0;
              const subtotalNum = precioNum * cantidadNum;
              const sinStockMaximo =
                item.stock !== null &&
                item.stock !== undefined &&
                cantidadNum >= Number(item.stock);

              return (
                <div key={item.id} className="carrito-item">
                  <div className="carrito-item-info">
                    <span className="carrito-item-nombre">{item.nombre}</span>
                    <span className="carrito-item-pu">
                      Precio Unitario: ${formatearMoneda(precioNum)}
                    </span>
                  </div>

                  <div className="carrito-item-controles">
                    <button
                      type="button"
                      className="carrito-btn-cant"
                      onClick={() => quitarCantidad(item.id)}
                      aria-label="Restar unidad"
                    >
                      -
                    </button>
                    <span className="carrito-item-cantidad">{cantidadNum}</span>
                    <button
                      type="button"
                      className="carrito-btn-cant"
                      onClick={() => agregarCantidad(item.id)}
                      disabled={sinStockMaximo}
                      aria-label="Sumar unidad"
                    >
                      +
                    </button>
                  </div>

                  <div className="carrito-item-subtotal">
                    <span className="carrito-subt-label">Subtotal</span>
                    <span className="carrito-subt-valor">
                      ${formatearMoneda(subtotalNum)}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="carrito-btn-eliminar"
                    onClick={() => eliminarDelCarrito(item.id)}
                    aria-label="Eliminar producto"
                  >
                    X
                  </button>
                </div>
              );
            })}
          </div>

          <div className="carrito-resumen">
            <div className="carrito-total-box">
              <h3 className="carrito-total-texto" translate="no">
                Total FINAL: <span>${formatearMoneda(total)}</span>
              </h3>
            </div>

            <div className="carrito-acciones">
              <button
                type="button"
                className="carrito-btn-vaciar"
                onClick={vaciarCarrito}
              >
                Vaciar Carrito
              </button>
              <button
                type="button"
                className="carrito-btn-pagar"
                onClick={irAPagar}
              >
                Pagar
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}