// Clase base para todos los errores personalizados del dominio
// Extiende Error nativo para que sea compatible con try/catch de Express

export class AppError extends Error {
  constructor(message, statusCode, errorCode) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.isOperational = true; // diferencia errores esperados de bugs reales
    Error.captureStackTrace(this, this.constructor);
  }
}
