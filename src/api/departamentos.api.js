/**
 * Documentación de la API de Departamentos
 * 
 * Este archivo describe la estructura de los datos de departamentos
 * que se utilizan en la aplicación.
 */

/**
 * @typedef {Object} Departamento
 * @property {number} id - ID único del departamento
 * @property {string} titulo - Título del departamento
 * @property {string} descripcion - Descripción detallada del departamento
 * @property {number} precio - Precio en CLP
 * @property {string} ubicacion - Ubicación del departamento (comuna, ciudad)
 * @property {number} habitaciones - Número de habitaciones
 * @property {number} banos - Número de baños
 * @property {number} metrosCuadrados - Superficie en metros cuadrados
 * @property {string} imagen - URL de la imagen del departamento
 * @property {string} tipo - Tipo de operación (venta/arriendo)
 */

/**
 * Ejemplo de uso:
 * 
 * const departamentoEjemplo = {
 *   id: 1,
 *   titulo: "Departamento Moderno en Las Condes",
 *   descripcion: "Hermoso departamento de 3 dormitorios con vista panorámica al cerro San Cristóbal.",
 *   precio: 85000000,
 *   ubicacion: "Las Condes, Santiago",
 *   habitaciones: 3,
 *   banos: 2,
 *   metrosCuadrados: 85,
 *   imagen: "https://ejemplo.com/imagen.jpg",
 *   tipo: "venta"
 * };
 */

/**
 * Función para validar la estructura de un departamento
 * @param {Departamento} depto - El objeto departamento a validar
 * @returns {boolean} - Verdadero si el objeto tiene la estructura correcta
 */
export function validarDepartamento(depto) {
  const camposRequeridos = ['id', 'titulo', 'descripcion', 'precio', 'ubicacion', 'habitaciones', 'banos', 'metrosCuadrados', 'imagen', 'tipo'];
  
  for (const campo of camposRequeridos) {
    if (!(campo in depto)) {
      console.error(`Campo faltante en departamento: ${campo}`);
      return false;
    }
  }
  
  return true;
}