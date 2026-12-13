// Contacto de la corredora: reemplazar por los datos reales.
export const WHATSAPP = '56912345678';
export const EMAIL = 'info@departamentos.cl';
export const PHONE_DISPLAY = '+56 9 1234 5678';

export const waLink = (text = '') => `https://wa.me/${WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

const clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });
export const formatCLP = (n) => clp.format(n);

export const FILTROS_INICIALES = { comuna: '', dormitorios: '', precioMax: '', orden: 'relevancia' };
