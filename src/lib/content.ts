import type { ContentModule, SubModule } from "../data/types";

export function requireSubmodule(mod: ContentModule, id: string): SubModule {
  const found = mod.submodules.find((sub) => sub.id === id);
  if (!found) {
    throw new Error(`Submodule "${id}" not found in module "${mod.id}"`);
  }
  return found;
}
