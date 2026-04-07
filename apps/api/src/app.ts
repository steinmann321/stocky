import { Hono } from "hono"
import { cors } from "hono/cors"
import { usersRoute } from "./routes/users"

const app = new Hono()
  .use(cors())
  .route("/users", usersRoute)

// AppType is exported so the web app can use the Hono RPC client
// with full end-to-end type safety — no codegen needed
export type AppType = typeof app

export default app
