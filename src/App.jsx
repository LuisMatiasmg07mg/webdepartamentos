import { useMemo, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ListaDepartamentos from './components/ListaDepartamentos';
import Proceso from './components/Proceso';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { departamentosData } from './data/departamentos';
import { FILTROS_INICIALES } from './config';



const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

function App() {
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [interes, setInteres] = useState('');

  const comunas = useMemo(() => [...new Set(departamentosData.map((d) => d.ubicacion.split(',')[0]))], []);

  const buscar = (f) => { setFiltros((prev) => ({ ...prev, ...f })); scrollTo('departamentos'); };
  const agendar = (titulo) => { setInteres(titulo); scrollTo('contacto'); };

  return (
    <>
      <a className="skip-link" href="#departamentos">Saltar al listado</a>
      <Header />
      <main>
        <Hero comunas={comunas} onBuscar={buscar} />
        <ListaDepartamentos departamentos={departamentosData} comunas={comunas} filtros={filtros}
                            setFiltros={setFiltros} onAgendar={agendar} />
        <Proceso />
        <ContactForm departamentos={departamentosData} interes={interes} setInteres={setInteres} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
