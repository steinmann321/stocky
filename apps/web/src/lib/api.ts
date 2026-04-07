import type { AppType } from "@stocky/api"
import { hc } from "hono/client"

// Hono RPC client — fully typed from AppType, no codegen
// All API calls are type-safe end-to-end
const API_URL = process.env.API_URL ?? "http://localhost:3001"

export const api = hc<AppType>(API_URL)
