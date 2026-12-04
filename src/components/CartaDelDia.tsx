import { COMBOS_DESK, COMBOS_MOVIL, MSJ, PRECIO_REFRESCO, soles, waLink } from '../data/negocio';
import { asset } from '../lib/asset';
import { usePedido } from '../lib/pedido';
import { abierta, useAnuncio, useReloj } from '../lib/reloj';
import { useMovil } from '../lib/media';
import { Antetitulo, Boton, Cuenta, Fila, IcoCheck, IcoMas, IcoMenos, Sello } from './ui';

/** Tablero del día (modo Tinta): fecha en vivo, sello, cuenta regresiva (14:586) y estados E1–E3 (12:854 / 12:947 / 12:1005). */
function Tablero() {
  const r = useReloj();
  const anuncio = useAnuncio(r);
  const movil = useMovil();
  const abre = abierta(r.estado);
  const cerradoTxt: Record<string, [string, string]> = {
    cerrado: ['La cocina cerró por hoy.', r.diaSemana === 0
      ? 'Volvemos el martes desde las 11:00 (el lunes está por confirmar). Puedes escribir al local para consultar.'
      : `Volvemos mañana ${r.manana} desde las 11:00. Puedes escribir al local para consultar.`],
    lunes: ['Lunes: horario por confirmar.', 'La fuente más fiable indica martes a domingo de 11:00 a 16:00. Escríbenos antes de venir.'],
    antes: ['Abrimos hoy a las 11:00.', 'La cocina atiende de 11:00 a 16:00. Puedes escribir al local para consultar o reservar.'],
  };
  return (
    <div className="tablero" data-modo="tinta" data-reveal>
      <div className="tablero__cab">
        <p className="t-titular-m tablero__fecha">{r.fecha}</p>
        <Sello estado={r.estado} />
      </div>
      <p className="sr-only" role="status" aria-live="polite">{anuncio}</p>
      {abre ? (
        <div className="tablero__cuenta">
          <p className="t-etq-m muted">La cocina cierra en</p>
          <Cuenta r={r} tam={movil ? 'M' : 'L'} />
          {r.estado === 'pronto' && <p className="t-ui-s tablero__aviso">Quedan menos de 30 minutos para pedir.</p>}
          <p className="t-cuerpo-s muted">
            <span className="solo-escritorio">Martes a domingo de 11:00 a 16:00 · hora de Lima · lunes por confirmar</span>
            <span className="solo-movil">Mar–Dom 11:00–16:00 · hora de Lima · lunes por confirmar</span>
          </p>
        </div>
      ) : (
        <div className="tablero__cerrado">
          <p className="t-titular-m">{cerradoTxt[r.estado][0]}</p>
          <p className="t-cuerpo-s muted">{cerradoTxt[r.estado][1]}</p>
        </div>
      )}
      <hr className="tablero__div" />
      <div className="tablero__combos">
        <h3 className="t-titular-ital acento">Combos de la casa</h3>
        <ul className="solo-escritorio-b">{COMBOS_DESK.map((c) => <Fila key={c[0]} plato={c} />)}</ul>
        <ul className="solo-movil-b">{COMBOS_MOVIL.map((c) => <Fila key={c[0]} plato={c} nombreCls="t-titular-xs" />)}</ul>
      </div>
    </div>
  );
}

