import { z } from "zod"

export const createCategorySchema = z.strictObject({

    name: z.string()
        .trim()
        .min(2)
        .max(100),

    slug: z.string()
        .trim()
        .toLowerCase()
        .min(2)
        .max(120)
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "Invalid category slug"
        ),

    parent_id: z.string()
        .refine(
            id => {
                if (!/^[1-9]\d{0,18}$/.test(id)) {
                    return false
                }

                return BigInt(id) <= 9223372036854775807n
            },
            {
                message: "Invalid parent category ID"
            }
        )
        .nullable()
        .default(null)

})


export const getCategoriesSchema = z.strictObject({

    format: z.enum(["flat", "tree"])
        .default("flat")

})


export const categoryIdSchema = z.string()
    .refine(
        id => {
            if (!/^[1-9]\d{0,18}$/.test(id)) {
                return false
            }

            return BigInt(id) <= 9223372036854775807n
        },
        { message: "Invalid category ID" }
    )


export const updateCategorySchema = createCategorySchema
    .omit({
        parent_id: true
    })
    .partial()
    .extend({
        parent_id: categoryIdSchema
            .nullable()
            .optional()
    })
    .refine(
        data => Object.keys(data).length > 0,
        {
            message: "At least one field must be provided"
        }
    )

export const updateCategoryStatusSchema = z.strictObject({

    is_active: z.boolean()

})