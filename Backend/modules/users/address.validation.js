import { z } from 'zod'

export const createAddressSchema = z.strictObject({

    recipient_name: z.string().trim().min(2).max(100),

    phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Invalid mobile number"),

    address_line_1: z.string().trim().min(5).max(255),

    address_line_2: z.string().trim()
        .max(255)
        .nullable()
        .optional(),

    city: z.string().trim().min(2).max(100),

    state: z.string().trim().min(2).max(100),

    postal_code: z.string()
        .regex(/^[1-9]\d{5}$/, "Invalid PIN code"),

    country: z.literal("India").default("India"),

    is_default: z.boolean().default(false)

})



export const updateAddressSchema = createAddressSchema
    .omit({
        country: true,
        is_default: true
    })
    .partial()
    .extend({
        country: z.literal("India").optional(),
        is_default: z.literal(true).optional()
    })
    .refine(
        data => Object.keys(data).length > 0,
        {
            message: "At least one field must be provided"
        }
    )


export const addressIdSchema = z.string()
    .regex(/^[1-9]\d{0,18}$/, "Invalid address ID")
    .refine(
        id => BigInt(id) <= 9223372036854775807n,
        "Invalid address ID"
    )