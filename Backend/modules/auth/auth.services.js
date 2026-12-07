import bcrypt from "bcrypt"

import AppErrors from "../../shared/errors/AppErrors.js"
import { createUser, findUserByEmail } from "../users/user.repository.js"
import { generateToken } from "../../shared/utils/jwt.js"


export const registerUser = async ({
    name, email, password
}) => {
    const existingUser = await findUserByEmail(email)

    if (existingUser) {
        throw new AppErrors("Email Already Registered", 400)
    }

    const passwordHash = await bcrypt.hash(password, 12)

    const user = await createUser({
        name, email, passwordHash
    })

    return user;
}


export const loginUser = async ({
    email, password
}) => {

    const user = await findUserByEmail(email)


    if (!user) {
        throw new AppErrors(
            "Invalid email or password",
            401
        )
    }


    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    )


    if (!isPasswordValid) {
        throw new AppErrors(
            "Invalid email or password",
            401
        )
    }

    if (!user.is_active) {
        throw new AppErrors(
            "Account is inactive",
            403
        )
    }

    const token = generateToken(user.id);

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    }
}