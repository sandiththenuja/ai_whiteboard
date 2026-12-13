let io = null

export const setio = (instance) => {
    io = instance
}

export const boardRoom = (boardId) => `wb:${boardId}`
export const emitToBoard = (boardId, event, payload, exceptSocketId) => {
    if (!io) return

    const channel = exceptSocketId
        ? io.to(boardRoom(boardId)).except(exceptSocketId)
        : io.to(boardRoom(boardId))

    channel.emit(event, payload)
}

