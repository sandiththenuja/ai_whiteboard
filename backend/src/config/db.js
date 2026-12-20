import pg from 'pg'

const {Pool} = pg

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {rejectUnauthorized: false},
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
})

pool.on("error", (err) => {
    console.error("Postgres pool error:", err)
})

export const query = (text, params) => pool.query(text, params)

export const withTransaction = async(callback) => {
    const client = await pool.connect()
    try {
        await client.query("BEGIN")
        const result = await callback(client)
        await client.query("COMMIT")
        return result
    } catch (error) {
        await client.query("ROLLBACK")
        throw error
    }finally{
        client.release()
    }
}

