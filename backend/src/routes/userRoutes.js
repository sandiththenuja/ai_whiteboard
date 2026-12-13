import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import { searchUsers } from '../controllers/userController.js'

const userRouter = express.Router()

userRouter.get("/search", requireAuth, searchUsers)


export default userRouter


