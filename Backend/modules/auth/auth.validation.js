import { z } from 'zod'

export const registerSchema = z.strictObject({
    name: z.string()
        .trim()
        .min(2, "Name must contain at least 2 characters")
        .max(100),


    email: z.string()
        .trim()
        .toLowerCase()
        .max(254)
        .pipe(z.email()),

    password: z.string()
        .min(8, "Password must contain at least 8 characters")
        .refine(
            value => Buffer.byteLength(value, "utf8") <= 72,
            "Password cannot exceed 72 bytes"
        )

})

export const loginSchema = z.strictObject({
    email: z.string()
        .trim()
        .toLowerCase()
        .max(254)
        .pipe(z.email()),

    password: z.string()
        .min(1, "Password is required")
        .refine(
            value => Buffer.byteLength(value, "utf8") <= 72,
            "Password cannot exceed 72 bytes"
        )


})