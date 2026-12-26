/**
 * Enlaces directos a una sección (por ejemplo …/#jardin). Cuando el navegador la busca, React aún no la ha dibujado
 * y la página se queda arriba: aquí se baja a ella. Se repite al llegar las letras y las fotos, que mueven el alto,
 * y se detiene si la persona ya empezó a moverse.
 */
export function abrirEnlace() {
  const el = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  if (!el) return;
  let sigue = true;
  const ir = () => { if (sigue) el.scrollIntoView({ behavior: 'instant', block: 'start' }); };
  const para = () => { sigue = false; };
  const gestos = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
  gestos.forEach((g) => window.addEventListener(g, para, { passive: true }));
  ir();
  document.fonts.ready.then(ir);
  window.addEventListener('load', ir);
  const fin = window.setTimeout(para, 3000);
  return () => {
    para();
    window.clearTimeout(fin);
    window.removeEventListener('load', ir);
    gestos.forEach((g) => window.removeEventListener(g, para));
  };
}
