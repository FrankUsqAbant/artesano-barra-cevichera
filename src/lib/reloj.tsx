import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

/**
 * Reloj de la carta del día (Figma 14:586 · «Lógica para Sofia»).
 * - Toda la lógica usa la hora de Lima (America/Lima, UTC−5, sin horario de verano) vía Intl, no la zona del dispositivo.
 * - Primer setTimeout hasta el próximo segundo exacto y luego setInterval(1000); cada tick recalcula desde Date.now().
 * - visibilitychange: recalcula al volver a la pestaña.
 * - Estados (mar–dom): antes de 11:00 «antes» · 11:00–15:29:59 «abierto» · 15:30–15:59:59 «pronto» · desde 16:00:00 «cerrado».
 *   Lunes todo el día: «lunes» (horario por confirmar, sin cuenta regresiva).
 * - Simulación para QA: ?t=2026-12-03T15:45 (o ?t=15:45) interpreta esa hora como hora de Lima y el reloj sigue corriendo desde ahí.
 */
export type Estado = 'antes' | 'abierto' | 'pronto' | 'cerrado' | 'lunes';
export type Reloj = {
  estado: Estado;
  restante: number; // segundos hasta las 16:00 (solo abierto/pronto)
  hh: string; mm: string; ss: string;
  fecha: string; // «Jueves 3 de diciembre»
  diaSemana: number; // 0 dom … 6 sáb
  manana: string; // «viernes»
  iso: string; // PT4H12M37S
};

const CIERRE = 16 * 3600, APERTURA = 11 * 3600, PRONTO = 15.5 * 3600;
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Lima', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23', weekday: 'short' });
const fmtFecha = new Intl.DateTimeFormat('es-PE', { timeZone: 'America/Lima', weekday: 'long', day: 'numeric', month: 'long' });
const WD: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const p2 = (n: number) => String(n).padStart(2, '0');

function offsetSimulado(): number {
  if (typeof window === 'undefined') return 0;
  const t = new URLSearchParams(window.location.search).get('t');
  if (!t) return 0;
  const m = t.match(/^(?:(\d{4})-(\d{2})-(\d{2})T)?(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (!m) return 0;
  const now = Date.now();
  const hoy = partes(now);
  const [y, mo, d] = m[1] ? [+m[1], +m[2], +m[3]] : [hoy.y, hoy.mo, hoy.d];
  // Lima = UTC−5 fijo → instante UTC = hora local + 5 h
  const objetivo = Date.UTC(y, mo - 1, d, +m[4] + 5, +m[5], m[6] ? +m[6] : 0);
  return objetivo - now;
}

function partes(ms: number) {
  const o: Record<string, string> = {};
  for (const p of fmt.formatToParts(new Date(ms))) o[p.type] = p.value;
  return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour, mi: +o.minute, s: +o.second, wd: WD[o.weekday] ?? 0 };
}

export function calcular(ms: number): Reloj {
  const p = partes(ms);
  const seg = p.h * 3600 + p.mi * 60 + p.s;
  let estado: Estado;
  if (p.wd === 1) estado = 'lunes';
  else if (seg < APERTURA) estado = 'antes';
  else if (seg < PRONTO) estado = 'abierto';
  else if (seg < CIERRE) estado = 'pronto';
  else estado = 'cerrado';
  const restante = estado === 'abierto' || estado === 'pronto' ? CIERRE - seg : 0;
  const h = Math.floor(restante / 3600), m = Math.floor((restante % 3600) / 60), s = restante % 60;
  const f = fmtFecha.format(new Date(ms)).replace(/,/g, '');
  return {
    estado, restante, hh: p2(h), mm: p2(m), ss: p2(s),
    fecha: f.charAt(0).toUpperCase() + f.slice(1),
    diaSemana: p.wd, manana: DIAS[(p.wd + 1) % 7], iso: `PT${h}H${m}M${s}S`,
  };
}

const Ctx = createContext<Reloj | null>(null);

export function RelojProvider({ children }: { children: ReactNode }) {
  const offset = useRef(offsetSimulado());
  const [r, setR] = useState(() => calcular(Date.now() + offset.current));
  useEffect(() => {
    let iv: number | undefined;
    const tick = () => setR(calcular(Date.now() + offset.current));
    const to = window.setTimeout(() => { tick(); iv = window.setInterval(tick, 1000); }, 1000 - (Date.now() % 1000));
    const vis = () => { if (document.visibilityState === 'visible') tick(); };
    document.addEventListener('visibilitychange', vis);
    return () => { window.clearTimeout(to); if (iv) window.clearInterval(iv); document.removeEventListener('visibilitychange', vis); };
  }, []);
  return <Ctx.Provider value={r}>{children}</Ctx.Provider>;
}

export function useReloj() {
  const r = useContext(Ctx);
  if (!r) throw new Error('useReloj fuera de RelojProvider');
  return r;
}

export const abierta = (e: Estado) => e === 'abierto' || e === 'pronto';

/** Anuncio aria-live: al cargar, a los 30 y 10 min del cierre y al cerrar. Nunca cada segundo. */
export function useAnuncio(r: Reloj) {
  const [msg, setMsg] = useState('');
  const prev = useRef<{ e: Estado; tramo: number } | null>(null);
  const tramo = r.restante > 1800 ? 3 : r.restante > 600 ? 2 : r.restante > 0 ? 1 : 0;
  useEffect(() => {
    const p = prev.current;
    prev.current = { e: r.estado, tramo };
    if (p && p.e === r.estado && p.tramo === tramo) return;
    const h = +r.hh, m = +r.mm;
    const t = (h ? `${h} ${h === 1 ? 'hora' : 'horas'} y ` : '') + `${m} ${m === 1 ? 'minuto' : 'minutos'}`;
    const txt =
      r.estado === 'abierto' ? `Cocina abierta. Cierra en ${t}.`
      : r.estado === 'pronto' ? `Quedan ${t} para pedir. La cocina cierra a las 16:00.`
      : r.estado === 'cerrado' ? 'La cocina cerró por hoy.'
      : r.estado === 'lunes' ? 'Lunes: horario por confirmar.'
      : 'La cocina abre hoy a las 11:00.';
    setMsg(txt);
  }, [r.estado, tramo, r.hh, r.mm]);
  return useMemo(() => msg, [msg]);
}
