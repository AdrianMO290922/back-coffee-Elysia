import { pgTable, bigserial, varchar, date, timestamp, text, uniqueIndex, numeric, pgEnum} from "drizzle-orm/pg-core";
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
// Enums
export const employeeRoleEnum = pgEnum("employee_role", ["empleado", "admin", "gerente"]);
export const entityStatusEnum = pgEnum("entity_status", ["activo", "inactivo"]);

// Schema
export const employees = pgTable("employees", {
    id: bigserial("id", { mode: "number" }).primaryKey(),
    person_id: bigserial("person_id", { mode: "number" }).notNull().unique().references(() => persons.id, { onDelete: "restrict", onUpdate: "cascade" }),
    role: employeeRoleEnum("role").notNull().default("empleado"),
    salary: numeric("salary", { precision: 12, scale: 2 }).notNull(),
    status: entityStatusEnum("status").notNull().default("activo"),
    hire_date: date("hire_date"),
    created_at: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
