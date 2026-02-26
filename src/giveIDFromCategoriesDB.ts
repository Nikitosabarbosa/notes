import Category from "./category/types";
import { getCategoriesFromDB } from "./category/getCategoriesFromDB";


export async function giveIDFromCategoriesDB() {
  const arrayCategoriesID = [];
  const categoriesDB: Category[] = await getCategoriesFromDB();
  for (let i = 0; i < categoriesDB.length; i++) {
    arrayCategoriesID.push(categoriesDB[i].id);
  }
  return arrayCategoriesID;
}
