import {Server} from "socket.io"
import { resolveUserFromToken } from "../utils/resolveUser"
import { query } from "../config/db"
import { setio, boardRoom } from "../realtime"

export const userCanAccessBoard = async(userId, boardId) => {
    const {rows} = await query(
        `SELECT 1 FROM whiteboards b
        LEFT JOIN whiteboard_members m ON m.whiteboard_id = b.id AND m.user_id = $2
        WHERE b.id = $1 AND (b.owner_id = $2 OR m.user_id = $2)`,
        [boardId, userId]
    )
    return rows.length > 0
}

const initSocket = (httpServer) => {
    const io = new Server(httpServer, {
        cors: {
            origin: process.env.CLIENT_URL || "http://localhost:5173",
            methods: ["GET", "POST"],
            credentials: true
        }
    })

    io.use(async(socket, next) => {
        try {
            const token = socket.handshake.auth?.token
            if(!token) return next(new Error("Authentication required"))
            
            const user = await resolveUserFromToken(token)
            socket.user = user
            socket.data.user = user
            next()
        } catch (error) {
            next(new Error("Invalid token:", error))
        }
    })

    io.on("connection", (socket) => {
        const {user} = socket

        socket.on("wb:json", async(boardId, ack) => {
            try {
                if(!(await userCanAccessBoard(user.id, boardId))){
                    if(ack) ack({ok: false, error: "No access to whiteboard"})
                    return
                }
                const room = boardRoom(boardId)
                socket.join(room)
                socket.data.boardId = boardId
            } catch (error) {
                res.send()
            }
        })
    })
}

