// import { useNavigate } from "react-router-dom";
// import { useAuthContext } from '../context/AuthContext';
// import { useCartContext } from '../context/CartContext';
// import Swal from 'sweetalert2';


// export default function Pagar() {
//   const { usuario, cerrarSesion } = useAuthContext();
//   const { carrito, total, vaciarCarrito } = useCartContext();
//   const navigate = useNavigate();

//   const tokenActual = localStorage.getItem('authToken');

//   // Función para finalizar compra
//   const comprar = () => {
//   Swal.fire({
//     title: '¡Compra realizada con éxito!',
//     text: 'Gracias por tu compra. Te enviaremos el detalle por correo.',
//     icon: 'success',
//     confirmButtonText: 'Aceptar',
//     confirmButtonColor: '#28a745',
//   }).then(() => {
//     vaciarCarrito(); // Limpiar carrito después de confirmar
//     navigate("/productos");
//   });
// };


//   return (
//     <div>
//       {/* Info del usuario */}
//       <div>
//         <h2>Hola {usuario.nombre}</h2>
//         <p>Email: {usuario.email}</p>
       
//         {/* Estilo para el Token */}
//         <div style={{
//           background: '#f0f0f0',
//           padding: '8px',
//           borderRadius: '4px',
//           margin: '10px 0',
//           fontSize: '12px',
//           wordBreak: 'break-all'
//         }}>
//           <strong>Token:</strong> {tokenActual}
//         </div>
//         <button onClick={cerrarSesion}>Cerrar sesión</button>
//         <hr />
//       </div>

//       {/* Carrito */}
//       <div>
//         <h2>Tu compra:</h2>

//         {carrito.length > 0 ? (
//           <>
//             {carrito.map((producto) => {
//               const cantidad = Number(producto.cantidad || 1);
//               const precioUnitario = Number(producto.precio || 0);
//               const subtotal = cantidad * precioUnitario;
//               return (
//                 <div key={producto.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
//                   <img src={producto.avatar} alt={producto.nombre} width="60" />
//                   <div>
//                     <div>{producto.nombre}</div>
//                     <div>Precio unidad: ${Number(precioUnitario).toFixed(3)}</div>
//                     <div>Cantidad: {cantidad}</div>
//                     <div><strong>Subtotal: ${Number(subtotal).toFixed(3)}</strong></div>
//                   </div>
//                 </div>
//               );
//             })}
//             <h3>Total a pagar: ${Number(total).toFixed(3)}</h3>
//           </>

//         ) : (
//           <p>No hay productos en el carrito</p>
//         )}
//       </div>
      
//       <div>
//         {carrito.length > 0 && (
//           <button onClick={comprar}>Confirmar y Pagar</button>
//         )}
//         <button onClick={() => navigate("/productos")}>
//           {carrito.length > 0 ? "Seguir Comprando" : "Volver a Productos"}
//         </button>
//       </div>
//     </div>
//   );
// }


import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";
import { useCartContext } from "../context/CartContext";
import Swal from "sweetalert2";

export default function Pagar() {
  const { usuario, cerrarSesion } = useAuthContext();
  const { carrito, total, vaciarCarrito } = useCartContext();
  const navigate = useNavigate();

  const tokenActual = localStorage.getItem("authToken");

  const formatearMoneda = (numero) => {
    const num = Math.round(Number(numero)) || 0;
    return num.toLocaleString("es-AR");
  };

  const comprar = () => {
    Swal.fire({
      title: "¡Compra realizada con éxito!",
      text: "Gracias por tu compra. Te enviaremos el detalle por correo.",
      icon: "success",
      confirmButtonText: "Aceptar",
      confirmButtonColor: "#28a745",
    }).then(() => {
      vaciarCarrito();
      navigate("/productos");
    });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      {/* Info del usuario */}
      <div>
        <h2>Hola {usuario?.nombre || "Usuario"}</h2>
        <p>Email: {usuario?.email || ""}</p>

        {/* Estilo para el Token */}
        <div
          style={{
            background: "#f0f0f0",
            padding: "8px",
            borderRadius: "4px",
            margin: "10px 0",
            fontSize: "12px",
            wordBreak: "break-all",
          }}
        >
          <strong>Token:</strong> {tokenActual}
        </div>
        <button onClick={cerrarSesion}>Cerrar sesión</button>
        <hr />
      </div>

      {/* Carrito */}
      <div>
        <h2>Tu compra:</h2>

        {carrito.length > 0 ? (
          <>
            {carrito.map((producto) => {
              const cantidad = Number(producto.cantidad || 1);
              const precioUnitario = Number(producto.precio || 0);
              const subtotal = cantidad * precioUnitario;

              return (
                <div
                  key={producto.id}
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    padding: "10px 0",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {producto.imagen && (
                    <img
                      src={producto.imagen}
                      alt={producto.nombre}
                      width="60"
                      style={{ borderRadius: "4px", objectFit: "cover" }}
                    />
                  )}
                  <div>
                    <div><strong>{producto.nombre}</strong></div>
                    <div>Precio unidad: ${formatearMoneda(precioUnitario)}</div>
                    <div>Cantidad: {cantidad}</div>
                    <div>
                      <strong>Subtotal: ${formatearMoneda(subtotal)}</strong>
                    </div>
                  </div>
                </div>
              );
            })}
            <h3 style={{ marginTop: "16px" }}>
              Total a pagar: ${formatearMoneda(total)}
            </h3>
          </>
        ) : (
          <p>No hay productos en el carrito</p>
        )}
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        {carrito.length > 0 && (
          <button
            onClick={comprar}
            style={{
              padding: "10px 20px",
              background: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Confirmar y Pagar
          </button>
        )}
        <button
          onClick={() => navigate("/productos")}
          style={{
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          {carrito.length > 0 ? "Seguir Comprando" : "Volver a Productos"}
        </button>
      </div>
    </div>
  );
}