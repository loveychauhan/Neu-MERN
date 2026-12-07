import { z } from 'zod'

export const updateProfileSchema = z.strictObject({
    name: z.string()
        .trim()
        .min(2, "Name must contain at least 2 character")
        .max(100)
        .optional(),

    email: z.string()
        .trim()
        .toLowerCase()
        .max(254)
        .pipe(z.email())
        .optional()
}).refine(
    data => Object.keys(data).length > 0,
    {
        message: "At least one field must be provided"
    }
)