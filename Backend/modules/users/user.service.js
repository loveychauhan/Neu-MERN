import AppErrors from "../../shared/errors/AppErrors.js"
import { findUserByEmail, updateUserById } from "./user.repository.js"

export const updateUserProfile = async (userId, data) => {


    if (data.email !== undefined) {

        const existingUser = await findUserByEmail(data.email)

        if (existingUser && existingUser.id !== userId) {
            throw new AppErrors(
                "Email Already Registerd", 409
            )

        }
    }
    
    const updatedUser = await updateUserById(userId, data)

    if (!updatedUser) {
        throw new AppErrors(
            "User not found or inactive",
            404
        )
    }


    return updatedUser
}