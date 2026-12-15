import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import { requireBoardAccess, requireEditAccess } from '../middleware/whiteboardAccess.js'
import { listBoards, createBoard, getBoard, updateBoard, deleteBoard, addMember, removeMember } from '../controllers/whiteboardController.js'

const whiteboardRouter = express.Router()

whiteboardRouter.use(requireAuth)

whiteboardRouter.get("/", listBoards)
whiteboardRouter.post("/", createBoard)

whiteboardRouter.get("/:boardId", requireBoardAccess, getBoard)
whiteboardRouter.patch("/:boardId", requireBoardAccess, requireEditAccess, updateBoard)
whiteboardRouter.delete("/:boardId", requireBoardAccess, deleteBoard)

whiteboardRouter.post("/:boardId/members", requireBoardAccess, addMember)
whiteboardRouter.delete("/:boardId/members/:userId", requireBoardAccess, removeMember)

export default whiteboardRouter

