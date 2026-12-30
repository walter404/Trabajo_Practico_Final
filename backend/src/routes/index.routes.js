
import { Router } from "express";

import authRouter from "./auth.routes.js";
import usuariosRouter from "./usuarios.routes.js";
import productosRouter from "./productos.routes.js";
import categoriasRouter from "./categorias.routes.js";
import inventarioRouter from "./inventario.routes.js";
import ventasRouter from "./ventas.routes.js";

const router = Router();

// Autenticación
router.use("/auth", authRouter);

// Usuarios
router.use("/usuarios", usuariosRouter);

// Productos
router.use("/productos", productosRouter);

// Categorías
router.use("/categorias", categoriasRouter);

// Inventario
router.use("/inventario", inventarioRouter);

// Ventas
router.use("/ventas", ventasRouter);

// Ruta de comprobación de la API
router.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API de OmniPOS funcionando correctamente",
    });
});

export default router;
