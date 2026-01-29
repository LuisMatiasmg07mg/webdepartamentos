import React from 'react';
import '../styles/AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="container">
        <h2>Sobre Departamentos.cl</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Somos la plataforma líder en la venta de departamentos en Santiago de Chile. 
              Nuestro objetivo es facilitar la búsqueda y compra de propiedades, ofreciendo 
              información precisa, imágenes de alta calidad y precios actualizados en tiempo real.
            </p>
            <p>
              Trabajamos directamente con los mejores desarrolladores inmobiliarios y agentes 
              profesionales para asegurar que nuestros clientes tengan acceso a las mejores 
              oportunidades del mercado.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">Departamentos</div>
            </div>
            <div className="stat">
              <div className="stat-number">150+</div>
              <div className="stat-label">Clientes Felices</div>
            </div>
            <div className="stat">
              <div className="stat-number">15+</div>
              <div className="stat-label">Años de Experiencia</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;