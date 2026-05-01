import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const schoolInfoTable = pgTable("school_info", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  visi: text("visi").notNull(),
  misi: text("misi").notNull(),
  address: text("address").notNull(),
  heroImageUrl: text("hero_image_url"),
});

export const insertSchoolInfoSchema = createInsertSchema(schoolInfoTable).omit({ id: true });
export type InsertSchoolInfo = z.infer<typeof insertSchoolInfoSchema>;
export type SchoolInfo = typeof schoolInfoTable.$inferSelect;
