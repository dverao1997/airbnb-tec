# Guía Digital — Edificio Pacífico II

Web app móvil (Astro + TypeScript) con la guía digital para huéspedes: Mi Alojamiento, Mi Barrio y Mi Ciudad (Cuenca). Diseño visual: sistema minimalista tipo señalética/wayfinding (ver `untitled.pen`), acento único azul, códigos monoespaciados, tarjetas con divisor en línea fina.

## Desarrollo

npm install
npm run dev      # http://localhost:4321/es/

## Antes de publicar

1. Reemplaza `wifiPassword` en `src/data/site.ts` con la contraseña real del wifi.
2. Reemplaza los placeholders "FOTO PRÓXIMAMENTE" en `Card.astro` con imágenes reales: agrega la propiedad `image` a la tarjeta correspondiente en `src/data/*.ts` y actualiza `Card.astro` para usar `<img src={card.image} />` en vez del bloque de placeholder.
3. Corre `npm run build` una vez más para confirmar que todo compila y que la validación de contenido pasa.

## Comandos

- `npm run dev` — servidor de desarrollo.
- `npm run build` — valida el contenido y genera el sitio estático en `dist/`.
- `npm run check` — chequeo de tipos de Astro/TypeScript (también valida que todos los íconos Lucide referenciados existan).
- `npm test` — pruebas unitarias (Vitest) de `validateContent`, `getAlternatePath`, y `requireSubmodule`.

## Despliegue

Este proyecto es un sitio 100% estático. Para publicarlo en Vercel:

1. Sube el repositorio a GitHub (o el proveedor de tu preferencia).
2. En Vercel, importa el repositorio — el framework "Astro" se detecta automáticamente, sin configuración adicional.
3. Una vez publicado, genera un código QR apuntando a la URL pública para imprimir en el alojamiento.
