import React from 'react';
import '../styles/Header.css';

const Header = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">Departamentos<span>.cl</span></h1>
        <nav className="nav">
          <ul className="nav-list">
            <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('inicio'); }}>Inicio</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('departamentos'); }}>Departamentos</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('contacto'); }}>Contacto</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;