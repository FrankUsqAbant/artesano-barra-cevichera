import { MSJ, waLink } from '../data/negocio';
import { asset } from '../lib/asset';
import { abierta, useReloj } from '../lib/reloj';
import { Antetitulo, Boton, Sello } from './ui';

/** Ticket «Hoy» del hero: cuenta regresiva compacta o el estado del día. */
function TicketHoy({ movil }: { movil?: boolean }) {
  const r = useReloj();
  const abre = abierta(r.estado);
  const lbl = abre ? 'La cocina cierra en' : r.estado === 'lunes' ? 'Horario del lunes' : r.estado === 'antes' ? 'La cocina abre a las' : 'Cocina cerrada · volvemos a las';
  const valor = abre ? `${r.hh}:${r.mm}:${r.ss}` : r.estado === 'lunes' ? 'Por confirmar' : '11:00';
  return (
    <div className={`ticket${movil ? ' ticket--movil' : ''}`} data-hero-in>
      <div className="ticket__textos">
        <p className="t-etq-s ticket__fecha">Hoy · {r.fecha.toLowerCase()}</p>
        <p className="t-ui-s ticket__lbl">{lbl}</p>
      </div>
      <p className={`ticket__tiempo${r.estado === 'lunes' ? ' ticket__tiempo--txt' : ''}`} aria-hidden={abre ? 'true' : undefined}>{valor}</p>
    </div>
  );
}

export function Hero() {
  const r = useReloj();
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-titulo">
      <div className="wrap hero__wrap">
        <div className="hero__top">
          <Antetitulo className="hero__ante" ><span className="solo-escritorio">Cevichería de barrio · Barrio San José, Cajamarca</span><span className="solo-movil">Cevichería · San José, Cajamarca</span></Antetitulo>
          <div className="hero__estado" data-hero-in>
            <Sello estado={r.estado} />
            <span className="t-ui-m">Mar–Dom 11:00–16:00</span>
          </div>
        </div>
        <h1 id="hero-titulo" className="t-display-xl hero__titulo">
          <span className="linea"><span data-linea>Artesanos marinos</span></span>{' '}
          <span className="linea"><span data-linea>del buen sabor.</span></span>
        </h1>
        <div className="hero__banda">
          <div className="hero__texto">
            <p className="t-cuerpo-l" data-hero-in>
              <span className="solo-escritorio">Ceviches, leches de tigre, causas, arroces y chicharrones. Comida marina, fresca y generosa, servida al mediodía en el Barrio San José.</span>
              <span className="solo-movil">Ceviches, leches de tigre, causas, arroces y chicharrones. Comida marina, fresca y generosa, al mediodía.</span>
            </p>
            <div className="hero__estado hero__estado--movil" data-hero-in>
              <Sello estado={r.estado} />
              <span className="t-ui-s">Mar–Dom 11:00–16:00</span>
            </div>
            <div className="hero__acciones" data-hero-in>
              <Boton href="#carta-del-dia" flecha>Ver la carta del día</Boton>
              <Boton tipo="contorno" href={waLink(MSJ.general)} wa>Pedir por WhatsApp</Boton>
            </div>
          </div>
          {/* Foto: portada de reel propio del local (Instagram). Crédito visible. Pendiente aún el permiso del negocio y original en alta. */}
          <figure className="hero__foto" data-hero-foto>
            <img src={asset('img/ceviche-ancho.webp')} alt="Ceviche mixto con langostinos, pulpo, cebolla morada y camote" width="640" height="560" fetchPriority="high" />
            <figcaption className="etq-foto t-etq-s">Ceviche mixto</figcaption>
          </figure>
          <div className="hero__columna">
            <TicketHoy />
            <figure className="hero__foto2" data-hero-in>
              {/* Nombre exacto del plato por confirmar con el local: no se rotula. */}
              <img src={asset('img/arroz-cuadrado.webp')} alt="Plato de arroz con langostinos de la barra" width="640" height="640" loading="lazy" />
            </figure>
          </div>
        </div>
      </div>
      <TicketHoy movil />
    </section>
  );
}
