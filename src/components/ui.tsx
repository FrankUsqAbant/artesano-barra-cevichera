import type { ReactNode, MouseEvent } from 'react';
import type { Estado, Reloj } from '../lib/reloj';
import type { Plato } from '../data/negocio';

/* ---------- Iconos (mismos trazos que el Figma) ---------- */
export const IcoWa = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.3 14.8L2.4 21.6l4.7-1.2A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.7.8-2.7-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z" /></svg>
);
export const IcoFlecha = () => (
  <svg className="ico-flecha" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false"><path d="M4 10h11M11 5.5 15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" /></svg>
);
export const IcoMenu = ({ abierto }: { abierto?: boolean }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    {abierto ? <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" /> : <path d="M3 8h18M3 16h18" stroke="currentColor" strokeWidth="1.8" />}
  </svg>
);
export const IcoReloj = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="7.2" stroke="currentColor" strokeWidth="1.6" /><path d="M10 5.8V10l2.8 1.8" stroke="currentColor" strokeWidth="1.6" /></svg>
);
export const IcoMas = () => (<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false"><path d="M9 3v12M3 9h12" stroke="currentColor" strokeWidth="2" /></svg>);
export const IcoMenos = () => (<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false"><path d="M3 9h12" stroke="currentColor" strokeWidth="2" /></svg>);
export const IcoChev = () => (<svg className="ico-chev" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false"><path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.8" /></svg>);
export const IcoCheck = () => (<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false"><path d="M2.5 7.2 5.6 10l5.9-6" stroke="currentColor" strokeWidth="2" /></svg>);

/* ---------- Botón 4:7 (Tinta / Amarillo / Contorno) ---------- */
type BotonProps = {
  tipo?: 'tinta' | 'amarillo' | 'contorno';
  children: ReactNode; href?: string; wa?: boolean; flecha?: boolean; ancho?: boolean; className?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void; externo?: boolean; label?: string;
};
export function Boton({ tipo = 'tinta', children, href, wa, flecha, ancho, className = '', onClick, externo, label }: BotonProps) {
  const cls = `btn btn--${tipo}${ancho ? ' btn--ancho' : ''} ${className}`;
  const inner = (<>{wa && <IcoWa />}<span className="btn__txt">{children}</span>{flecha && <IcoFlecha />}</>);
  if (href) {
    const ext = externo ?? /^https?:/.test(href);
    return <a className={cls} href={href} onClick={onClick} aria-label={label} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>;
  }
  return <button type="button" className={cls} onClick={onClick} aria-label={label}>{inner}</button>;
}

/* ---------- Antetítulo (número + filete + rótulo) ---------- */
export function Antetitulo({ children, num, className = '' }: { children: ReactNode; num?: string; className?: string }) {
  return (
    <p className={`antetitulo t-etq-m ${className}`}>
      {num && <span>{num}</span>}<span className="antetitulo__filete" aria-hidden="true" data-filete /><span>{children}</span>
    </p>
  );
}

/* ---------- Sello de estado 4:76 ---------- */
const SELLO: Record<Estado, [string, string]> = {
  abierto: ['abierto', 'Abierto ahora'],
  pronto: ['pronto', 'Cierra pronto'],
  cerrado: ['cerrado', 'Cocina cerrada'],
  antes: ['cerrado', 'Abre a las 11:00'],
  lunes: ['lunes', 'Lunes · por confirmar'],
};
export function Sello({ estado }: { estado: Estado }) {
  const [v, t] = SELLO[estado];
  return <span className={`sello sello--${v} t-etq-s`}><span className="sello__punto" aria-hidden="true" />{t}</span>;
}

/* ---------- Fila de carta 4:62 ---------- */
export function Fila({ plato, nombreCls = 't-titular-s' }: { plato: Plato; nombreCls?: string }) {
  const [nombre, precio, detalle] = plato;
  const consultar = !/\d/.test(precio);
  return (
    <li className="fila" data-fila>
      <span className="fila__linea">
        <span className={`fila__nombre ${nombreCls}`}>{nombre}</span>
        <span className="fila__guia" aria-hidden="true" />
        {consultar ? <span className="fila__consultar t-etq-s">{precio}</span> : <span className="fila__precio t-precio-m">{precio}</span>}
      </span>
      {detalle && <span className="fila__detalle t-cuerpo-s">{detalle}</span>}
    </li>
  );
}

/* ---------- Cuenta regresiva 4:89 (Tinta, L/M) ---------- */
export function Cuenta({ r, tam = 'L' }: { r: Reloj; tam?: 'L' | 'M' }) {
  const u: [string, string][] = [[r.hh, 'horas'], [r.mm, 'min'], [r.ss, 'seg']];
  return (
    <time className={`cuenta cuenta--${tam}`} dateTime={r.iso}>
      <span className="sr-only">Cierra en {+r.hh} h {+r.mm} min</span>
      {u.map(([n, l], i) => (
        <span key={l} className="cuenta__grupo" aria-hidden="true">
          {i > 0 && <span className="cuenta__dos">:</span>}
          <span className="cuenta__unidad">
            <span className="cuenta__celda"><span key={n} className="cuenta__cifra">{n}</span></span>
            <span className="cuenta__lbl t-etq-s">{l}</span>
          </span>
        </span>
      ))}
    </time>
  );
}

/* ---------- Franja ladrillo 6:39 (bloques 58×14, junta 4, hiladas trabadas) ---------- */
const COLS = ['var(--ladrillo-400)', 'var(--ladrillo-600)', 'var(--ladrillo-700)', 'var(--ladrillo-600)', 'var(--ladrillo-400)'];
const LADRILLOS = (() => {
  const out: { x: number; y: number; c: string }[] = []; const bw = 58, bh = 14, g = 4; let k = 0;
  for (let r = 0; r < 3; r++) { const off = r % 2 ? -31 : 0; for (let x = off; x < 2560; x += bw + g) { k++; out.push({ x, y: g + r * (bh + g), c: COLS[(k * 7 + r * 3 + (k % 5)) % COLS.length] }); } }
  return out;
})();
export function Ladrillo() {
  return (
    <div className="ladrillo" aria-hidden="true">
      <svg width="2560" height="58" viewBox="0 0 2560 58">
        {LADRILLOS.map((b, i) => <rect key={i} x={b.x} y={b.y} width="58" height="14" rx="1" style={{ fill: b.c }} />)}
      </svg>
    </div>
  );
}
