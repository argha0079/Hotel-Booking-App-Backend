import { config } from "dotenv";

type ServerConfig = {
    PORT: number,
}

type DbConfig = {
    DB_USER : string,
    DB_PASSWORD : string,
    DB_HOST : string,
    DB_NAME: string
}

function loadEnv() {
    config();
}

loadEnv();

export const serverConfig: ServerConfig = {
    PORT: Number(process.env.PORT) || 3001,
}

export const dbConfig: DbConfig = {
    DB_USER: process.env.DB_USER || "postgres",
    DB_PASSWORD: process.env.DB_PASSWORD || "postgres",
    DB_HOST: process.env.DB_HOST || "localhost",
    DB_NAME: process.env.DB_NAME || "test_db"
}