import express from "express"
import { addBookController, deleteBookController, getBooksController } from "../controller/book.controller.js";

const router = express.Router()

// @route POST /book/addbook
router.post("/addbook", addBookController)

// @route GET /book/getbooks
router.get("/getbooks", getBooksController)
 
// @route DELETE /book/deletebook
router.delete("/deletebook", deleteBookController)


export default router;