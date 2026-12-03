import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export const EASE = 'power3.out';

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let lenisRef: Lenis | null = null;
/** Pausa el scroll suave con el menú o la hoja abiertos. */
export const pausarScroll = (v: boolean) => (v ? lenisRef?.stop() : lenisRef?.start());
export const refrescarScroll = () => { lenisRef?.resize(); ScrollTrigger.refresh(); };

/**
 * Movimiento sobrio (Figma 04 Interacciones y handoff 15:10):
 * - Hero: líneas del titular suben desde una máscara, la foto se revela de abajo arriba y se asienta (1.08 → 1), filete se dibuja.
 * - [data-reveal]: fundido + 18 px. .grupo: filas de la carta en cascada. [data-reveal-foto]: recorte vertical.
 * - Lenis para scroll suave. Con prefers-reduced-motion no se inicia nada (todo visible, sin transiciones).
 */
export function initMotion() {
  const reduced = prefersReducedMotion();
  document.documentElement.classList.toggle('reduce-motion', reduced);
  if (reduced) return () => undefined;

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('motion-on');

  const lenis = new Lenis({ lerp: 0.11, smoothWheel: true, autoRaf: false, anchors: { offset: -8 } });
  lenisRef = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: EASE }, delay: 0.05 });
    const movil = window.matchMedia('(max-width: 767px)').matches;
    if (movil) tl.fromTo('.hero__titulo', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0.1);
    else tl.fromTo('[data-linea]', { yPercent: 105 }, { yPercent: 0, duration: 1.05, stagger: 0.1, ease: 'power4.out' }, 0.1);
    tl
      .fromTo('[data-hero-foto]', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.inOut', clearProps: 'clipPath' }, 0.2)
      .fromTo('[data-hero-foto] img', { scale: 1.08 }, { scale: 1, duration: 1.8, ease: 'power2.out', clearProps: 'transform' }, 0.2)
      .fromTo('.hero [data-filete]', { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power3.inOut' }, 0.5)
      .fromTo('[data-hero-in]', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.07 }, 0.45);

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(el, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: EASE, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    gsap.utils.toArray<HTMLElement>('.grupo').forEach((g) => {
      const items = g.querySelectorAll('.grupo__head, [data-fila]');
      gsap.fromTo(items, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04, ease: EASE, scrollTrigger: { trigger: g, start: 'top 88%', once: true } });
    });
    gsap.utils.toArray<HTMLElement>('[data-reveal-foto]').forEach((el, i) => {
      const img = el.querySelector('img');
      const t = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 90%', once: true }, delay: (i % 3) * 0.08 });
      t.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'power4.inOut', clearProps: 'clipPath' });
      if (img) t.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.4, ease: EASE, clearProps: 'transform' }, 0);
    });
    gsap.utils.toArray<HTMLElement>('main [data-filete]').forEach((el) => {
      if (el.closest('.hero')) return;
      gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });
  });

  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener('load', onLoad);
  return () => {
    window.removeEventListener('load', onLoad);
    ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); lenisRef = null;
    document.documentElement.classList.remove('motion-on');
  };
}
