import pool from "../../config/postgreDb.js";

export const findCategoryBySlug = async (slug, db = pool) => {

    const query = ` SELECT * from categories 
                     WHERE slug = $1    
                `

    const result = await pool.query(query, [slug])

    return result.rows[0] || null
}

export const findCategoryById = async (
    categoryId,
    db = pool
) => {

    const query = `
        SELECT *
        FROM categories
        WHERE id = $1
    `

    const result = await db.query(query, [
        categoryId
    ])

    return result.rows[0] || null
}


export const createCategory = async (data, db) => {
    const query = ` 
            INSERT INTO categories (name, slug, parent_id)
            VALUES ($1,$2,$3)
            RETURNING *
        `

    const result = await db.query(query, [data.name, data.slug, data.parent_id])

    return result.rows[0]
}


export const findActiveCategories = async () => {

    const query = `
        SELECT *
        FROM categories
        WHERE is_active = TRUE
        ORDER BY name ASC, id ASC
    `

    const result = await pool.query(query)

    return result.rows
}

export const findAllCategories = async (
    db = pool
) => {

    const query = `
        SELECT id, parent_id
        FROM categories
    `

    const result = await db.query(query)
    console.log(result)
    return result.rows
}


export const updateCategoryById = async (
    categoryId,
    data,
    db
) => {

    const allowedFields = [
        "name",
        "slug",
        "parent_id"
    ]

    const fields = allowedFields.filter(
        field => data[field] !== undefined
    )

    if (fields.length === 0) {
        return findCategoryById(categoryId, db)
    }

    const values = fields.map(
        field => data[field]
    )

    const setClause = fields.map(
        (field, index) => `${field} = $${index + 1}`
    ).join(", ")

    const query = `
        UPDATE categories
        SET ${setClause},
            updated_at = NOW()
        WHERE id = $${values.length + 1}
        RETURNING *
    `

    const result = await db.query(query, [
        ...values,
        categoryId
    ])

    return result.rows[0] || null
}

export const lockCategoryHierarchy = async (db) => {

    await db.query(`
        LOCK TABLE categories
        IN SHARE ROW EXCLUSIVE MODE
    `)

}

export const updateCategoryStatusById = async (
    categoryId,
    isActive
) => {

    const query = `
        UPDATE categories
        SET is_active = $1,
            updated_at = NOW()
        WHERE id = $2
        RETURNING *
    `

    const result = await pool.query(query, [
        isActive,
        categoryId
    ])

    return result.rows[0] || null
}