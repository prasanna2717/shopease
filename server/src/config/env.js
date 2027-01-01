import "dotenv/config";

const required = ["PORT", "MONGO_URI"];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error(`❌ Missing env variables: ${missing.join(", ")}`);
  process.exit(1);
}

export const env = {
  port: Number(process.env.PORT),
  mongoUri: process.env.MONGO_URI,
  nodeEnv: process.env.NODE_ENV || "development",
};