import { useState } from 'react';
import { Search } from 'lucide-react';

const Hero = ({ comunas, onBuscar }) => {
  const [comuna, setComuna] = useState('');
  const [dormitorios, setDormitorios] = useState('');

  const submit = (e) => {
    e.preventDefault();
    onBuscar({ comuna, dormitorios });
  };

  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Venta de departamentos · Santiago</p>
          <h1>Encuentra tu departamento en Santiago</h1>
          <p className="hero-lead">
            Departamentos seleccionados en Las Condes, Vitacura, Ñuñoa, Providencia y más.
            Filtra por comuna, dormitorios y precio, y agenda tu visita en minutos.
          </p>

          <form className="search-box" onSubmit={submit} role="search" aria-label="Buscar departamentos">
            <div className="search-field">
              <label htmlFor="h-comuna">Comuna</label>
              <select id="h-comuna" value={comuna} onChange={(e) => setComuna(e.target.value)}>
                <option value="">Todas</option>
                {comunas.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="search-field">
              <label htmlFor="h-dorm">Dormitorios</label>
              <select id="h-dorm" value={dormitorios} onChange={(e) => setDormitorios(e.target.value)}>
                <option value="">Cualquiera</option>
                <option value="1">1 o más</option>
                <option value="2">2 o más</option>
                <option value="3">3 o más</option>
                <option value="4">4 o más</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary search-btn"><Search size={18} aria-hidden="true" /> Buscar</button>
          </form>
        </div>

        <div className="hero-media">
          <img src="/images/departamentos/hero.webp" alt="Living luminoso de un departamento moderno" width="900" height="612" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
