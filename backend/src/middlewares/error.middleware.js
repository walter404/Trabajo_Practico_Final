
export function errorHandler(err, req, res, next) {
    console.error("Error en la API:", err);

    const statusCode =
        Number.isInteger(err.statusCode) &&
            err.statusCode >= 400 &&
            err.statusCode <= 599
            ? err.statusCode
            : 500;

    res.status(statusCode).json({
        success: false,
        message:
            statusCode === 500
                ? "Error interno del servidor"
                : err.message,
    });
}
