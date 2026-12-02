import pool from "./config/postgreDb.js";

try {
    const result = await pool.query('select current_database(), NOW()');
    console.log('database connected')
    console.log(result.rows)
} catch (error) {
    console.log(error)
}