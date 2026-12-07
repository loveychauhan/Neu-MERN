import AppError from "../shared/errors/AppErrors.js";

const notFound = (req, res, next) => {
    next(
        new AppError(
            `Route ${req.method} ${req.originalUrl} not found`,
            404
        )
    );
};

export default notFound;