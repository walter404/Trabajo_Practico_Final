
import "dotenv/config";
import { z } from "zod";

// Definimos las variables que necesita el backend.
const envSchema = z.object({
    NODE_ENV: z
        .enum(["development", "test", "production"])
        .default("development"),

    PORT: z.coerce
        .number()
        .int()
        .positive()
        .default(3000),

    MONGODB_URI: z
        .string()
        .trim()
        .min(1, "La variable MONGODB_URI es obligatoria"),

    CORS_ORIGIN: z
    .string()
    .trim()
    .refine(
        (value) => URL.canParse(value),
        "CORS_ORIGIN debe ser una URL válida"
    )
    .default("http://localhost:5173"),
});

// Validamos las variables de entorno.
const result = envSchema.safeParse(process.env);

// Si existe algún error, detenemos el inicio del backend.
if (!result.success) {
    console.error("Error en la configuración del entorno:");

    for (const issue of result.error.issues) {
        console.error(`- ${issue.path.join(".")}: ${issue.message}`);
    }

    process.exit(1);
}

// Exportamos la configuración validada.
export const env = result.data;
