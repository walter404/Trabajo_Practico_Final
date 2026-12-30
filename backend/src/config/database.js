
import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDatabase() {
    await mongoose.connect(env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
    });

    console.log(
        `MongoDB conectado correctamente. Base de datos: ${mongoose.connection.name}`
    );
}
