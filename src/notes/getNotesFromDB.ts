import { readFile } from "node:fs/promises";
import Note from "./types"

export async function readJSONFileNotes() {
  return await readFile("./src/notes/data/notes.json", "utf8");
}

export function parceJSONFile(dataJson: string) {
  return JSON.parse(dataJson);
}


export async function getNotesFromDB() {
  const dataJson = await readJSONFileNotes();
  if (dataJson) {
    const data: Note[] = parceJSONFile(dataJson);
    return data
  } else {
    return []
  }
}