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
