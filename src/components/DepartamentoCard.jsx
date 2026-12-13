import { MapPin, BedDouble, Bath, Ruler, CalendarDays, MessageCircle } from 'lucide-react';
import { formatCLP, waLink } from '../config';

const DepartamentoCard = ({ departamento: d, onAgendar }) => (
  <article className="depto-card">
    <div className="depto-media">
      <img src={d.imagen} alt={d.titulo} width="900" height="600" loading="lazy" decoding="async" />
      <span className="depto-tipo">En {d.tipo}</span>
    </div>
    <div className="depto-body">
      <p className="depto-precio">{formatCLP(d.precio)}</p>
      <h3>{d.titulo}</h3>
      <p className="depto-ubicacion"><MapPin size={16} aria-hidden="true" /> {d.ubicacion}</p>
      <p className="depto-desc">{d.descripcion}</p>
      <ul className="depto-features" aria-label="Características">
        <li><BedDouble size={18} aria-hidden="true" /> {d.habitaciones} dorm.</li>
        <li><Bath size={18} aria-hidden="true" /> {d.banos} {d.banos === 1 ? 'baño' : 'baños'}</li>
        <li><Ruler size={18} aria-hidden="true" /> {d.metrosCuadrados} m²</li>
      </ul>
      <div className="depto-actions">
        <button type="button" className="btn btn-primary" onClick={() => onAgendar(d.titulo)}>
          <CalendarDays size={18} aria-hidden="true" /> Agendar visita
        </button>
        <a className="btn btn-icon" href={waLink(`Hola, quisiera más información sobre: ${d.titulo}`)} target="_blank" rel="noopener noreferrer"
           aria-label={`Consultar por WhatsApp sobre ${d.titulo}`}>
          <MessageCircle size={20} aria-hidden="true" />
        </a>
      </div>
    </div>
  </article>
);

export default DepartamentoCard;
