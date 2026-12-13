import { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { waLink, EMAIL, PHONE_DISPLAY } from '../config';

const vacio = { nombre: '', telefono: '', email: '', mensaje: '' };

function validar(v) {
  const e = {};
  if (!v.nombre.trim()) e.nombre = 'Escribe tu nombre.';
  if (!v.telefono.trim() && !v.email.trim()) e.telefono = 'Déjanos un teléfono o un email.';
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Revisa el email: parece incompleto.';
  return e;
}

const ContactForm = ({ departamentos, interes, setInteres }) => {
  const [form, setForm] = useState(vacio);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = validar(form);
    setErrores(errs);
    if (Object.keys(errs).length) { document.getElementById(`c-${Object.keys(errs)[0]}`)?.focus(); return; }
    const texto = [
      `Hola, soy ${form.nombre}.`,
      interes ? `Me interesa: ${interes}.` : 'Busco un departamento.',
      form.mensaje && `\n${form.mensaje}`,
      `\nContacto: ${[form.telefono, form.email].filter(Boolean).join(' · ')}`,
    ].filter(Boolean).join(' ');
    window.open(waLink(texto), '_blank', 'noopener');
    setEnviado(true);
    setForm(vacio);
  };

  const err = (k) => errores[k] && <p id={`ce-${k}`} className="field-error">{errores[k]}</p>;
  const a11y = (k) => ({ id: `c-${k}`, 'aria-invalid': !!errores[k], 'aria-describedby': errores[k] ? `ce-${k}` : undefined });

  return (
    <section id="contacto" className="section contacto" aria-labelledby="contacto-title">
      <div className="container contacto-grid">
        <div>
          <h2 id="contacto-title">Agenda una visita</h2>
          <p className="muted contacto-lead">Déjanos tus datos y te escribimos para coordinar. También puedes contactarnos directo:</p>
          <ul className="contacto-datos">
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp {PHONE_DISPLAY}</a></li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          {enviado && (
            <div role="status" className="form-ok"><CheckCircle2 aria-hidden="true" /> Abrimos WhatsApp con tu solicitud. Si no se abrió, escríbenos al {PHONE_DISPLAY}.</div>
          )}
          <div className="form-group full">
            <label htmlFor="c-interes">Departamento de interés</label>
            <select id="c-interes" value={interes} onChange={(e) => setInteres(e.target.value)}>
              <option value="">Aún no lo decido</option>
              {departamentos.map((d) => <option key={d.id}>{d.titulo}</option>)}
            </select>
          </div>
          <div className="form-group full">
            <label htmlFor="c-nombre">Nombre completo</label>
            <input {...a11y('nombre')} autoComplete="name" value={form.nombre} onChange={set('nombre')} />
            {err('nombre')}
          </div>
          <div className="form-group">
            <label htmlFor="c-telefono">Teléfono</label>
            <input {...a11y('telefono')} type="tel" autoComplete="tel" placeholder="+56 9" value={form.telefono} onChange={set('telefono')} />
            {err('telefono')}
          </div>
          <div className="form-group">
            <label htmlFor="c-email">Email</label>
            <input {...a11y('email')} type="email" autoComplete="email" value={form.email} onChange={set('email')} />
            {err('email')}
          </div>
          <div className="form-group full">
            <label htmlFor="c-mensaje">Mensaje <span className="muted">(opcional)</span></label>
            <textarea id="c-mensaje" rows="4" placeholder="Días y horarios que te acomodan" value={form.mensaje} onChange={set('mensaje')} />
          </div>
          <button type="submit" className="btn btn-primary full"><MessageCircle size={18} aria-hidden="true" /> Solicitar visita</button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
