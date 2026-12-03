// Datos públicos del negocio (INFO.md, 3-dic-2026). Precios: carta de Deliver Cajamarca (sin fecha: vigencia por confirmar).
export const NEGOCIO = {
  nombre: 'Artesano · Barra Cevichera',
  direccion: 'Jr. Chepén 480',
  barrio: 'Barrio San José, Cajamarca',
  telefono: '944 895 259',
  wa: '51944895259',
  correo: 'artesanocevicheria@gmail.com',
  instagram: 'https://www.instagram.com/artesano_barracevichera/',
  facebook: 'https://www.facebook.com/1561367370559221',
  deliver: 'https://www.delivercaj.com/artesano',
  maps: 'https://www.google.com/maps/search/?api=1&query=-7.150698%2C-78.520146',
  coords: '−7.1507, −78.5201',
  // Datos legales FICTICIOS (datos de ejemplo para la demo; no usar RUC real).
  razonSocial: 'Barra Artesanal Servicios S.A.C.',
  ruc: '20000000002',
  demoUrl: 'https://frank-abanto.pages.dev/',
} as const;

export const PRECIO_RONDA = 75;
export const PRECIO_REFRESCO = 14;
export const MAX_RONDAS = 10;

export const waLink = (texto: string) => `https://wa.me/${NEGOCIO.wa}?text=${encodeURIComponent(texto)}`;

export const MSJ = {
  general: 'Hola Artesano, quisiera hacer un pedido.',
  reserva: 'Hola Artesano, quisiera reservar una mesa para el sábado.',
  manana: 'Hola Artesano, quisiera consultar para mañana.',
  lunes: 'Hola Artesano, ¿hoy lunes atienden? ¿En qué horario?',
  antes: 'Hola Artesano, quisiera consultar por un pedido para hoy.',
};

export const soles = (n: number) => {
  const entero = Number.isInteger(n);
  return 'S/ ' + (entero ? String(n) : n.toFixed(2).replace('.', ','));
};

export function mensajePedido(cant: number, refresco: boolean) {
  const total = cant * PRECIO_RONDA + (refresco ? PRECIO_REFRESCO : 0);
  return `Hola Artesano, quiero pedir para hoy: ${cant} × Ronda Marina (${soles(cant * PRECIO_RONDA)})${refresco ? ` + 1 refresco 1 L, chicha morada o limonada (${soles(PRECIO_REFRESCO)})` : ''}. Total referencial: ${soles(total)}. ¿Me confirman disponibilidad y si es para recojo o delivery? Gracias.`;
}

/** [nombre, precio, detalle?] — precio «Consultar» cuando el local no lo publicó. */
export type Plato = [string, string, string?];
export type Bloque = { num: string; titulo: string; nota?: string; platos: Plato[] };

export const CARTA: Bloque[] = [
  { num: '01', titulo: 'Entradas y especiales', platos: [['Tortita de choclo', 'S/ 5,50'], ['Chifles', 'S/ 5,50'], ['Frito', 'S/ 12'], ['Frito con ceviche', 'S/ 17']] },
  { num: '02', titulo: 'Ceviches y leches de tigre', nota: 'Leches de tigre de 12 oz', platos: [['Ceviche de pota', 'S/ 26'], ['Chiritos a la chalaca', 'S/ 38'], ['Ceviche clásico de pescado', 'S/ 40'], ['Ceviche mixto', 'S/ 45'], ['Ceviche vegetariano', 'Consultar', 'Anunciado por el local, sin precio publicado'], ['Leche de tigre clásica', 'S/ 12'], ['Leche de tigre taipa', 'S/ 16']] },
  { num: '03', titulo: 'Las causas del barrio', platos: [['Causa acevichada', 'S/ 35'], ['Causa chicharronera', 'S/ 38', 'Pescado, pota o combinado']] },
  { num: '04', titulo: 'Arroces y pasta', platos: [['Arroz con mariscos', 'S/ 40'], ['Chaufa de mariscos', 'S/ 42'], ['Spaghetti en salsa de mariscos', 'S/ 45']] },
  { num: '05', titulo: 'Chicharrones', nota: 'Con yuca frita, salsa tártara y tuyo crocante', platos: [['Chicharrón de pota', 'S/ 30'], ['Chicharrón de pescado', 'S/ 45'], ['Chicharrón mixto', 'S/ 45'], ['Pescado frito', 'S/ 35']] },
  { num: '06', titulo: 'Caldos potentes', platos: [['Parihuela simple', 'S/ 30', 'Trozos de pescado y mariscos'], ['Sudado de pescado', 'S/ 40', 'Pescado entero'], ['Parihuela completa', 'S/ 45', 'Pescado entero y mariscos']] },
  { num: '07', titulo: 'Combos', platos: [['Dúo · ceviche + chicharrón de pota', 'S/ 40'], ['Dúo · ceviche + chicharrón de pescado', 'S/ 42'], ['Dúo · ceviche + arroz con mariscos', 'S/ 42'], ['Trío clásico', 'S/ 45', 'Ceviche, arroz con mariscos y chicharrón de pota'], ['Trío con causa', 'S/ 45', 'Ceviche, causa y chicharrón de pota'], ['Ronda Marina', 'S/ 75', 'Ceviche, arroz con mariscos, causa y chicharrones']] },
  { num: '08', titulo: 'Para la sed', platos: [['Refresco ½ litro', 'S/ 8,00', 'Chicha morada o limonada'], ['Refresco 1 litro', 'S/ 14,00', 'Chicha morada o limonada'], ['Gaseosa personal', 'S/ 3,00'], ['Gaseosa gordita', 'S/ 6,50'], ['Gaseosa litro', 'S/ 10,00'], ['Agua mineral (plástico)', 'S/ 3,00'], ['Agua mineral (vidrio)', 'S/ 3,50'], ['Chilcano de pisco', 'S/ 16–18', 'Mediano o XL'], ['Cerveza blanca', 'S/ 10'], ['Cerveza negra', 'S/ 12']] },
  { num: '09', titulo: 'Cierre dulce', platos: [['Tartaleta', 'S/ 5,50'], ['Tartaleta con bola de helado', 'S/ 8,50']] },
];

/** Combos de la casa en el tablero (escritorio / móvil, textos del Figma). */
export const COMBOS_DESK: Plato[] = [
  ['Dúo · ceviche clásico + chicharrón de pota', 'S/ 40'],
  ['Dúo · ceviche clásico + chicharrón de pescado', 'S/ 42'],
  ['Dúo · ceviche clásico + arroz con mariscos', 'S/ 42'],
  ['Trío clásico', 'S/ 45', 'Ceviche + arroz con mariscos + chicharrón de pota'],
  ['Trío con causa', 'S/ 45', 'Ceviche + causa + chicharrón de pota'],
];
export const COMBOS_MOVIL: Plato[] = [
  ['Dúo · chicharrón de pota', 'S/ 40', 'Ceviche clásico + chicharrón de pota'],
  ['Dúo · chicharrón de pescado', 'S/ 42', 'Ceviche clásico + chicharrón de pescado'],
  ['Dúo · arroz con mariscos', 'S/ 42', 'Ceviche clásico + arroz con mariscos'],
  ['Trío clásico', 'S/ 45', 'Ceviche + arroz con mariscos + chicharrón de pota'],
  ['Trío con causa', 'S/ 45', 'Ceviche + causa + chicharrón de pota'],
];
