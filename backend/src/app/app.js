import express from "express"
import dotenv from "dotenv"
dotenv.config()
import bookRoutes from "../routes/book.routes.js"
import authRoutes from "../routes/auth.routes.js"
import cors from "cors"

const app = express()

app.use(express.json())
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
})) 

// app.get("/", (req, res) => {
//     res.send("API is running...")
// })

// Book store route
app.use("/book", bookRoutes)

// Authentication route
app.use("/auth", authRoutes)


export default app