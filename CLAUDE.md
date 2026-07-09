# Guía Digital — Edificio Pacífico II

Contexto de proyecto para retomar el trabajo en otra sesión de Claude Code. Lee esto antes de tocar código.

## Qué es esto

Web app móvil (Astro + TypeScript) que sirve como guía digital para huéspedes de un alojamiento tipo Airbnb en el "Edificio Pacífico II" (Julio Vinueza y Manuel Coello, Cuenca, Ecuador). El huésped abre un link desde su celular (compartido por WhatsApp o QR impreso) — sin instalar nada. Bilingüe ES/EN. Contenido 100% hardcodeado (sin backend/DB).

Tres módulos: **Mi Alojamiento**, **Mi Barrio**, **Mi Ciudad** (este último es un árbol de navegación multinivel, no una sola página — ver más abajo).

## Documentos de referencia (leer en este orden si hace falta contexto profundo)

1. `MAPA PARA LA GUIA DIGITAL.md` — contenido fuente original (convertido del PDF del cliente), en bruto.
2. `docs/superpowers/specs/2026-07-05-guia-digital-design.md` — spec de diseño aprobada (arquitectura, navegación, modelo de datos, sistema visual). Actualizada 2026-07-06 tras el diseño en Pencil.
3. `docs/superpowers/plans/2026-07-05-guia-digital.md` — plan de implementación task-by-task (11 tareas) con código exacto. Ya ejecutado en su totalidad.
4. `untitled.pen` — archivo de diseño en Pencil (mockups de todas las pantallas). **⚠️ Este archivo tiene cambios sin commitear más recientes que el código** (ver sección "Pendientes" abajo) — probablemente se siguió iterando el diseño visual en Pencil después de la última sesión de código. Revisar con la MCP tool de Pencil (`get_editor_state`, `get_screenshot`) antes de asumir que el código refleja el diseño más reciente.

## Stack técnico

- **Astro 4.x** + TypeScript estricto, salida 100% estática.
- **astro-icon** + `@iconify-json/lucide` — íconos Lucide renderizados como SVG en build, sin JS de cliente extra.
- **Vitest** — solo para los 3 módulos de lógica pura (`validateContent`, `getAlternatePath`/`getParentPath`, `requireSubmodule`). Sin tests de UI (decisión explícita del spec).
- Deploy objetivo: **Vercel** (sin config adicional, auto-detecta Astro).

## Comandos

```bash
npm run dev            # http://localhost:4321/es/
npm run check           # astro check — type-check + valida que los íconos lucide:* existan
npm test                # vitest run
npm run build            # valida contenido (scripts/validate-content.ts) + astro build
```

## Sistema de diseño (importante: NO es la paleta cálida/terracota genérica)

Dirección aprobada: minimalista "señalética/wayfinding", validada visualmente en Pencil antes de escribir código.

- **Color** — un solo acento: `ink` `#14151A`, `ink-muted` `#6B6D76`, `paper` `#FFFFFF`, `ground` `#F5F5F3`, `line` `#E4E4E0`, `signal` `#2545D6` (azul, único acento).
- **Tipografía** — Archivo (títulos/códigos), Inter (cuerpo), IBM Plex Mono (datos/códigos como "AL", "3.1", "A").
- **Firma visual** — "placas" de navegación (barra de acento + código mono + label + chevron) en vez de tarjetas redondeadas; divisores en línea fina en vez de cajas con sombra; filas de datos monoespaciadas con marcador `›` en vez de píldoras.
- Radio de esquina 4px, sin sombras decorativas, mobile-first estricto, sin modo oscuro.
- Todos los tokens exactos están en `src/styles/global.css` (fuente de verdad) y documentados en la Sección 7 del spec.

## Arquitectura de carpetas

```
src/
  data/            # alojamiento.ts, barrio.ts, ciudad.ts, site.ts, types.ts — contenido tipado {es,en}
  lib/             # validateContent, i18nPath (getAlternatePath/getParentPath), content (requireSubmodule) — con tests
  components/      # Layout, ModulePlate, Section, Card, ActionButton
  i18n/ui.ts       # diccionario de strings fijos de interfaz (wifiButton, home, back, copied)
  scripts/copyToClipboard.ts   # único JS de cliente del sitio
  styles/global.css
  pages/
    es/index.astro, alojamiento.astro, barrio.astro
    es/ciudad/index.astro                      # hub: 4 subtemas (3.1–3.4)
    es/ciudad/movilidad.astro, gastronomia.astro, seguridad.astro
    es/ciudad/turismo/index.astro              # sub-hub: 3 subtemas (A/B/C)
    es/ciudad/turismo/imperdibles.astro, joyas.astro, consejos.astro
    en/...  (misma estructura exacta en inglés)
```

**Navegación de Mi Ciudad** (la parte no obvia): Home → hub Ciudad (4 placas) → o bien página de detalle directa (movilidad/gastronomia/seguridad), o bien sub-hub Turismo (3 placas A/B/C) → página de detalle. Máximo 4 niveles de profundidad. Cada página hoja usa `requireSubmodule(ciudad, "id")` para buscar su submódulo — nunca un `.map()` sobre todos los submódulos.

## Modelo de datos

