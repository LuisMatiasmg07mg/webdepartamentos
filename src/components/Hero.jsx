import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  const scrollToDepartamentos = () => {
    const element = document.getElementById('departamentos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Encuentra tu hogar ideal en Santiago</h1>
        <p className="hero-subtitle">
          Explora nuestra selección de departamentos en venta en las mejores ubicaciones de Santiago de Chile
        </p>
        <button className="cta-button" onClick={scrollToDepartamentos}>Ver Departamentos</button>
      </div>
    </section>
  );
};

export default Hero;