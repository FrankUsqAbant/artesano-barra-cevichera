import type { ReactNode } from 'react';
import { NEGOCIO } from '../data/negocio';
import { asset } from '../lib/asset';
import { Antetitulo, Boton } from './ui';

function Dato({ k, v, det, consultar, href, cls = '' }: { k: ReactNode; v: string; det?: string; consultar?: boolean; href?: string; cls?: string }) {
  return (
    <li className={`fila fila--dato ${cls}`}>
      <span className="fila__linea">
        <span className="fila__nombre t-titular-s">{k}</span>
        <span className="fila__guia" aria-hidden="true" />
        {consultar ? <span className="fila__consultar t-etq-s">{v}</span>
          : href ? <a className="fila__precio t-precio-m fila__link" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{v}</a>
          : <span className="fila__precio t-precio-m">{v}</span>}
      </span>
      {det && <span className="fila__detalle t-cuerpo-s">{det}</span>}
    </li>
  );
}

export function Visitanos() {
  return (
    <section className="visita" id="visitanos" aria-labelledby="visita-titulo" data-modo="papel">
      <div className="wrap visita__wrap">
        <div className="visita__datos" data-reveal>
          <Antetitulo num="04" className="acento">Visítanos</Antetitulo>
          <h2 id="visita-titulo" className="t-display-l">{NEGOCIO.direccion}</h2>
          <p className="t-titular-ital acento">{NEGOCIO.barrio}</p>
          <figure className="visita__fachada"><img src={asset('img/fachada.webp')} alt="Fachada amarilla de Artesano con su letrero en el Jr. Chepén" width="640" height="800" loading="lazy" /><figcaption className="t-etq-s muted">Así nos reconoces · Instagram del local</figcaption></figure>
          <ul className="visita__lista">
            <Dato k={<><span className="solo-escritorio">Martes a domingo</span><span className="solo-movil">Mar a dom</span></>} v="11:00 – 16:00" />
            <Dato k="Lunes" v="Por confirmar" consultar />
            <Dato k="Delivery" v="Deliver Cajamarca" det="Tarifa desde S/ 4,90 según la plataforma" href={NEGOCIO.deliver} />
            <Dato k={<><span className="solo-escritorio">WhatsApp y reservas</span><span className="solo-movil">WhatsApp</span></>} v={NEGOCIO.telefono} href={`https://wa.me/${NEGOCIO.wa}`} />
            <Dato k="Correo" v={NEGOCIO.correo} href={`mailto:${NEGOCIO.correo}`} cls="solo-escritorio-b" />
          </ul>
        </div>
        <aside className="llegar" aria-label="Cómo llegar" data-reveal>
          <p className="t-etq-m acento">Cómo llegar</p>
          <div className="llegar__mapa"><iframe title="Mapa: Pasaje Chepén 480, Barrio San José, Cajamarca" src="https://www.openstreetmap.org/export/embed.html?bbox=-78.5236%2C-7.1532%2C-78.5167%2C-7.1482&amp;layer=mapnik&amp;marker=-7.150698%2C-78.520146" loading="lazy" referrerPolicy="no-referrer" /></div>
          <p className="t-cuerpo-m">Pasaje Chepén 480, Barrio San José. Atención de mediodía: llega antes de las 16:00.</p>
          <div className="llegar__acciones">
            <Boton href={NEGOCIO.maps} flecha ancho>Abrir en Google Maps</Boton>
            <Boton tipo="contorno" href={NEGOCIO.deliver} flecha ancho>Pedir en Deliver Cajamarca</Boton>
          </div>
          <hr className="llegar__div" />
          <div className="llegar__val">
            <span className="t-cifra-s">4,3</span>
            <span className="t-ui-s muted">de 5 en Google Maps<br />167 reseñas</span>
          </div>
          <p className="t-ui-s llegar__redes">
            <a className="solo-movil" href={`mailto:${NEGOCIO.correo}`}>{NEGOCIO.correo}</a>
            <a href={NEGOCIO.instagram} target="_blank" rel="noopener noreferrer">Instagram @artesano_barracevichera</a>
            <span className="solo-escritorio sep" aria-hidden="true"> · </span>
            <a href={NEGOCIO.facebook} target="_blank" rel="noopener noreferrer">Facebook «El Artesano»</a>
          </p>
        </aside>
      </div>
    </section>
  );
}
