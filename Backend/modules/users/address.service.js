import pool from '../../config/postgreDb.js'
import AppErrors from '../../shared/errors/AppErrors.js'
import { clearDefaultAddress, createAddress, deleteAddressById, findAddressById, findAddressByUserId, hasDefaultAddress, lockAddressOwner, updateAddressById } from './address.repository.js'



const checkDuplicateAddress = async (userId, data, db = pool) => {
    console.log(userId)
    const result = await findAddressByUserId(userId, db)

    console.log(result)

    return true

}

export const addUserAddress = async (
    userId,
    data
) => {

    const operation = async (client) => {


        // const exists = await checkDuplicateAddress(
        //     userId,
        //     data,
        //     client
        // )

        // if (exists) {
        //     throw new AppErrors(
        //         "Address already exists",
        //         409
        //     )
        // }

        const hasDefault = await hasDefaultAddress(
            userId,
            client
        )

        const shouldBeDefault =
            data.is_default || !hasDefault

        if (shouldBeDefault) {
            await clearDefaultAddress(
                userId,
                client
            )

        }

        return createAddress(
            userId,
            {
                ...data,
                is_default: shouldBeDefault
            },
            client
        )
    }
    const result = await withAddressTransaction(
        userId,
        operation
    )
    return result
}

export const getUserAddresses = async (userId) => {
    return await findAddressByUserId(userId)
}


const withAddressTransaction = async (
    userId,
    operation
) => {

    const client = await pool.connect()

    let releaseError

    try {

        await client.query("BEGIN")

        const owner = await lockAddressOwner(
            userId,
            client
        )

        if (!owner) {
            throw new AppErrors(
                "User unavailable",
                401
            )
        }

        const result = await operation(client)

        await client.query("COMMIT")

        return result

    } catch (error) {

        try {
            await client.query("ROLLBACK")
        } catch (rollbackError) {
            releaseError = rollbackError
        }

        throw error

    } finally {

        client.release(releaseError)

    }
}


export const updateUserAddress = async (
    userId,
    addressId,
    data
) => {

    return withAddressTransaction(
        userId,
        async (client) => {

            const existingAddress =
                await findAddressById(
                    addressId,
                    userId,
                    client
                )

            if (!existingAddress) {
                throw new AppErrors(
                    "Address not found",
                    404
                )
            }

            if (
                data.is_default === true &&
                !existingAddress.is_default
            ) {

                await clearDefaultAddress(
                    userId,
                    client
                )

            }

            const updatedAddress =
                await updateAddressById(
                    addressId,
                    userId,
                    data,
                    client
                )

            if (!updatedAddress) {
                throw new AppErrors(
                    "Address not found",
                    404
                )
            }

            return updatedAddress

        }
    )
}


export const removeUserAddress = async (userId, addressId) => {
    return withAddressTransaction(userId, async (client) => {
        const deletedAddress = await deleteAddressById(addressId, userId, client)

        if (!deletedAddress) {
            throw new AppErrors("Address not found", 404)
        }

        if (deletedAddress.is_default) {
            const remainingAddresses = await findAddressByUserId(userId, client)

            if (remainingAddresses.length > 0) {
                const replacementAddress = remainingAddresses[0]
                await updateAddressById(replacementAddress.id, userId, { is_default: true }, client)
            }
        }
        return deletedAddress
    })
}

