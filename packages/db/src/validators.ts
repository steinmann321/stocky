import { createInsertSchema, createSelectSchema } from "drizzle-zod"
import { users } from "./schema"

// Schemas — used for validation on both api and web
export const selectUserSchema = createSelectSchema(users)
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
})

// Types — inferred from Drizzle schema, single source of truth
export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
