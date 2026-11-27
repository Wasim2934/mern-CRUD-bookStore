import express from "express"
import dotenv from "dotenv"
dotenv.config()
import bookRoutes from "../routes/book.routes.js"

const app = express()

app.use(express.json())
app.use("/api", bookRoutes)

// app.get("/", (req, res) => {
//     res.send("API is running...")
// })

export default app