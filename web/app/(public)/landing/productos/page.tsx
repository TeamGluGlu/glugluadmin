// app/(public)/landing/productos/page.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';

interface Producto {
  id: number;
  nombre: string;
  litros: number;
  informacion: string;
  precioRecarga: number;
  precioBidonCompleto: number;
  destacado?: boolean;
}

const productos: Producto[] = [
  {
    id: 1,
    nombre: "Bidón",
    litros: 20,
    informacion: "awita tratada con cariño",
    precioRecarga: 10,
    precioBidonCompleto: 25,
    destacado: true,
  },
  {
    id: 2,
    nombre: "Bidón",
    litros: 20,
    informacion: "awita tratada con cariño",
    precioRecarga: 10,
    precioBidonCompleto: 25,
    destacado: true,
  },
  {
    id: 3,
    nombre: "Bidón",
    litros: 20,
    informacion: "awita tratada con cariño",
    precioRecarga: 10,
    precioBidonCompleto: 25,
    destacado: false,
  },
  {
    id: 4,
    nombre: "Bidón",
    litros: 20,
    informacion: "awita tratada con cariño",
    precioRecarga: 10,
    precioBidonCompleto: 25,
    destacado: false,
  },
];

export default function ProductosPage() {
  return (
    <>
      <div className="landing-page">
        {/* NAVBAR */}
        <header className="navbar">
          <div className="nav-inner">
            <div className="nav-logo">
              <Image
                src="/images/gluglu.png"
                alt="GluGlú Logo"
                width={140}
                height={70}
                priority
              />
            </div>

            <nav className="nav-links">
              <Link href="/landing" className="nav-link">
                Inicio
              </Link>
              <Link href="/landing#nosotros" className="nav-link">
                Nosotros
              </Link>
              <Link href="/landing/productos" className="nav-link active">
                Productos
              </Link>
            </nav>
          </div>
        </header>

        {/* PRODUCTOS SECTION */}
        <main>
          <section id="productos" className="productos-section">
            <div className="productos-inner">
              {/* Título */}
              <div className="productos-header">
                <h2 className="productos-title">
                  <span className="quote">"</span>
                  Productos
                  <span className="quote">"</span>
                </h2>
                <p className="productos-subtitle">
                  Tenemos los mejores productos para el bienestar de tu familia
                </p>
              </div>

              {/* Grid de productos */}
              <div className="productos-grid">
                {productos.map((producto) => (
                  <div key={producto.id} className="producto-card">
                    {/* Corona para productos destacados */}
                    {producto.destacado && (
                      <div className="corona">
                        <svg
                          width="28"
                          height="28"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M2 8L6 12L12 4L18 12L22 8V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V8Z"
                            fill="#F59E0B"
                          />
                        </svg>
                      </div>
                    )}

                    {/* Imagen del producto */}
                    <div className="producto-imagen">
                      <Image
                        src="/images/bidon_producto.png"
                        alt={producto.nombre}
                        width={140}
                        height={180}
                        className="bidon-img"
                      />
                    </div>

                    {/* Nombre del producto */}
                    <h3 className="producto-nombre">{producto.nombre}</h3>

                    {/* Línea divisoria */}
                    <div className="divider"></div>

                    {/* Información del producto */}
                    <div className="producto-info">
                      <div className="info-row">
                        <span className="info-label">Litros:</span>
                        <span className="info-value">{producto.litros}</span>
                      </div>

                      <div className="info-row info-descripcion">
                        <span className="info-label">Información:</span>
                        <span className="info-value">{producto.informacion}</span>
                      </div>

                      <div className="info-row">
                        <span className="info-label">Recarga:</span>
                        <span className="info-value">S/. {producto.precioRecarga}</span>
                      </div>

                      <div className="info-row">
                        <span className="info-label">Bidón completo:</span>
                        <span className="info-value">S/. {producto.precioBidonCompleto}</span>
                      </div>
                    </div>

                    {/* Botones */}
                    <div className="producto-botones">
                      <a
                        href={`https://wa.me/51967624007?text=${encodeURIComponent(
                          `¡Hola! Me interesa pedir un ${producto.nombre} de ${producto.litros} litros.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-pedir"
                      >
                        Pedir
                      </a>
                      <a
                        href={`https://wa.me/51967624007?text=${encodeURIComponent(
                          `¡Hola! Estoy interesado en ser distribuidor de GluGlu.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-distribuidor"
                      >
                        Distribuidor
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* HASHTAG */}
        <p className="hashtag">#TomenAwita</p>

        {/* WHATSAPP FLOTANTE */}
        <a
          href="https://wa.me/51967624007"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float"
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="#ffffff"/>
          </svg>
        </a>

        {/* CÍRCULOS DECORATIVOS CELESTES */}
        <div className="decorative-circles">
          <div className="circle circle-1" />
          <div className="circle circle-2" />
          <div className="circle circle-3" />
          <div className="circle circle-4" />
          <div className="circle circle-5" />
          <div className="circle circle-6" />
        </div>
      </div>

      {/* ESTILOS */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700;1,800;1,900&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
            sans-serif;
          background: #ffffff;
          color: #0f172a;
        }

        aside,
        nav[class*='sidebar'],
        div[class*='sidebar'],
        div[class*='Sidebar'] {
          display: none !important;
        }

        main {
          margin-left: 0 !important;
          width: 100% !important;
        }

        .landing-page {
          position: relative;
          min-height: 100vh;
          overflow-x: hidden;
          background: #ffffff;
        }

        /* CÍRCULOS GRANDES DE FONDO */
        .landing-page::before,
        .landing-page::after {
          content: '';
          position: fixed;
          border-radius: 50%;
          background: #e5f6ff;
          z-index: -1;
        }

        .landing-page::before {
          width: 520px;
          height: 520px;
          top: -260px;
          left: -200px;
        }

        .landing-page::after {
          width: 620px;
          height: 620px;
          top: -260px;
          right: -260px;
        }

        /* CÍRCULOS DECORATIVOS CELESTES */
        .decorative-circles {
          position: fixed;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: 0;
        }

        .circle {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(
            circle at 30% 30%,
            rgba(147, 220, 255, 0.15),
            rgba(0, 123, 143, 0.08)
          );
          animation: float-circle 8s ease-in-out infinite;
        }

        .circle-1 {
          width: 180px;
          height: 180px;
          top: 15%;
          left: 8%;
          animation-delay: 0s;
        }

        .circle-2 {
          width: 120px;
          height: 120px;
          top: 45%;
          left: 5%;
          animation-delay: 1.5s;
        }

        .circle-3 {
          width: 200px;
          height: 200px;
          top: 60%;
          right: 10%;
          animation-delay: 3s;
        }

        .circle-4 {
          width: 90px;
          height: 90px;
          top: 25%;
          right: 15%;
          animation-delay: 2s;
        }

        .circle-5 {
          width: 150px;
          height: 150px;
          bottom: 15%;
          left: 35%;
          animation-delay: 4s;
        }

        .circle-6 {
          width: 110px;
          height: 110px;
          top: 70%;
          left: 15%;
          animation-delay: 2.5s;
        }

        @keyframes float-circle {
          0%,
          100% {
            transform: translateY(0px) scale(1);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-25px) scale(1.05);
            opacity: 0.8;
          }
        }

        /* NAVBAR */
        .navbar {
          width: 100%;
          padding: 20px 60px;
          background: transparent;
          position: relative;
          z-index: 10;
        }

        .nav-inner {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 300px 1fr 200px;
          align-items: center;
        }

        .nav-logo {
          z-index: 10;
          padding-left: 60px;
        }

        .nav-links {
          display: flex;
          justify-content: center;
          gap: 60px;
          font-size: 17px;
        }

        .nav-link {
          position: relative;
          text-decoration: none;
          color: #111827;
          font-weight: 400;
          padding-bottom: 6px;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .nav-link.active {
          font-weight: 500;
          color: #2563eb;
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 2px;
          background: #2563eb;
        }

        .nav-link:hover {
          color: #2563eb;
        }

        /* PRODUCTOS SECTION */
        .productos-section {
          padding: 40px 80px 100px;
          position: relative;
          z-index: 1;
        }

        .productos-inner {
          max-width: 1200px;
          margin: 0 auto;
        }

        .productos-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .productos-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 80px;
          font-weight: 800;
          font-style: italic;
          color: #0c4a6e;
          margin-bottom: 12px;
        }

        .productos-title .quote {
          color: #0c4a6e;
          opacity: 0.6;
        }

        .productos-subtitle {
          font-size: 18px;
          color: #64748b;
          font-style: italic;
        }

        /* GRID DE PRODUCTOS */
        .productos-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        /* CARD DE PRODUCTO */
        .producto-card {
          background: #ffffff;
          border-radius: 24px;
          padding: 28px 24px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          display: flex;
          flex-direction: column;
          position: relative;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .producto-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }

        .corona {
          position: absolute;
          top: 16px;
          left: 20px;
        }

        .producto-imagen {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 10px 0 20px;
        }

        .bidon-img {
          object-fit: contain;
          filter: drop-shadow(0 8px 16px rgba(0, 123, 143, 0.2));
        }

        .producto-nombre {
          font-size: 22px;
          font-weight: 700;
          color: #334155;
          text-align: center;
          margin-bottom: 16px;
        }

        .divider {
          border-top: 2px dashed #cbd5e1;
          margin-bottom: 16px;
        }

        .producto-info {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .info-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .info-descripcion {
          flex-direction: column;
          gap: 2px;
        }

        .info-label {
          font-weight: 600;
          color: #0891b2;
          font-size: 14px;
        }

        .info-value {
          color: #475569;
          font-size: 14px;
        }

        .producto-botones {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .btn {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 14px 20px;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-pedir {
          background: linear-gradient(135deg, #0891b2 0%, #0e7490 100%);
          color: #ffffff;
          box-shadow: 0 4px 14px rgba(8, 145, 178, 0.35);
        }

        .btn-pedir:hover {
          background: linear-gradient(135deg, #0e7490 0%, #155e75 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(8, 145, 178, 0.4);
        }

        .btn-distribuidor {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: #ffffff;
          box-shadow: 0 4px 14px rgba(16, 185, 129, 0.35);
        }

        .btn-distribuidor:hover {
          background: linear-gradient(135deg, #059669 0%, #047857 100%);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
        }

        /* HASHTAG */
        .hashtag {
          position: fixed;
          left: 60px;
          bottom: 32px;
          font-size: 16px;
          font-weight: 500;
          color: #007b8f;
          z-index: 10;
        }

        /* WHATSAPP FLOTANTE */
        .whatsapp-float {
          position: fixed;
          right: 40px;
          bottom: 30px;
          width: 62px;
          height: 62px;
          border-radius: 50%;
          background: #25D366;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          z-index: 50;
        }

        .whatsapp-float:hover {
          transform: scale(1.06);
          box-shadow: 0 8px 28px rgba(37, 211, 102, 0.5);
        }

        /* RESPONSIVE */
        @media (max-width: 1100px) {
          .productos-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 960px) {
          .navbar {
            padding: 20px 24px 10px;
          }

          .productos-section {
            padding: 30px 24px 80px;
          }

          .productos-title {
            font-size: 48px;
          }

          .hashtag {
            left: 24px;
            bottom: 20px;
          }

          .whatsapp-float {
            right: 20px;
            bottom: 20px;
          }

          .circle {
            opacity: 0.4;
          }
        }

        @media (max-width: 720px) {
          .nav-links {
            display: none;
          }

          .productos-title {
            font-size: 40px;
          }

          .productos-grid {
            grid-template-columns: 1fr;
            max-width: 360px;
            margin: 0 auto;
          }

          .circle-1,
          .circle-3,
          .circle-5 {
            display: none;
          }
        }
      `}</style>
    </>
  );
}