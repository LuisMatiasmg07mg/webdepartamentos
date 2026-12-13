import { EMAIL, PHONE_DISPLAY } from '../config';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div>
        <p className="logo logo-light">Departamentos<span>.cl</span></p>
        <p>Departamentos en venta en Santiago de Chile.</p>
      </div>
      <div>
        <h2>Contacto</h2>
        <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <p>{PHONE_DISPLAY}</p>
      </div>
      <div>
        <h2>Comunas</h2>
        <p>Las Condes · Vitacura · Ñuñoa · Providencia · El Golf · Bellavista</p>
      </div>
    </div>
    <div className="container footer-bottom">
      <p>© {new Date().getFullYear()} Departamentos.cl · Sitio por LMMG</p>
    </div>
  </footer>
);

export default Footer;
