import Category from "../../category/types";

export default interface Note {
    id : number,
    text : string,
    date : string,
    categoriesID : Number[],
    categoriesName : string[],
    status : string
}


