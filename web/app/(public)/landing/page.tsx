// app/(public)/landing/page.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function LandingPage() {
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
              <Link href="/landing" className="nav-link active">
                Inicio
              </Link>
              <Link href="/landing#nosotros" className="nav-link">
                Nosotros
              </Link>
              <Link href="/landing/productos" className="nav-link">
                Productos
              </Link>
            </nav>
          </div>
        </header>

        {/* HERO */}
        <main>
          <section id="inicio" className="hero">
            <div className="hero-inner">
              <div className="hero-left">
                <h1 className="hero-title">"Agua"</h1>

                <p className="hero-text">
                  Gluglú Agua de Mesa te ofrece agua purificada de alta calidad con
                  entrega rápida y segura en Chiclayo. Disfruta de hidratación confiable,
                  atención personalizada y el sabor natural del agua más pura.
                </p>

                <Link href="/landing/productos" className="hero-button">
                  PRODUCTOS
                </Link>

                {/* NUESTRAS REDES - Dentro del hero-left */}
                <div className="social-section">
                  <p className="social-title">Nuestras redes</p>
                  <div className="social-icons-row">
                    <a
                      href="https://wa.me/51967624007"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                    >
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="#1f2937"/>
                      </svg>
                    </a>

                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                    >
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" fill="#1f2937"/>
                      </svg>
                    </a>

                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                    >
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="#1f2937"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="hero-right">
                <div className="bottle-wrapper">
                  <Image
                    src="/images/bidon_principal.png"
                    alt="Bidón GluGlú"
                    width={900}
                    height={950}
                    className="bottle-img"
                  />
                  <div className="bottle-shadow" />
                </div>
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

        {/* CÍRCULOS DECORATIVOS */}
        <div className="decorative-circles">
          <div className="circle circle-1" />
          <div className="circle circle-2" />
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
          overflow: hidden;
          background: #ffffff;
        }

        /* CÍRCULOS DECORATIVOS */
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
          background: #e8f4f8;
        }

        .circle-1 {
          width: 420px;
          height: 420px;
          top: 5%;
          left: -5%;
        }

        .circle-2 {
          width: 500px;
          height: 500px;
          top: 10%;
          right: -10%;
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
          color: #1f2937;
          font-weight: 400;
          padding-bottom: 6px;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .nav-link.active {
          font-weight: 500;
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
          color: #0369a1;
        }

        /* HERO */
        .hero {
          padding: 40px 80px 40px;
          position: relative;
          z-index: 1;
          min-height: calc(100vh - 100px);
        }

        .hero-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 40px;
        }

        .hero-left {
          flex: 1;
          max-width: 620px;
          padding-top: 20px;
        }

        .hero-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 160px;
          line-height: 1;
          color: #0c4a6e;
          font-weight: 800;
          font-style: italic;
          margin-bottom: 30px;
        }

        .hero-text {
          font-size: 19px;
          line-height: 1.85;
          color: #374151;
          margin-bottom: 40px;
          max-width: 580px;
        }

        .hero-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 18px 56px;
          border-radius: 999px;
          border: none;
          background: #0e7490;
          color: #ffffff;
          font-size: 15px;
          letter-spacing: 5px;
          font-weight: 600;
          text-transform: uppercase;
          cursor: pointer;
          text-decoration: none;
          box-shadow: 0 8px 20px rgba(14, 116, 144, 0.3);
          transition: all 0.2s ease;
        }

        .hero-button:hover {
          background: #0891b2;
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(14, 116, 144, 0.35);
        }

        /* SOCIAL SECTION - Dentro del hero */
        .social-section {
          margin-top: 70px;
        }

        .social-title {
          font-size: 20px;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 24px;
        }

        .social-icons-row {
          display: flex;
          align-items: center;
          gap: 35px;
        }

        .social-icon {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease, opacity 0.2s ease;
          opacity: 0.8;
        }

        .social-icon svg {
          width: 34px;
          height: 34px;
        }

        .social-icon:hover {
          transform: scale(1.1);
          opacity: 1;
        }

        /* HERO RIGHT - Bidón */
        .hero-right {
          flex: 1.2;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          position: relative;
          padding-right: 0;
          margin-right: -80px;
        }

        .bottle-wrapper {
          position: relative;
          animation: float 4s ease-in-out infinite;
        }

        .bottle-img {
          width: 100%;
          max-width: 850px;
          height: auto;
          display: block;
        }

        .bottle-shadow {
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%);
          width: 300px;
          height: 45px;
          border-radius: 50%;
          background: radial-gradient(
            ellipse at center,
            rgba(14, 116, 144, 0.18) 0%,
            rgba(14, 116, 144, 0) 70%
          );
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        /* HASHTAG */
        .hashtag {
          position: fixed;
          left: 50px;
          bottom: 30px;
          font-size: 16px;
          font-weight: 600;
          color: #0891b2;
          z-index: 10;
        }

        /* WHATSAPP FLOTANTE */
        .whatsapp-float {
          position: fixed;
          right: 30px;
          bottom: 30px;
          width: 60px;
          height: 60px;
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
          transform: scale(1.08);
          box-shadow: 0 8px 28px rgba(37, 211, 102, 0.5);
        }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .hero-title {
            font-size: 100px;
          }
          
          .bottle-img {
            max-width: 650px;
          }
        }

        @media (max-width: 900px) {
          .navbar {
            padding: 20px 30px 10px;
          }

          .hero {
            padding: 30px 30px 40px;
          }

          .hero-inner {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .hero-left {
            max-width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .hero-text {
            text-align: center;
          }

          .social-section {
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .hero-right {
            margin-top: 20px;
          }

          .hashtag {
            left: 30px;
            bottom: 20px;
          }

          .whatsapp-float {
            right: 20px;
            bottom: 20px;
          }

          .circle-1 {
            width: 300px;
            height: 300px;
            top: 0;
            left: -100px;
          }

          .circle-2 {
            width: 350px;
            height: 350px;
            top: 30%;
            right: -150px;
          }
        }

        @media (max-width: 720px) {
          .nav-links {
            display: none;
          }

          .hero-title {
            font-size: 72px;
          }

          .hero-text {
            font-size: 15px;
          }

          .bottle-img {
            max-width: 480px;
          }
        }
      `}</style>
    </>
  );
}