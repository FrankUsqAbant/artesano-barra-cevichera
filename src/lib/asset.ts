/** Ruta pública respetando la base de Vite (GitHub Pages bajo /artesano-barra-cevichera/). */
export const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;
