// Dev server — run with: bun --hot src/server.ts
// bunfig.toml wires up the Tailwind plugin automatically
import homepage from "../index.html"

const server = Bun.serve({
  development: true,
  routes: {
    // Serve the React SPA for all routes (client-side routing)
    "/*": homepage,
  },
})

console.log(`Web dev server running at ${server.url}`)
