import express from "express"
import { addBookController, getBooksController } from "../controller/book.controller.js";

const router = express.Router()

// @route POST /api/addbook
router.post("/addbook", addBookController)
router.get("/getbooks", getBooksController)


export default router;