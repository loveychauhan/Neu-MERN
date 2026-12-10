import "dotenv/config";
import pg from 'pg'

const { Pool } = pg

const pool = new Pool({
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000
})


pool.on("error", (err) => {
    console.error("PostgreSQL pool error:", err.message)
})


export const connectPostgres = async () => {
    const result = await pool.query("select current_database() As        database");

    console.log("PostgreSql connected",
        result.rows[0].database)
}



export default pool