import { useEffect, useRef } from 'react';
import { MSJ, mensajePedido, NEGOCIO, soles, waLink } from '../data/negocio';
import { pausarScroll } from '../lib/motion';
import { usePedido } from '../lib/pedido';
import { abierta, useReloj } from '../lib/reloj';
import { Antetitulo, Boton, IcoReloj, IcoWa } from './ui';

/** Barra de pedido móvil 6:25 (fija al desplazar, 14:614). Abierta: «Pedir» abre la hoja; cerrada/lunes: «Escribir» al local. */
export function BarraPedido() {
  const r = useReloj();
  const p = usePedido();
  const abre = abierta(r.estado);
  const plato = abre && p.tocado ? `${p.cant} × Ronda Marina · ${soles(p.total)}` : 'Ronda Marina · S/ 75';
  const tiempo = abre ? `Cierra en ${r.hh}:${r.mm}:${r.ss}` : r.estado === 'lunes' ? 'Lunes · horario por confirmar' : r.estado === 'antes' ? 'Abre hoy a las 11:00' : 'Cocina cerrada · abre 11:00';
  const consulta = r.estado === 'lunes' ? MSJ.lunes : r.estado === 'antes' ? MSJ.antes : MSJ.manana;
  return (
    <div className="barra" data-modo="tinta" aria-label="Pedido rápido" role="region" hidden={p.hoja}>
      <div className="barra__resumen">
        <p className="t-ui-m barra__plato">{plato}</p>
        <p className="t-etq-s barra__tiempo"><IcoReloj /><span aria-hidden="true">{tiempo}</span></p>
      </div>
      {abre
        ? <Boton tipo="amarillo" wa onClick={(e) => p.abrirHoja(e.currentTarget)} label={`Pedir: ${plato}`}>Pedir</Boton>
        : <Boton tipo="amarillo" wa href={waLink(consulta)}>Escribir</Boton>}
    </div>
  );
}

/** Hoja «Pedido listo» (P5a–P5d): mensaje ya escrito → wa.me/51944895259?text=<encodeURIComponent>. */
export function HojaPedido() {
  const p = usePedido();
  const ref = useRef<HTMLDivElement>(null);
  const msg = mensajePedido(p.cant, p.refresco);
  useEffect(() => {
    document.documentElement.classList.toggle('hoja-abierta', p.hoja);
    pausarScroll(p.hoja);
    if (!p.hoja) return;
    ref.current?.querySelector<HTMLElement>('[data-autofoco]')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') p.cerrarHoja();
      if (e.key === 'Tab' && ref.current) {
        const f = Array.from(ref.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
        if (!f.length) return;
        const [a, z] = [f[0], f[f.length - 1]];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [p.hoja, p]);
  return (
    <div className={`hoja-capa${p.hoja ? ' hoja-capa--abierta' : ''}`} hidden={!p.hoja}>
      <div className="hoja-velo" onClick={p.cerrarHoja} aria-hidden="true" />
      <div className="hoja" role="dialog" aria-modal="true" aria-labelledby="hoja-titulo" ref={ref} data-modo="papel">
        <span className="hoja__asa" aria-hidden="true" />
        <Antetitulo className="acento">Pedido listo</Antetitulo>
        <h2 id="hoja-titulo" className="t-titular-m" tabIndex={-1} data-autofoco>Revisa y envía por WhatsApp</h2>
        <div className="hoja__msg">
          <p className="t-etq-s muted">Para {NEGOCIO.telefono} · Artesano</p>
          <p className="t-cuerpo-m">{msg}</p>
        </div>
        <div className="total">
          <span className="t-etq-m total__lbl">Total referencial</span>
          <span className="t-cifra-m total__valor" data-total-hoja>{soles(p.total)}</span>
        </div>
        <a className="btn btn--tinta btn--ancho" href={waLink(msg)} target="_blank" rel="noopener noreferrer" data-wa-pedido><IcoWa /><span className="btn__txt">Abrir WhatsApp</span></a>
        <Boton tipo="contorno" ancho onClick={p.cerrarHoja}>Editar pedido</Boton>
        <p className="t-cuerpo-s muted">Precios de la carta de Deliver Cajamarca. El local confirma el total.</p>
      </div>
    </div>
  );
}
