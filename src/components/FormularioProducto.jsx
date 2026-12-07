
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext';
import Swal from 'sweetalert2';

const estadoInicial = {
  id: '',
  nombre: '',
  imagen: '',
  descripcion: '',
  precio: '',
  stock: '',
  orden: undefined
};

function FormularioProducto() {
  const navigate = useNavigate();
  const location = useLocation();
  const { agregarProducto, editarProducto, validar } = useProducts();

  const productoRecibido = location.state?.producto;
  const modo = productoRecibido ? 'editar' : 'agregar';

  const [producto, setProducto] = useState(estadoInicial);
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (modo === 'editar' && productoRecibido) {
      setProducto({
        id: productoRecibido.id || '',
        nombre: productoRecibido.nombre || '',
        imagen: productoRecibido.imagen || productoRecibido.avatar || '',
        descripcion: productoRecibido.descripcion || '',
        precio: productoRecibido.precio ?? '',
        stock: productoRecibido.stock ?? '',
        orden: productoRecibido.orden
      });
    } else {
      setProducto(estadoInicial);
    }
  }, [modo, productoRecibido]);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    if (name === 'descripcion' && value.length > 250) return;

    setProducto((prev) => ({ ...prev, [name]: value }));

    if (errores[name]) {
      setErrores((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validarFormulario = () => {
    const resultado = validar(producto);
    setErrores(resultado.errores);
    return resultado.esValido;
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    setCargando(true);
    try {
      if (modo === 'agregar') {
        const nuevoProducto = await agregarProducto(producto);
        await Swal.fire({
          icon: 'success',
          title: '¡Producto Agregado!',
          text: `"${nuevoProducto.nombre}" se ha guardado correctamente.`,
          confirmButtonColor: 'darkolivegreen'
        });
        setProducto(estadoInicial);
        navigate('/productos');
      } else {
        await editarProducto(producto);
        await Swal.fire({
          icon: 'success',
          title: '¡Producto Actualizado!',
          text: `"${producto.nombre}" se ha actualizado correctamente.`,
          confirmButtonColor: 'darkolivegreen'
        });
        navigate('/productos');
      }

      setErrores({});
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error de operación',
        text: `Hubo un problema al ${modo === 'editar' ? 'actualizar' : 'agregar'} el producto.`,
        confirmButtonColor: '#b22222'
      });
      console.error('Error:', error);
    } finally {
      setCargando(false);
    }
  };

  const cancelarEdicion = () => {
    navigate('/productos');
  };

  return (
    <form onSubmit={manejarEnvio} style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h2>{modo === 'editar' ? 'Editar' : 'Agregar'} Producto</h2>

      {modo === 'editar' && productoRecibido && (
        <p style={{ color: '#666', fontStyle: 'italic' }}>
          Editando: {productoRecibido.nombre}
        </p>
      )}

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Nombre: *
        </label>
        <input
          type="text"
          name="nombre"
          value={producto.nombre}
          onChange={manejarCambio}
          disabled={cargando}
          style={{
            width: '100%',
            padding: '8px',
            border: `1px solid ${errores.nombre ? 'red' : '#ccc'}`,
            borderRadius: '4px'
          }}
          placeholder="Ingrese el nombre del producto"
        />
        {errores.nombre && <p style={{ color: 'red', margin: '5px 0', fontSize: '14px' }}>{errores.nombre}</p>}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Imagen (URL):
        </label>
        <input
          type="text"
          name="imagen"
          value={producto.imagen}
          onChange={manejarCambio}
          disabled={cargando}
          placeholder="https://..."
          style={{
            width: '100%',
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Descripción: *
        </label>
        <textarea
          name="descripcion"
          value={producto.descripcion}
          onChange={manejarCambio}
          rows="4"
          disabled={cargando}
          maxLength="250"
          placeholder="Mínimo 10 caracteres, máximo 250 caracteres"
          style={{
            width: '100%',
            padding: '8px',
            border: `1px solid ${errores.descripcion ? 'red' : '#ccc'}`,
            borderRadius: '4px',
            resize: 'vertical'
          }}
        />
        <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
          {producto.descripcion.length}/250 caracteres
        </div>
        {errores.descripcion && (
          <p style={{ color: 'red', margin: '5px 0', fontSize: '14px' }}>{errores.descripcion}</p>
        )}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }} translate="no">
          Stock: *
        </label>
        <input
          type="text"
          name="stock"
          value={producto.stock}
          onChange={manejarCambio}
          disabled={cargando}
          placeholder="Ej: 20"
          inputMode="numeric"
          style={{
            width: '100%',
            padding: '8px',
            border: `1px solid ${errores.stock ? 'red' : '#ccc'}`,
            borderRadius: '4px'
          }}
        />
        {errores.stock && <p style={{ color: 'red', margin: '5px 0', fontSize: '14px' }}>{errores.stock}</p>}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Precio: *
        </label>
        <input
          type="text"
          name="precio"
          value={producto.precio}
          onChange={manejarCambio}
          disabled={cargando}
          placeholder="Ej: 40000"
          inputMode="decimal"
          style={{
            width: '100%',
            padding: '8px',
            border: `1px solid ${errores.precio ? 'red' : '#ccc'}`,
            borderRadius: '4px'
          }}
        />
        {errores.precio && <p style={{ color: 'red', margin: '5px 0', fontSize: '14px' }}>{errores.precio}</p>}
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button
          type="submit"
          disabled={cargando}
          style={{
            flex: 1,
            padding: '12px',
            backgroundColor: cargando ? '#ccc' : 'darkolivegreen',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            cursor: cargando ? 'not-allowed' : 'pointer'
          }}
        >
          {cargando
            ? (modo === 'editar' ? 'Actualizando...' : 'Agregando...')
            : (modo === 'editar' ? 'Confirmar Cambios' : 'Agregar Producto')
          }
        </button>

        {modo === 'editar' && (
          <button
            type="button"
            onClick={cancelarEdicion}
            style={{
              flex: 1,
              padding: '12px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Cancelar
          </button>
        )}
      </div>

      <p>(*) Campos obligatorios</p>
    </form>
  );
}

export default FormularioProducto;