import pool from "../../config/postgreDb.js";

export const findUserByEmail = async (email) => {
    const query = `
        SELECT id, name, email, password_hash,
               role, is_active
        FROM users
        WHERE LOWER(email) = LOWER($1)
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0] || null;
};

export const createUser = async ({
    name,
    email,
    passwordHash
}) => {
    const query = `
        INSERT INTO users (
            name,
            email,
            password_hash
        )
        VALUES ($1, $2, $3)
        RETURNING id, name, email, role,
                  is_active, created_at
    `;

    const result = await pool.query(query, [
        name,
        email,
        passwordHash
    ]);

    return result.rows[0];
};

export const findUserById = async (id) => {
    const query = `select 
                        id,
                        name,
                        email,
                        role,
                        is_active
                        from users 
                    where id = $1`


    const result = await pool.query(query, [id])

    return result.rows[0] || null

}

export const updateUserById = async (userId, { name, email }) => {
    const query = `

    UPDATE users 
    set 
        name = COALESCE($1, name),
        email =  COALESCE($2, email),
        updated_at = NOW()
    where id = $3
        AND is_active = TRUE

    RETURNING 
        id,
        name,
        email,
        role,
        is_active,
        created_at,
        updated_at 
    `

    const result = await pool.query(query, [
        name ?? null,
        email ?? null,
        userId
    ])

    return result.rows[0] || null
}