/** Ronda Marina · plato ancla: cantidad (4:150), refresco (4:159), total en Rondas y pedido (P1–P4 → P5). */
function Ronda() {
  const r = useReloj();
  const p = usePedido();
  const abre = abierta(r.estado);
  const consulta = r.estado === 'lunes' ? MSJ.lunes : r.estado === 'antes' ? MSJ.antes : MSJ.manana;
  return (
    <article className="ronda" aria-labelledby="ronda-titulo" data-reveal>
      {/* Foto: portada de reel propio (langostinos, pulpo y pescado). Pendiente: permiso del negocio. */}
      <figure className="ronda__foto" data-reveal-foto>
        <img src={asset('img/ronda-mesa.webp')} alt="Ronda Marina servida en una mesa del patio de Artesano" width="960" height="840" loading="lazy" />
      </figure>
      <div className="ronda__cont">
        <p className="ronda__rotulos">
          <span className="etq-foto t-etq-s">¡Mejor opción!</span>
          <span className="etq-foto etq-foto--contorno t-etq-s">Para compartir</span>
        </p>
        <div className="ronda__titulo">
          <h3 id="ronda-titulo" className="t-display-m">Ronda<br />Marina</h3>
          <p className="t-cifra-l ronda__precio"><span className="sr-only">Precio: </span>S/ 75</p>
        </div>
        <ul className="ronda__incluye t-cuerpo-m">
          {['Ceviche', 'Arroz con mariscos', 'Causa', 'Chicharrones'].map((t) => <li key={t}>{t}</li>)}
        </ul>
        <hr className="ronda__div" />
        {abre ? (
          <>
            <div className="ronda__fila">
              <span className="t-ui-m" id="lbl-cant">Cantidad</span>
              <div className="cantidad" role="group" aria-labelledby="lbl-cant">
                <button type="button" className="cantidad__btn" aria-label="Quitar una ronda" disabled={p.cant <= 1} onClick={() => p.setCant(p.cant - 1)}><IcoMenos /></button>
                <span className="cantidad__valor t-cifra-m" aria-live="polite" aria-atomic="true"><span className="sr-only">Rondas: </span>{p.cant}</span>
                <button type="button" className="cantidad__btn" aria-label="Agregar una ronda" disabled={p.cant >= 10} onClick={() => p.setCant(p.cant + 1)}><IcoMas /></button>
              </div>
            </div>
            <label className={`opcion${p.refresco ? ' opcion--on' : ''}`}>
              <input type="checkbox" className="sr-only" checked={p.refresco} onChange={p.toggleRefresco} />
              <span className="opcion__casilla" aria-hidden="true">{p.refresco && <IcoCheck />}</span>
              <span className="opcion__textos">
                <span className="t-ui-m opcion__txt">Agregar refresco 1 L</span>
                <span className="t-cuerpo-s opcion__sub">Chicha morada o limonada</span>
              </span>
              <span className="t-ui-m opcion__precio">+ {soles(PRECIO_REFRESCO)}</span>
            </label>
            <div className="total">
              <span className="t-etq-m total__lbl">Total referencial</span>
              <output className="t-cifra-m total__valor" aria-live="polite" data-total>{soles(p.total)}</output>
            </div>
            <Boton ancho wa onClick={(e) => p.abrirHoja(e.currentTarget)} className="ronda__cta">
              Pedir la Ronda por WhatsApp
            </Boton>
            <p className="t-cuerpo-s">Se abre WhatsApp con tu pedido ya escrito. El local confirma disponibilidad, recojo o delivery.</p>
          </>
        ) : (
          <>
            <Boton tipo="contorno" ancho wa href={waLink(consulta)}>{r.estado === 'lunes' ? 'Consultar por WhatsApp' : 'Escribir al local'}</Boton>
            <p className="t-cuerpo-s">{r.estado === 'lunes' ? 'El pedido en línea se activa en el horario confirmado.' : 'El pedido de la Ronda se activa de martes a domingo, de 11:00 a 16:00.'}</p>
          </>
        )}
      </div>
    </article>
  );
}

export function CartaDelDia() {
  return (
    <section className="dia" id="carta-del-dia" aria-labelledby="dia-titulo" data-modo="papel">
      <div className="wrap">
        <div className="dia__enc">
          <div className="dia__titulos" data-reveal>
            <Antetitulo num="01" className="acento">Carta del día</Antetitulo>
            <h2 id="dia-titulo" className="t-display-l">Hoy se almuerza <br className="solo-escritorio" />hasta las cuatro.</h2>
          </div>
          <p className="t-cuerpo-l muted dia__nota" data-reveal>
            <span className="solo-escritorio">Artesano es de mediodía: la cocina cierra a las 16:00. Arma tu pedido antes del cierre y llega escrito al WhatsApp del local.</span>
            <span className="solo-movil">La cocina cierra a las 16:00. Arma tu pedido antes del cierre y llega escrito al WhatsApp del local.</span>
          </p>
        </div>
        <div className="dia__cuerpo">
          <Tablero />
          <Ronda />
        </div>
      </div>
    </section>
  );
}
