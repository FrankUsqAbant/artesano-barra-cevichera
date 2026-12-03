import { NEGOCIO } from '../data/negocio';
import { asset } from '../lib/asset';

export function Pie() {
  return (
    <footer className="pie" data-modo="tinta">
      <div className="wrap">
        <div className="pie__fila">
          <div className="pie__marca">
            <img src={asset('img/logo-amarillo.webp')} alt="Artesano · Barra Cevichera" width="600" height="263" loading="lazy" />
            <p className="t-titular-ital">Hecho con pasión, para nuestra gente.</p>
            <p className="t-cuerpo-s muted solo-movil-b">Jr. Chepén 480, Barrio San José, Cajamarca<br />Mar–Dom 11:00–16:00 · Lun por confirmar<br /><a href={`https://wa.me/${NEGOCIO.wa}`} target="_blank" rel="noopener noreferrer">WhatsApp {NEGOCIO.telefono}</a></p>
          </div>
          <div className="pie__cols">
            <div className="pie__col">
              <p className="t-etq-s acento">Visítanos</p>
              <p className="t-cuerpo-s muted">Jr. Chepén 480, Barrio San José</p>
              <p className="t-cuerpo-s muted">Cajamarca, Perú</p>
              <p className="t-cuerpo-s muted">Mar–Dom 11:00–16:00 · Lun por confirmar</p>
            </div>
            <div className="pie__col">
              <p className="t-etq-s acento">Pedidos</p>
              <a className="t-cuerpo-s muted" href={`https://wa.me/${NEGOCIO.wa}`} target="_blank" rel="noopener noreferrer">WhatsApp {NEGOCIO.telefono}</a>
              <a className="t-cuerpo-s muted" href={NEGOCIO.deliver} target="_blank" rel="noopener noreferrer">Deliver Cajamarca</a>
              <a className="t-cuerpo-s muted" href={`mailto:${NEGOCIO.correo}`}>{NEGOCIO.correo}</a>
            </div>
            <div className="pie__col">
              <p className="t-etq-s acento">Redes</p>
              <a className="t-cuerpo-s muted" href={NEGOCIO.instagram} target="_blank" rel="noopener noreferrer">Instagram @artesano_barracevichera</a>
              <a className="t-cuerpo-s muted" href={NEGOCIO.facebook} target="_blank" rel="noopener noreferrer">Facebook «El Artesano»</a>
            </div>
          </div>
        </div>
        <hr className="pie__div" />
        <div className="pie__legal t-cuerpo-s">
          {/* Razón social y RUC FICTICIOS (datos de ejemplo para la demo). Reemplazar solo con lo que entregue el negocio. */}
          <p>© 2026 Artesano · Barra Cevichera · {NEGOCIO.razonSocial} · RUC {NEGOCIO.ruc} <span className="pie__ejemplo">(datos de ejemplo)</span></p>
          <p>Fotos: portadas de reels del Instagram del local, pendientes de permiso · <a href={NEGOCIO.demoUrl} target="_blank" rel="noopener noreferrer">Demo de diseño por abanto.dev · no es el sitio oficial</a></p>
        </div>
      </div>
    </footer>
  );
}
