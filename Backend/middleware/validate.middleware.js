import AppErrors from "../shared/errors/AppErrors.js";

const validate = (schema) => {
    return (req, res, next) => {

        const result = schema.safeParse(req.body);
        console.log(result)
        if (!result.success) {
            const message = result.error.issues
                .map(issue => issue.message).join(", ")


            return next(new AppErrors(message, 400))
        }


        req.body = result.data

        next()
    }
}


export default validate