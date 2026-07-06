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
