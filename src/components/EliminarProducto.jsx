// import React, { useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';

// function EliminarProducto() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const producto = location.state?.producto;
 
//   const [cargando, setCargando] = useState(false);

//   // Función para eliminar producto
//   const eliminarProducto = async () => {
//     if (!producto) return;
  
//     setCargando(true);
//     try {
//       const respuesta = await
//       fetch(`https://productos-api.free.beeceptor.com/productos/${producto.id}`, {
//         method: 'DELETE',
//       });
     
//       if (!respuesta.ok) {
//         throw new Error('Error al eliminar el producto.');
//       }


//       alert('Producto eliminado correctamente.');
     
//      navigate('/productos');
//      setTimeout(() => {
//       window.location.reload();
//     }, 100);
     
//     } catch (error) {
//       console.error(error.message);
//       alert('Hubo un problema al eliminar el producto.');
//     } finally {
//       setCargando(false);
//     }
//   };

//   const manejarEliminar = () => {
//     const confirmar = window.confirm(
//       `¿Estás seguro de que deseas eliminar el producto "${producto.nombre}"?\n\nEsta acción no se puede deshacer.`
//     );
   
//     if (confirmar) {
//       eliminarProducto();
//     }
//   };


//   return (
//     <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px', textAlign: 'center' }}>
//       <h2 style={{ color: '#dc3545', marginBottom: '20px' }}>Eliminar Producto</h2>
     
//       <div style={{
//         border: '1px solid #ddd',
//         borderRadius: '8px',
//         padding: '20px',
//         marginBottom: '30px',
//         backgroundColor: '#f8f9fa'
//       }}>
//         <h3 style={{ color: '#dc3545' }}>¿Estás seguro de que deseas eliminar este producto?</h3>
       
//         <div style={{ textAlign: 'left', margin: '20px 0' }}>
//           <p><strong>Titulo:</strong> {producto.titulo}</p>
//           <p><strong>Precio:</strong> ${producto.precio}</p>
//           <p><strong>Categoría:</strong> {producto.categoria || 'Sin categoría'}</p>
//           <p><strong>Descripción:</strong> {producto.descripcion}</p>
//           {producto.avatar && (
//             <img
//               src={producto.avatar}
//               alt="Producto a eliminar"
//               style={{ maxWidth: '200px', marginTop: '10px' }}
//             />
//           )}
//         </div>


//         <p style={{ color: '#666', fontStyle: 'italic' }}>
//           Esta acción no se puede deshacer. El producto será eliminado permanentemente.
//         </p>
//       </div>


//       <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
//         <button
//           onClick={manejarEliminar}
//           disabled={cargando}
//           style={{
//             padding: '12px 24px',
//             backgroundColor: cargando ? '#ccc' : '#dc3545',
//             color: 'white',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: cargando ? 'not-allowed' : 'pointer',
//             fontSize: '16px'
//           }}
//         >
//           {cargando ? 'Eliminando...' : 'Sí, Eliminar'}
//         </button>
       
//         <button
//           onClick={() => navigate('/productos')}
//           disabled={cargando}
//           style={{
//             padding: '12px 24px',
//             backgroundColor: cargando ? '#ccc' : '#6c757d',
//             color: 'white',
//             border: 'none',
//             borderRadius: '4px',
//             cursor: cargando ? 'not-allowed' : 'pointer',
//             fontSize: '16px'
//           }}
//         >
//           Cancelar
//         </button>
//       </div>
//     </div>
//   );
// } export default EliminarProducto;

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductsContext';
import Swal from 'sweetalert2';

function EliminarProducto() {
  const location = useLocation();
  const navigate = useNavigate();
  const { eliminarProducto } = useProducts();

  const producto = location.state?.producto;
  const [cargando, setCargando] = useState(false);

  if (!producto) {
    return (
      <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px', textAlign: 'center' }}>
        <p>No se seleccionó ningún producto para eliminar.</p>
        <button
          onClick={() => navigate('/productos')}
          style={{ padding: '10px 20px', cursor: 'pointer' }}
        >
          Volver a Productos
        </button>
      </div>
    );
  }

  const ejecutarEliminacion = async () => {
    setCargando(true);
    try {
      await eliminarProducto(producto.id);
      await Swal.fire({
        icon: 'success',
        title: 'Producto eliminado',
        text: `"${producto.nombre}" fue eliminado de Firestore.`,
        confirmButtonColor: 'darkolivegreen'
      });
      navigate('/productos');
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Hubo un problema al eliminar el producto.',
        confirmButtonColor: '#b22222'
      });
    } finally {
      setCargando(false);
    }
  };

  const manejarEliminar = async () => {
    const resultado = await Swal.fire({
      title: `¿Eliminar "${producto.nombre}"?`,
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    });

    if (resultado.isConfirmed) {
      ejecutarEliminacion();
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px', textAlign: 'center' }}>
      <h2 style={{ color: '#dc3545', marginBottom: '20px' }}>Eliminar Producto</h2>

      <div
        style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '30px',
          backgroundColor: '#f8f9fa'
        }}
      >
        <h3 style={{ color: '#dc3545' }}>¿Estás seguro de que deseas eliminar este producto?</h3>

        <div style={{ textAlign: 'left', margin: '20px 0' }}>
          <p><strong>Nombre:</strong> {producto.nombre}</p>
          <p><strong>ID:</strong> {producto.id}</p>
          <p><strong>Precio:</strong> ${Number(producto.precio ?? 0).toLocaleString('es-AR')}</p>
          <p><strong>Stock:</strong> {producto.stock ?? 0}</p>
          <p><strong>Descripción:</strong> {producto.descripcion}</p>
          {producto.imagen && (
            <img
              src={producto.imagen}
              alt={producto.nombre}
              style={{ maxWidth: '200px', marginTop: '10px', borderRadius: '4px' }}
            />
          )}
        </div>

        <p style={{ color: '#666', fontStyle: 'italic' }}>
          Esta acción no se puede deshacer. El producto será eliminado permanentemente.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button
          onClick={manejarEliminar}
          disabled={cargando}
          style={{
            padding: '12px 24px',
            backgroundColor: cargando ? '#ccc' : '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: cargando ? 'not-allowed' : 'pointer',
            fontSize: '16px'
          }}
        >
          {cargando ? 'Eliminando...' : 'Sí, Eliminar'}
        </button>

        <button
          onClick={() => navigate('/productos')}
          disabled={cargando}
          style={{
            padding: '12px 24px',
            backgroundColor: cargando ? '#ccc' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: cargando ? 'not-allowed' : 'pointer',
            fontSize: '16px'
          }}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}

export default EliminarProducto;