# Guía Digital para Huéspedes (Edificio Pacífico II) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static, mobile-first, bilingual (ES/EN) web app that serves as a digital guest guide for the "Edificio Pacífico II" Airbnb-style accommodation in Cuenca, Ecuador, covering three modules: Mi Alojamiento, Mi Barrio, and Mi Ciudad.

**Architecture:** Astro + TypeScript, fully static output (no backend, no database). All guide content lives in typed TypeScript data files under `src/data/`, with Spanish and English text stored side by side per item. Pages are duplicated per locale under `src/pages/es/` and `src/pages/en/`, sharing the same presentational components (`Layout`, `Section`, `Card`, `ActionButton`, `ModulePlate`). Mi Ciudad is multi-level: a hub page links to 4 subtopics, one of which (Experiencia Turística) is itself a hub linking to 3 further subtopics — matching the approved Pencil design (`untitled.pen`).

**Tech Stack:** Astro 4.x, TypeScript (strict), `astro-icon` + `@iconify-json/lucide` (icons, rendered as static SVG — no client JS), Vitest (for the two pure-logic modules), `@astrojs/check` (type-checking `.astro` files), deployed to Vercel.

## Global Constraints

- Web app móvil only for v1 — no native app, no installable PWA.
- All content is hardcoded in typed TypeScript files — no backend, no database, no CMS.
- Every user-facing string ships in both Spanish and English, selected via a language switcher.
- Multimedia (appliance photos/GIFs, board game gallery) uses placeholders in v1 — no real photos yet. Placeholders show an explicit "FOTO PRÓXIMAMENTE" / "PHOTO COMING SOON" caption, not just a blank block.
- **Visual design system** (approved in `untitled.pen`, a minimalist "information signage" direction — deliberately not the warm cream/terracotta look): near-black ink on white/near-white surfaces, a single blue "signal" accent color, hairline dividers instead of boxed rounded cards, monospace codes/data instead of decorative pill tags. Full token values are in Task 4.
- Mobile-first CSS only. No dark mode in v1.
- No automated browser/UI test suite (per spec, not justified for a static content site). Verification instead uses: TypeScript build checks (`astro check`), Vitest for the two pure-logic modules (`validateContent`, `getAlternatePath`), and `curl`-based smoke checks against the dev server.
- Deploy target is Vercel (static Astro output, auto-detected, no config file needed).
- **Do NOT run `git init`, `git add`, or `git commit` at any point in this plan.** The user is managing git themselves. Every task below ends with a verification step instead of a commit step — skip any commit instruction you might expect from the plan template.

---

### Task 1: Scaffold the Astro project

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `src/pages/index.astro`

**Interfaces:**
- Consumes: nothing (first task).
- Produces: a working `npm run dev` / `npm run build` / `npm test` / `npm run check` toolchain that every later task builds on, with `astro-icon` wired in so any later task can render `<Icon name="lucide:xxx" />`. Root `/` redirects to `/es/`.

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "guia-digital-pacifico2",
  "type": "module",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "npm run validate:content && astro build",
    "preview": "astro preview",
    "check": "astro check",
    "test": "vitest run",
    "validate:content": "tsx scripts/validate-content.ts"
  },
  "dependencies": {
    "astro": "^4.15.0",
    "astro-icon": "^1.1.0",
    "@iconify-json/lucide": "^1.2.0"
  },
  "devDependencies": {
    "@astrojs/check": "^0.9.0",
    "typescript": "^5.5.0",
    "vitest": "^2.0.0",
    "tsx": "^4.16.0"
  }
}
```

- [ ] **Step 2: Create `astro.config.mjs`**

```js
import { defineConfig } from "astro/config";
import icon from "astro-icon";

