
import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

const app = express();

// Ocultamos la identificación de Express.
app.disable("x-powered-by");

// Cabeceras HTTP de seguridad.
app.use(helmet());

// Permitimos recibir JSON con un límite de tamaño.
app.use(express.json({ limit: "10kb" }));

// Limitamos solicitudes para reducir abusos.
app.use(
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

export default app;
