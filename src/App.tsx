import { useEffect } from 'react';
import { BannerDemo, Cabecera } from './components/Cabecera';
import { Hero } from './components/Hero';
import { CartaDelDia } from './components/CartaDelDia';
import { LaCarta } from './components/LaCarta';
import { Galeria } from './components/Galeria';
import { Sabado } from './components/Sabado';
import { Visitanos } from './components/Visitanos';
import { Pie } from './components/Pie';
import { BarraPedido, HojaPedido } from './components/BarraPedido';
import { Ladrillo } from './components/ui';
import { PedidoProvider } from './lib/pedido';
import { RelojProvider } from './lib/reloj';
import { abrirEnlace } from './lib/enlace';
import { initMotion } from './lib/motion';

export default function App() {
  useEffect(() => initMotion(), []);
  useEffect(() => abrirEnlace(), []);
  return (
    <RelojProvider>
      <PedidoProvider>
        <a className="saltar" href="#carta-del-dia">Saltar a la carta del día</a>
        <div className="arriba">
          <BannerDemo />
          <Cabecera />
        </div>
        <main>
          <Hero />
          <Ladrillo />
          <CartaDelDia />
          <LaCarta />
          
          <Galeria />
          <Sabado />
          <Ladrillo />
          <Visitanos />
        </main>
        <Pie />
        <BarraPedido />
        <HojaPedido />
      </PedidoProvider>
    </RelojProvider>
  );
}
