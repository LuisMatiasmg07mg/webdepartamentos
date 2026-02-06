import React from 'react';
import '../styles/DepartamentoCard.css';

const DepartamentoCard = ({ departamento }) => {
  // Función para formatear el precio en formato CLP
  const formatoPrecio = (precio) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      minimumFractionDigits: 0
    }).format(precio);
  };

  return (
    <div className="departamento-card">
      <div className="card-image-container">
        <img
          src={departamento.imagen}
          alt={departamento.titulo}
          className="card-image"
        />
        <div className="price-tag">
          {formatoPrecio(departamento.precio)}
        </div>
      </div>

      <div className="card-content">
        <h3 className="card-title">{departamento.titulo}</h3>
        <p className="card-location">📍 {departamento.ubicacion}</p>

        <p className="card-description">{departamento.descripcion}</p>

        <div className="card-features">
          <span className="feature">
            <span className="icon">🏠</span> {departamento.habitaciones} dorm.
          </span>
          <span className="feature">
            <span className="icon">🚽</span> {departamento.banos} baños
          </span>
          <span className="feature">
            <span className="icon">📐</span> {departamento.metrosCuadrados} m²
          </span>
        </div>

        <a
          href={`https://wa.me/56912345678?text=Hola,%20quisiera%20m%C3%A1s%20informaci%C3%B3n%20sobre%20el%20departamento%3A%20${encodeURIComponent(departamento.titulo)}`}
          className="consult-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="icon">💬</span> Consultar
        </a>
      </div>
    </div>
  );
};

export default DepartamentoCard;