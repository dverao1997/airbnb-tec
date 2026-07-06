# Guía Digital para Huéspedes — Edificio Pacífico II (Cuenca, Ecuador)

**Fecha:** 2026-07-05 (Secciones 4, 6 y 7 actualizadas 2026-07-06 tras el diseño visual en Pencil)
**Estado:** Aprobado para implementación

## 1. Propósito

Construir una web app móvil que sirva como guía digital para huéspedes de un alojamiento tipo Airbnb en el "Edificio Pacífico II" (Julio Vinueza y Manuel Coello, Cuenca, Ecuador). El huésped abre un link (compartido por WhatsApp o vía QR impreso en el alojamiento) y navega la guía desde el navegador de su celular, sin instalar nada.

El contenido y la estructura de información provienen de `MAPA PARA LA GUIA DIGITAL.md` (convertido desde el PDF original), organizado en 3 módulos: Mi Alojamiento, Mi Barrio, Mi Ciudad (Cuenca).

## 2. Decisiones de producto

- **Plataforma:** web app móvil (no app nativa, no PWA instalable en v1).
- **Contenido:** hardcodeado en el código fuente (sin backend ni base de datos). Editar contenido = editar un archivo y volver a publicar.
- **Idiomas:** español e inglés, con selector de idioma en el header.
- **Multimedia:** placeholders para fotos/GIFs de manuales de equipos y galería de juegos de mesa en esta primera versión; se reemplazan después con material real.
- **Hosting:** Vercel (deploy automático, dominio gratuito, HTTPS).

## 3. Arquitectura y estructura del proyecto

**Stack:** Astro + TypeScript, más `astro-icon` con el set de íconos Lucide (renderizados como SVG estático en build, sin JS de cliente). Salida 100% estática (HTML/CSS + JS mínimo). Se eligió Astro sobre Vite+React o HTML plano porque el sitio es predominantemente contenido y navegación con muy poca interactividad real, y Astro envía casi cero JavaScript al cliente — relevante porque los huéspedes abrirán esto con conexiones móviles variables en Cuenca. Astro también trae soporte de rutas i18n listo para usar.

```
src/
  data/            # contenido estructurado y tipado: alojamiento.ts, barrio.ts, ciudad.ts, site.ts
  lib/             # validateContent, getAlternatePath, requireSubmodule (lógica pura, con tests)
  components/      # Card, ModulePlate, ActionButton, Section
  layouts/         # (Layout vive en components/, ver Sección 6)
  i18n/
    ui.ts          # diccionario de textos fijos de interfaz (labels, botones genéricos)
  pages/
    es/index.astro, es/alojamiento.astro, es/barrio.astro
    es/ciudad/index.astro                    # hub: 4 subtemas
    es/ciudad/movilidad.astro, gastronomia.astro, seguridad.astro
    es/ciudad/turismo/index.astro            # sub-hub: 3 subtemas
    es/ciudad/turismo/imperdibles.astro, joyas.astro, consejos.astro
    en/... (misma estructura en inglés)
```

**Enrutamiento:** rutas separadas por idioma (`/es/...`, `/en/...`). El selector de idioma (dentro de `Layout.astro`) navega a la ruta equivalente en el otro idioma. No hay carpeta `public/images/` en v1 — los placeholders de fotos son un bloque con texto "FOTO PRÓXIMAMENTE", no archivos de imagen (ver Sección 6).

## 4. Arquitectura de la información (navegación)

**Home:** 3 botones grandes (uno por módulo), más un banner/botón fijo en el header: **"Conectarse al Wifi"** (visible en todas las pantallas — es la acción prioritaria del huésped al llegar).

- **Mi Alojamiento** (`/es/alojamiento` o `/en/alojamiento` según idioma activo): 5 botones principales, cada uno abre su sub-vista:
  1. Bienvenida y Check-In
  2. Reglas de la Casa
  3. Equipamiento y Manuales de Uso (con submenú de electrodomésticos: agua caliente, cocina, TV, Alexa, cafetera, lavadora/secadora, refrigerador/microondas/licuadora, lámparas de emergencia)
  4. Entretenimiento en Casa (galería de juegos de mesa)
  5. Check-Out (infografía de 3 pasos)

