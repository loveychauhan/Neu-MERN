import { updateUserProfile } from "./user.service.js"

export const getProfile = (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Profile retrieved successfully",
        data: req.user
    })
}


export const updateProfile = async (req, res) => {
    console.log(req)
    const userId = req.user.id
    const updateUser = await updateUserProfile(userId, req.body)


    return res.status(200).json({
        success: true, message: "Profile updated successfully",
        data: updateUser
    })
}
