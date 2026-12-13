import { CalendarDays } from 'lucide-react';

const Header = () => (
  <header className="header">
    <div className="container header-inner">
      <a href="#inicio" className="logo" aria-label="Departamentos.cl, ir al inicio">Departamentos<span>.cl</span></a>
      <nav aria-label="Principal">
        <ul className="nav-list">
          <li><a href="#departamentos">Departamentos</a></li>
          <li><a href="#proceso">Cómo comprar</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
      </nav>
      <a href="#contacto" className="btn btn-primary btn-sm header-cta"><CalendarDays size={18} aria-hidden="true" /> Agendar visita</a>
    </div>
  </header>
);

export default Header;
