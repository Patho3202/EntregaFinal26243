import React, { createContext, useContext, useState, useMemo } from "react";

export const CartContext = createContext();

const limpiarPrecio = (precioString) => {
  if (typeof precioString === "number") return Math.round(precioString);

  const str = String(precioString)
    .replace(/\./g, "")
    .replace(/,/g, ".");

  const num = parseFloat(str);
  return isNaN(num) ? 0 : Math.round(num);
};

const normalizarItem = (item) => {
  const tieneStock =
    item.stock !== undefined && item.stock !== null && item.stock !== "";
  const stockNumero = tieneStock ? Number(item.stock) : null;

  return {
    ...item,
    precio: limpiarPrecio(item.precio),
    stock: stockNumero !== null && !Number.isNaN(stockNumero) ? stockNumero : null,
    cantidad: item.cantidad !== undefined ? Number(item.cantidad) : 1,
  };
};

export function CartProvider({ children }) {
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto) => {
    const limpio = normalizarItem(producto);

    setCarrito((prev) => {
      const existente = prev.find((i) => String(i.id) === String(limpio.id));

      if (existente) {
        return prev.map((i) => {
          if (String(i.id) !== String(limpio.id)) return i;
          const nuevaCantidad = Number(i.cantidad) + 1;
          if (i.stock !== null && nuevaCantidad > i.stock) {
            return i;
          }
          return { ...i, cantidad: nuevaCantidad };
        });
      }

      if (limpio.stock !== null && limpio.stock <= 0) {
        return prev;
      }

      return [...prev, limpio];
    });
  };

  const agregarCantidad = (id) => {
    setCarrito((currentCarrito) =>
      currentCarrito.map((item) => {
        if (String(item.id) !== String(id)) return item;
        const nuevaCantidad = Number(item.cantidad) + 1;
        if (item.stock !== null && nuevaCantidad > item.stock) {
          return item;
        }
        return { ...item, cantidad: nuevaCantidad };
      })
    );
  };

  const quitarCantidad = (id) => {
    setCarrito((currentCarrito) =>
      currentCarrito
        .map((item) =>
          String(item.id) === String(id)
            ? { ...item, cantidad: Number(item.cantidad) - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((i) => String(i.id) !== String(id)));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const total = useMemo(() => {
    return carrito.reduce((sum, item) => {
      const p = Number(item.precio) || 0;
      const q = Number(item.cantidad) || 0;
      return sum + p * q;
    }, 0);
  }, [carrito]);

  return (
    <CartContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        agregarCantidad,
        quitarCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCartContext debe usarse dentro de CartProvider");
  }
  return context;
}