
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";

async function startServer() {
    try {
        // Primero establecemos la conexión con MongoDB.
        await connectDatabase();

        // Solo iniciamos HTTP si la base de datos está disponible.
        app.listen(env.PORT, () => {
            console.log(`Servidor OmniPOS escuchando en el puerto ${env.PORT}`);
            console.log(`Entorno: ${env.NODE_ENV}`);
        });
    } catch (error) {
        console.error("No se pudo iniciar OmniPOS:", error.message);
        process.exit(1);
    }
}

startServer();
