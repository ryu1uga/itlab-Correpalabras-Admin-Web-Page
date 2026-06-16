/**
 * Construye la URL completa de una imagen proxy del backend.
 * REACT_APP_API_URL termina en "/api" y las rutas proxy empiezan con "/api/",
 * así que se elimina el prefijo "/api" del path para evitar duplicado.
 *
 * Ejemplo:
 *   REACT_APP_API_URL = "http://localhost:8080/api"
 *   path = "/api/stories/{id}/image"
 *   resultado = "http://localhost:8080/api/stories/{id}/image"
 */
export const getApiImageUrl = (path) => {
  if (!path) return '';
  const base = process.env.REACT_APP_API_URL || '';
  return base + path.replace(/^\/api/, '');
};
