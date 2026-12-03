import { MSJ, waLink } from '../data/negocio';
import { Boton } from './ui';

/** «Sábado Artesano, reserva tu mesa» (frase de sus posts de Facebook). */
export function Sabado() {
  return (
    <section className="sabado" aria-labelledby="sabado-titulo">
      <div className="wrap sabado__wrap" data-reveal>
        <h2 id="sabado-titulo" className="t-display-m">Sábado Artesano.</h2>
        <p className="t-titular-m sabado__reserva">Reserva tu mesa al <span className="nowrap">944 895 259</span></p>
        <Boton href={waLink(MSJ.reserva)} wa className="sabado__cta">Reservar por WhatsApp</Boton>
      </div>
    </section>
  );
}
