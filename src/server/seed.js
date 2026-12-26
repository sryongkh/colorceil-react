import { readFile } from "node:fs/promises";
import Palette from "./models/Palette.js";

export async function seedPalettes() {
  const examples = JSON.parse(
    await readFile(new URL("../data/example-palettes.json", import.meta.url), "utf8"),
  );
  // Stagger deterministic timestamps with timestamps:false so Mongoose does not
  // overwrite createdAt; example-0 stays first while user-created palettes sort above.
  await Palette.bulkWrite(
    examples
      .map((palette, i) => {
        const timestamp = new Date(Date.UTC(2025, 0, examples.length - i));
        return {
          updateOne: {
            filter: { seedKey: `example-${i}` },
            update: {
              $setOnInsert: {
                ...palette,
                seedKey: `example-${i}`,
                createdAt: timestamp,
                updatedAt: timestamp,
              },
            },
            upsert: true,
          },
        };
      })
      .reverse(),
    { timestamps: false },
  );
}
