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
