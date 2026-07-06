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
