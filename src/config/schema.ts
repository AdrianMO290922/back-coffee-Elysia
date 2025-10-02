import { pgTable, bigserial, varchar, date, timestamp, text, uniqueIndex } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const persons = pgTable("persons", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  first_name: varchar("first_name", { length: 100 }).notNull(),
  last_name: varchar("last_name", { length: 100 }).notNull(),
  middle_name: varchar("middle_name", { length: 100 }),
  email: varchar("email", { length: 255 }),
  pin: varchar("pin", { length: 128 }),
  birth_date: date("birth_date"),
  created_at: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

// Si quieres el índice único en email:
//persons.addIndex(uniqueIndex("persons_email_unique").on(persons.email));
