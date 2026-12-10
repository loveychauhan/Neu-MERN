
import AppErrors from "../shared/errors/AppErrors.js";
import { verifyToken } from "../shared/utils/jwt.js";
import { findUserById } from "../modules/users/user.repository.js";



const authenticate = async (req, res, next) => {

    const authHeader = req.headers.authorization;
    
    if (!authHeader?.startsWith("Bearer")) {
        throw new AppErrors(
            "Authentication required",
            401
        )
    }

    const token = authHeader.split(" ")[1]


    let decoded;

    try {
        decoded = verifyToken(token)

    } catch (error) {
        if (error.name === "TokenExpiredError") {
            throw new AppErrors(
                "Token has expired",
                401

            )
        }
        throw new AppErrors(
            "Invalid authentication token",
            401
        );
    }


    const user = await findUserById(decoded.sub)

    if (!user || !user.is_active) {
        throw new AppErrors(
            "User account is unavailable",
            401
        );
    }

    req.user = user

    next()
}

export default authenticate;