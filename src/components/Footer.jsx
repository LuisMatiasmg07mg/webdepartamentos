import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Departamentos.cl</h3>
          <p>La mejor plataforma para encontrar tu hogar en Santiago de Chile.</p>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <p>Email: info@departamentos.cl</p>
          <p>Teléfono: +56 9 1234 5678</p>
        </div>

        <div className="footer-section">
          <h4>Dirección</h4>
          <p>Santiago, Chile</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Departamentos.cl. Todos los derechos reservados.</p>
        <p>Página creada por LMMG</p>
      </div>
    </footer>
  );
};

export default Footer;