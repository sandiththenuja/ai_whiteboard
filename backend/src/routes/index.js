import express from 'express'
import userRouter from './userRoutes.js'

const router = express.Router()

router.get("/health", (_req, res) => res.json({status: "ok"}))
router.use("/users", userRouter)

export default router
