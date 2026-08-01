import path from "node:path";
import { fileURLToPath } from "node:url";
import arcjet, { detectBot, shield, tokenBucket } from "@arcjet/node";
import dotenv from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export const aj = arcjet({
  characteristics: ["ip.src"],
  key: process.env.ARCJET_KEY,
  rules: [
    shield({ mode: "LIVE" }),
    detectBot({
      allow: ["CATEGORY:SEARCH_ENGINE"],
      mode: "LIVE",
    }),
    tokenBucket({
      capacity: 50,
      interval: 60,
      mode: "LIVE",
      refillRate: 20,
    }),
  ],
});
