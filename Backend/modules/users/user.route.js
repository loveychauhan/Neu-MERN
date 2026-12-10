import { Router } from "express";
import { getProfile, updateProfile } from "./user.controller.js";
import authenticate from "../../middleware/authenticate.middleware.js";
import validate from "../../middleware/validate.middleware.js";
import { updateProfileSchema } from "./user.validation.js";
import { createAddressSchema, updateAddressSchema } from "./address.validation.js";
import { addAddress, deleteAddress, getAddress, updateAddress } from "./address.controller.js";

const userRoutes = Router()

userRoutes.use(authenticate)

userRoutes.get('/me', getProfile)
userRoutes.patch('/me', validate(updateProfileSchema), updateProfile)

userRoutes.post('/addresses', validate(createAddressSchema), addAddress)
userRoutes.get('/addresses', getAddress)
userRoutes.patch(
    "/addresses/:id",
    validate(updateAddressSchema),
    updateAddress
)
userRoutes.delete(
    "/addresses/:id",
    deleteAddress
)



export default userRoutes