- **Mi Barrio** (`/es/barrio` o `/en/barrio`): banner de ubicación (copiar dirección / cómo llegar), luego 4 submódulos: Compras de Emergencia (a pie), Dónde Comer Cerca, Movilidad y Conectividad Urbana, Grandes Superficies y Abastecimiento Mayor.

- **Mi Ciudad** (`/es/ciudad` o `/en/ciudad`): a diferencia de Alojamiento y Barrio, **no es una sola página** — es un *hub* de navegación con sus propios botones (siguiendo el patrón validado en Pencil), porque su contenido es el más extenso de los tres módulos:
  - **Hub Mi Ciudad** (4 placas de navegación):
    1. Conectividad y Movilidad Urbana → página propia (4 tarjetas: tranvía, buses, taxis/apps, terminal/aeropuerto)
    2. Pasaporte Gastronómico y Huecas → página propia (4 tarjetas: mercados, huecas del mote, restaurantes emblemáticos, cuy asado)
    3. Experiencia Turística y Descubrimiento → **sub-hub** con 3 placas propias:
       - A. Los Imperdibles de Cuenca → página propia (4 tarjetas)
       - B. Joyas Ocultas → página propia (3 tarjetas)
       - C. Consejos del Anfitrión → página propia (3 tarjetas)
    4. Manual de Seguridad, Clima y Asistencia → página propia (4 tarjetas: emergencias, seguridad ciudadana, moneda/horarios, hospitales)

**Patrón:** Home → Módulo → (Hub de subtema → Sub-hub, solo en Mi Ciudad →) Submódulo/Botón → Tarjeta de detalle. Máximo 4 niveles de profundidad (únicamente dentro de Experiencia Turística; el resto del sitio tiene máximo 3). Enlace "Inicio" siempre visible en el header para volver a la página principal en un toque.

## 5. Modelo de datos del contenido

Contenido tipado en TypeScript (falla en build ante datos incompletos, no en producción):

```ts
type ExternalLink = {
  type: "maps" | "tel" | "url" | "copy";
  icon: string; // slug de ícono Lucide (ej. "map-pin", "phone", "copy")
  label: { es: string; en: string };
  value: string; // URL, número de teléfono, o texto a copiar
};

type InfoCard = {
  id: string;
  icon: string; // slug de ícono Lucide (ej. "key-round", "shield", "droplet")
  title: { es: string; en: string };
  subtitle?: { es: string; en: string };
  body?: { es: string; en: string };
  pills?: { es: string; en: string }[]; // se muestran como filas de datos monoespaciadas, no como píldoras
  image?: string; // string vacía = mostrar placeholder "FOTO PRÓXIMAMENTE"; campo ausente = sin imagen
  actions: ExternalLink[];
};

type SubModule = {
  id: string;
  title: { es: string; en: string };
  focus?: { es: string; en: string };
  cards: InfoCard[];
};

type Module = {
  id: "alojamiento" | "barrio" | "ciudad";
  title: { es: string; en: string };
  icon: string;
  submodules: SubModule[];
};
```

Un archivo por módulo (`src/data/alojamiento.ts`, `barrio.ts`, `ciudad.ts`), con los textos `{ es, en }` embebidos lado a lado para evitar desincronización entre traducciones.

## 6. Componentes e interacciones

