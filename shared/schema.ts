import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const courses = pgTable("courses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  courseCode: text("course_code").notNull(),
  university: text("university").notNull(),
  instructor: text("instructor"),
  description: text("description").notNull(),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull(),
  duration: text("duration").notNull(),
  rating: integer("rating").notNull().default(0),
  featured: boolean("featured").notNull().default(false),
  videoUrl: text("video_url"),
  downloadUrl: text("download_url"),
  officialUrl: text("official_url"),
  imageUrl: text("image_url"),
  lectures: jsonb("lectures").$type<Lecture[]>().default([]),
  assignments: jsonb("assignments").$type<Assignment[]>().default([]),
  resources: jsonb("resources").$type<Resource[]>().default([]),
});

export const tools = pgTable("tools", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  category: text("category").notNull(),
  url: text("url"),
});

export const lectureSchema = z.object({
  id: z.string(),
  title: z.string(),
  duration: z.string(),
  videoUrl: z.string().optional(),
  slides: z.string().optional(),
});

export const assignmentSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  dueDate: z.string().optional(),
  files: z.array(z.string()).default([]),
});

export const resourceSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: z.string(),
  url: z.string(),
});

export type Lecture = z.infer<typeof lectureSchema>;
export type Assignment = z.infer<typeof assignmentSchema>;
export type Resource = z.infer<typeof resourceSchema>;

export const insertCourseSchema = createInsertSchema(courses).omit({
  id: true,
});

export const insertToolSchema = createInsertSchema(tools).omit({
  id: true,
});

export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type InsertTool = z.infer<typeof insertToolSchema>;
export type Course = typeof courses.$inferSelect;
export type Tool = typeof tools.$inferSelect;
