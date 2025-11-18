import { text, boolean, uuid, integer, varchar, pgTable, timestamp, unique } from "drizzle-orm/pg-core";

export const Users = pgTable("Users", {
    id: uuid("id").defaultRandom().notNull().primaryKey(),
    email: text("email").notNull().unique(),
    password: text("password").notNull(),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull()
})

export const Habits = pgTable("Habits", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").references(() => Users.id, { onDelete: 'cascade' }).notNull(),
    name: varchar("name", { length: 100 }).notNull(),
    description: text("description").notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    target: integer("target").notNull().default(1),
    frequency: varchar("frequency", { length: 20 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull()
}, (table) => {
    return [
        unique("user_id_habit_name_unique").on(table.userId, table.name)
    ]
})

export const Entries = pgTable("Entries", {
    id: uuid("id").defaultRandom().primaryKey(),
    habitId: uuid("habit_id").references(() => Habits.id, { onDelete: 'cascade' }).notNull(),
    completionDate: timestamp("completion_date").defaultNow().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    note: text("note"),
})

export const Tags = pgTable("Tags", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull()
})

// junction table

export const HabitTags = pgTable("HabitTags", {
    id: uuid("id").defaultRandom().primaryKey(),
    habitId: uuid("habit_id").references(() => Habits.id, { onDelete: 'cascade' }).notNull(),
    tagId: uuid("tag_id").references(() => Tags.id, { onDelete: 'cascade' }).notNull(),
})