- `Layout.astro` — franja fija de wifi (acento de color, código mono "WIFI"), header con enlace "Inicio" y selector de idioma (ES/EN), carga de fuentes.
- `ModulePlate` — la placa de navegación "tipo señalética": barra de acento a la izquierda + código mono de 2-4 caracteres (ej. "AL", "3.1", "A") + etiqueta + chevron. Se usa en Home y en los dos niveles de hub de Mi Ciudad.
- `Section` — agrupa las tarjetas de un submódulo con título y `focus` opcional (mostrado como texto mono en mayúsculas).
- `Card` — ícono (Lucide), título, subtítulo, bloque de imagen/placeholder, filas de datos monoespaciadas (antes "píldoras"), cuerpo de texto, botones de acción. Divisor en línea fina en vez de caja con sombra.
- `ActionButton` — botón outline (borde fino, fondo blanco, ícono Lucide en color de acento) que renderiza según `type`:
  - `maps` → link a Google Maps.
  - `tel` → link `tel:` (marcado directo).
  - `url` → link externo (`target="_blank"`).
  - `copy` → único tipo con JS real (`navigator.clipboard.writeText` + confirmación visual "¡Copiado!").
- `requireSubmodule(mod, id)` — utilidad en `src/lib/content.ts` que busca un submódulo por id dentro de un módulo y lanza un error descriptivo si no existe; la usan todas las páginas de detalle de Mi Ciudad para no fallar en silencio ante un id mal escrito.

El selector de idioma vive dentro de `Layout.astro` (no es un componente aparte). Los componentes reciben los strings ya resueltos en el idioma actual; no conocen la lógica de idiomas.

## 7. Estilo visual

Dirección aprobada: un sistema minimalista de "señalética/información para viajeros" (wayfinding), diseñado y validado en Pencil (`untitled.pen`) — deliberadamente distinto de la paleta cálida/terracota genérica descartada en la primera iteración.

- **Color** (un solo acento con intención):
  - `ink` `#14151A` — texto principal
  - `ink-muted` `#6B6D76` — texto secundario / labels
  - `paper` `#FFFFFF` — superficie
  - `ground` `#F5F5F3` — fondo neutro (hero de Home, placeholders de imagen)
  - `line` `#E4E4E0` — divisores en línea fina
  - `signal` `#2545D6` — único acento (azul señal), usado con moderación: franja de wifi, barra de acento de las placas, íconos de acción, marcador `›` de las filas de datos
- **Tipografía:**
  - Titulares y códigos de placa: **Archivo** (grotesca con carácter, uso comedido)
  - Cuerpo: **Inter** (máxima legibilidad al sol, en movimiento)
  - Datos/códigos/eyebrows: **IBM Plex Mono** — costos, horarios, códigos de módulo (AL/BA/CU, 3.1-3.4, A/B/C), refuerza la idea de "ficha informativa"
- **Firma visual:** en vez de tarjetas redondeadas repetidas por todo el sitio, cada elemento de navegación es una "placa" (barra de acento + código mono + etiqueta) y cada tarjeta de contenido usa un divisor en línea fina (no caja con sombra); las píldoras de datos se convierten en filas monoespaciadas con un marcador `›` en el color de acento, como un manifiesto o ficha de vuelo.
- Esquinas casi rectas (radio 4px), sin sombras decorativas.
- Mobile-first estricto — no se optimiza para desktop.
- Sin modo oscuro en v1.

Sin marca/identidad visual previa definida para el alojamiento; esta dirección se validó visualmente en Pencil antes de escribir código.

## 8. Calidad y despliegue

- TypeScript falla el build si el contenido no cumple el modelo de datos.
- Script de validación: cada `InfoCard` debe tener versión `es` y `en`, y cada módulo debe tener el mismo número de submódulos/tarjetas en ambos idiomas.
- Verificación manual en viewport móvil de cada módulo: links de Maps, botón de copiar, links `tel:`.
- Sin tests automatizados de UI — no se justifican para un sitio de contenido estático sin lógica de negocio compleja.
- Deploy a Vercel (deploy automático al hacer push). Una vez publicado, generar un QR apuntando a la URL para imprimir en el alojamiento.

## 9. Fuera de alcance (v1)

- Panel de administración / edición de contenido sin tocar código.
- App nativa o PWA instalable.
- Modo oscuro.
- Tests automatizados de UI.
- Fotos/GIFs reales (se usan placeholders).
