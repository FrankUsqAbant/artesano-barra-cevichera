import { useState } from 'react';
import { CARTA, MSJ, waLink, type Bloque } from '../data/negocio';
import { useMovil } from '../lib/media';
import { refrescarScroll } from '../lib/motion';
import { Antetitulo, Boton, Fila, IcoChev } from './ui';

const slug = (t: string) => 'carta-' + t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

/** Bloque de la carta: libro de precios a dos columnas (≥ 768) o acordeón (móvil 11:3; abierto por defecto «Ceviches y leches de tigre»). */
function BloqueCarta({ b, movil, abierto, onToggle }: { b: Bloque; movil: boolean; abierto: boolean; onToggle: () => void }) {
  const id = slug(b.titulo);
  const mitad = Math.ceil(b.platos.length / 2);
  const n = b.platos.length;
  if (movil) {
    return (
      <div className={`acc${abierto ? ' acc--abierto' : ''}`} id={id}>
        <h3 className="acc__h">
          <button type="button" className="acc__btn" aria-expanded={abierto} aria-controls={`${id}-panel`} onClick={onToggle}>
            <span className="t-etq-s acento">{b.num}</span>
            <span className="t-titular-s acc__titulo">{b.titulo}</span>
            <span className="t-ui-s muted acc__n">{n} {n === 1 ? 'plato' : 'ítems'}</span>
            <IcoChev />
          </button>
        </h3>
        <div className="acc__panel" id={`${id}-panel`} role="region" aria-label={b.titulo} inert={!abierto}>
          <div className="acc__in">
            {b.nota && <p className="t-cuerpo-s muted acc__nota">{b.nota}</p>}
            <ul>{b.platos.map((p) => <Fila key={p[0]} plato={p} nombreCls="t-titular-xs" />)}</ul>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="bloque grupo" id={id}>
      <h3 className="bloque__h grupo__head">
        <span className="t-etq-m acento">{b.num}</span>
        <span className="t-titular-m">{b.titulo}</span>
        {b.nota && <span className="t-cuerpo-s muted bloque__nota">{b.nota}</span>}
      </h3>
      <div className="bloque__cols">
        <ul>{b.platos.slice(0, mitad).map((p) => <Fila key={p[0]} plato={p} />)}</ul>
        <ul>{b.platos.slice(mitad).map((p) => <Fila key={p[0]} plato={p} />)}</ul>
      </div>
    </div>
  );
}

export function LaCarta() {
  const movil = useMovil();
  const [abiertos, setAbiertos] = useState<Set<string>>(() => new Set(['02']));
  const toggle = (num: string) => {
    setAbiertos((s) => { const n = new Set(s); if (n.has(num)) n.delete(num); else n.add(num); return n; });
    window.setTimeout(refrescarScroll, 320);
  };
  return (
    <section className="carta" id="la-carta" aria-labelledby="carta-titulo" data-modo="papel">
      <div className="wrap carta__wrap">
        <div className="carta__indice">
          <div className="carta__indice-in">
            <Antetitulo num="02" className="acento">La carta</Antetitulo>
            <h2 id="carta-titulo" className="t-display-l carta__titulo">Toda la <br className="solo-escritorio" />carta.</h2>
            <p className="t-cuerpo-m muted">Precios de la carta publicada en Deliver Cajamarca. La vigencia la confirma el local al pedir.</p>
            <nav className="indice" aria-label="Categorías de la carta">
              <ol>
                {CARTA.map((b) => (
                  <li key={b.num}><a href={`#${slug(b.titulo)}`}><span className="t-etq-s acento">{b.num}</span><span className="t-ui-m">{b.titulo}</span></a></li>
                ))}
              </ol>
            </nav>
            <Boton className="carta__cta" href={waLink(MSJ.general)} wa>Pedir por WhatsApp</Boton>
            <a className="atajo" href="#carta-del-dia">
              <span className="t-etq-s">¡Mejor opción! · según la carta</span>
              <span className="atajo__plato"><span className="t-titular-m">Ronda Marina</span><span className="t-cifra-m">S/ 75</span></span>
              <span className="t-cuerpo-s">Ceviche, arroz con mariscos, causa y chicharrones. Pídela desde la carta del día.</span>
            </a>
          </div>
        </div>
        <div className={movil ? 'acordeones' : 'libro'}>
          {CARTA.map((b) => <BloqueCarta key={b.num} b={b} movil={movil} abierto={abiertos.has(b.num)} onToggle={() => toggle(b.num)} />)}
        </div>
      </div>
    </section>
  );
}
