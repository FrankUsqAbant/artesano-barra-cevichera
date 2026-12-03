import { useSyncExternalStore } from 'react';

/** true por debajo de 768 px (layout móvil del frame 11:3). */
export function useMovil(q = '(max-width: 767px)') {
  return useSyncExternalStore(
    (cb) => { const m = window.matchMedia(q); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); },
    () => window.matchMedia(q).matches,
    () => false,
  );
}
