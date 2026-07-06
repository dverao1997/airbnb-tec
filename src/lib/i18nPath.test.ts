import { describe, expect, it } from "vitest";
import { getAlternatePath, getParentPath } from "./i18nPath";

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

describe("getParentPath", () => {
  it("returns null on the language root (already home, nothing to go back to)", () => {
    expect(getParentPath("/es/")).toBeNull();
  });

  it("returns the home path for a top-level module page", () => {
    expect(getParentPath("/es/alojamiento/")).toBe("/es/");
  });

  it("returns the home path for a hub page one level deep", () => {
    expect(getParentPath("/es/ciudad/")).toBe("/es/");
  });

  it("returns the hub path for a leaf page two levels deep", () => {
    expect(getParentPath("/es/ciudad/movilidad/")).toBe("/es/ciudad/");
  });

  it("returns the parent hub for a sub-hub page", () => {
    expect(getParentPath("/es/ciudad/turismo/")).toBe("/es/ciudad/");
  });

  it("returns the sub-hub path for a leaf page three levels deep", () => {
    expect(getParentPath("/es/ciudad/turismo/imperdibles/")).toBe("/es/ciudad/turismo/");
  });

  it("returns null on the unprefixed root", () => {
    expect(getParentPath("/")).toBeNull();
  });
});
