/** Resuelve rutas de /public respetando el base path (p. ej. GitHub Pages). */
export function publicUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
