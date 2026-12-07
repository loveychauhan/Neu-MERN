import { Router } from "express";
import { getProfile, updateProfile } from "./user.controller.js";
import authenticate from "../../middleware/authenticate.middleware.js";
import validate from "../../middleware/validate.middleware.js";
import { updateProfileSchema } from "./user.validation.js";

const userRoutes = Router()

userRoutes.use(authenticate)
userRoutes.get('/me', getProfile)
userRoutes.patch('/me', validate(updateProfileSchema), updateProfile)


export default userRoutes