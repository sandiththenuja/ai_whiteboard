import express from 'express'
import userRouter from './userRoutes.js'
import whiteboardRouter from './whiteboardRoutes.js'

const router = express.Router()

router.get("/health", (_req, res) => res.json({status: "ok"}))
router.use("/users", userRouter)
router.use("/whiteboards", whiteboardRouter)

export default router
