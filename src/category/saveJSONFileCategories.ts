import { writeFile } from "node:fs/promises";
import Category from "./types";

export async function saveJSONFile(data: Category[]) {
  try {
    await writeFile(
      "./src/category/data/categories.json",
      JSON.stringify(data, null, 2)
    );
  } catch (err) {
    console.error("Failed to write categories file:", err);
  }
}
