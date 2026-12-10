
import AppErrors from "../../shared/errors/AppErrors.js"
import { addUserAddress, getUserAddresses, removeUserAddress, updateUserAddress } from "./address.service.js"
import { addressIdSchema } from "./address.validation.js"


export const addAddress = async (req, res) => {

    const address = await addUserAddress(
        req.user.id,
        req.body
    )

    return res.status(201).json({
        success: true,
        message: "Address created successfully",
        data: address
    })

}


export const getAddress = async (req, res) => {
    const address = await getUserAddresses(req.user.id)

    return res.status(200).json({
        success: true,
        message: "Address Retrieved successfully",
        data: address
    })
}

export const updateAddress = async (req, res) => {

    const result = addressIdSchema.safeParse(
        req.params.id
    )

    if (!result.success) {
        throw new AppErrors(
            "Invalid address ID",
            400
        )
    }

    const address = await updateUserAddress(
        req.user.id,
        result.data,
        req.body
    )

    return res.status(200).json({
        success: true,
        message: "Address updated successfully",
        data: address
    })

}


export const deleteAddress = async (req, res) => {

    const result = addressIdSchema.safeParse(
        req.params.id
    )

    if (!result.success) {
        throw new AppErrors(
            "Invalid address ID",
            400
        )
    }

    await removeUserAddress(
        req.user.id,
        result.data
    )

    return res.status(200).json({
        success: true,
        message: "Address deleted successfully"
    })
}
