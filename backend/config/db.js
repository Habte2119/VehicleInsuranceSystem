
import dotenv from "dotenv";//Node.js package. used to read environment variables from a .env file and load them into process.env.
import path from "path";
import { fileURLToPath } from "url";//It helps you work with file and folder paths.

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../../.env"), override: true });
dotenv.config({ path: path.resolve(__dirname, "../.env"), override: true });
dotenv.config({ override: true });

import { PrismaClient } from "@prisma/client";//tool your backend uses to communicate with the database

let dbUrl = process.env.DATABASE_URL || "";
if (dbUrl) {
  try {
    const parsed = new URL(dbUrl);
    if (parsed.hostname.includes("-pooler.") && !parsed.searchParams.has("pgbouncer")) {
      parsed.searchParams.set("pgbouncer", "true");
    }
    if (parsed.hostname.includes(".neon.tech") && !parsed.searchParams.has("sslmode")) {
      parsed.searchParams.set("sslmode", "require");
    }
    if (!parsed.searchParams.has("connect_timeout")) {
      parsed.searchParams.set("connect_timeout", "30");
    }
    if (!parsed.searchParams.has("pool_timeout")) {
      parsed.searchParams.set("pool_timeout", "30");
    }
    if (!parsed.searchParams.has("connection_limit")) {
      parsed.searchParams.set("connection_limit", "10");
    }
    dbUrl = parsed.toString();
    process.env.DATABASE_URL = dbUrl;
  } catch {
    // Leave DATABASE_URL unchanged if it cannot be parsed as a URL
  }
}

const prisma = new PrismaClient({
  datasources: dbUrl ? { db: { url: dbUrl } } : undefined,
});

export { prisma };

export const testDb = async (retries = 4, delayMs = 2500) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await prisma.$connect();
      await prisma.$queryRawUnsafe("SELECT 1;");
      console.log("Database successfully connected & warmed up");
      return;
    } catch (error) {
      if (attempt < retries) {
        console.log(`Database warming up (Neon serverless wake-up)... Retrying attempt ${attempt}/${retries}...`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      } else {
        console.error("Database connection failed:", error);
      }
    }
  }
};