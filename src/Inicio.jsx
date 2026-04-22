/*import React from 'react';
import './Inicio.css';

import { Link } from 'react-router-dom';

const Inicio = () => {
  return (
    <div className="landing-container">
      <nav className="navbar">
        <div className="logo">Muro<span>Interactivo</span></div>
        <div className="nav-links">
          <button className="btn-secondary">Iniciar Sesión</button>
          <button className="btn-primary">Registrarse</button>
          <Link to="/muro" className="nav-link-simple">Ver interacciones</Link>
        </div>
      </nav>

      <main className="hero-section">
        <div className="hero-content">
          <h1>Conectando Ideas con <span>Respeto y Honor</span></h1>
          <p>
            Bienvenido a un espacio donde la tecnología se encuentra con la solidaridad. 
            Aquí, cada voz cuenta y cada publicación fortalece nuestra comunidad. 
            Únete para compartir, aprender y crecer juntos en un entorno seguro y moderno.
          </p>
          <div className="cta-group">
            <button className="btn-main">Explorar el Muro</button>
            <p className="vision-text">Tecnología al servicio de la unión.</p>
          </div>
        </div>
        <div className="hero-visual">
          {/* Un decorativo tecnológico simple }*/
 /*         <div className="tech-circle"></div>
        </div>
      </main>
    </div>
  );
};

export default Inicio;*/


import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Inicio.css';

const Inicio = () => {
  const navigate = useNavigate(); // Esta es la herramienta para movernos entre páginas

  return (
    <div className="landing-container">
      {/* Barra de Navegación */}
      <nav className="navbar">
        <div className="logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
          Muro<span>Interactivo</span>
        </div>
        <div className="nav-links">
          <span className="nav-link-simple" onClick={() => navigate('/muro')}>Ver interacciones</span>
          <button className="btn-secondary" onClick={() => navigate('/login')}>Iniciar Sesión</button>
          <button className="btn-primary" onClick={() => navigate('/registro')}>Registrarse</button>
        </div>
      </nav>

      {/* Contenido Principal */}
      <main className="hero-section">
        <div className="hero-text">
          <h1>Conectando Ideas con <br /><span>Respeto y Honor</span></h1>
          <p>
            Bienvenido a un espacio donde la tecnología se encuentra con la solidaridad. 
            Aquí, cada voz cuenta y cada publicación fortalece nuestra comunidad.
          </p>
          
          {/* Botón Explorar */}
          <button className="btn-main" onClick={() => navigate('/muro')}>
            Explorar el Muro
          </button>
          
          <p className="hero-footer">Tecnología al servicio de la unión.</p>
        </div>

        <div className="hero-image-container">
          <div className="circle-graphic"></div>
        </div>
      </main>
    </div>
  );
};

export default Inicio;