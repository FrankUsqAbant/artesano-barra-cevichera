import { asset } from '../lib/asset';
import { Antetitulo } from './ui';

/**
 * La barra · fotos. Las tres son portadas de reels propios del Instagram del local (sin rostros), a 640 px:
 * Crédito visible en cada pie y en el pie del sitio. Pendiente aún el permiso del negocio y originales en alta.
 * El nombre del arroz de la foto no está confirmado: el pie usa «Arroz con mariscos» (nombre de la carta), nunca «arroz verde».
 */
export function Galeria() {
  return (
    <section className="galeria" id="la-barra" aria-labelledby="barra-titulo" data-modo="tinta">
      <div className="wrap galeria__wrap">
        <figure className="galeria__f galeria__f--grande">
          <div className="galeria__img" data-reveal-foto><img src={asset('img/arroz.webp')} alt="Arroz con mariscos y langostinos servido en plato blanco" width="640" height="880" loading="lazy" /></div>
          <figcaption className="t-etq-s muted">Arroz con mariscos · vía Instagram</figcaption>
        </figure>
        <div className="galeria__centro">
          <div className="galeria__texto" data-reveal>
            <Antetitulo num="03" className="acento">La barra</Antetitulo>
            <h2 id="barra-titulo" className="t-display-l">De la barra, <br className="solo-escritorio" />tal cual.</h2>
            <p className="t-cuerpo-l muted">
              <span className="solo-escritorio">Platos reales del local, sin estilismo de estudio: porciones generosas, mariscos frescos y el amarillo de la casa.</span>
              <span className="solo-movil">Platos reales del local: porciones generosas, mariscos frescos y el amarillo de la casa.</span>
            </p>
          </div>
          <figure className="galeria__f galeria__f--media">
            <div className="galeria__img" data-reveal-foto><img src={asset('img/ceviche.webp')} alt="Ceviche mixto en bandeja de vidrio" width="640" height="790" loading="lazy" /></div>
            <figcaption className="t-etq-s muted">Ceviche mixto · vía Instagram</figcaption>
          </figure>
        </div>
        <figure className="galeria__f galeria__f--chica">
          <div className="galeria__img" data-reveal-foto><img src={asset('img/mariscos.webp')} alt="Fuente con langostinos, pulpo y trozos de pescado" width="640" height="880" loading="lazy" /></div>
          <figcaption className="t-etq-s muted">Langostinos, pulpo y pescado · vía Instagram</figcaption>
        </figure>
      </div>
    </section>
  );
}
