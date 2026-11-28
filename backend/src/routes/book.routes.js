import express from "express"
import { addBookController, deleteBookController, getBooksController, updateBookController } from "../controller/book.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router()

// @route POST /book/addbook
router.post("/addbook", authMiddleware, addBookController)

// @route GET /book/getbooks
router.get("/getbooks", authMiddleware, getBooksController)
 
// @route DELETE /book/deletebook
router.delete("/deletebook", authMiddleware, deleteBookController)

// @route PUT /book/updatebook
router.put("/updatebook", authMiddleware, updateBookController)


export default router;