Ver `src/data/types.ts` — tipos `LocalizedText { es, en }`, `ExternalLink { type: "maps"|"tel"|"url"|"copy", icon, label, value }`, `InfoCard { id, icon, title, subtitle?, body?, pills?, image?, actions }`, `SubModule`, `ContentModule`. `icon` siempre es un slug de Lucide (kebab-case), nunca emoji. `image: ""` (string vacía) = mostrar placeholder "FOTO PRÓXIMAMENTE"; campo ausente = sin bloque de imagen.

## Estado actual (2026-07-08)

**Completado y verificado** — las 11 tareas del plan + una ronda de revisión final de código + un fix post-revisión + una mejora pedida por el usuario después de "terminado":

1. Scaffold Astro + toolchain
2. Tipos de contenido + `validateContent` (TDD)
3. `getAlternatePath` + `requireSubmodule` + diccionario UI (TDD)
4. Tokens de diseño, CSS global, Layout, script de copiar
5. Componentes compartidos (ModulePlate, Section, ActionButton, Card)
6. Home page bilingüe
7. Mi Alojamiento (contenido + páginas)
8. Mi Barrio (contenido + páginas, incluye location card inline)
9. Mi Ciudad (contenido + hub + sub-hub Turismo + 6 páginas hoja, 19 archivos)
10. Validación de contenido conectada al build
11. README + verificación final

**Post-plan:**
- Revisión final de código (agente `code-reviewer`) encontró un bug Important: `copyToClipboard.ts` usaba `target.textContent`, lo que borraba el ícono SVG del botón de WiFi (y de cualquier botón "copiar") tras el primer uso. **Corregido**: ahora usa un `<span data-copy-label>` interno dedicado para el swap de texto, con fallback si no existe. También se corrigieron 3 hallazgos Minor: botones de copiar ahora son `<button>` en vez de `<a>`, try/catch alrededor de `navigator.clipboard.writeText`, `.DS_Store` agregado a `.gitignore`.
- El usuario pidió un **botón de "retroceder un nivel"** (no solo "Inicio"). Se agregó `getParentPath()` (TDD) en `src/lib/i18nPath.ts` — calcula el padre desde la profundidad de la URL (no depende del historial del navegador), y se cableó en `Layout.astro` como flecha `‹` junto al link "Inicio". Verificado: Home no muestra el botón; Alojamiento retrocede a Inicio; una página a 4 niveles de profundidad (ej. `/es/ciudad/turismo/imperdibles/`) retrocede al sub-hub de Turismo, no directo a Inicio.

**Verificación en verde:** `npm test` (19/19), `npm run check` (0 errores), `npm run build` (22 páginas).

## Estado de git

Repo local (`main`), **sin remoto configurado**. 15 commits. Nada pusheado. El usuario dijo explícitamente que él maneja git — **no hacer commits/push a menos que se pida explícitamente**, salvo cuando se está ejecutando un plan con subagentes que necesitan diffs internos para revisión (patrón ya usado y aprobado por el usuario en esta sesión).

## Pendientes / cosas a decidir en la próxima sesión

1. **`untitled.pen` tiene cambios sin commitear** (8643 líneas insertadas vs. el último commit) — el usuario puede haber seguido iterando el diseño en Pencil. Preguntar si hay pantallas/cambios nuevos que traer al código antes de asumir que el código actual refleja el diseño más reciente.
2. **Archivos sin trackear en la raíz del proyecto, de origen desconocido para mí:** `alata-fidelidad.png`, `fidelidad.zip`, `fidelidad/` (directorio). No los creé yo en esta sesión de trabajo del sitio — probablemente el usuario los agregó para otra cosa. No tocarlos sin preguntar.
3. **`wifiPassword` en `src/data/site.ts`** sigue siendo el placeholder `"REEMPLAZAR_CONTRASENA"` — hay que reemplazarlo con la contraseña real antes de publicar (recordado en el README).
4. **Placeholders de imagen** ("FOTO PRÓXIMAMENTE") en varias tarjetas de Alojamiento y Ciudad — pendiente reemplazar con fotos/GIFs reales cuando el usuario los tenga.
5. **Hosting**: aún no desplegado a Vercel. El README ya trae los pasos.
6. Nota menor de la revisión final (no bloqueante): los labels de navegación del hub de Ciudad usan versiones ligeramente abreviadas de los títulos completos de los submódulos (ej. hub dice "Pasaporte Gastronómico y Huecas" vs. título completo `'Pasaporte Gastronómico y "Huecas"'`) — inconsistencia cosmética heredada del propio plan, no un bug de implementación.

## Preferencias de trabajo del usuario (observadas en esta sesión)

- No hacer `git init`/commits/push sin permiso explícito — excepción ya negociada: durante ejecución de planes con subagentes (subagent-driven-development), se puede usar un repo git **local sin remoto** solo para generar diffs de revisión entre tareas.
- Le gusta iterar el diseño visual en Pencil (MCP `pencil`) antes de escribir código, y prefiere una dirección de diseño **no genérica** (rechazó explícitamente la paleta cálida/terracota "por defecto de IA" en favor del sistema minimalista de señalética actual).
- Prefiere que se usen subagentes (Task tool / Agent) para ejecutar planes largos con revisión por tarea, no ejecución manual en la sesión principal.
