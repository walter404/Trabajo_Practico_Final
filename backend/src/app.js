
import express from "express";
import helmet from "helmet";
import cors from "cors";
import { rateLimit } from "express-rate-limit";

import { env } from "./config/env.js";
import indexRouter from "./routes/index.routes.js";

import { notFound } from "./middlewares/not-found.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

// Ocultamos la identificación de Express.
app.disable("x-powered-by");

// Cabeceras HTTP de seguridad.
app.use(helmet());

// Configuración CORS.
app.use(
    cors({
        origin: env.CORS_ORIGIN,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// Límite de tamaño para solicitudes JSON.
app.use(express.json({ limit: "10kb" }));

// Limitación de solicitudes a la API.
app.use(
    "/api",
    rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 100,
        standardHeaders: "draft-8",
        legacyHeaders: false,
    })
);

// Registro central de rutas.
app.use("/api", indexRouter);

// Middleware para rutas inexistentes.
app.use(notFound);

// Middleware centralizado de errores.
app.use(errorHandler);

export default app;
