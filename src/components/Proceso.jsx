import { Search, CalendarDays, FileSignature } from 'lucide-react';

const PASOS = [
  { Icon: Search, titulo: 'Elige y compara', texto: 'Filtra por comuna, dormitorios y precio hasta quedarte con tus favoritos.' },
  { Icon: CalendarDays, titulo: 'Agenda la visita', texto: 'Te contactamos para coordinar día y hora, presencial o por videollamada.' },
  { Icon: FileSignature, titulo: 'Reserva con asesoría', texto: 'Te acompañamos en la oferta, el crédito hipotecario y la firma de la promesa.' },
];

const Proceso = () => (
  <section id="proceso" className="section proceso" aria-labelledby="proceso-title">
    <div className="container">
      <div className="section-head">
        <h2 id="proceso-title">Cómo comprar con nosotros</h2>
      </div>
      <ol className="pasos">
        {PASOS.map((p, i) => (
          <li key={p.titulo}>
            <span className="paso-num" aria-hidden="true">0{i + 1}</span>
            <p.Icon size={26} aria-hidden="true" className="paso-icon" />
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Proceso;
