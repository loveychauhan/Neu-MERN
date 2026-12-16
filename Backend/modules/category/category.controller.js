
import AppErrors from "../../shared/errors/AppErrors.js"
import { addCategory, changeCategoryStatus, getCategories } from "./category.service.js"
import { categoryIdSchema, getCategoriesSchema } from "./category.validation.js"
import { updateCategory as updateCategoryService } from "./category.service.js"

export const createCategory = async (req, res) => {

    const category = await addCategory(req.body)

    return res.status(201).json({
        success: true,
        message: "Category created successfully",
        data: category
    })

}


export const retrieveCategories = async (req, res) => {

    const result = getCategoriesSchema.safeParse(
        req.query
    )

    if (!result.success) {
        throw new AppErrors(
            "Invalid category query parameters",
            400
        )
    }

    const categories = await getCategories(
        result.data.format
    )

    return res.status(200).json({
        success: true,
        message: "Categories retrieved successfully",
        data: categories
    })
}

export const updateCategory = async (req, res) => {

    const result = categoryIdSchema.safeParse(
        req.params.id
    )

    if (!result.success) {
        throw new AppErrors(
            "Invalid category ID",
            400
        )
    }

    const category = await updateCategoryService(
        result.data,
        req.body
    )

    return res.status(200).json({
        success: true,
        message: "Category updated successfully",
        data: category
    })
}

export const updateCategoryStatus = async (req, res) => {

    const result = categoryIdSchema.safeParse(
        req.params.id
    )

    if (!result.success) {
        throw new AppError(
            "Invalid category ID",
            400
        )
    }

    const category = await changeCategoryStatus(
        result.data,
        req.body.is_active
    )

    return res.status(200).json({
        success: true,
        message: category.is_active
            ? "Category activated successfully"
            : "Category deactivated successfully",
        data: category
    })

}