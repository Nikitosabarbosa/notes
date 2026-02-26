import { getCategoriesFromDB } from "./category/getCategoriesFromDB";
import Category from "./category/types";



export async function giveNameFromGategoriesDB() {
    const arrayCategoriesName = [];
    const categoriesDB: Category[] = await getCategoriesFromDB();
    for(let i = 0; i < categoriesDB.length; i++ ) {
        arrayCategoriesName.push(categoriesDB[i].name)
    }
    return arrayCategoriesName;
}