  import express from "express";
  import Category from "./category/types";
  import { getCategoriesFromDB } from "./category/getCategoriesFromDB";
  import { getNotesFromDB } from "./notes/getNotesFromDB";
  import { saveJSONFile } from "./category/saveJSONFileCategories";
  import { saveJSONFileNotes } from "./notes/saveJSONFileNotes";
  import Note from "./notes/types";
  import { giveIDFromCategoriesDB } from "./giveIDFromCategoriesDB";
  import getDate from "./getDate";
  import { giveNameFromGategoriesDB } from "./giveNameFromGategoriesDB";

  export const app = express();

  app.use(express.json());

  app.get("/api/v1/categories", async (req, res) => {
    res.send(await getCategoriesFromDB());
  });

  app.get("/api/v1/categories/:id", async (req, res) => {
    const data = await getCategoriesFromDB();
    const id = Number(req.params.id);
    let category: Category | undefined;
    for (let i = 0; i < data.length; i++) {
      if (data[i].id === id) {
        category = data[i];
      }
    }

    if (!category) {
      res.status(404);
      res.send({
        error: "CATEGORY_NOT_FOUND",
        message: `category with id = ${id} not found`,
      });
    }
    res.send(category);
  });

  app.post("/api/v1/categories", async (req, res) => {
    const data = await getCategoriesFromDB();

    if (!req.body.name || !req.body.color) {
      res.status(400);
      res.send({
        error: "MISSING_A_NAME_OR_COLOR_FIELD",
        message: "the Name or Color field is missing",
      });
      return;
    }

    if (
      (req.body.name == "" && req.body.name.length > 100) ||
      !(req.body.color.length === 7 && req.body.color.startsWith("#"))
    ) {
      res.status(422);
      res.send({
        error: "THE_FORMAT_OF_THE_FIELDS_TO_BE_FILLED_OUT_IS_NOT_SUITABLE",
        message: "the name or color field does not match the type",
      });
      return;
    }

    const sameName = data.some((category) => category.name === req.body.name);

    if (sameName) {
      res.status(409);
      res.send({
        error: "THERE_IS_ALREADY_A_SIMILAR_CATEGORY_WITH_NAME",
        message: "A category with this name already exists.",
      });
      return;
    }

    if (data.length === 0) {
      req.body.id = 1;
      data.push(req.body);
      await saveJSONFile(data);
    }

    const arrayID = [];
    for (let i = 0; i < data.length; i++) {
      arrayID.push(data[i].id);
    }

    const maxID = Math.max(...arrayID);

    req.body.id = maxID + 1;

    data.push(req.body);

    await saveJSONFile(data);
  });

  app.delete("/api/v1/categories/:id", async (req, res) => {
    let data = await getCategoriesFromDB();
    const id = Number(req.params.id);
    data = data.filter((category) => category.id !== id);
    await saveJSONFile(data);
    res.status(204);
    res.send();
  });

  app.get("/api/v1/notes/", async (req, res) => {
    const data = await getNotesFromDB();
    res.send(data);
  });

  app.get("/api/v1/notes/:id", async (req, res) => {
    const data = await getNotesFromDB();
    const id = Number(req.params.id);
    let note: Note | undefined;
    for (let i = 0; i < data.length; i++) {
      if (data[i].id === id) {
        note = data[i];
      }
    }

    if (!note) {
      res.status(404);
      res.send({
        error: "NOTES_NOT_FOUND",
        message: `notes with id = ${id} not found`,
      });
    }
    res.send(note);
  });

  app.delete("/api/v1/notes/:id", async (req, res) => {
    let data = await getNotesFromDB();
    const id = Number(req.params.id);
    data = data.filter((note) => note.id !== id);
    await saveJSONFileNotes(data);
    res.status(204);
    res.send();
  });

  app.post("/api/v1/notes/", async (req, res) => {
    const data = await getNotesFromDB();
    const arrayCategoriesID = await giveIDFromCategoriesDB();
    const arrayCategoriesName = await giveNameFromGategoriesDB();

    if (
      !req.body.text ||
      !req.body.status ||
      (!req.body.id as unknown as number)
    ) {
      res.status(400);
      res.send({
        error: "ONE_OF_THE_REQUIRED_FIELDS_IS_MISSING_OR_THERE_IS_AN_EXTRA_FIELD",
        message: "IT'S_WORTH_CHECKING_THE_FIELDS_YOU_ARE_FILLING_OUT",
      });
      return;
    }

    if (req.body.name === "") {
      res.status(422);
      res.send({
        error: "FIELDS_WHICH_YOU_ARE_FILLING_OUT_IN_THE_WRONG_FORMAT",
        message: "YOU_SHOULD_CHECK_THAT_THE_FIELDS_ARE_FILLED_IN_CORRECTLY",
      });
      return;
    }

    const sameName = data.some((note) => note.text === req.body.text);

    if (sameName) {
      res.status(409);
      res.send({
        error: "A_NOT_ WITH_THE_SAME_TEXT_ALREADY_EXISTS",
        message:
          "YOU_SHOULD_DELETE_AN_EXISTING_NOTE_WITH_THE_SAME_FIELD_OR_ABORT_CREATION_OF_A_NEW_NOTE",
      });
      return;
    }

    const receivedIDs = req.body.categoriesID;

    if (!Array.isArray(receivedIDs)) {
      res.status(422).send({
        error: "INVALID_INPUT",
        message: "categoriesID must be an array",
      });
      return;
    }

    const invalidIDs = receivedIDs.filter(
      (id) => !arrayCategoriesID.includes(id),
    );

    if (invalidIDs.length > 0) {
      res.status(422).send({
        error: "INCORRECT_ID_SPECIFIED",
        message: "SELECT_ONLY_AVAILABLE_IDs",
        invalidIDs,
      });
      return;
    }

    req.body.categories = receivedIDs.map((id) => {
      const index = arrayCategoriesID.indexOf(id);
      return arrayCategoriesName[index];
    });

    const seconds = getDate();
    req.body.date = seconds;
    data.push(req.body);
    res.send(data);
    saveJSONFileNotes(data);
  });

  export default app;
