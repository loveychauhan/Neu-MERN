const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err)
    }

    let statusCode = err.statusCode || 500;
    let message = err.message;


    if (err.code === "23505") {
        statusCode = 409;
        message = "A record with this value already exists";
    }


    if (err.code === "23503") {
        statusCode = 409;
        message = "Invalid or conflicting related record";
    }

    if (err.code === "23514") {
        statusCode = 400;
        message = "Invalid data";
    }

    if (statusCode >= 500) {
        console.error(err);
        message = "Internal server error";
    }


    return res.status(statusCode).json({
        success: false,
        message
    });

}

export default errorHandler;