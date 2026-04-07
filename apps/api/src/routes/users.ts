import { zValidator } from "@hono/zod-validator"
import { db, insertUserSchema, users } from "@stocky/db"
import { eq } from "drizzle-orm"
import { Hono } from "hono"

export const usersRoute = new Hono()
  .get("/", async (c) => {
    const all = await db.select().from(users)
    return c.json(all)
  })
  .get("/:id", async (c) => {
    const id = Number(c.req.param("id"))
    const user = await db.select().from(users).where(eq(users.id, id))
    if (!user.length) return c.json({ error: "Not found" }, 404)
    return c.json(user[0])
  })
  .post("/", zValidator("json", insertUserSchema), async (c) => {
    const data = c.req.valid("json")
    const [user] = await db.insert(users).values(data).returning()
    return c.json(user, 201)
  })
  .delete("/:id", async (c) => {
    const id = Number(c.req.param("id"))
    await db.delete(users).where(eq(users.id, id))
    return c.json({ success: true })
  })
