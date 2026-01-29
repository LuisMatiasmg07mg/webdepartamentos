import { useEffect } from 'react';

const SEO = ({ title, description, keywords }) => {
  useEffect(() => {
    document.title = title || 'Departamentos en Santiago - Encuentra tu hogar ideal';
    
    // Actualizar o crear meta descripción
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description || 'Encuentra los mejores departamentos en venta en Santiago de Chile. Precios en CLP, imágenes y todas las características detalladas.');
    
    // Actualizar o crear meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', keywords || 'departamentos, santiago, venta, propiedad, inmobiliaria, chile, clp');
    
    // Meta tags Open Graph para redes sociales
    const ogTitle = document.querySelector('meta[property="og:title"]') || document.createElement('meta');
    if (!document.querySelector('meta[property="og:title"]')) {
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', title || 'Departamentos en Santiago - Encuentra tu hogar ideal');
    
    const ogDescription = document.querySelector('meta[property="og:description"]') || document.createElement('meta');
    if (!document.querySelector('meta[property="og:description"]')) {
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', description || 'Encuentra los mejores departamentos en venta en Santiago de Chile. Precios en CLP, imágenes y todas las características detalladas.');
    
    const ogUrl = document.querySelector('meta[property="og:url"]') || document.createElement('meta');
    if (!document.querySelector('meta[property="og:url"]')) {
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', window.location.href);
    
    // Twitter Card
    const twitterTitle = document.querySelector('meta[name="twitter:title"]') || document.createElement('meta');
    if (!document.querySelector('meta[name="twitter:title"]')) {
      twitterTitle.setAttribute('name', 'twitter:title');
      document.head.appendChild(twitterTitle);
    }
    twitterTitle.setAttribute('content', title || 'Departamentos en Santiago - Encuentra tu hogar ideal');
    
    const twitterDescription = document.querySelector('meta[name="twitter:description"]') || document.createElement('meta');
    if (!document.querySelector('meta[name="twitter:description"]')) {
      twitterDescription.setAttribute('name', 'twitter:description');
      document.head.appendChild(twitterDescription);
    }
    twitterDescription.setAttribute('content', description || 'Encuentra los mejores departamentos en venta en Santiago de Chile. Precios en CLP, imágenes y todas las características detalladas.');
  }, [title, description, keywords]);

  return null;
};

export default SEO;