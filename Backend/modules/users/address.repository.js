import pool from '../../config/postgreDb.js'

export const createAddress = async (
    userId,
    data, db = pool
) => {


    const query = ` INSERT INTO addresses (
    user_id,
    recipient_name,
    phone,
    address_line_1,
    address_line_2,
    city,
    state,
    postal_code,
    country,
    is_default
    ) 
    VALUES (
    $1,$2,$3,$4,$5,
    $6,$7,$8,$9,$10
    )

    RETURNING *
    `

    const result = await db.query(query, [
        userId,
        data.recipient_name,
        data.phone,
        data.address_line_1,
        data.address_line_2 ?? null,
        data.city,
        data.state,
        data.postal_code,
        data.country,
        data.is_default

    ])

    return result.rows[0]
}

export const hasDefaultAddress = async (
    userId,
    db = pool
) => {

    const query = ` SELECT EXISTS (
                SELECT 1 
                FROM addresses 
                WHERE user_id = $1 
                AND is_default = TRUE
                ) AS has_default `

    const result = await db.query(query, [userId])
    return result.rows[0].has_default
}


export const clearDefaultAddress = async (
    userId,
    db = pool
) => {

    const query = `
        UPDATE addresses
        SET is_default = FALSE,
            updated_at = NOW()
        WHERE user_id = $1
        AND is_default = TRUE
    `

    await db.query(query, [userId])
}

export const lockAddressOwner = async (
    userId,
    db
) => {

    const query = `
        SELECT id
        FROM users
        WHERE id = $1
        AND is_active = TRUE
        FOR UPDATE
    `

    const result = await db.query(query, [userId])

    return result.rows[0] || null
}


export const findAddressByUserId = async (
    userId, db = pool
) => {
    const query = `
        SELECT * FROM addresses 
        WHERE user_id = $1
        ORDER BY is_default desc, id ASC
    `

    const result = await db.query(query, [userId])

    return result.rows
}


export const findAddressById = async (
    addressId,
    userId,
    db = pool
) => {

    const query = `
        SELECT *
        FROM addresses
        WHERE id = $1
        AND user_id = $2
    `

    const result = await db.query(query, [
        addressId,
        userId
    ])

    return result.rows[0] || null
}


export const updateAddressById = async (
    addressId, userId, data, db
) => {
    const allowedFields = [
        "recipient_name",
        "phone",
        "address_line_1",
        "address_line_2",
        "city",
        "state",
        "postal_code",
        "country",
        "is_default"
    ]

    const fields = allowedFields.filter(field => data[field] !== undefined)

    if (fields.length === 0) {
        return findAddressById(addressId, userId, db)
    }



    const values = fields.map(field => data[field])


    const setClause = fields.map((field, index) =>
        `${field} = $${index + 1}`
    ).join(", ")


    const query = `
        UPDATE addresses
        SET ${setClause},
            updated_at = NOW()
        WHERE id = $${values.length + 1}
        AND user_id = $${values.length + 2}
        RETURNING *
    `

    const result = await db.query(query, [
        ...values,
        addressId,
        userId
    ])

    return result.rows[0] || null

}


export const deleteAddressById = async (
    addressId,
    userId,
    db
) => {
    const query = `

    DELETE FROM addresses
    where id = $1
    AND user_id = $2
    RETURNING * 
    `

    const result = await db.query(query, [
        addressId, userId
    ])

    return result.rows[0] || null
}

