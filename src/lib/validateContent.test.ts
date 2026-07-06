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
