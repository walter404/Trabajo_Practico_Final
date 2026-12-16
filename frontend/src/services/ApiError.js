// Unico error que usa todo el front
export class ApiError extends Error {
  constructor({ status = 0, code = "ERROR_DESCONOCIDO", message, details = [] }) {
    super(message ?? "Ocurrió un error inesperado.");
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}