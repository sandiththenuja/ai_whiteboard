import {query} from '../config/db.js'
import neonAuth from '../config/neonAuth.js'
import ApiError from './ApiError.js'

export const reolveUserFromToken = async(token) => {
    let claims

    try {
        claims = await neonAuth.verify(token)
    } catch (error) {
        throw ApiError.unauthorized("Invalid or expired token")
    }
    const email = String(claims.email || "").trim().toLowerCase()
    const name = String(claims.name || claims.email || "User").trim()
    if (!email) throw ApiError.unauthorized("Neon auth session has no email")

    const {rows} = await query(
        `INSERT INTO users (name, email)
        VALUES ($1, $2)
        ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name
        RETURNING id, email, name`,
        [name, email]
    )
    return {id: rows[0].id, email: rows[0].email, name: rows[0].name}
}