export default defineConfig({
  integrations: [icon()],
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
```

- [ ] **Step 3: Create `tsconfig.json`**

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

- [ ] **Step 4: Create `.gitignore`**

```
node_modules/
dist/
.astro/
.vercel/
```

- [ ] **Step 5: Install dependencies**

Run: `npm install`
Expected: installs without errors, creates `node_modules/` and `package-lock.json`.

- [ ] **Step 6: Create `src/pages/index.astro` (root redirect)**

```astro
---
return Astro.redirect("/es/");
---
```

- [ ] **Step 7: Verify the scaffold builds and serves**

Run:
```bash
npm run dev &
DEV_PID=$!
sleep 3
curl -s http://localhost:4321/
kill $DEV_PID
```
Expected: the curl output is an HTML page containing `<meta http-equiv="refresh"` and a `url=/es/` redirect target (Astro's static-redirect page). No errors in the dev server output.

- [ ] **Step 8: Mark task complete**

No git commit (user manages git). Confirm Step 7's output matched expectations before moving to Task 2.

---

### Task 2: Content types and content validation (TDD)

**Files:**
- Create: `src/data/types.ts`
- Create: `src/lib/validateContent.ts`
- Create: `src/lib/validateContent.test.ts`
- Create: `vitest.config.ts`

**Interfaces:**
- Consumes: nothing new (uses only TypeScript).
- Produces: types `Locale`, `LocalizedText`, `ExternalLink`, `ExternalLinkType`, `InfoCard`, `SubModule`, `ModuleId`, `ContentModule` (all from `src/data/types.ts`), and `validateContent(modules: ContentModule[]): string[]` (from `src/lib/validateContent.ts`) — an empty array means the content is valid. Every later task that defines content data imports these types; Task 10 imports `validateContent`.
- Note: `InfoCard.icon` holds a **Lucide icon slug** (e.g. `"key-round"`, `"shield"`, `"map-pin"`), not an emoji — Task 5's components render it via `<Icon name={`lucide:${icon}`} />`.

- [ ] **Step 1: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
  },
});
```

- [ ] **Step 2: Create `src/data/types.ts`**

```ts
export type Locale = "es" | "en";

export type LocalizedText = {
  es: string;
  en: string;
};

export type ExternalLinkType = "maps" | "tel" | "url" | "copy";

export type ExternalLink = {
  type: ExternalLinkType;
  icon: string;
  label: LocalizedText;
  value: string;
};

export type InfoCard = {
  id: string;
  icon: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  body?: LocalizedText;
  pills?: LocalizedText[];
  image?: string;
  actions: ExternalLink[];
};

export type SubModule = {
  id: string;
  title: LocalizedText;
  focus?: LocalizedText;
  cards: InfoCard[];
};

export type ModuleId = "alojamiento" | "barrio" | "ciudad";

export type ContentModule = {
  id: ModuleId;
  title: LocalizedText;
  icon: string;
  submodules: SubModule[];
};
```

- [ ] **Step 3: Write the failing test for `validateContent`**

Create `src/lib/validateContent.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { validateContent } from "./validateContent";
import type { ContentModule } from "../data/types";

function validModule(): ContentModule {
  return {
    id: "alojamiento",
    title: { es: "Mi Alojamiento", en: "My Accommodation" },
    icon: "house",
    submodules: [
      {
        id: "checkin",
        title: { es: "Check-In", en: "Check-In" },
        cards: [
          {
            id: "checkin-card",
            icon: "key-round",
            title: { es: "Bienvenida", en: "Welcome" },
            actions: [
              {
                type: "tel",
                icon: "phone",
                label: { es: "Llamar", en: "Call" },
                value: "+593000000",
              },
            ],
          },
        ],
      },
    ],
  };
}

describe("validateContent", () => {
  it("returns no errors for valid content", () => {
    expect(validateContent([validModule()])).toEqual([]);
  });

  it("flags a missing english title", () => {
    const mod = validModule();
    mod.submodules[0].cards[0].title.en = "";
    const errors = validateContent([mod]);
    expect(errors).toContain(
      "module[alojamiento].submodule[checkin].card[checkin-card].title.en is missing or empty"
    );
  });

  it("flags a missing action value", () => {
    const mod = validModule();
    mod.submodules[0].cards[0].actions[0].value = "";
    const errors = validateContent([mod]);
    expect(errors).toContain(
      "module[alojamiento].submodule[checkin].card[checkin-card].actions[0].value is missing or empty"
    );
  });

  it("flags a submodule with no cards", () => {
    const mod = validModule();
    mod.submodules[0].cards = [];
    const errors = validateContent([mod]);
    expect(errors).toContain("module[alojamiento].submodule[checkin] has no cards");
  });

  it("flags a module with no submodules", () => {
    const mod = validModule();
    mod.submodules = [];
    const errors = validateContent([mod]);
    expect(errors).toContain("module[alojamiento] has no submodules");
  });
});
```

- [ ] **Step 4: Run the test suite and verify it fails**

Run: `npm test`
Expected: FAIL — `src/lib/validateContent.ts` does not exist yet (module not found error).

- [ ] **Step 5: Implement `src/lib/validateContent.ts`**

```ts
import type { ContentModule, LocalizedText } from "../data/types";

function isBlank(text: string | undefined): boolean {
  return !text || text.trim().length === 0;
}

function checkLocalizedText(
  text: LocalizedText | undefined,
  path: string,
  errors: string[]
): void {
  if (!text) return;
  if (isBlank(text.es)) errors.push(`${path}.es is missing or empty`);
  if (isBlank(text.en)) errors.push(`${path}.en is missing or empty`);
}

export function validateContent(modules: ContentModule[]): string[] {
  const errors: string[] = [];

  for (const mod of modules) {
    const modPath = `module[${mod.id}]`;
    checkLocalizedText(mod.title, `${modPath}.title`, errors);

    if (mod.submodules.length === 0) {
      errors.push(`${modPath} has no submodules`);
    }

    for (const sub of mod.submodules) {
      const subPath = `${modPath}.submodule[${sub.id}]`;
      checkLocalizedText(sub.title, `${subPath}.title`, errors);
      if (sub.focus) checkLocalizedText(sub.focus, `${subPath}.focus`, errors);

      if (sub.cards.length === 0) {
        errors.push(`${subPath} has no cards`);
      }

      for (const card of sub.cards) {
        const cardPath = `${subPath}.card[${card.id}]`;
        checkLocalizedText(card.title, `${cardPath}.title`, errors);
        if (card.subtitle) checkLocalizedText(card.subtitle, `${cardPath}.subtitle`, errors);
        if (card.body) checkLocalizedText(card.body, `${cardPath}.body`, errors);

        card.pills?.forEach((pill, i) => {
          checkLocalizedText(pill, `${cardPath}.pills[${i}]`, errors);
        });

        card.actions.forEach((action, i) => {
          checkLocalizedText(action.label, `${cardPath}.actions[${i}].label`, errors);
          if (isBlank(action.value)) {
            errors.push(`${cardPath}.actions[${i}].value is missing or empty`);
          }
        });
      }
    }
  }

  return errors;
}
```

- [ ] **Step 6: Run the test suite and verify it passes**

Run: `npm test`
Expected: PASS — all 5 tests in `validateContent.test.ts` green.

- [ ] **Step 7: Mark task complete**

No git commit (user manages git).

---

### Task 3: Language-path helper, submodule lookup, and UI dictionary (TDD)

**Files:**
- Create: `src/lib/i18nPath.ts`
- Create: `src/lib/i18nPath.test.ts`
- Create: `src/lib/content.ts`
- Create: `src/lib/content.test.ts`
- Create: `src/i18n/ui.ts`

**Interfaces:**
- Consumes: `Locale`, `ContentModule`, `SubModule` types (Task 2).
- Produces: `getAlternatePath(pathname: string, targetLocale: Locale): string`; `requireSubmodule(mod: ContentModule, id: string): SubModule` (throws a descriptive error if the id doesn't exist — used by every Mi Ciudad leaf page in Task 9 so a typo'd id fails the build loudly instead of silently rendering nothing); `t(locale: Locale)` (returns the UI string dictionary for that locale, with keys `wifiButton`, `home`, `copied` — the only fixed UI strings actually consumed by components; every button label in the content itself already carries its own bilingual text via `LocalizedText`). Task 5's `Layout.astro` consumes `t()`/`getAlternatePath()`; Task 9 consumes `requireSubmodule()`.

- [ ] **Step 1: Write the failing test for `getAlternatePath`**

Create `src/lib/i18nPath.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { getAlternatePath } from "./i18nPath";

describe("getAlternatePath", () => {
  it("swaps the locale segment on a nested path with a trailing slash", () => {
    expect(getAlternatePath("/es/alojamiento/", "en")).toBe("/en/alojamiento/");
  });

  it("swaps the locale segment on a nested path without a trailing slash", () => {
    expect(getAlternatePath("/es/ciudad", "en")).toBe("/en/ciudad/");
  });

  it("swaps the locale on the language root", () => {
    expect(getAlternatePath("/en/", "es")).toBe("/es/");
  });

  it("prefixes the target locale when the path has no locale segment", () => {
    expect(getAlternatePath("/", "en")).toBe("/en/");
  });

  it("swaps the locale on a deeply nested path", () => {
    expect(getAlternatePath("/es/ciudad/turismo/imperdibles/", "en")).toBe(
      "/en/ciudad/turismo/imperdibles/"
    );
  });
});
```

- [ ] **Step 2: Run the test suite and verify it fails**

Run: `npm test`
Expected: FAIL — `src/lib/i18nPath.ts` does not exist yet (module not found error). (The `validateContent` tests from Task 2 still pass.)

- [ ] **Step 3: Implement `src/lib/i18nPath.ts`**

```ts
import type { Locale } from "../data/types";

const LOCALES: Locale[] = ["es", "en"];

export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  const [first, ...rest] = segments;

  if (LOCALES.includes(first as Locale)) {
    return `/${[targetLocale, ...rest].join("/")}/`;
  }

  return `/${[targetLocale, ...segments].join("/")}/`;
}
```

- [ ] **Step 4: Run the test suite and verify it passes**

Run: `npm test`
Expected: PASS — all tests in `validateContent.test.ts` and `i18nPath.test.ts` green.

- [ ] **Step 5: Write the failing test for `requireSubmodule`**

Create `src/lib/content.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { requireSubmodule } from "./content";
import type { ContentModule } from "../data/types";

function sampleModule(): ContentModule {
  return {
    id: "ciudad",
    title: { es: "Mi Ciudad", en: "My City" },
    icon: "compass",
    submodules: [
      {
        id: "movilidad-ciudad",
        title: { es: "Movilidad", en: "Mobility" },
        cards: [],
      },
    ],
  };
}

describe("requireSubmodule", () => {
  it("returns the submodule matching the id", () => {
    const result = requireSubmodule(sampleModule(), "movilidad-ciudad");
    expect(result.id).toBe("movilidad-ciudad");
  });

  it("throws a descriptive error when the id does not exist", () => {
    expect(() => requireSubmodule(sampleModule(), "does-not-exist")).toThrow(
      'Submodule "does-not-exist" not found in module "ciudad"'
    );
  });
});
```

- [ ] **Step 6: Run the test suite and verify it fails**

Run: `npm test`
Expected: FAIL — `src/lib/content.ts` does not exist yet (module not found error).

- [ ] **Step 7: Implement `src/lib/content.ts`**

```ts
import type { ContentModule, SubModule } from "../data/types";

export function requireSubmodule(mod: ContentModule, id: string): SubModule {
  const found = mod.submodules.find((sub) => sub.id === id);
  if (!found) {
    throw new Error(`Submodule "${id}" not found in module "${mod.id}"`);
  }
  return found;
}
```

- [ ] **Step 8: Run the test suite and verify it passes**

Run: `npm test`
Expected: PASS — all tests across `validateContent.test.ts`, `i18nPath.test.ts`, and `content.test.ts` green.

- [ ] **Step 9: Create the UI string dictionary `src/i18n/ui.ts`**

```ts
import type { Locale } from "../data/types";

export const ui = {
  es: {
    wifiButton: "Conectarse",
    home: "Inicio",
    copied: "¡Copiado!",
  },
  en: {
    wifiButton: "Connect",
    home: "Home",
    copied: "Copied!",
  },
} as const;

export function t(locale: Locale) {
  return ui[locale];
}
```

- [ ] **Step 10: Mark task complete**

No git commit (user manages git).

---

### Task 4: Design tokens, global styles, Layout, and the clipboard-copy script

**Files:**
- Create: `src/data/site.ts`
- Create: `src/styles/global.css`
- Create: `src/scripts/copyToClipboard.ts`
- Create: `src/components/Layout.astro`
- Create: `src/pages/es/index.astro` (temporary smoke-test content — Task 6 replaces it with the real Home page)

**Interfaces:**
- Consumes: `Locale` type (Task 2), `t()` and `getAlternatePath()` (Task 3).
- Produces: `site` object with fields `{ name, address, wifiNetwork, wifiPassword, mapsUrl }` (all `string`); `Layout.astro` component with `Props = { locale: Locale; title: string }`; global CSS classes implementing the approved minimalist "signage" design system (see token values below) that Tasks 5–9 rely on: `.wifi-strip`, `.header-bar`, `.hero`, `.eyebrow`, `.plates`, `.plate`, `.plate .accent`, `.page-header`, `.content-section`, `.section-title`, `.section-focus`, `.card`, `.card-header`, `.card-subtitle`, `.card-image`, `.data-rows`, `.data-row`, `.card-body`, `.card-actions`, `.button-outline`; a globally-attached click handler (from `copyToClipboard.ts`) that any element with a `data-copy-value` attribute can use.

- [ ] **Step 1: Create `src/data/site.ts`**

```ts
export const site = {
  name: "Edificio Pacífico II",
  address: "Edificio Pacífico II — Julio Vinueza y Manuel Coello, Cuenca, Ecuador",
  wifiNetwork: "PACIFICO2_WIFI",
  wifiPassword: "REEMPLAZAR_CONTRASENA",
  mapsUrl:
    "https://maps.google.com/?q=Edificio+Pacifico+II+Julio+Vinueza+Manuel+Coello+Cuenca+Ecuador",
};
```

> Note for the host: `wifiPassword` is a placeholder value — replace it with the real network password before deploying (Task 11's README will repeat this reminder).

- [ ] **Step 2: Create `src/styles/global.css`**

```css
:root {
  --color-ink: #14151A;
  --color-ink-muted: #6B6D76;
  --color-paper: #FFFFFF;
  --color-ground: #F5F5F3;
  --color-line: #E4E4E0;
  --color-signal: #2545D6;
  --color-signal-text: #FFFFFF;
  --radius: 4px;
  --font-display: 'Archivo', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, monospace;
}

* { box-sizing: border-box; }

html, body {
  margin: 0;
  padding: 0;
  background: var(--color-paper);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.5;
  -webkit-tap-highlight-color: transparent;
}

body {
  max-width: 480px;
  margin-inline: auto;
  min-height: 100vh;
}

a { color: inherit; }

main { display: block; }

.wifi-strip {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 20px;
  background: var(--color-signal);
  color: var(--color-signal-text);
  border: none;
  width: 100%;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 600;
}

.wifi-strip .code {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--color-line);
}

.header-bar .home-link {
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 600;
  color: var(--color-ink);
  text-decoration: none;
}

.header-bar .lang-link {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--color-ink-muted);
  text-decoration: none;
}

.hero {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 28px 20px 32px;
  background: var(--color-ground);
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--color-ink-muted);
}

.hero h1, .page-header h1 {
  margin: 0;
  font-family: var(--font-display);
  color: var(--color-ink);
}

.hero h1 { font-size: 28px; font-weight: 700; }

main > .content {
  padding: 24px 20px 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.page-header .code {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--color-signal);
}

.page-header h1 { font-size: 24px; font-weight: 700; }

.plates {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-line);
  background: var(--color-paper);
}

.plate {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  border-bottom: 1px solid var(--color-line);
  text-decoration: none;
  color: inherit;
}

.plate:last-child { border-bottom: none; }

.plate .accent {
  width: 3px;
  height: 40px;
  flex-shrink: 0;
  background: var(--color-signal);
}

.plate .code {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--color-ink-muted);
}

.plate .label {
  flex: 1;
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  color: var(--color-ink);
}

.plate .chevron { color: var(--color-ink-muted); }

.content-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-title {
  margin: 0;
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--color-ink);
}

.section-focus {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--color-ink-muted);
}

.card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 0;
  border-bottom: 1px solid var(--color-line);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-header h3 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
  color: var(--color-ink);
}

.card-header .icon { color: var(--color-ink); flex-shrink: 0; }

.card-subtitle {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-ink-muted);
}

.card-image {
  width: 100%;
  height: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-ground);
}

.card-image .caption {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.5px;
  color: var(--color-ink-muted);
}

.data-rows {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.data-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.data-row .marker {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--color-signal);
}

.data-row .value {
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.4;
  color: var(--color-ink-muted);
}

.card-body {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-ink);
}

.card-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.button-outline {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 16px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-paper);
  color: var(--color-ink);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  width: 100%;
}

.button-outline .icon { color: var(--color-signal); flex-shrink: 0; }
```

- [ ] **Step 3: Create `src/scripts/copyToClipboard.ts`**

```ts
function initCopyToClipboard(): void {
  document.addEventListener("click", async (event) => {
    const target = (event.target as HTMLElement)?.closest<HTMLElement>(
      "[data-copy-value]"
    );
    if (!target) return;

    event.preventDefault();
    const value = target.dataset.copyValue ?? "";
    const successText = target.dataset.copySuccess ?? "✅";
    const originalText = target.textContent;

    await navigator.clipboard.writeText(value);
    target.textContent = successText;
    setTimeout(() => {
      target.textContent = originalText;
    }, 1500);
  });
}

initCopyToClipboard();
```

- [ ] **Step 4: Create `src/components/Layout.astro`**

```astro
---
import "../styles/global.css";
import { Icon } from "astro-icon/components";
import { t } from "../i18n/ui";
import { getAlternatePath } from "../lib/i18nPath";
import { site } from "../data/site";
import type { Locale } from "../data/types";

interface Props {
  locale: Locale;
  title: string;
}

const { locale, title } = Astro.props;
const strings = t(locale);
const alternateLocale: Locale = locale === "es" ? "en" : "es";
const alternatePath = getAlternatePath(Astro.url.pathname, alternateLocale);
const homePath = `/${locale}/`;
---
<html lang={locale}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title} — {site.name}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700&family=IBM+Plex+Mono:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <button
      class="wifi-strip"
      type="button"
      data-copy-value={site.wifiPassword}
      data-copy-success="✅"
    >
      <Icon name="lucide:wifi" width="16" height="16" />
      <span class="code">WIFI</span>
      <span>{strings.wifiButton}: {site.wifiNetwork}</span>
    </button>
    <header class="header-bar">
      <a class="home-link" href={homePath}>{strings.home}</a>
      <a class="lang-link" href={alternatePath}>{alternateLocale.toUpperCase()}</a>
    </header>
    <main>
      <slot />
    </main>
    <script>
      import "../scripts/copyToClipboard";
    </script>
  </body>
</html>
```

- [ ] **Step 5: Create the temporary smoke-test home page `src/pages/es/index.astro`**

```astro
---
import Layout from "../../components/Layout.astro";

const locale = "es" as const;
---
<Layout locale={locale} title="Inicio">
  <div class="content">
    <h1>Guía Digital</h1>
    <p>Página de prueba (Task 4) — el Task 6 la reemplaza con el contenido real.</p>
  </div>
</Layout>
```

- [ ] **Step 6: Type-check the project**

Run: `npm run check`
Expected: `0 errors` reported.

- [ ] **Step 7: Verify the page renders with the expected structure**

Run:
```bash
npm run dev &
DEV_PID=$!
sleep 3
curl -s http://localhost:4321/es/
kill $DEV_PID
```
Expected: response body contains `lang="es"`, `class="wifi-strip"`, `PACIFICO2_WIFI`, and `Guía Digital`.

- [ ] **Step 8: Mark task complete**

No git commit (user manages git).

---

### Task 5: Shared presentational components

**Files:**
- Create: `src/components/ModulePlate.astro`
- Create: `src/components/Section.astro`
- Create: `src/components/ActionButton.astro`
- Create: `src/components/Card.astro`
- Modify: `src/pages/es/index.astro` (temporarily add one of each component to prove they render — Task 6 will replace this content again)

**Interfaces:**
- Consumes: `Layout.astro` (Task 4), `t()` (Task 3), types `InfoCard`, `ExternalLink`, `Locale` (Task 2), `astro-icon`'s `Icon` component (Task 1/4).
- Produces: `ModulePlate` (`Props = { href: string; code: string; label: string }` — renders the signature "signage plate": a blue accent bar, a monospace 2–4 character code, the label, and a trailing chevron), `Section` (`Props = { title: string; focus?: string }`), `ActionButton` (`Props = { action: ExternalLink; locale: Locale }`), `Card` (`Props = { card: InfoCard; locale: Locale }`). Tasks 6–9 consume `ModulePlate`, `Section`, and `Card` (which internally uses `ActionButton`).

- [ ] **Step 1: Create `src/components/ModulePlate.astro`**

```astro
---
import { Icon } from "astro-icon/components";

interface Props {
  href: string;
  code: string;
  label: string;
}
const { href, code, label } = Astro.props;
---
<a class="plate" href={href}>
  <span class="accent"></span>
  <span class="code">{code}</span>
  <span class="label">{label}</span>
  <Icon class="chevron" name="lucide:chevron-right" width="18" height="18" />
</a>
```

- [ ] **Step 2: Create `src/components/Section.astro`**

```astro
---
interface Props {
  title: string;
  focus?: string;
}
const { title, focus } = Astro.props;
---
<section class="content-section">
  <h2 class="section-title">{title}</h2>
  {focus && <p class="section-focus">{focus}</p>}
  <slot />
</section>
```

- [ ] **Step 3: Create `src/components/ActionButton.astro`**

```astro
---
import { Icon } from "astro-icon/components";
import type { ExternalLink, Locale } from "../data/types";
import { t } from "../i18n/ui";

interface Props {
  action: ExternalLink;
  locale: Locale;
}
const { action, locale } = Astro.props;
const strings = t(locale);
const label = action.label[locale];

let href = "#";
let extraAttrs: Record<string, string> = {};

switch (action.type) {
  case "maps":
    href = action.value;
    extraAttrs = { target: "_blank", rel: "noopener noreferrer" };
    break;
  case "tel":
    href = `tel:${action.value}`;
    break;
  case "url":
    href = action.value;
    extraAttrs = { target: "_blank", rel: "noopener noreferrer" };
    break;
  case "copy":
    extraAttrs = {
      "data-copy-value": action.value,
      "data-copy-success": strings.copied,
    };
    break;
}
---
<a class="button-outline" href={href} {...extraAttrs}>
  <Icon class="icon" name={`lucide:${action.icon}`} width="16" height="16" />
  {label}
</a>
```

- [ ] **Step 4: Create `src/components/Card.astro`**

```astro
---
import { Icon } from "astro-icon/components";
import type { InfoCard, Locale } from "../data/types";
import ActionButton from "./ActionButton.astro";

interface Props {
  card: InfoCard;
  locale: Locale;
}
const { card, locale } = Astro.props;
const title = card.title[locale];
const subtitle = card.subtitle?.[locale];
const body = card.body?.[locale];
const pills = card.pills?.map((p) => p[locale]) ?? [];
const caption = locale === "es" ? "FOTO PRÓXIMAMENTE" : "PHOTO COMING SOON";
---
<article class="card">
  <div class="card-header">
    <Icon class="icon" name={`lucide:${card.icon}`} width="20" height="20" />
    <h3>{title}</h3>
  </div>
  {subtitle && <p class="card-subtitle">{subtitle}</p>}
  {card.image !== undefined && (
    <div class="card-image">
      <span class="caption">{caption}</span>
    </div>
  )}
  {pills.length > 0 && (
    <div class="data-rows">
      {pills.map((pill) => (
        <div class="data-row">
          <span class="marker">›</span>
          <span class="value">{pill}</span>
        </div>
      ))}
    </div>
  )}
  {body && <p class="card-body">{body}</p>}
  {card.actions.length > 0 && (
    <div class="card-actions">
      {card.actions.map((action) => (
        <ActionButton action={action} locale={locale} />
      ))}
    </div>
  )}
</article>
```

- [ ] **Step 5: Temporarily extend `src/pages/es/index.astro` to exercise every component**

```astro
---
import Layout from "../../components/Layout.astro";
import ModulePlate from "../../components/ModulePlate.astro";
import Section from "../../components/Section.astro";
import Card from "../../components/Card.astro";
import type { InfoCard } from "../../data/types";

const locale = "es" as const;

const sampleCard: InfoCard = {
  id: "sample",
  icon: "key-round",
  title: { es: "Tarjeta de prueba", en: "Sample card" },
  subtitle: { es: "Subtítulo de prueba", en: "Sample subtitle" },
  body: { es: "Cuerpo de prueba.", en: "Sample body." },
  pills: [{ es: "Dato de prueba", en: "Sample data" }],
  actions: [
    {
      type: "maps",
      icon: "map-pin",
      label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
      value: "https://maps.google.com/?q=test",
    },
    {
      type: "tel",
      icon: "phone",
      label: { es: "Llamar", en: "Call" },
      value: "+593000000",
    },
    {
      type: "copy",
      icon: "copy",
      label: { es: "Copiar", en: "Copy" },
      value: "texto-de-prueba",
    },
  ],
};
---
<Layout locale={locale} title="Inicio">
  <div class="content">
    <h1>Guía Digital</h1>
    <ModulePlate href="/es/alojamiento/" code="AL" label="Mi Alojamiento" />
    <Section title="Sección de prueba" focus="Foco de prueba">
      <Card card={sampleCard} locale={locale} />
    </Section>
  </div>
</Layout>
```

- [ ] **Step 6: Type-check the project**

Run: `npm run check`
Expected: `0 errors`.

- [ ] **Step 7: Verify all component wiring renders correctly**

Run:
```bash
npm run dev &
DEV_PID=$!
sleep 3
curl -s http://localhost:4321/es/
kill $DEV_PID
```
Expected: response body contains `class="plate"`, `class="card"`, `href="https://maps.google.com/?q=test"`, `href="tel:+593000000"`, `data-copy-value="texto-de-prueba"`, and an inlined `<svg` (proof `astro-icon` resolved the Lucide icons at build time).

- [ ] **Step 8: Mark task complete**

No git commit (user manages git).

---

### Task 6: Home page (es/en)

**Files:**
- Modify: `src/pages/es/index.astro` (replace smoke-test content with the real Home page)
- Create: `src/pages/en/index.astro`

**Interfaces:**
- Consumes: `Layout` and `ModulePlate` (Task 4/5).
- Produces: the real `/es/` and `/en/` Home pages, each linking to `/alojamiento/`, `/barrio/`, `/ciudad/` under the matching locale prefix. Tasks 7–9 provide the pages those links point to.

- [ ] **Step 1: Replace `src/pages/es/index.astro`**

```astro
---
import Layout from "../../components/Layout.astro";
import ModulePlate from "../../components/ModulePlate.astro";

const locale = "es" as const;
const modules = [
  { code: "AL", href: "/es/alojamiento/", label: "Mi Alojamiento" },
  { code: "BA", href: "/es/barrio/", label: "Mi Barrio" },
  { code: "CU", href: "/es/ciudad/", label: "Mi Ciudad" },
];
---
<Layout locale={locale} title="Inicio">
  <div class="hero">
    <span class="eyebrow">GUÍA DEL HUÉSPED</span>
    <h1>Edificio Pacífico II</h1>
    <div class="plates">
      {modules.map((m) => (
        <ModulePlate href={m.href} code={m.code} label={m.label} />
      ))}
    </div>
  </div>
</Layout>
```

- [ ] **Step 2: Create `src/pages/en/index.astro`**

```astro
---
import Layout from "../../components/Layout.astro";
import ModulePlate from "../../components/ModulePlate.astro";

const locale = "en" as const;
const modules = [
  { code: "AL", href: "/en/alojamiento/", label: "My Accommodation" },
  { code: "BA", href: "/en/barrio/", label: "My Neighborhood" },
  { code: "CU", href: "/en/ciudad/", label: "My City" },
];
---
<Layout locale={locale} title="Home">
  <div class="hero">
    <span class="eyebrow">GUEST GUIDE</span>
    <h1>Edificio Pacífico II</h1>
    <div class="plates">
      {modules.map((m) => (
        <ModulePlate href={m.href} code={m.code} label={m.label} />
      ))}
    </div>
  </div>
</Layout>
```

- [ ] **Step 3: Type-check the project**

Run: `npm run check`
Expected: `0 errors`.

- [ ] **Step 4: Verify both Home pages**

Run:
```bash
npm run dev &
DEV_PID=$!
sleep 3
curl -s http://localhost:4321/es/
curl -s http://localhost:4321/en/
kill $DEV_PID
```
Expected: the `/es/` response contains `Mi Alojamiento`, `Mi Barrio`, `Mi Ciudad`, and `href="/es/alojamiento/"`. The `/en/` response contains `My Accommodation`, `My Neighborhood`, `My City`, and `href="/en/alojamiento/"`.

- [ ] **Step 5: Mark task complete**

No git commit (user manages git).

---

### Task 7: Mi Alojamiento — content and pages

**Files:**
- Create: `src/data/alojamiento.ts`
- Create: `src/pages/es/alojamiento.astro`
- Create: `src/pages/en/alojamiento.astro`

**Interfaces:**
- Consumes: `ContentModule` type (Task 2), `Layout`/`Section`/`Card` (Tasks 4–5).
- Produces: `alojamiento: ContentModule` export from `src/data/alojamiento.ts`. Task 10 imports this export for content validation.

- [ ] **Step 1: Create `src/data/alojamiento.ts`**

```ts
import type { ContentModule } from "./types";

export const alojamiento: ContentModule = {
  id: "alojamiento",
  title: { es: "Mi Alojamiento", en: "My Accommodation" },
  icon: "house",
  submodules: [
    {
      id: "checkin",
      title: { es: "Bienvenida y Check-In", en: "Welcome & Check-In" },
      cards: [
        {
          id: "checkin-card",
          icon: "key-round",
          title: { es: "Bienvenida", en: "Welcome" },
          subtitle: {
            es: "Gracias por hospedarte con nosotros.",
            en: "Thanks for staying with us.",
          },
          body: {
            es: "Sigue estos pasos para ingresar: ubicación de la caja de llaves, código de acceso, y cómo abrir la puerta principal.",
            en: "Follow these steps to get in: key box location, access code, and how to open the main door.",
          },
          actions: [],
        },
      ],
    },
    {
      id: "reglas",
      title: { es: "Reglas de la Casa", en: "House Rules" },
      cards: [
        {
          id: "reglas-card",
          icon: "shield",
          title: { es: "Reglas de la Casa", en: "House Rules" },
          pills: [
            { es: "No fumar", en: "No smoking" },
            { es: "No fiestas / No eventos", en: "No parties / No events" },
            { es: "Horarios de silencio", en: "Quiet hours" },
            {
              es: "Política de mascotas (según aplique)",
              en: "Pet policy (if applicable)",
            },
          ],
          actions: [],
        },
      ],
    },
    {
      id: "equipamiento",
      title: {
        es: "Equipamiento y Manuales de Uso",
        en: "Equipment & How-To Guides",
      },
      focus: {
        es: "Presiona cada equipo para ver instrucciones visuales.",
        en: "Tap each appliance for visual instructions.",
      },
      cards: [
        {
          id: "agua-caliente",
          icon: "droplet",
          title: { es: "Sistema de Agua Caliente", en: "Hot Water System" },
          image: "",
          body: {
            es: "Indicación exacta de hacia dónde girar la llave o cómo encender el calefón.",
            en: "Exact guidance on which way to turn the valve or how to turn on the water heater.",
          },
          actions: [],
        },
        {
          id: "cocina",
          icon: "flame",
          title: { es: "Uso de la Cocina", en: "Using the Kitchen" },
          image: "",
          body: {
            es: "Pasos rápidos para encender las hornillas o la inducción de forma segura.",
            en: "Quick steps to safely turn on the burners or induction stove.",
          },
          actions: [],
        },
        {
          id: "tv",
          icon: "tv",
          title: { es: "Televisión (Smart TV)", en: "TV (Smart TV)" },
          image: "",
          body: {
            es: "Qué control usar y cómo acceder a las plataformas de streaming.",
            en: "Which remote to use and how to access streaming apps.",
          },
          actions: [],
        },
        {
          id: "alexa",
          icon: "speaker",
          title: { es: "Asistente Virtual (Alexa)", en: "Voice Assistant (Alexa)" },
          body: {
            es: 'Comandos de voz útiles, ej. "Alexa, pon música", "Alexa, cómo estará el clima en Cuenca".',
            en: 'Useful voice commands, e.g. "Alexa, play music", "Alexa, what\'s the weather in Cuenca".',
          },
          actions: [],
        },
        {
          id: "cafetera",
          icon: "coffee",
          title: { es: "Cafetera", en: "Coffee Maker" },
          body: {
            es: "Proporción de agua/café y botón de encendido.",
            en: "Water-to-coffee ratio and power button.",
          },
          actions: [],
        },
        {
          id: "lavadora",
          icon: "shirt",
          title: { es: "Lavadora y Secadora", en: "Washer & Dryer" },
          body: {
            es: "Selección del ciclo rápido recomendado para el huésped.",
            en: "Recommended quick-cycle setting for guests.",
          },
          actions: [],
        },
        {
          id: "refrigerador",
          icon: "refrigerator",
          title: {
            es: "Refrigerador / Microondas / Licuadora",
            en: "Fridge / Microwave / Blender",
          },
          body: {
            es: "Ajustes básicos de temperatura o potencia.",
            en: "Basic temperature or power settings.",
          },
          actions: [],
        },
        {
          id: "lamparas",
          icon: "flashlight",
          title: {
            es: "Lámparas Recargables (Dormitorios)",
            en: "Rechargeable Lamps (Bedrooms)",
          },
          body: {
            es: "Ubicación física en los cuartos. Son para uso en caso de emergencia o cortes de energía.",
            en: "Physical location in the bedrooms. For use during emergencies or power outages.",
          },
          actions: [],
        },
      ],
    },
    {
      id: "entretenimiento",
      title: { es: "Entretenimiento en Casa", en: "In-House Entertainment" },
      cards: [
        {
          id: "juegos-mesa",
          icon: "dices",
          title: { es: "Juegos de Mesa", en: "Board Games" },
          image: "",
          body: {
            es: 'Galería de los juegos de mesa disponibles y su ubicación física exacta (ej. "Ubicados en el cajón de la sala").',
            en: 'Gallery of available board games and their exact physical location (e.g. "Located in the living room drawer").',
          },
          actions: [],
        },
      ],
    },
    {
      id: "checkout",
      title: { es: "Proceso de Check-Out", en: "Check-Out Process" },
      cards: [
        {
          id: "checkout-card",
          icon: "clock",
          title: { es: "Antes de salir", en: "Before you leave" },
          pills: [
            { es: "Hora máxima de salida", en: "Maximum check-out time" },
            {
              es: "Apagar luces y electrodomésticos",
              en: "Turn off lights and appliances",
            },
            {
              es: "Dónde depositar la basura y dejar las llaves",
              en: "Where to leave the trash and the keys",
            },
          ],
          actions: [],
        },
      ],
    },
  ],
};
```

- [ ] **Step 2: Create `src/pages/es/alojamiento.astro`**

```astro
---
import Layout from "../../components/Layout.astro";
import Section from "../../components/Section.astro";
import Card from "../../components/Card.astro";
import { alojamiento } from "../../data/alojamiento";

const locale = "es" as const;
---
<Layout locale={locale} title={alojamiento.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">AL</span>
      <h1>{alojamiento.title[locale]}</h1>
    </div>
    {alojamiento.submodules.map((sub) => (
      <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
        {sub.cards.map((card) => <Card card={card} locale={locale} />)}
      </Section>
    ))}
  </div>
</Layout>
```

- [ ] **Step 3: Create `src/pages/en/alojamiento.astro`**

```astro
---
import Layout from "../../components/Layout.astro";
import Section from "../../components/Section.astro";
import Card from "../../components/Card.astro";
import { alojamiento } from "../../data/alojamiento";

const locale = "en" as const;
---
<Layout locale={locale} title={alojamiento.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">AL</span>
      <h1>{alojamiento.title[locale]}</h1>
    </div>
    {alojamiento.submodules.map((sub) => (
      <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
        {sub.cards.map((card) => <Card card={card} locale={locale} />)}
      </Section>
    ))}
  </div>
</Layout>
```

- [ ] **Step 4: Type-check and run existing tests**

Run: `npm run check && npm test`
Expected: `0 errors` from `check`; all Vitest tests still passing.

- [ ] **Step 5: Verify both language versions render the full content**

Run:
```bash
npm run dev &
DEV_PID=$!
sleep 3
curl -s http://localhost:4321/es/alojamiento/
curl -s http://localhost:4321/en/alojamiento/
kill $DEV_PID
```
Expected: the `/es/` response contains `Sistema de Agua Caliente` and `Reglas de la Casa`. The `/en/` response contains `Hot Water System` and `House Rules`.

- [ ] **Step 6: Mark task complete**

No git commit (user manages git).

---

### Task 8: Mi Barrio — content and pages

**Files:**
- Create: `src/data/barrio.ts`
- Create: `src/pages/es/barrio.astro`
- Create: `src/pages/en/barrio.astro`

**Interfaces:**
- Consumes: `ContentModule` type (Task 2), `site` object (Task 4), `Layout`/`Section`/`Card` (Tasks 4–5).
- Produces: `barrio: ContentModule` export from `src/data/barrio.ts`. Task 10 imports this export for content validation.

- [ ] **Step 1: Create `src/data/barrio.ts`**

```ts
import type { ContentModule } from "./types";

export const barrio: ContentModule = {
  id: "barrio",
  title: { es: "Mi Barrio", en: "My Neighborhood" },
  icon: "map-pin",
  submodules: [
    {
      id: "compras-emergencia",
      title: {
        es: "Compras de Emergencia (A pie)",
        en: "Emergency Shopping (On foot)",
      },
      focus: {
        es: "Cosas que resolver en menos de 5 minutos caminando.",
        en: "Things to sort out in under 5 minutes on foot.",
      },
      cards: [
        {
          id: "tienda-abastos",
          icon: "shopping-cart",
          title: {
            es: "Tienda de Abastos (Frente al edificio)",
            en: "Corner Store (Across the street)",
          },
          subtitle: {
            es: "Víveres, bebidas y snacks justo cruzando la calle.",
            en: "Groceries, drinks and snacks just across the street.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=tienda+abastos+Julio+Vinueza+Cuenca",
            },
          ],
        },
        {
          id: "panaderia",
          icon: "shopping-bag",
          title: {
            es: "Panadería del Barrio (A 1 cuadra)",
            en: "Neighborhood Bakery (1 block away)",
          },
          subtitle: {
            es: "Pan fresco y opciones para el desayuno a pocos pasos.",
            en: "Fresh bread and breakfast options a few steps away.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=panaderia+Julio+Vinueza+Cuenca",
            },
          ],
        },
        {
          id: "farmacia",
          icon: "pill",
          title: { es: "Farmacia (A 2 cuadras)", en: "Pharmacy (2 blocks away)" },
          subtitle: {
            es: "Medicamentos y artículos de cuidado personal cercanos.",
            en: "Nearby medicine and personal care items.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=farmacia+Manuel+Coello+Cuenca",
            },
          ],
        },
      ],
    },
    {
      id: "donde-comer",
      title: { es: "Dónde Comer Cerca", en: "Where to Eat Nearby" },
      focus: {
        es: "Mitigar el hambre rápido sin salir del sector.",
        en: "Quickly satisfy hunger without leaving the area.",
      },
      cards: [
        {
          id: "comida-rapida",
          icon: "utensils",
          title: {
            es: "Comida Rápida Express (A media cuadra)",
            en: "Quick Bite (Half a block away)",
          },
          subtitle: {
            es: "La opción más cercana para un antojo rápido.",
            en: "The closest option for a quick craving.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=comida+rapida+Julio+Vinueza+Cuenca",
            },
          ],
        },
        {
          id: "zona-restaurantes",
          icon: "utensils",
          title: {
            es: "Zona de Restaurantes (A 1.5 cuadras)",
            en: "Restaurant Row (1.5 blocks away)",
          },
          subtitle: {
            es: "Variedad de platos tradicionales y almuerzos.",
            en: "A variety of traditional dishes and lunch options.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=restaurantes+Manuel+Coello+Cuenca",
            },
          ],
        },
        {
          id: "polleria",
          icon: "utensils",
          title: {
            es: "Pollería Local (A 2 cuadras)",
            en: "Local Rotisserie (2 blocks away)",
          },
          subtitle: {
            es: "Pollo asado/broaster tradicional del sector.",
            en: "Traditional roast/broasted chicken from the area.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=polleria+Cuenca+Julio+Vinueza",
            },
          ],
        },
        {
          id: "plaza-iglesia",
          icon: "landmark",
          title: {
            es: "Plaza de la Iglesia (A 2 cuadras)",
            en: "Church Plaza (2 blocks away)",
          },
          subtitle: {
            es: "Entorno tradicional con puestos de comida rápida nocturna.",
            en: "Traditional setting with nighttime food stalls.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=plaza+iglesia+Cuenca+sector+Pacifico",
            },
          ],
        },
      ],
    },
    {
      id: "movilidad-barrio",
      title: {
        es: "Movilidad y Conectividad Urbana",
        en: "Mobility & Urban Connections",
      },
      focus: {
        es: "Cómo salir y moverse desde el barrio hacia el resto de Cuenca.",
        en: "How to get out and move around Cuenca from the neighborhood.",
      },
      cards: [
        {
          id: "taxis-apps",
          icon: "car",
          title: {
            es: "Taxis y Aplicaciones (Uber / Azuay Driver)",
            en: "Taxis & Apps (Uber / Azuay Driver)",
          },
          body: {
            es: "El alojamiento se encuentra en una calle pública de libre acceso. Puede tomar un taxi seguro en la puerta o solicitar vehículos por aplicación sin restricciones.",
            en: "The accommodation is on a public, freely accessible street. You can safely hail a taxi at the door or request an app-based ride without restrictions.",
          },
          actions: [],
        },
        {
          id: "bus-22",
          icon: "bus",
          title: {
            es: "Parada de Bus - Línea 22 (A 3 cuadras)",
            en: "Bus Stop - Line 22 (3 blocks away)",
          },
          subtitle: {
            es: "Conectividad directa hacia sectores clave del norte y centros comerciales.",
            en: "Direct connection to key northern areas and shopping centers.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Ver parada y ruta en Google Maps",
                en: "View stop & route on Google Maps",
              },
              value: "https://maps.google.com/?q=parada+bus+linea+22+Cuenca",
            },
          ],
        },
        {
          id: "bus-2",
          icon: "bus",
          title: {
            es: "Parada de Bus - Línea 2 (A 3 cuadras)",
            en: "Bus Stop - Line 2 (3 blocks away)",
          },
          subtitle: {
            es: "Línea de autobús alternativa para traslados locales.",
            en: "Alternative bus line for local trips.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Ver parada y ruta en Google Maps",
                en: "View stop & route on Google Maps",
              },
              value: "https://maps.google.com/?q=parada+bus+linea+2+Cuenca",
            },
          ],
        },
        {
          id: "emov",
          icon: "landmark",
          title: {
            es: "Punto de Referencia: Oficinas de la EMOV (A 4-5 cuadras)",
            en: "Landmark: EMOV Offices (4-5 blocks away)",
          },
          subtitle: {
            es: "Oficinas de la Empresa Pública Municipal de Movilidad, útil como referencia para transportistas.",
            en: "Municipal Mobility Authority offices, useful as a landmark for drivers.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver en Google Maps", en: "View on Google Maps" },
              value: "https://maps.google.com/?q=EMOV+Cuenca",
            },
          ],
        },
      ],
    },
    {
      id: "grandes-superficies",
      title: {
        es: "Grandes Superficies y Abastecimiento Mayor",
        en: "Supermarkets & Bulk Shopping",
      },
      focus: {
        es: "Para compras grandes de estancia larga (a ~1 km).",
        en: "For bigger shopping during longer stays (~1 km away).",
      },
      cards: [
        {
          id: "megatienda",
          icon: "shopping-cart",
          title: {
            es: "Megatienda del Sur (A menos de 1 km)",
            en: "Megatienda del Sur (Under 1 km)",
          },
          subtitle: {
            es: "Megasupermercado ideal para compras completas de alimentos y hogar.",
            en: "Large supermarket ideal for full grocery and household shopping.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=Megatienda+del+Sur+Cuenca",
            },
          ],
        },
        {
          id: "coralcentro",
          icon: "shopping-bag",
          title: {
            es: "Centro Comercial CoralCentro (A 1 km)",
            en: "CoralCentro Mall (1 km away)",
          },
          subtitle: {
            es: "Gran centro comercial con una amplia variedad de servicios y tiendas.",
            en: "Large mall with a wide variety of services and shops.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=CoralCentro+Cuenca",
            },
          ],
        },
        {
          id: "gasolinera",
          icon: "fuel",
          title: {
            es: "Estación de Servicio / Gasolinera (A menos de 1 km)",
            en: "Gas Station (Under 1 km)",
          },
          subtitle: {
            es: "Para abastecimiento de combustible o compras rápidas en tienda de conveniencia.",
            en: "For refueling or quick convenience-store shopping.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=gasolinera+cerca+de+Julio+Vinueza+Cuenca",
            },
          ],
        },
      ],
    },
  ],
};
```

- [ ] **Step 2: Create `src/pages/es/barrio.astro`**

```astro
---
import Layout from "../../components/Layout.astro";
import Section from "../../components/Section.astro";
import Card from "../../components/Card.astro";
import { barrio } from "../../data/barrio";
import { site } from "../../data/site";

const locale = "es" as const;
---
<Layout locale={locale} title={barrio.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">BA</span>
      <h1>{barrio.title[locale]}</h1>
    </div>
    <div class="card">
      <p class="card-subtitle">{site.address}</p>
      <div class="card-actions">
        <a class="button-outline" data-copy-value={site.address} data-copy-success="¡Copiado!">
          Copiar dirección
        </a>
        <a class="button-outline" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
          Cómo llegar al alojamiento
        </a>
      </div>
    </div>
    {barrio.submodules.map((sub) => (
      <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
        {sub.cards.map((card) => <Card card={card} locale={locale} />)}
      </Section>
    ))}
  </div>
</Layout>
```

- [ ] **Step 3: Create `src/pages/en/barrio.astro`**

```astro
---
import Layout from "../../components/Layout.astro";
import Section from "../../components/Section.astro";
import Card from "../../components/Card.astro";
import { barrio } from "../../data/barrio";
import { site } from "../../data/site";

const locale = "en" as const;
---
<Layout locale={locale} title={barrio.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">BA</span>
      <h1>{barrio.title[locale]}</h1>
    </div>
    <div class="card">
      <p class="card-subtitle">{site.address}</p>
      <div class="card-actions">
        <a class="button-outline" data-copy-value={site.address} data-copy-success="Copied!">
          Copy address
        </a>
        <a class="button-outline" href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
          Directions to the accommodation
        </a>
      </div>
    </div>
    {barrio.submodules.map((sub) => (
      <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
        {sub.cards.map((card) => <Card card={card} locale={locale} />)}
      </Section>
    ))}
  </div>
</Layout>
```

- [ ] **Step 4: Type-check and run existing tests**

Run: `npm run check && npm test`
Expected: `0 errors` from `check`; all Vitest tests still passing.

- [ ] **Step 5: Verify both language versions render the full content**

Run:
```bash
npm run dev &
DEV_PID=$!
sleep 3
curl -s http://localhost:4321/es/barrio/
curl -s http://localhost:4321/en/barrio/
kill $DEV_PID
```
Expected: the `/es/` response contains `Tienda de Abastos` and `data-copy-value` with the address. The `/en/` response contains `Corner Store` and `Copy address`.

- [ ] **Step 6: Mark task complete**

No git commit (user manages git).

---

### Task 9: Mi Ciudad — content, hub pages, and subtopic pages

**Files:**
- Create: `src/data/ciudad.ts`
- Create: `src/pages/es/ciudad/index.astro` and `src/pages/en/ciudad/index.astro` (top-level hub: 4 subtopics)
- Create: `src/pages/es/ciudad/movilidad.astro` and `src/pages/en/ciudad/movilidad.astro`
- Create: `src/pages/es/ciudad/gastronomia.astro` and `src/pages/en/ciudad/gastronomia.astro`
- Create: `src/pages/es/ciudad/turismo/index.astro` and `src/pages/en/ciudad/turismo/index.astro` (second-level hub: 3 subtopics)
- Create: `src/pages/es/ciudad/turismo/imperdibles.astro` and `src/pages/en/ciudad/turismo/imperdibles.astro`
- Create: `src/pages/es/ciudad/turismo/joyas.astro` and `src/pages/en/ciudad/turismo/joyas.astro`
- Create: `src/pages/es/ciudad/turismo/consejos.astro` and `src/pages/en/ciudad/turismo/consejos.astro`
- Create: `src/pages/es/ciudad/seguridad.astro` and `src/pages/en/ciudad/seguridad.astro`

**Interfaces:**
- Consumes: `ContentModule` type (Task 2), `requireSubmodule()` (Task 3), `Layout`/`Section`/`Card`/`ModulePlate` (Tasks 4–5).
- Produces: `ciudad: ContentModule` export from `src/data/ciudad.ts` — its `submodules` array holds exactly the 6 leaf subtopics (`movilidad-ciudad`, `gastronomia`, `turismo-imperdibles`, `turismo-joyas`, `turismo-consejos`, `seguridad`); each subtopic is rendered on its own route by looking it up with `requireSubmodule(ciudad, "...")`, never by looping over all submodules on one page. Task 10 imports the `ciudad` export for content validation.

This matches the approved Pencil navigation (`untitled.pen`): Home → **Mi Ciudad hub** (4 plates: 3.1 Movilidad, 3.2 Gastronomía, 3.3 Experiencia Turística, 3.4 Seguridad) → **Turismo sub-hub** (3 plates: A Imperdibles, B Joyas Ocultas, C Consejos) → leaf pages with cards.

- [ ] **Step 1: Create `src/data/ciudad.ts`**

```ts
import type { ContentModule } from "./types";

export const ciudad: ContentModule = {
  id: "ciudad",
  title: { es: "Mi Ciudad (Cuenca)", en: "My City (Cuenca)" },
  icon: "compass",
  submodules: [
    {
      id: "movilidad-ciudad",
      title: {
        es: "Conectividad y Movilidad Urbana",
        en: "Urban Mobility & Connectivity",
      },
      focus: {
        es: "Guía rápida para dominar el transporte de Cuenca.",
        en: "A quick guide to getting around Cuenca.",
      },
      cards: [
        {
          id: "tranvia",
          icon: "train-front",
          title: { es: "El Tranvía de Cuenca", en: "The Cuenca Tram" },
          subtitle: { es: "El medio más rápido.", en: "The fastest way to get around." },
          pills: [
            {
              es: "Costo: $0.40 sencillo / $0.35 con tarjeta",
              en: "Fare: $0.40 single / $0.35 with card",
            },
            {
              es: "Comprar boleto o validar tarjeta antes de subir",
              en: "Buy ticket or tap card before boarding",
            },
            { es: "Horario: 06:00 a 22:00", en: "Hours: 6:00 AM to 10:00 PM" },
          ],
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Parada más cercana en Google Maps",
                en: "Nearest stop on Google Maps",
              },
              value: "https://maps.google.com/?q=estacion+tranvia+Terminal+Terrestre+Cuenca",
            },
            {
              type: "url",
              icon: "external-link",
              label: { es: "Ver ruta completa del Tranvía", en: "View full tram route" },
              value: "https://www.tranviadecuenca.gob.ec/",
            },
          ],
        },
        {
          id: "buses-urbanos",
          icon: "bus",
          title: { es: "Autobuses Urbanos", en: "City Buses" },
          pills: [
            { es: "Costo: $0.35 el pasaje", en: "Fare: $0.35 per ride" },
            {
              es: "Pago obligatorio con Tarjeta Urbania (no efectivo)",
              en: "Urbania card required (no cash accepted)",
            },
            { es: "Línea 22 (A 3 cuadras)", en: "Line 22 (3 blocks away)" },
            { es: "Línea 2 (A 3 cuadras)", en: "Line 2 (3 blocks away)" },
          ],
          actions: [
            {
              type: "url",
              icon: "external-link",
              label: {
                es: "¿Cómo moverme en bus? (Abrir Moovit)",
                en: "How do I get around by bus? (Open Moovit)",
              },
              value: "https://moovitapp.com/",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver parada Línea 22 en Maps", en: "View Line 22 stop on Maps" },
              value: "https://maps.google.com/?q=parada+bus+linea+22+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver parada Línea 2 en Maps", en: "View Line 2 stop on Maps" },
              value: "https://maps.google.com/?q=parada+bus+linea+2+Cuenca",
            },
          ],
        },
        {
          id: "taxis-transporte",
          icon: "car",
          title: {
            es: "Taxis y Aplicaciones de Transporte",
            en: "Taxis & Ride-Hailing Apps",
          },
          body: {
            es: "Taxis amarillos son seguros y legales; exigir siempre el taxímetro de día (de noche aplica tarifa mínima). En Cuenca también operan de forma segura aplicaciones de transporte privado.",
            en: "Yellow taxis are safe and legal; always request the meter during the day (a minimum fare applies at night). Private ride-hailing apps also operate safely in Cuenca.",
          },
          actions: [
            {
              type: "url",
              icon: "external-link",
              label: {
                es: "Descargar Azuay Driver (App Local)",
                en: "Download Azuay Driver (Local App)",
              },
              value: "https://azuaydriver.com/",
            },
            {
              type: "url",
              icon: "external-link",
              label: { es: "Abrir Uber", en: "Open Uber" },
              value: "https://www.uber.com/",
            },
          ],
        },
        {
          id: "terminal-aeropuerto",
          icon: "plane",
          title: {
            es: "Conexión con Terminal y Aeropuerto",
            en: "Terminal & Airport Connections",
          },
          body: {
            es: "La Terminal Terrestre y el Aeropuerto Mariscal Lamar quedan a una distancia muy corta del alojamiento en taxi o usando las líneas de bus del sector.",
            en: "The Bus Terminal and Mariscal Lamar Airport are both a short distance from the accommodation by taxi or local bus lines.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ruta hacia la Terminal Terrestre", en: "Route to the Bus Terminal" },
              value: "https://maps.google.com/?q=Terminal+Terrestre+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Ruta hacia el Aeropuerto Mariscal Lamar",
                en: "Route to Mariscal Lamar Airport",
              },
              value: "https://maps.google.com/?q=Aeropuerto+Mariscal+Lamar+Cuenca",
            },
          ],
        },
      ],
    },
    {
      id: "gastronomia",
      title: {
        es: 'Pasaporte Gastronómico y "Huecas"',
        en: "Gastronomic Passport & Local Gems",
      },
      cards: [
        {
          id: "mercados",
          icon: "shopping-basket",
          title: { es: "Mercados Populares", en: "Popular Markets" },
          subtitle: { es: "El corazón de la comida típica.", en: "The heart of traditional food." },
          body: {
            es: "Vivir la experiencia de un mercado cuencano es obligatorio: comida fresca, limpia, económica y con la sazón auténtica de la ciudad.",
            en: "Experiencing a Cuenca market is a must: fresh, clean, affordable food with the city's authentic flavor.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Mercado 10 de Agosto (Hornado, Calle Larga)",
                en: "10 de Agosto Market (Hornado, Calle Larga)",
              },
              value: "https://maps.google.com/?q=Mercado+10+de+Agosto+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Mercado 3 de Noviembre (Mote Pillo, Mariscal Lamar)",
                en: "3 de Noviembre Market (Mote Pillo, Mariscal Lamar)",
              },
              value: "https://maps.google.com/?q=Mercado+3+de+Noviembre+Cuenca",
            },
          ],
        },
        {
          id: "huecas-mote",
          icon: "soup",
          title: { es: 'Las "Huecas" del Mote', en: 'Local "Hueca" Spots' },
          subtitle: { es: "Sabor callejero y tradicional.", en: "Traditional street flavor." },
          body: {
            es: "El mote es el rey de la mesa cuencana. Estas son las paradas obligatorias que todo local conoce.",
            en: "Mote (hominy) is king of the Cuenca table. These are the must-visit spots every local knows.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Los Motes de la Jefatura", en: "Los Motes de la Jefatura" },
              value: "https://maps.google.com/?q=Los+Motes+de+la+Jefatura+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Motes del Patio", en: "Motes del Patio" },
              value: "https://maps.google.com/?q=Motes+del+Patio+Cuenca",
            },
          ],
        },
        {
          id: "restaurantes-emblematicos",
          icon: "wine",
          title: {
            es: "Restaurantes Emblemáticos e Icónicos",
            en: "Iconic Restaurants",
          },
          body: {
            es: "Restaurantes de renombre que han llevado la gastronomía cuencana y de fusión a otro nivel.",
            en: "Renowned restaurants that have taken Cuenca and fusion cuisine to another level.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Tiesto's Café Restaurant", en: "Tiesto's Café Restaurant" },
              value: "https://maps.google.com/?q=Tiestos+Cafe+Restaurant+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Raymipampa (junto a la Catedral)",
                en: "Raymipampa (next to the Cathedral)",
              },
              value: "https://maps.google.com/?q=Raymipampa+Cuenca",
            },
          ],
        },
        {
          id: "cuy-asado",
          icon: "flame",
          title: { es: "La Experiencia del Cuy Asado", en: "The Roasted Cuy Experience" },
          body: {
            es: "El plato patrimonial por excelencia de la región andina, preparado al carbón con técnica tradicional.",
            en: "The signature heritage dish of the Andean region, charcoal-grilled using traditional technique.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Restaurante Guajibamba", en: "Restaurante Guajibamba" },
              value: "https://maps.google.com/?q=Restaurante+Guajibamba+Cuenca",
            },
          ],
        },
      ],
    },
    {
      id: "turismo-imperdibles",
      title: { es: "Los Imperdibles de Cuenca", en: "Cuenca's Must-Sees" },
      focus: {
        es: "El circuito clásico que todo turista debe recorrer.",
        en: "The classic circuit every tourist should cover.",
      },
      cards: [
        {
          id: "catedral",
          icon: "landmark",
          title: {
            es: "Catedral de la Inmaculada Concepción y Parque Calderón",
            en: "Cathedral of the Immaculate Conception & Calderón Park",
          },
          image: "",
          body: {
            es: "El corazón de la ciudad. Es obligatorio fotografiar sus icónicas cúpulas celestes.",
            en: "The heart of the city. Its iconic sky-blue domes are a must-photograph.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Catedral+Inmaculada+Concepcion+Cuenca",
            },
          ],
        },
        {
          id: "barranco",
          icon: "waves",
          title: { es: "El Barranco y el Puente Roto", en: "El Barranco & the Broken Bridge" },
          body: {
            es: "El paseo peatonal más hermoso de Cuenca junto al río Tomebamba, ideal para caminar al atardecer.",
            en: "Cuenca's most beautiful riverside walk along the Tomebamba, perfect at sunset.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=El+Barranco+Puente+Roto+Cuenca",
            },
          ],
        },
        {
          id: "mirador-turi",
          icon: "mountain",
          title: { es: "Mirador de Turi", en: "Turi Viewpoint" },
          body: {
            es: "La mejor postal panorámica de la ciudad. Cuenta con columpios extremos y restaurantes en la cima.",
            en: "The best panoramic view of the city, with extreme swings and restaurants at the top.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Mirador+de+Turi+Cuenca",
            },
          ],
        },
        {
          id: "cajas",
          icon: "trees",
          title: { es: "Parque Nacional Cajas", en: "Cajas National Park" },
          body: {
            es: "Naturaleza pura a 30 minutos de la ciudad. Ideal para senderismo entre lagunas glaciares (requiere ropa abrigada e impermeable).",
            en: "Pure nature 30 minutes from the city. Great for hiking among glacial lagoons (bring warm, waterproof clothing).",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Parque+Nacional+Cajas",
            },
          ],
        },
      ],
    },
    {
      id: "turismo-joyas",
      title: { es: 'Joyas Ocultas ("Cuenca Secreta")', en: 'Hidden Gems ("Secret Cuenca")' },
      focus: {
        es: "Espacios de gran valor patrimonial fuera del radar del turismo masivo.",
        en: "Highly valuable heritage spots off the mass-tourism radar.",
      },
      cards: [
        {
          id: "pumapungo",
          icon: "bird",
          title: {
            es: "Parque Arqueológico y Jardín Etnobotánico Pumapungo",
            en: "Pumapungo Archaeological Park & Ethnobotanical Garden",
          },
          body: {
            es: "Detrás del museo estatal se esconde un pasadizo hacia vestigios incas y un jardín con plantas medicinales ancestrales y un centro de rescate de aves.",
            en: "Behind the state museum lies a passage to Inca ruins, a garden of ancestral medicinal plants, and a bird rescue center.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Parque+Pumapungo+Cuenca",
            },
          ],
        },
        {
          id: "herrerias",
          icon: "hammer",
          title: {
            es: "Calle de las Herrerías y Plaza de El Vergel",
            en: "Calle de las Herrerías & El Vergel Plaza",
          },
          body: {
            es: "Una de las calles más antiguas de Cuenca, famosa por sus talleres de forja de hierro y por los mejores tamales, humitas y quimbolitos con café filtrado.",
            en: "One of Cuenca's oldest streets, known for its ironwork workshops and for the best tamales, humitas and quimbolitos with filtered coffee.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Calle+de+las+Herrerias+Cuenca",
            },
          ],
        },
        {
          id: "sombreros-ortega",
          icon: "sparkles",
          title: {
            es: "Museo y Talleres de Sombreros Ortega",
            en: "Homero Ortega Hat Museum & Workshops",
          },
          body: {
            es: "Recorrido histórico gratuito para ver cómo se elaboran a mano los auténticos sombreros de paja toquilla (Panama Hats).",
            en: "A free historical tour showing how genuine Panama hats are handmade from toquilla straw.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Homero+Ortega+Cuenca",
            },
          ],
        },
      ],
    },
    {
      id: "turismo-consejos",
      title: { es: "Consejos de Oro del Anfitrión", en: "Host's Golden Tips" },
      focus: {
        es: "Recomendaciones para evitar malas experiencias o pérdidas de tiempo.",
        en: "Tips to avoid bad experiences or wasted time.",
      },
      cards: [
        {
          id: "clima",
          icon: "cloud-rain",
          title: { es: "El Clima de Cuenca", en: "Cuenca's Weather" },
          body: {
            es: "En Cuenca puedes experimentar sol radiante, lluvia y frío en un mismo día. Sal siempre con una chaqueta ligera y un paraguas, sin importar cómo se vea el cielo por la mañana.",
            en: "In Cuenca you can experience bright sun, rain and cold all in one day. Always carry a light jacket and umbrella, no matter how the sky looks in the morning.",
          },
          actions: [],
        },
        {
          id: "cupulas-catedral",
          icon: "clock",
          title: { es: "Cómo subir a las Cúpulas de la Catedral", en: "Climbing the Cathedral Domes" },
          body: {
            es: "El acceso cuesta $2 USD. El mejor horario es a las 16:30; la luz del atardecer es perfecta y hay menos afluencia de personas.",
            en: "Access costs $2 USD. The best time is 4:30 PM; the sunset light is perfect and there are fewer crowds.",
          },
          actions: [],
        },
        {
          id: "domingos",
          icon: "calendar",
          title: { es: "Los Domingos en la Ciudad", en: "Sundays in the City" },
          body: {
            es: "Los domingos por la tarde la mayoría de museos, tiendas y restaurantes del Centro Histórico cierran. Aprovecha ese día para el Parque Nacional Cajas o un paseo por el río Tomebamba.",
            en: "On Sunday afternoons, most museums, shops and restaurants in the Historic Center close. Use the day for Cajas National Park or a walk along the Tomebamba river.",
          },
          actions: [],
        },
      ],
    },
    {
      id: "seguridad",
      title: {
        es: "Manual de Seguridad, Clima y Asistencia",
        en: "Safety, Weather & Assistance Guide",
      },
      cards: [
        {
          id: "emergencias",
          icon: "siren",
          title: { es: "Números de Emergencia", en: "Emergency Numbers" },
          subtitle: {
            es: "Líneas de asistencia disponibles las 24 horas del día.",
            en: "Assistance lines available 24 hours a day.",
          },
          actions: [
            {
              type: "tel",
              icon: "phone",
              label: { es: "Llamar al ECU 911", en: "Call ECU 911" },
              value: "911",
            },
            {
              type: "tel",
              icon: "phone",
              label: { es: "Llamar a la Policía Turística", en: "Call the Tourist Police" },
              value: "+593-7-2827770",
            },
          ],
        },
        {
          id: "seguridad-ciudadana",
          icon: "eye",
          title: { es: "Consejos de Seguridad Ciudadana", en: "Personal Safety Tips" },
          subtitle: {
            es: "Cuenca es una de las ciudades más seguras del país, pero siempre conviene prevenir.",
            en: "Cuenca is one of the safest cities in the country, but prevention always helps.",
          },
          pills: [
            {
              es: "Cuida mochilas y celulares en buses y mercados concurridos",
              en: "Watch your bags and phone on buses and busy markets",
            },
            {
              es: "De noche, regresa en taxi de aplicación o amarillo registrado",
              en: "At night, return using an app taxi or a registered yellow taxi",
            },
          ],
          actions: [],
        },
        {
          id: "moneda-horarios",
          icon: "banknote",
          title: { es: "Moneda, Pagos y Horarios Comerciales", en: "Currency, Payments & Business Hours" },
          pills: [
            {
              es: "Se usa el dólar americano; evita billetes de $50 o $100",
              en: "US Dollar is used; avoid $50 or $100 bills",
            },
            {
              es: "Horario comercial: 09:00 a 19:00, reducido los domingos",
              en: "Business hours: 9 AM to 7 PM, reduced on Sundays",
            },
          ],
          actions: [],
        },
        {
          id: "hospitales",
          icon: "cross",
          title: { es: "Centros de Salud y Hospitales Cercanos", en: "Nearby Health Centers & Hospitals" },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Hospital Monte Sinaí (Privado)", en: "Hospital Monte Sinaí (Private)" },
              value: "https://maps.google.com/?q=Hospital+Monte+Sinai+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Hospital Santa Inés (Privado)", en: "Hospital Santa Inés (Private)" },
              value: "https://maps.google.com/?q=Hospital+Santa+Ines+Cuenca",
            },
          ],
        },
      ],
    },
  ],
};
```

- [ ] **Step 2: Create the Mi Ciudad top-level hub — `src/pages/es/ciudad/index.astro`**

```astro
---
import Layout from "../../../components/Layout.astro";
import ModulePlate from "../../../components/ModulePlate.astro";
import { ciudad } from "../../../data/ciudad";

const locale = "es" as const;
const subtopics = [
  { code: "3.1", href: "/es/ciudad/movilidad/", label: "Conectividad y Movilidad Urbana" },
  { code: "3.2", href: "/es/ciudad/gastronomia/", label: "Pasaporte Gastronómico y Huecas" },
  { code: "3.3", href: "/es/ciudad/turismo/", label: "Experiencia Turística y Descubrimiento" },
  { code: "3.4", href: "/es/ciudad/seguridad/", label: "Manual de Seguridad y Asistencia" },
];
---
<Layout locale={locale} title={ciudad.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">CU</span>
      <h1>{ciudad.title[locale]}</h1>
    </div>
    <div class="plates">
      {subtopics.map((s) => (
        <ModulePlate href={s.href} code={s.code} label={s.label} />
      ))}
    </div>
  </div>
</Layout>
```

- [ ] **Step 3: Create `src/pages/en/ciudad/index.astro`**

```astro
---
import Layout from "../../../components/Layout.astro";
import ModulePlate from "../../../components/ModulePlate.astro";
import { ciudad } from "../../../data/ciudad";

const locale = "en" as const;
const subtopics = [
  { code: "3.1", href: "/en/ciudad/movilidad/", label: "Urban Mobility & Connectivity" },
  { code: "3.2", href: "/en/ciudad/gastronomia/", label: "Gastronomic Passport & Local Gems" },
  { code: "3.3", href: "/en/ciudad/turismo/", label: "Tourist Experience & Discovery" },
  { code: "3.4", href: "/en/ciudad/seguridad/", label: "Safety & Assistance Guide" },
];
---
<Layout locale={locale} title={ciudad.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">CU</span>
      <h1>{ciudad.title[locale]}</h1>
    </div>
    <div class="plates">
      {subtopics.map((s) => (
        <ModulePlate href={s.href} code={s.code} label={s.label} />
      ))}
    </div>
  </div>
</Layout>
```

- [ ] **Step 4: Create the reusable leaf-page shape for `movilidad-ciudad` — `src/pages/es/ciudad/movilidad.astro`**

```astro
---
import Layout from "../../../components/Layout.astro";
import Section from "../../../components/Section.astro";
import Card from "../../../components/Card.astro";
import { ciudad } from "../../../data/ciudad";
import { requireSubmodule } from "../../../lib/content";

const locale = "es" as const;
const sub = requireSubmodule(ciudad, "movilidad-ciudad");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.1</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

- [ ] **Step 5: Create `src/pages/en/ciudad/movilidad.astro`** (same shape, `locale = "en"`, `code` text unchanged since "3.1" is language-neutral)

```astro
---
import Layout from "../../../components/Layout.astro";
import Section from "../../../components/Section.astro";
import Card from "../../../components/Card.astro";
import { ciudad } from "../../../data/ciudad";
import { requireSubmodule } from "../../../lib/content";

const locale = "en" as const;
const sub = requireSubmodule(ciudad, "movilidad-ciudad");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.1</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

- [ ] **Step 6: Create the remaining 9 leaf pages (same shape as Steps 4–5, different `submoduleId`/`code`/`locale`)**

Create `src/pages/es/ciudad/gastronomia.astro`:

```astro
---
import Layout from "../../../components/Layout.astro";
import Section from "../../../components/Section.astro";
import Card from "../../../components/Card.astro";
import { ciudad } from "../../../data/ciudad";
import { requireSubmodule } from "../../../lib/content";

const locale = "es" as const;
const sub = requireSubmodule(ciudad, "gastronomia");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.2</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

Create `src/pages/en/ciudad/gastronomia.astro`:

```astro
---
import Layout from "../../../components/Layout.astro";
import Section from "../../../components/Section.astro";
import Card from "../../../components/Card.astro";
import { ciudad } from "../../../data/ciudad";
import { requireSubmodule } from "../../../lib/content";

const locale = "en" as const;
const sub = requireSubmodule(ciudad, "gastronomia");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.2</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

Create `src/pages/es/ciudad/seguridad.astro`:

```astro
---
import Layout from "../../../components/Layout.astro";
import Section from "../../../components/Section.astro";
import Card from "../../../components/Card.astro";
import { ciudad } from "../../../data/ciudad";
import { requireSubmodule } from "../../../lib/content";

const locale = "es" as const;
const sub = requireSubmodule(ciudad, "seguridad");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.4</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

Create `src/pages/en/ciudad/seguridad.astro`:

```astro
---
import Layout from "../../../components/Layout.astro";
import Section from "../../../components/Section.astro";
import Card from "../../../components/Card.astro";
import { ciudad } from "../../../data/ciudad";
import { requireSubmodule } from "../../../lib/content";

const locale = "en" as const;
const sub = requireSubmodule(ciudad, "seguridad");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.4</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

The 3 Turismo leaf pages live one folder deeper (`src/pages/es/ciudad/turismo/*.astro`), so their imports need an extra `../`, e.g. `"../../../../components/Layout.astro"` and `"../../../../lib/content"`.

Create `src/pages/es/ciudad/turismo/imperdibles.astro`:

```astro
---
import Layout from "../../../../components/Layout.astro";
import Section from "../../../../components/Section.astro";
import Card from "../../../../components/Card.astro";
import { ciudad } from "../../../../data/ciudad";
import { requireSubmodule } from "../../../../lib/content";

const locale = "es" as const;
const sub = requireSubmodule(ciudad, "turismo-imperdibles");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.3A</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

Create `src/pages/en/ciudad/turismo/imperdibles.astro`:

```astro
---
import Layout from "../../../../components/Layout.astro";
import Section from "../../../../components/Section.astro";
import Card from "../../../../components/Card.astro";
import { ciudad } from "../../../../data/ciudad";
import { requireSubmodule } from "../../../../lib/content";

const locale = "en" as const;
const sub = requireSubmodule(ciudad, "turismo-imperdibles");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.3A</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

Create `src/pages/es/ciudad/turismo/joyas.astro`:

```astro
---
import Layout from "../../../../components/Layout.astro";
import Section from "../../../../components/Section.astro";
import Card from "../../../../components/Card.astro";
import { ciudad } from "../../../../data/ciudad";
import { requireSubmodule } from "../../../../lib/content";

const locale = "es" as const;
const sub = requireSubmodule(ciudad, "turismo-joyas");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.3B</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

Create `src/pages/en/ciudad/turismo/joyas.astro`:

```astro
---
import Layout from "../../../../components/Layout.astro";
import Section from "../../../../components/Section.astro";
import Card from "../../../../components/Card.astro";
import { ciudad } from "../../../../data/ciudad";
import { requireSubmodule } from "../../../../lib/content";

const locale = "en" as const;
const sub = requireSubmodule(ciudad, "turismo-joyas");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.3B</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

Create `src/pages/es/ciudad/turismo/consejos.astro`:

```astro
---
import Layout from "../../../../components/Layout.astro";
import Section from "../../../../components/Section.astro";
import Card from "../../../../components/Card.astro";
import { ciudad } from "../../../../data/ciudad";
import { requireSubmodule } from "../../../../lib/content";

const locale = "es" as const;
const sub = requireSubmodule(ciudad, "turismo-consejos");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.3C</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

Create `src/pages/en/ciudad/turismo/consejos.astro`:

```astro
---
import Layout from "../../../../components/Layout.astro";
import Section from "../../../../components/Section.astro";
import Card from "../../../../components/Card.astro";
import { ciudad } from "../../../../data/ciudad";
import { requireSubmodule } from "../../../../lib/content";

const locale = "en" as const;
const sub = requireSubmodule(ciudad, "turismo-consejos");
---
<Layout locale={locale} title={sub.title[locale]}>
  <div class="content">
    <div class="page-header">
      <span class="code">3.3C</span>
      <h1>{sub.title[locale]}</h1>
    </div>
    <Section title={sub.title[locale]} focus={sub.focus?.[locale]}>
      {sub.cards.map((card) => <Card card={card} locale={locale} />)}
    </Section>
  </div>
</Layout>
```

- [ ] **Step 7: Create the Experiencia Turística sub-hub — `src/pages/es/ciudad/turismo/index.astro`**

```astro
---
import Layout from "../../../../components/Layout.astro";
import ModulePlate from "../../../../components/ModulePlate.astro";

const locale = "es" as const;
const subtopics = [
  { code: "A", href: "/es/ciudad/turismo/imperdibles/", label: "Los Imperdibles de Cuenca" },
  { code: "B", href: "/es/ciudad/turismo/joyas/", label: "Joyas Ocultas" },
  { code: "C", href: "/es/ciudad/turismo/consejos/", label: "Consejos del Anfitrión" },
];
---
<Layout locale={locale} title="Experiencia Turística">
  <div class="content">
    <div class="page-header">
      <span class="code">3.3</span>
      <h1>Descubrimiento Local</h1>
    </div>
    <div class="plates">
      {subtopics.map((s) => (
        <ModulePlate href={s.href} code={s.code} label={s.label} />
      ))}
    </div>
  </div>
</Layout>
```

- [ ] **Step 8: Create `src/pages/en/ciudad/turismo/index.astro`**

```astro
---
import Layout from "../../../../components/Layout.astro";
import ModulePlate from "../../../../components/ModulePlate.astro";

const locale = "en" as const;
const subtopics = [
  { code: "A", href: "/en/ciudad/turismo/imperdibles/", label: "Cuenca's Must-Sees" },
  { code: "B", href: "/en/ciudad/turismo/joyas/", label: "Hidden Gems" },
  { code: "C", href: "/en/ciudad/turismo/consejos/", label: "Host's Golden Tips" },
];
---
<Layout locale={locale} title="Tourist Experience">
  <div class="content">
    <div class="page-header">
      <span class="code">3.3</span>
      <h1>Local Discovery</h1>
    </div>
    <div class="plates">
      {subtopics.map((s) => (
        <ModulePlate href={s.href} code={s.code} label={s.label} />
      ))}
    </div>
  </div>
</Layout>
```

- [ ] **Step 9: Type-check and run existing tests**

Run: `npm run check && npm test`
Expected: `0 errors` from `check` (this also catches any wrong relative-import depth from Step 6 — a broken path fails `astro check` immediately); all Vitest tests still passing.

- [ ] **Step 10: Verify the full Mi Ciudad navigation tree**

Run:
```bash
npm run dev &
DEV_PID=$!
sleep 3
curl -s http://localhost:4321/es/ciudad/
curl -s http://localhost:4321/es/ciudad/movilidad/
curl -s http://localhost:4321/es/ciudad/turismo/
curl -s http://localhost:4321/es/ciudad/turismo/imperdibles/
curl -s http://localhost:4321/es/ciudad/turismo/joyas/
curl -s http://localhost:4321/es/ciudad/turismo/consejos/
curl -s http://localhost:4321/es/ciudad/seguridad/
curl -s http://localhost:4321/en/ciudad/
kill $DEV_PID
```
Expected: `/es/ciudad/` contains `href="/es/ciudad/movilidad/"` and `href="/es/ciudad/turismo/"`; `/es/ciudad/movilidad/` contains `El Tranvía de Cuenca`; `/es/ciudad/turismo/` contains `href="/es/ciudad/turismo/imperdibles/"`; `/es/ciudad/turismo/imperdibles/` contains `Parque Nacional Cajas`; `/es/ciudad/turismo/joyas/` contains `Pumapungo`; `/es/ciudad/turismo/consejos/` contains `El Clima de Cuenca`; `/es/ciudad/seguridad/` contains `Números de Emergencia`; `/en/ciudad/` contains `Urban Mobility & Connectivity`. No 404s.

- [ ] **Step 11: Mark task complete**

No git commit (user manages git).

---

### Task 10: Wire content validation into the build

**Files:**
- Create: `scripts/validate-content.ts`

**Interfaces:**
- Consumes: `validateContent()` (Task 2), `alojamiento`/`barrio`/`ciudad` exports (Tasks 7–9).
- Produces: a `validate:content` npm script that `npm run build` always runs first (already wired in Task 1's `package.json`), failing the build with a non-zero exit code if any content is incomplete.

- [ ] **Step 1: Create `scripts/validate-content.ts`**

```ts
import { alojamiento } from "../src/data/alojamiento";
import { barrio } from "../src/data/barrio";
import { ciudad } from "../src/data/ciudad";
import { validateContent } from "../src/lib/validateContent";

const modules = [alojamiento, barrio, ciudad];
const errors = validateContent(modules);

if (errors.length > 0) {
  console.error("Content validation failed:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(`Content validation passed for ${modules.length} modules.`);
```

- [ ] **Step 2: Verify the validation script passes on the real content**

Run: `npm run validate:content`
Expected: prints `Content validation passed for 3 modules.` and exits with code 0.

- [ ] **Step 3: Verify the validation script actually catches broken content**

Temporarily edit `src/data/alojamiento.ts`: change the `en` title of the `checkin-card` card from `"Welcome"` to `""`.

Run: `npm run validate:content`
Expected: exits with a non-zero code and prints an error line containing `module[alojamiento].submodule[checkin].card[checkin-card].title.en is missing or empty`.

Revert the edit (`en: "Welcome"`) before continuing.

- [ ] **Step 4: Verify the full build passes with validation wired in**

Run: `npm run build`
Expected: prints `Content validation passed for 3 modules.` followed by Astro's build output, ending in a successful build summary (a populated `dist/` directory, no errors, and `astro-icon` reports resolving every `lucide:*` icon used across all pages — any unresolved icon name fails the build here, so fix it by picking a valid Lucide slug if that happens).

- [ ] **Step 5: Mark task complete**

No git commit (user manages git).

---

### Task 11: README and final verification

**Files:**
- Create: `README.md`

**Interfaces:**
- Consumes: the whole project (final task).
- Produces: setup/deploy instructions for the host.

- [ ] **Step 1: Create `README.md`**

```markdown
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
```

- [ ] **Step 2: Run the full verification suite one last time**

Run: `npm run check && npm test && npm run build`
Expected: `check` reports `0 errors`; all Vitest tests pass; `build` prints `Content validation passed for 3 modules.` and finishes with a successful Astro build summary.

- [ ] **Step 3: Mark task complete**

No git commit (user manages git). The project is ready for the user to initialize git and deploy on their own.
