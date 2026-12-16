import axios from "axios";
import { ApiError } from "./ApiError.js";
import { borrarSesion, obtenerToken } from "./sesion.js";

export const USAR_MOCKS = import.meta.env.VITE_USAR_MOCKS === "true";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/api",
  timeout: 10000,
});

// Agrega el token 
api.interceptors.request.use((config) => {
  const token = obtenerToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Convierte cualquier error en un ApiError con el formato acordado.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status ?? 0;
    const cuerpo = error.response?.data;

    // Token vencido o inválido: se cierra la sesión.
    // Se excluye el login, donde un 401 significa "credenciales incorrectas".
    const esLogin = error.config?.url?.includes("/auth/login");
    if (status === 401 && !esLogin) {
      borrarSesion();
      window.location.assign("/login");
    }

    if (cuerpo?.success === false && cuerpo.error) {
      return Promise.reject(new ApiError({ status, ...cuerpo.error }));
    }

    return Promise.reject(
      new ApiError({
        status,
        code: status === 0 ? "SIN_CONEXION" : "ERROR_DESCONOCIDO",
        message:
          status === 0
            ? "No se pudo conectar con el servidor."
            : "Ocurrió un error inesperado.",
      })
    );
  }
);

// Simula la demora de la red
export function esperar(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}