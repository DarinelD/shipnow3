import dotenv from "dotenv";
dotenv.config();

// Variables críticas que deben existir para que la app arranque
const REQUIRED_VARS = ["MONGODB_URI", "PORT", "NODE_ENV"];

const missingVars = REQUIRED_VARS.filter((key) => !process.env[key]);

if (missingVars.length > 0) {
  console.error(
    `❌ Error de configuración: faltan las siguientes variables de entorno:\n  → ${missingVars.join("\n  → ")}\n` +
    `Revisá tu archivo .env (copialo desde .env.example).`
  );
  process.exit(1); // La app NO arranca si faltan variables críticas
}

// Único lugar de la app que lee process.env
export const config = {
  port: parseInt(process.env.PORT),
  mongodbUri: process.env.MONGODB_URI,
  nodeEnv: process.env.NODE_ENV,
  isDevelopment: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",
};
