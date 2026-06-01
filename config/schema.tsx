import { integer, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  credits: integer().default(10),
});

export const consultationsTable = pgTable("consultations", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userEmail: varchar({ length: 255 }).notNull(),
  doctorSlug: varchar({ length: 100 }).notNull(),
  doctorName: varchar({ length: 255 }).notNull(),
  summary: text(),
  createdAt: timestamp().defaultNow().notNull(),
});
