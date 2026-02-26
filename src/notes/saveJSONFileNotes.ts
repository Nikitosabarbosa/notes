import { writeFile } from "node:fs/promises";
import Note from "./types";

export async function saveJSONFileNotes(data: Note[]) {
  try {
    await writeFile(
      "./src/notes/data/notes.json",
      JSON.stringify(data, null, 2)
    );
  } catch (err) {
    return;
  }
}
