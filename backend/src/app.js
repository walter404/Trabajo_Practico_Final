import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

// Importar middleware
import { notFound } from "./middlewares/not-found.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";

//importar cors
import cors from "cors";
import {env} from "./config/env.js"

const app = express();

// Ocultamos la identificación de Express.
app.disable("x-powered-by");

// Cabeceras HTTP de seguridad.
app.use(helmet());

// configuración CORS
app.use(
    cors({
        origin: env.CORS_ORIGIN,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Permitimos recibir JSON con un límite de tamaño.
app.use(express.json({ limit: "10kb" }));

// Limitamos solicitudes a la API.
app.use(
    "/api",
    rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 100,
        standardHeaders: "draft-8",
        legacyHeaders: false,
    })
);

// Endpoint inicial para comprobar el estado de la API.
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API de OmniPOS funcionando correctamente",
    });
});

// Rutas de los modúlos (se incorporarán posteriormente)

// Capturamos las solicitudes a rutas inexistentes.
app.use(notFound);

// Centralizamos el manejo de errores 
app.use(errorHandler);

export default app;
