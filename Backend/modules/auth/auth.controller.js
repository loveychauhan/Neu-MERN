
import { loginUser, registerUser } from "./auth.services.js"

export const register = async (req, res) => {
    const user = await registerUser(req.body)

    return res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: user
    })
}


export const login = async (req, res) => {
    const data = await loginUser(req.body);

    return res.status(200).json({
        success: true,
        message: "Login successfull",
        data
    })
}


export const logout = (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Logout Successful"
    })
}