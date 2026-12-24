import fs from 'fs'
import path from 'path'
import UPLOAD_DIR from '../config/uploads.js'
import { bucket, deleteObject, isEnabled, keyfromUrl } from '../config/storage.js'

export const deleteUploadByUrl = (src) => {
    if(typeof src !== "string") return

    if(isEnabled() && src.includes(`/${bucket}/`)){
        const key = keyfromUrl(src)
        if(key) deleteObject(key).catch(() => {})
        return
    }

    const marker = "/uploads/"
    const idx = src.indexOf(marker)
    if(idx === -1) return
    const name = path.basename(src.slice(idx + marker.length).split("?")[0])
    if(name) fs.promises.unlink(path.join(UPLOAD_DIR, name)).catch(() => {})
}

