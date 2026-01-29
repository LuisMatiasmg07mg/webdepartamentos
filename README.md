# Departamentos.cl

Sitio web para la venta de departamentos en Santiago de Chile. Esta aplicación permite a los usuarios buscar, filtrar y ver detalles de departamentos en venta con precios en CLP e imágenes.

## Características

- Catálogo de departamentos con imágenes, precios en CLP y características
- Sistema de búsqueda y filtrado por ubicación y precio
- Diseño responsivo que se adapta a dispositivos móviles y de escritorio
- Animaciones y efectos visuales para mejorar la experiencia del usuario
- Optimización SEO para motores de búsqueda
- Formulario de contacto para consultas de los interesados

## Tecnologías utilizadas

- React.js
- Vite
- CSS3
- JavaScript ES6+

## Instalación

1. Clona este repositorio:
```bash
git clone https://github.com/tu-usuario/webdepartamentos.git
```

2. Navega al directorio del proyecto:
```bash
cd webdepartamentos
```

3. Instala las dependencias:
```bash
npm install
```

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

5. Abre tu navegador y visita `http://localhost:5173`

## Estructura del proyecto

```
src/
├── components/          # Componentes de React
│   ├── Header.jsx       # Encabezado del sitio
│   ├── Hero.jsx         # Sección principal
│   ├── AboutSection.jsx # Sección sobre nosotros
│   ├── DepartamentoCard.jsx # Tarjeta de departamento
│   ├── ListaDepartamentos.jsx # Lista de departamentos
│   ├── ContactForm.jsx  # Formulario de contacto
│   └── Footer.jsx       # Pie de página
├── data/               # Archivos de datos
│   └── departamentos.js # Datos de ejemplo de departamentos
├── styles/             # Archivos CSS
│   ├── DepartamentoCard.css
│   ├── ListaDepartamentos.css
│   ├── Header.css
│   ├── Footer.css
│   ├── Hero.css
│   ├── AboutSection.css
│   ├── ContactForm.css
│   └── animations.css
├── App.jsx             # Componente principal
├── App.css             # Estilos globales
└── main.jsx            # Punto de entrada de la aplicación
```

## Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o envía un pull request para discutir los cambios que te gustaría realizar.

## Licencia

Este proyecto está licenciado bajo la Licencia MIT.