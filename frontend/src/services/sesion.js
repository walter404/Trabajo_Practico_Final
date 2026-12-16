//SessionStorage
const CLAVE_TOKEN = "omnipos.token"
const CLAVE_USUARIO = "omnipos.usuario"

export function guardarSesion({ token, usuario }) {
  sessionStorage.setItem(CLAVE_TOKEN, token);
  sessionStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
}

export function obtenerToken() {
  return sessionStorage.getItem(CLAVE_TOKEN);
}

export function obtenerUsuarioGuardado() {
  try {
    const texto = sessionStorage.getItem(CLAVE_USUARIO);
    return texto ? JSON.parse(texto) : null;
  } catch {
    return null;
  }
}

export function borrarSesion() {
  sessionStorage.removeItem(CLAVE_TOKEN);
  sessionStorage.removeItem(CLAVE_USUARIO);
}