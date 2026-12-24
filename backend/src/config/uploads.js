import fs from 'fs'
import path from 'path'

const UPLOAD_DIR = path.join(__dirname, "..", "..", "uploads")
fs.mkdirSync(UPLOAD_DIR, {recursive: true})

export default UPLOAD_DIR

