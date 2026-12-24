import express from 'express'
import { requireAuth } from '../middleware/auth.js'
import { requireBoardAccess, requireEditAccess } from '../middleware/whiteboardAccess.js'
import { listBoards, createBoard, getBoard, updateBoard, deleteBoard, addMember, removeMember } from '../controllers/whiteboardController.js'
import { createElement, updateElement, deleteElement, bulkCreate } from '../controllers/elementController.js'
import { uploadImageMiddleware } from '../middleware/upload.js'
import { uploadImage } from '../controllers/uploadController.js'

const whiteboardRouter = express.Router()

whiteboardRouter.use(requireAuth)

whiteboardRouter.get("/", listBoards)
whiteboardRouter.post("/", createBoard)

whiteboardRouter.get("/:boardId", requireBoardAccess, getBoard)
whiteboardRouter.patch("/:boardId", requireBoardAccess, requireEditAccess, updateBoard)
whiteboardRouter.delete("/:boardId", requireBoardAccess, deleteBoard)

whiteboardRouter.post("/:boardId/members", requireBoardAccess, addMember)
whiteboardRouter.delete("/:boardId/members/:userId", requireBoardAccess, removeMember)

whiteboardRouter.post("/:boardId/uploads", requireBoardAccess, requireEditAccess, uploadImageMiddleware, uploadImage)

whiteboardRouter.post("/:boardId/elements", requireBoardAccess, requireEditAccess, createElement)
whiteboardRouter.post("/:boardId/elements/bulk", requireBoardAccess, requireEditAccess, bulkCreate)
whiteboardRouter.patch("/:boardId/elements/:elementId", requireBoardAccess, requireEditAccess, updateElement)
whiteboardRouter.delete("/:boardId/elements/:elementId", requireBoardAccess, requireEditAccess, deleteElement)

export default whiteboardRouter

