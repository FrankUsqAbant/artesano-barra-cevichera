import { useEffect, useState } from 'react';
import { NEGOCIO, MSJ, waLink } from '../data/negocio';
import { asset } from '../lib/asset';
import { pausarScroll } from '../lib/motion';
import { Boton, IcoMenu, IcoWa } from './ui';

export const NAV = [
  { href: '#carta-del-dia', label: 'Carta del día' },
  { href: '#la-carta', label: 'La carta' },
  { href: '#la-barra', label: 'La barra' },
  { href: '#visitanos', label: 'Visítanos' },
];

/** Banner demo 4:2: fijo arriba (y repetido en el pie). Enlaza a frank-abanto.pages.dev, nunca a abanto.dev. */
export function BannerDemo() {
  return (
    <p className="banner">
      <a href={NEGOCIO.demoUrl} target="_blank" rel="noopener noreferrer">
        Demo de diseño por abanto.dev · no es el sitio oficial
      </a>
    </p>
  );
}

/** Cabecera 6:2 (escritorio: logo + navegación + CTA; móvil: logo + WhatsApp + menú). */
export function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-abierto', abierto);
    pausarScroll(abierto);
    if (!abierto) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [abierto]);
  return (
    <header className="cab">
      <div className="cab__fila wrap">
        <a className="cab__logo" href="#inicio" aria-label="Artesano · Barra Cevichera, ir al inicio">
          <img src={asset('img/logo-carbon.webp')} alt="" width="600" height="263" />
        </a>
        <nav className="cab__nav" aria-label="Secciones">
          {NAV.map((n) => <a key={n.href} className="t-ui-m cab__link" href={n.href}>{n.label}</a>)}
        </nav>
        <Boton className="cab__cta" href={waLink(MSJ.general)} wa>Pedir por WhatsApp</Boton>
        <div className="cab__acciones">
          <a className="ico-btn ico-btn--tinta" href={waLink(MSJ.general)} target="_blank" rel="noopener noreferrer" aria-label="Pedir por WhatsApp"><IcoWa s={22} /></a>
          <button type="button" className="ico-btn" aria-expanded={abierto} aria-controls="menu-movil" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setAbierto((v) => !v)}>
            <IcoMenu abierto={abierto} />
          </button>
        </div>
      </div>
      <div id="menu-movil" className={`menu${abierto ? ' menu--abierto' : ''}`} hidden={!abierto}>
        <nav aria-label="Menú">
          <ol>
            {NAV.map((n, i) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setAbierto(false)}>
                  <span className="t-etq-s menu__num">0{i + 1}</span>
                  <span className="menu__lbl">{n.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <p className="t-cuerpo-s menu__pie">{NEGOCIO.direccion} · {NEGOCIO.barrio}<br />Mar–Dom 11:00–16:00 · lunes por confirmar</p>
      </div>
    </header>
  );
}
