import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { errorHandler, notFoundHandler } from './src/middleware/errorHandler.js'
import router
 from './src/routes/index.js'

export const app = express()

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}))

app.use(express.json({limit: "5mb"}))

app.get("/", (_req, res) => res.json({name: "AI whiteboard api", status: "running"}))

app.use("/api", router)

app.use(notFoundHandler)
app.use(errorHandler)

const PORT = process.env.PORT || 5050
app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
})
