import DepartamentoCard from './DepartamentoCard';
import { FILTROS_INICIALES } from '../config';

const ORDENES = {
  relevancia: () => 0,
  'precio-asc': (a, b) => a.precio - b.precio,
  'precio-desc': (a, b) => b.precio - a.precio,
  m2: (a, b) => b.metrosCuadrados - a.metrosCuadrados,
};

const ListaDepartamentos = ({ departamentos, comunas, filtros, setFiltros, onAgendar }) => {
  const set = (k) => (e) => setFiltros((f) => ({ ...f, [k]: e.target.value }));

  const lista = departamentos
    .filter((d) => !filtros.comuna || d.ubicacion.startsWith(filtros.comuna))
    .filter((d) => !filtros.dormitorios || d.habitaciones >= Number(filtros.dormitorios))
    .filter((d) => !filtros.precioMax || d.precio <= Number(filtros.precioMax))
    .sort(ORDENES[filtros.orden]);

  const hayFiltros = filtros.comuna || filtros.dormitorios || filtros.precioMax;

  return (
    <section id="departamentos" className="section listado" aria-labelledby="listado-title">
      <div className="container">
        <div className="section-head">
          <h2 id="listado-title">Departamentos en venta</h2>
          <p aria-live="polite" className="muted">{lista.length} de {departamentos.length} departamentos</p>
        </div>

        <div className="filtros">
          <div className="filtro">
            <label htmlFor="f-comuna">Comuna</label>
            <select id="f-comuna" value={filtros.comuna} onChange={set('comuna')}>
              <option value="">Todas</option>
              {comunas.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="filtro">
            <label htmlFor="f-dorm">Dormitorios</label>
            <select id="f-dorm" value={filtros.dormitorios} onChange={set('dormitorios')}>
              <option value="">Cualquiera</option>
              {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} o más</option>)}
            </select>
          </div>
          <div className="filtro">
            <label htmlFor="f-precio">Precio máximo</label>
            <select id="f-precio" value={filtros.precioMax} onChange={set('precioMax')}>
              <option value="">Sin límite</option>
              <option value="50000000">$50.000.000</option>
              <option value="75000000">$75.000.000</option>
              <option value="100000000">$100.000.000</option>
              <option value="150000000">$150.000.000</option>
            </select>
          </div>
          <div className="filtro">
            <label htmlFor="f-orden">Ordenar por</label>
            <select id="f-orden" value={filtros.orden} onChange={set('orden')}>
              <option value="relevancia">Destacados</option>
              <option value="precio-asc">Menor precio</option>
              <option value="precio-desc">Mayor precio</option>
              <option value="m2">Más metros</option>
            </select>
          </div>
          {hayFiltros && (
            <button type="button" className="btn btn-link" onClick={() => setFiltros(FILTROS_INICIALES)}>Limpiar filtros</button>
          )}
        </div>

        {lista.length === 0 ? (
          <div className="no-results">
            <p>No hay departamentos con esos filtros. Prueba ampliando el precio o los dormitorios.</p>
            <button type="button" className="btn btn-secondary" onClick={() => setFiltros(FILTROS_INICIALES)}>Ver todos</button>
          </div>
        ) : (
          <ul className="grid-departamentos">
            {lista.map((depto) => (
              <li key={depto.id}><DepartamentoCard departamento={depto} onAgendar={onAgendar} /></li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default ListaDepartamentos;
