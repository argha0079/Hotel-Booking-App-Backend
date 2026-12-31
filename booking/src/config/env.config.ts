import { config  } from "dotenv";

type ServerConfig = {
    PORT : Number
}

type DbConfig = {
    DATABASE_URL: string
}

function loadEnv() {
    config();
}

loadEnv();

export const serverConfig : ServerConfig = {
    PORT: Number(process.env.PORT) || 3001,
}

export const dbConfig : DbConfig = {
    DATABASE_URL: process.env.DATABASE_URL!
}