import { api, esperar, USAR_MOCKS } from "./api.js";
import { ApiError } from "./ApiError.js";
import { usuariosMock } from "./mocks/usuarios.mock.js";

// POST /api/auth/login
// Respuesta: { success: true, data: { token, usuario: { _id, nombre, email, rol } } }
export async function login({ email, password }) {
  if (USAR_MOCKS) return loginMock({ email, password });

  const { data } = await api.post("/auth/login", { email, password });
  return data.data;
}

async function loginMock({ email, password }) {
  await esperar();

  const usuario = usuariosMock.find(
    (u) => u.email === email.trim().toLowerCase() && u.activo
  );

  if (!usuario || usuario.password !== password) {
    throw new ApiError({
      status: 401,
      code: "CREDENCIALES_INVALIDAS",
      message: "Email o contraseña incorrectos.",
    });
  }

  const { password: _omitida, ...usuarioSinPassword } = usuario;
  return { token: `mock-token-${usuario._id}`, usuario: usuarioSinPassword };
}