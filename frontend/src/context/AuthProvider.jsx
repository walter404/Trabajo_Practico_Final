import { useCallback, useMemo, useState } from "react";
import * as authService from "../services/authService.js";
import {
  borrarSesion,
  guardarSesion,
  obtenerUsuarioGuardado,
} from "../services/sesion.js";
import { AuthContext } from "./authContext.js";

export default function AuthProvider({ children }) {
  // Si habia una sesión guardada (recarga de pagina), se recupera.
  const [usuario, setUsuario] = useState(obtenerUsuarioGuardado);

  const iniciarSesion = useCallback(async (credenciales) => {
    const { token, usuario } = await authService.login(credenciales);
    guardarSesion({ token, usuario });
    setUsuario(usuario);
    return usuario;
  }, []);

  const cerrarSesion = useCallback(() => {
    borrarSesion();
    setUsuario(null);
  }, []);

  const valor = useMemo(
    () => ({
      usuario,
      estaAutenticado: usuario !== null,
      esAdmin: usuario?.rol === "admin",
      iniciarSesion,
      cerrarSesion,
    }),
    [usuario, iniciarSesion, cerrarSesion]
  );

  return <AuthContext value={valor}>{children}</AuthContext>;
}