import app from "./app"

const server = Bun.serve({
  fetch: app.fetch,
  port: process.env.PORT ? Number(process.env.PORT) : 3001,
})

console.log(`API running at ${server.url}`)
