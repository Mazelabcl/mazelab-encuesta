import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const formSubmissions = pgTable("form_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  nombre: text("nombre").notNull(),
  empresa: text("empresa").notNull(),
  celular: text("celular").notNull(),
  companyFocus: json("company_focus").$type<string[]>().notNull(),
  companySize: json("company_size").$type<string[]>().notNull(),
  clientSectors: json("client_sectors").$type<string[]>().notNull(),
  monthlyProjects: text("monthly_projects").notNull(),
  budgetRange: text("budget_range").notNull(),
  peakMonths: json("peak_months").$type<string[]>(),
  activationType: json("activation_type").$type<string[]>(),
  painPoints: json("pain_points").$type<string[]>().notNull(),
  providerPriorities: json("provider_priorities").$type<string[]>().notNull(),
  upcomingProjects: text("upcoming_projects"),
  switchReasons: json("switch_reasons").$type<string[]>(),
  communicationChannel: text("communication_channel").notNull(),
  bestTimeToContact: text("best_time_to_contact").notNull(),
  newsletter: text("newsletter").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertFormSubmissionSchema = createInsertSchema(formSubmissions).omit({
  id: true,
  createdAt: true,
});

export type InsertFormSubmission = z.infer<typeof insertFormSubmissionSchema>;
export type FormSubmission = typeof formSubmissions.$inferSelect;
