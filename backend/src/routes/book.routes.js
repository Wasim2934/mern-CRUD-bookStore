import express from "express"
import { addBookController } from "../controller/book.controller.js";

const router = express.Router()

// @route POST /api/addbook
router.post("/addbook", addBookController)

export default router;