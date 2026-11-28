import express from "express"
import { login, register } from "../controller/auth.controller.js"

const router = express.Router()

// @route POST /auth/register
router.post("/register", register)

// // @route POST /auth/login
router.post("/login", login)

export default router;