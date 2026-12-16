// Mismos usuarios que database/seeds/datos-iniciales.js.
// La contraseña está en texto plano SOLO porque es un mock del frontend.
export const usuariosMock = [
  {
    _id: "6650a0000000000000000001",
    nombre: "Administrador",
    email: "admin@pos.local",
    password: "Admin1234",
    rol: "admin",
    activo: true,
  },
  {
    _id: "6650a0000000000000000002",
    nombre: "Cajero de prueba",
    email: "cajero@pos.local",
    password: "Admin1234",
    rol: "cajero",
    activo: true,
  },
];