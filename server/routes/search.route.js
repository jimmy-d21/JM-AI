import express from "express";
import { searchPrompt } from "../controllers/search.controller.js";
import authUser from "../middleware/authUser.js";

const searchRouter = express.Router();

searchRouter.post("/", authUser, searchPrompt);

export default searchRouter;
