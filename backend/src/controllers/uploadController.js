import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { ApiError } from '../utils/ApiError.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import {isEnabled, putObject} from '../config/storage.js'
import UPLOAD_DIR from '../config/uploads.js'

const EXT = {"image/jpeg": "jpg", "image/png": "png", "image/gif": "gif", "image/webp": "webp", "image/svg+xml": "svg"}

export const uploadImage = asyncHandler(async(req, res) => {
    if(!req.file) throw ApiError.BadRequest("No image file provided")
    const ext = EXT[req.file.mimetype] || "jpg"
    const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`

    let url
    if(isEnabled()){
        url = await putObject(`whiteboards/${filename}`, req.file.buffer, req.file.mimetype)
    }else{
        fs.writeFileSync(path.join(UPLOAD_DIR, filename), req.file.buffer)
        const base = process.env.PUBLIC_URL || `${req.protocol}://${req.get("host")}`
        url = `${base}/uploads/${filename}`
    }

    res.status(201).json({url: url, filename: filename, size: req.file.size})
})

