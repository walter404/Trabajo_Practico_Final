import app from "./app.js";
import mongoose from "mongoose";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";

async function startServer() {
    try {
        // Primero establecemos la conexión con MongoDB.
        await connectDatabase();

        // Iniciamos el servidor HTTP.
        const server = app.listen(env.PORT, () => {
            console.log(`Servidor OmniPOS escuchando en el puerto ${env.PORT}`);
            console.log(`Entorno: ${env.NODE_ENV}`);
        });

        let isShuttingDown = false;

        // Funcion para cerrar los recursos ordenadamente
        async function shutdown(signal) {
            if (isShuttingDown) return;

            isShuttingDown = true;

            console.log(`\nSeñal ${signal} recibida. Cerrando OmniPOS...`);

            // Dejamos de aceptar nuevas conexiones HTTP.

            server.close(async (error) => {
                if (error) {
                    console.error("Error al cerrar el servidor HTTP: ", error);
                }

                try{
                    // Cerramo la conexión con MongoDB
                    await mongoose.disconnect();

                    console.log("Conexión con MongoDB cerrada correctamente.");
                    console.log("OmniPOS finalizado correctamente.")
                } catch (dbError) {
                    console.error("Error al cerrar MongoDB: ", dbError);
                    process.exitCode = 1;
                }

                if (error) {
                    process.exitCode = 1;
                }
            });
        }

        // Capturamos las señales de cierre.
        process.on("SIGINT", ()=> shutdown("SIGINT"));
        process.on("SIGTERM", ()=> shutdown("SIGTERM"));

    } catch (error) {
        console.error("No se pudo iniciar OmniPOS:", error.message);
        process.exit(1);
    }
}

startServer();
