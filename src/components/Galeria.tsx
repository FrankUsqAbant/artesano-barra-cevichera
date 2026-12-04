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
          <div className="galeria__img" data-reveal-foto><img src={asset('img/g-chicharron.webp')} alt="Chicharrón de pescado con salsa y ajonjolí" width="960" height="1320" loading="lazy" /></div>
          <figcaption className="t-etq-s muted">Chicharrón · Instagram del local</figcaption>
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
            <div className="galeria__img" data-reveal-foto><img src={asset('img/g-choritos.webp')} alt="Choritos a la chalaca con limón y culantro" width="960" height="1185" loading="lazy" /></div>
            <figcaption className="t-etq-s muted">Choritos a la chalaca · Instagram del local</figcaption>
          </figure>
        </div>
        <figure className="galeria__f galeria__f--chica">
          <div className="galeria__img" data-reveal-foto><img src={asset('img/g-parihuela.webp')} alt="Parihuela con langostinos y rocoto" width="960" height="1320" loading="lazy" /></div>
          <figcaption className="t-etq-s muted">Parihuela · Instagram del local</figcaption>
        </figure>
      </div>
    </section>
  );
}
