import AppErrors from "../shared/errors/AppErrors.js"

const authorize = (...allowedRoles) => {

    return (req, res, next) => {

        if (!req.user) {
            throw new AppErrors(
                "Authentication required",
                401
            )
        }

        if (!allowedRoles.includes(req.user.role)) {
            throw new AppErrors(
                "Access Denied",
                403
            )
        }

        next()
    }

}

export default authorize;
