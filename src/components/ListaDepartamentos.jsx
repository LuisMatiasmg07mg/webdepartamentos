import React, { useState } from 'react';
import DepartamentoCard from './DepartamentoCard';
import '../styles/ListaDepartamentos.css';

const ListaDepartamentos = ({ departamentos }) => {
  const [filtroUbicacion, setFiltroUbicacion] = useState('');
  const [filtroPrecioMax, setFiltroPrecioMax] = useState('');

  // Obtener todas las ubicaciones únicas para el filtro
  const ubicacionesUnicas = [...new Set(departamentos.map(d => d.ubicacion.split(',')[0]))];

  // Filtrar departamentos según los criterios
  const departamentosFiltrados = departamentos.filter(depto => {
    const coincideUbicacion = !filtroUbicacion ||
      depto.ubicacion.toLowerCase().includes(filtroUbicacion.toLowerCase());

    const coincidePrecio = !filtroPrecioMax || depto.precio <= parseInt(filtroPrecioMax);

    return coincideUbicacion && coincidePrecio;
  });

  return (
    <div id="departamentos" className="lista-departamentos">
      <div className="filtros">
        <div className="filtro-item">
          <label htmlFor="ubicacion">Ubicación:</label>
          <select
            id="ubicacion"
            value={filtroUbicacion}
            onChange={(e) => setFiltroUbicacion(e.target.value)}
          >
            <option value="">Todas las ubicaciones</option>
            {ubicacionesUnicas.map((ubicacion, index) => (
              <option key={index} value={ubicacion}>{ubicacion}</option>
            ))}
          </select>
        </div>

        <div className="filtro-item">
          <label htmlFor="precioMax">Precio máximo:</label>
          <select
            id="precioMax"
            value={filtroPrecioMax}
            onChange={(e) => setFiltroPrecioMax(e.target.value)}
          >
            <option value="">Cualquier precio</option>
            <option value="50000000">Hasta 50.000.000 CLP</option>
            <option value="75000000">Hasta 75.000.000 CLP</option>
            <option value="100000000">Hasta 100.000.000 CLP</option>
            <option value="150000000">Hasta 150.000.000 CLP</option>
          </select>
        </div>
      </div>

      {departamentosFiltrados.length === 0 ? (
        <div className="no-results">
          <p>No se encontraron departamentos con los filtros seleccionados.</p>
        </div>
      ) : (
        <div className="grid-departamentos">
          {departamentosFiltrados.map((depto, index) => (
            <div
              key={depto.id}
              className="departamento-item"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <DepartamentoCard departamento={depto} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListaDepartamentos;