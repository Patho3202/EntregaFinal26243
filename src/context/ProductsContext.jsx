import React, { createContext, useState, useContext, useEffect } from 'react';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot
} from 'firebase/firestore';
import { db } from '../firebase/config';

export const ProductsContext = createContext();

const COLECCION_PRODUCTOS = 'productos';

const parsearNumeroPrecio = (valor) => {
  if (typeof valor === 'number') return valor;
  if (!valor) return NaN;
  const limpio = valor.toString().trim().replace(/\./g, '').replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(limpio)) return NaN;
  return parseFloat(limpio);
};

export const ProductsProvider = ({ children }) => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const validarProducto = (producto) => {
    const errores = {};

    if (!producto.nombre?.trim()) {
      errores.nombre = 'El nombre es obligatorio.';
    }

    const precioNumerico = parsearNumeroPrecio(producto.precio);
    if (!producto.precio?.toString().trim()) {
      errores.precio = 'El precio es obligatorio.';
    } else if (Number.isNaN(precioNumerico) || precioNumerico <= 0) {
      errores.precio = 'Ingresá un precio válido mayor a 0.';
    }

    const stockNumerico = Number(producto.stock);
    if (producto.stock === '' || producto.stock === undefined || producto.stock === null) {
      errores.stock = 'El stock es obligatorio.';
    } else if (!Number.isInteger(stockNumerico) || stockNumerico < 0) {
      errores.stock = 'El stock debe ser un número entero mayor o igual a 0.';
    }

    if (!producto.descripcion?.trim()) {
      errores.descripcion = 'La descripción es obligatoria.';
    } else if (producto.descripcion.trim().length < 10) {
      errores.descripcion = 'Mínimo 10 caracteres.';
    } else if (producto.descripcion.trim().length > 250) {
      errores.descripcion = 'Máximo 250 caracteres.';
    }

    return errores;
  };

  const validar = (producto) => {
    const errores = validarProducto(producto);
    return {
      esValido: Object.keys(errores).length === 0,
      errores
    };
  };

  useEffect(() => {
    const colRef = collection(db, COLECCION_PRODUCTOS);

    const unsubscribe = onSnapshot(
      colRef,
      (snapshot) => {
        const listaProductos = snapshot.docs.map((documento) => {
          const data = documento.data();
          const ordenNumerico =
            data.orden !== undefined &&
            data.orden !== null &&
            data.orden !== '' &&
            !Number.isNaN(Number(data.orden))
              ? Number(data.orden)
              : 0;

          return {
            id: documento.id,
            ...data,
            orden: ordenNumerico
          };
        });

        listaProductos.sort((a, b) => {
          if (a.orden !== b.orden) {
            return a.orden - b.orden;
          }
          return a.id.localeCompare(b.id);
        });

        setProductos(listaProductos);
        setError(null);
        setCargando(false);
      },
      (err) => {
        console.error('Error al cargar productos desde Firestore:', err);
        setError('Hubo un problema al cargar los productos.');
        setCargando(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const agregarProducto = async (nuevoProducto) => {
    const colRef = collection(db, COLECCION_PRODUCTOS);
    const { id, categoria, avatar, ...resto } = nuevoProducto;

    const maxOrdenActual = productos.reduce((max, item) => {
      const val = Number(item.orden) || 0;
      return val > max ? val : max;
    }, 0);

    const payload = {
      nombre: resto.nombre.trim(),
      descripcion: resto.descripcion.trim(),
      imagen: (resto.imagen || avatar || '').trim(),
      precio: parsearNumeroPrecio(resto.precio),
      stock: Number(resto.stock),
      orden: maxOrdenActual + 1
    };

    const docRef = await addDoc(colRef, payload);
    return { id: docRef.id, ...payload };
  };

  const editarProducto = async (productoActualizado) => {
    const { id, categoria, avatar, orden, ...resto } = productoActualizado;
    if (!id) {
      throw new Error('Falta el ID del producto para editar.');
    }

    const existente = productos.find((item) => String(item.id) === String(id));
    const ordenAProservar =
      orden !== undefined && orden !== null && orden !== '' && !Number.isNaN(Number(orden))
        ? Number(orden)
        : existente?.orden ?? 0;

    const payload = {
      nombre: resto.nombre.trim(),
      descripcion: resto.descripcion.trim(),
      imagen: (resto.imagen || avatar || '').trim(),
      precio: parsearNumeroPrecio(resto.precio),
      stock: Number(resto.stock),
      orden: ordenAProservar
    };

    const docRef = doc(db, COLECCION_PRODUCTOS, id);
    await updateDoc(docRef, payload);
    return { id, ...payload };
  };

  const eliminarProducto = async (id) => {
    if (!id) {
      throw new Error('Falta el ID del producto para eliminar.');
    }
    const docRef = doc(db, COLECCION_PRODUCTOS, id);
    await deleteDoc(docRef);
  };

  return (
    <ProductsContext.Provider
      value={{
        productos,
        cargando,
        error,
        agregarProducto,
        editarProducto,
        eliminarProducto,
        validarProducto,
        validar
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error('useProducts debe ser usado dentro de un ProductsProvider');
  }
  return context;
};