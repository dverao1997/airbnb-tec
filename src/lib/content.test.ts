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
