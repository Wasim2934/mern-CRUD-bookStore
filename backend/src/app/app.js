import express from "express"
import dotenv from "dotenv"
dotenv.config()
import bookRoutes from "../routes/book.routes.js"
import cors from "cors"

const app = express()

app.use(express.json())
app.use(cors()) 

// app.get("/", (req, res) => {
//     res.send("API is running...")
// })


app.use("/book", bookRoutes)

export default app