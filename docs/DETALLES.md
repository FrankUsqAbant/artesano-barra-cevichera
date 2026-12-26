# Artesano · Detalles del proyecto

[← Volver al inicio](https://github.com/FrankUsqAbant/artesano-barra-cevichera#readme) · [Abrir la web](https://frankusqabant.github.io/artesano-barra-cevichera/)

Web para una cevichería de Cajamarca que solo atiende al mediodía. Por eso la página cambia con la hora. Está hecha con React 19, TypeScript, Tailwind 4 y Vite 6; el movimiento usa GSAP y Lenis. Es una muestra de diseño: no es el sitio oficial del negocio.

## Qué se puede hacer

- **Saber si llegas a tiempo:** el tablero usa la hora de Lima y cambia solo: antes de las 11, abierto, cierra pronto y cerrado. Mientras atiende, corre una cuenta regresiva hasta las 4.
- **Armar la Ronda Marina:** se eligen de 1 a 10 rondas y un refresco, y el total se calcula al instante.
- **Pedir sin escribir:** el pedido se abre en WhatsApp con el mensaje listo. Solo se activa con la cocina abierta.
- **Revisar la carta:** en computadora, el índice acompaña la lectura.

Para ver otra hora, agrega `?t=12:00` al final del enlace.

## Qué hay aquí

```
src/components/    cada parte de la página
src/data/          carta, precios y mensajes
src/lib/           reloj de Lima, pedido y movimiento
src/tokens.css     colores, letras y medidas
public/            fotos y letras
docs/              portada animada, foto y esta página
```

## Verla en tu computadora

```bash
npm install
npm run dev
```

Los precios salen de la carta publicada en Deliver Cajamarca. Las fotos vienen del Instagram del local y falta su permiso.

El código tiene licencia [MIT](../LICENSE). Las fotos y la marca pertenecen al negocio.
