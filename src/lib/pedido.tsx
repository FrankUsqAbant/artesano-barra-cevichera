import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { MAX_RONDAS, PRECIO_REFRESCO, PRECIO_RONDA } from '../data/negocio';

/** Pedido de la Ronda Marina: total = 75 × cantidad + 14 si hay refresco 1 L. Cantidad de 1 a 10. */
type Pedido = {
  cant: number; refresco: boolean; total: number; tocado: boolean;
  setCant: (n: number) => void; toggleRefresco: () => void;
  hoja: boolean; abrirHoja: (origen?: HTMLElement | null) => void; cerrarHoja: () => void;
};
const Ctx = createContext<Pedido | null>(null);

export function PedidoProvider({ children }: { children: ReactNode }) {
  const [cant, _setCant] = useState(1);
  const [refresco, setRef] = useState(false);
  const [hoja, setHoja] = useState(false);
  const origen = useRef<HTMLElement | null>(null);
  const setCant = useCallback((n: number) => _setCant(Math.max(1, Math.min(MAX_RONDAS, n))), []);
  const toggleRefresco = useCallback(() => setRef((v) => !v), []);
  const abrirHoja = useCallback((o?: HTMLElement | null) => { origen.current = o ?? (document.activeElement as HTMLElement); setHoja(true); }, []);
  const cerrarHoja = useCallback(() => { setHoja(false); window.setTimeout(() => origen.current?.focus({ preventScroll: true }), 30); }, []);
  const v = useMemo(() => ({
    cant, refresco, total: cant * PRECIO_RONDA + (refresco ? PRECIO_REFRESCO : 0), tocado: cant !== 1 || refresco,
    setCant, toggleRefresco, hoja, abrirHoja, cerrarHoja,
  }), [cant, refresco, hoja, setCant, toggleRefresco, abrirHoja, cerrarHoja]);
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

export function usePedido() {
  const v = useContext(Ctx);
  if (!v) throw new Error('usePedido fuera de PedidoProvider');
  return v;
}
