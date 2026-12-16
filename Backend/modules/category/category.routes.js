import { Router } from "express"

import {
    createCategory,
    retrieveCategories,
    updateCategory,
    updateCategoryStatus
} from "./category.controller.js"

import {
    createCategorySchema,
    updateCategorySchema,
    updateCategoryStatusSchema
} from "./category.validation.js"


import authenticate from "../../middleware/authenticate.middleware.js"
import authorize from "../../middleware/authorize.middleware.js"
import validate from "../../middleware/validate.middleware.js"


const categoryRoutes = Router()

categoryRoutes.post(
    "/",
    authenticate,
    authorize("admin"),
    validate(createCategorySchema),
    createCategory
)

categoryRoutes.get(
    "/",
    retrieveCategories
)

categoryRoutes.patch(
    "/:id",
    authenticate,
    authorize("admin"),
    validate(updateCategorySchema),
    updateCategory
)


categoryRoutes.patch(
    "/:id/status",
    authenticate,
    authorize("admin"),
    validate(updateCategoryStatusSchema),
    updateCategoryStatus
)
export default categoryRoutes