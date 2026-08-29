import { AppError } from "../errors/AppError.js";
import { HTTP_STATUS } from "../constants/index.js";

// Estructura uniforme de respuesta de error:
// {
//   "status": "error",
//   "errorCode": "USER_NOT_FOUND",
//   "message": "Usuario no encontrado",
//   "timestamp": "2026-07-01T20:00:00.000Z"
// }

export const errorHandler = (err, req, res, next) => {
  // Error personalizado del dominio (operacional)
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      errorCode: err.errorCode,
      message: err.message,
      timestamp: new Date().toISOString(),
    });
  }

  // Error de Mongoose: ID con formato inválido
  if (err.name === "CastError" && err.kind === "ObjectId") {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      status: "error",
      errorCode: "INVALID_ID",
      message: "El ID proporcionado no tiene un formato válido",
      timestamp: new Date().toISOString(),
    });
  }

  // Error de Mongoose: campo único duplicado
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "campo";
    return res.status(HTTP_STATUS.CONFLICT).json({
      status: "error",
      errorCode: "DUPLICATE_FIELD",
      message: `Ya existe un registro con ese valor en el campo: ${field}`,
      timestamp: new Date().toISOString(),
    });
  }

  // Error de Mongoose: validación de schema
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      status: "error",
      errorCode: "MONGOOSE_VALIDATION_ERROR",
      message: messages.join(", "),
      timestamp: new Date().toISOString(),
    });
  }

  // Error inesperado (bug): no exponer detalles en producción
  console.error("❌ Error inesperado:", err);
  return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    status: "error",
    errorCode: "INTERNAL_SERVER_ERROR",
    message:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Ocurrió un error interno. Intenta más tarde.",
    timestamp: new Date().toISOString(),
  });
};

// Middleware para rutas no encontradas (404 genérico)
export const notFoundHandler = (req, res, next) => {
  res.status(HTTP_STATUS.NOT_FOUND).json({
    status: "error",
    errorCode: "ROUTE_NOT_FOUND",
    message: `La ruta ${req.method} ${req.originalUrl} no existe`,
    timestamp: new Date().toISOString(),
  });
};
