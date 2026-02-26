import { readFile } from "node:fs/promises";
import Category from "./types";

export async function readJSONFile() {
  return await readFile("./src/category/data/categories.json", "utf8");
}

export function parseJSONFile(dataJson: string) {
  return JSON.parse(dataJson)
}

export async function getCategoriesFromDB() {
  const dataJson = await readJSONFile();
  if (dataJson) {
    const data: Category[] = parseJSONFile(dataJson);  
    return data
  } 
  return [];
}

