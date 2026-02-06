import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ListaDepartamentos from './components/ListaDepartamentos';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import SEO from './components/SEO';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { departamentosData } from './data/departamentos';

function App() {
  return (
    <div className="App">
      <SEO
        title="Departamentos en Santiago - Encuentra tu hogar ideal"
        description="Encuentra los mejores departamentos en venta en Santiago de Chile. Precios en CLP, imágenes y todas las características detalladas."
        keywords="departamentos, santiago, venta, propiedad, inmobiliaria, chile, clp"
      />
      <Header />
      <Hero />
      <AboutSection />
      <main>
        <ListaDepartamentos departamentos={departamentosData} />
      </main>
      <ContactForm />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App
