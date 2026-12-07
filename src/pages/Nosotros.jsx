// import React from 'react';
// import fotoLuis from '../assets/Luis.jpg';
// import fotoLaura from '../assets/Laura.jpg';
// import fotoAlina from '../assets/Alina.jpg';

// function Nosotros() {
//   const equipo = [
//     {
//       nombre: 'Luis González',
//       puesto: 'VENDEDOR TÉCNICO',
//       descripcion: 'Te brinda asesoramiento técnico para elegir el mejor producto según tus necesidades.',
//       email: 'luisgonzalez@compumundo.com',
//       avatar: fotoLuis
//     },
//     {
//       nombre: 'Alina López',
//       puesto: 'ATENCIÓN AL CLIENTE',
//       descripcion: 'Te brinda atención personalizada para resolver tus dudas y necesidades.',
//       email: 'alinalopez@compumundo.com',
//       avatar: fotoAlina
//     },
//     {
//       nombre: 'Laura Pérez',
//       puesto: 'DEPÓSITO Y LOGÍSTICA',
//       descripcion: 'Gestiona cada una de las ventas y prepara las entregas.',
//       email: 'lauraperez@compumundo.com',
//       avatar: fotoLaura
//     }
//   ];

//   return (
//     <section style={styles.page}>
//       <div style={styles.container}>
//         {/* Encabezado de la sección */}
//         <header style={styles.header}>
//           <span style={styles.subtitle}>CONOCENOS</span>
//           <h1 style={styles.title}>NUESTRO EQUIPO</h1>
//           <p style={styles.intro}>
//             En CompuMundo trabajamos todos los días para ofrecerte la mejor tecnología,
//             asesoramiento especializado y entregas rápidas y seguras.
//           </p>
//         </header>

//         {/* Grilla de tarjetas del equipo */}
//         <div style={styles.cardsGrid}>
//           {equipo.map((persona, index) => (
//             <div key={index} style={styles.card}>
//               <img src={persona.avatar} alt={persona.nombre} style={styles.avatar} />
//               <h2 style={styles.nombre}>{persona.nombre}</h2>
//               <span style={styles.puesto}>{persona.puesto}</span>
//               <p style={styles.descripcion}>{persona.descripcion}</p>
//               <a href={`mailto:${persona.email}`} style={styles.email}>
//                 {persona.email}
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// const styles = {
//   page: {
//     padding: '45px 15px 60px 15px',
//     fontFamily: 'Segoe UI, sans-serif',
//     textAlign: 'center',
//     flex: 1
//   },
//   container: {
//     maxWidth: '1000px',
//     margin: '0 auto'
//   },
//   header: {
//     backgroundColor: '#b22222',
//     color: '#ffffff',
//     padding: '30px 20px',
//     borderRadius: '10px',
//     marginBottom: '35px',
//     boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)',
//     border: '1px solid #8b0000'
//   },
//   subtitle: {
//     display: 'block',
//     fontSize: '0.75rem',
//     color: '#ffdd57',
//     fontWeight: 'bold',
//     letterSpacing: '1.5px',
//     marginBottom: '6px'
//   },
//   title: {
//     fontSize: '1.6rem',
//     color: '#ffffff',
//     letterSpacing: '1.5px',
//     margin: '0 0 12px 0'
//   },
//   intro: {
//     fontSize: '0.95rem',
//     color: '#f0f0f0',
//     maxWidth: '650px',
//     margin: '0 auto',
//     lineHeight: '1.5'
//   },
//   cardsGrid: {
//     display: 'grid',
//     gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
//     gap: '24px',
//     justifyContent: 'center'
//   },
//   card: {
//     backgroundColor: '#8b0000',
//     border: '1px solid #c0392b',
//     borderRadius: '8px',
//     padding: '28px 20px',
//     display: 'flex',
//     flexDirection: 'column',
//     alignItems: 'center',
//     boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
//   },
//   avatar: {
//     width: '90px',
//     height: '90px',
//     borderRadius: '50%',
//     objectFit: 'cover',
//     border: '3px solid #ffdd57',
//     marginBottom: '14px'
//   },
//   nombre: {
//     fontSize: '1.15rem',
//     margin: '5px 0 4px 0',
//     color: '#ffffff'
//   },
//   puesto: {
//     fontSize: '0.72rem',
//     color: '#ffdd57',
//     fontWeight: 'bold',
//     letterSpacing: '0.8px',
//     marginBottom: '12px'
//   },
//   descripcion: {
//     fontSize: '0.88rem',
//     color: '#f0f0f0',
//     lineHeight: '1.45',
//     margin: '0 0 18px 0'
//   },
//   email: {
//     fontSize: '0.82rem',
//     color: '#ffdd57',
//     textDecoration: 'underline',
//     marginTop: 'auto'
//   }
// };

// export default Nosotros;


import React from 'react';
import fotoLuis from '../assets/Luis.jpg';
import fotoLaura from '../assets/Laura.jpg';
import fotoAlina from '../assets/Alina.jpg';
import './Nosotros.css';

function Nosotros() {
  const equipo = [
    {
      nombre: 'Luis González',
      puesto: 'VENDEDOR TÉCNICO',
      descripcion: 'Te brinda asesoramiento técnico para elegir el mejor producto según tus necesidades.',
      email: 'luisgonzalez@compumundo.com',
      avatar: fotoLuis
    },
    {
      nombre: 'Alina López',
      puesto: 'ATENCIÓN AL CLIENTE',
      descripcion: 'Te brinda atención personalizada para resolver tus dudas y necesidades.',
      email: 'alinalopez@compumundo.com',
      avatar: fotoAlina
    },
    {
      nombre: 'Laura Pérez',
      puesto: 'DEPÓSITO Y LOGÍSTICA',
      descripcion: 'Gestiona cada una de las ventas y prepara las entregas.',
      email: 'lauraperez@compumundo.com',
      avatar: fotoLaura
    }
  ];

  return (
    <section className="nosotros-page">
      <div className="nosotros-container">
        <header className="nosotros-header">
          <span className="nosotros-subtitle">CONOCENOS</span>
          <h1 className="nosotros-title">NUESTRO EQUIPO</h1>
          <p className="nosotros-intro">
            En CompuMundo trabajamos todos los días para ofrecerte la mejor tecnología,
            asesoramiento especializado y entregas rápidas y seguras.
          </p>
        </header>

        <div className="nosotros-grid">
          {equipo.map((persona, index) => (
            <div key={index} className="nosotros-card">
              <img src={persona.avatar} alt={persona.nombre} className="nosotros-avatar" />
              <h2 className="nosotros-nombre">{persona.nombre}</h2>
              <span className="nosotros-puesto">{persona.puesto}</span>
              <p className="nosotros-descripcion">{persona.descripcion}</p>
              <a href={`mailto:${persona.email}`} className="nosotros-email">
                {persona.email}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Nosotros;