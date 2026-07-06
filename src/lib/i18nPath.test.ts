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
