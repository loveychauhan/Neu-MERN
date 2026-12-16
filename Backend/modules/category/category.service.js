

import pool from "../../config/postgreDb.js"
import AppErrors from "../../shared/errors/AppErrors.js"
import {
    findCategoryBySlug,
    findCategoryById,
    createCategory,
    findActiveCategories,
    lockCategoryHierarchy,
    findAllCategories,
    updateCategoryById,
    updateCategoryStatusById
} from "./category.repository.js"


export const addCategory = async (data) => {

    const client = await pool.connect()

    let releaseError

    try {

        await client.query("BEGIN")

        await lockCategoryHierarchy(client)

        const existingCategory =
            await findCategoryBySlug(data.slug, client)

        if (existingCategory) {
            throw new AppError(
                "Category slug already exists",
                409
            )
        }

        if (data.parent_id !== null) {

            const parentCategory =
                await findCategoryById(
                    data.parent_id,
                    client
                )

            if (!parentCategory) {
                throw new AppError(
                    "Parent category not found",
                    404
                )
            }

            if (!parentCategory.is_active) {
                throw new AppError(
                    "Parent category is inactive",
                    400
                )
            }
        }

        const category = await createCategory(
            data,
            client
        )

        await client.query("COMMIT")

        return category

    } catch (error) {

        try {
            await client.query("ROLLBACK")
        } catch (rollbackError) {
            releaseError = rollbackError
        }

        throw error

    } finally {

        client.release(releaseError)

    }
}

const buildCategoryTree = (categories) => {

    const categoryMap = new Map()

    const roots = []

    // First loop
    for (const category of categories) {

        categoryMap.set(category.id, {
            ...category,
            children: []
        })

    }

    // Second loop
    for (const category of categoryMap.values()) {

        if (category.parent_id === null) {

            roots.push(category)

        } else {

            const parent = categoryMap.get(
                category.parent_id
            )

            if (parent) {
                parent.children.push(category)
            }

        }
    }

    return roots
}


const flattenCategoryTree = (categories) => {

    const result = []

    for (const category of categories) {

        const { children, ...data } = category

        result.push(data)

        result.push(
            ...flattenCategoryTree(children)
        )
    }

    return result
}



export const getCategories = async (format) => {

    const categories =
        await findActiveCategories()

    const tree = buildCategoryTree(categories)

    if (format === "tree") {
        return tree
    }

    return flattenCategoryTree(tree)
}


const wouldCreateCycle = (
    categoryId,
    parentId,
    categories
) => {

    const categoryMap = new Map()

    for (const category of categories) {
        categoryMap.set(category.id, category)
    }

    const visited = new Set()

    let currentId = parentId

    while (currentId !== null) {

        if (currentId === categoryId) {
            return true
        }

        if (visited.has(currentId)) {
            return true
        }

        visited.add(currentId)

        const currentCategory =
            categoryMap.get(currentId)

        if (!currentCategory) {
            throw new AppErrors(
                "Invalid category hierarchy",
                409
            )
        }

        currentId = currentCategory.parent_id
    }

    return false
}

export const updateCategory = async (
    categoryId,
    data
) => {

    const client = await pool.connect()

    let releaseError

    try {

        await client.query("BEGIN")

        await lockCategoryHierarchy(client)

        const category = await findCategoryById(
            categoryId,
            client
        )

        if (!category) {
            throw new AppErrors(
                "Category not found",
                404
            )
        }

        // Check slug uniqueness

        if (data.slug !== undefined) {

            const existing = await findCategoryBySlug(
                data.slug,
                client
            )

            if (existing && existing.id !== categoryId) {
                throw new AppErrors(
                    "Category slug already exists",
                    409
                )
            }
        }

        // Validate proposed parent

        if (
            data.parent_id !== undefined &&
            data.parent_id !== null
        ) {

            const parent = await findCategoryById(
                data.parent_id,
                client
            )

            if (!parent) {
                throw new AppErrors(
                    "Parent category not found",
                    404
                )
            }

            if (!parent.is_active) {
                throw new AppErrors(
                    "Parent category is inactive",
                    400
                )
            }

            const categories =
                await findAllCategories(client)

            if (
                wouldCreateCycle(
                    categoryId,
                    data.parent_id,
                    categories
                )
            ) {
                throw new AppErrors(
                    "Circular category relationship",
                    400
                )
            }
        }

        const updatedCategory =
            await updateCategoryById(
                categoryId,
                data,
                client
            )

        await client.query("COMMIT")

        return updatedCategory

    } catch (error) {

        try {
            await client.query("ROLLBACK")
        } catch (rollbackError) {
            releaseError = rollbackError
        }

        throw error

    } finally {

        client.release(releaseError)

    }
}

export const changeCategoryStatus = async (
    categoryId,
    isActive
) => {

    const category = await updateCategoryStatusById(
        categoryId,
        isActive
    )

    if (!category) {
        throw new AppError(
            "Category not found",
            404
        )
    }

    return category
}