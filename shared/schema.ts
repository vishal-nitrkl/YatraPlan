export * from "./models/auth";
export * from "./models/chat";

import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const itineraries = pgTable("itineraries", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(), // Linked to Replit Auth user ID
  destination: text("destination").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  budgetLevel: text("budget_level").notNull(), // 'low', 'medium', 'high', 'luxury'
  travelers: integer("travelers").notNull().default(1),
  interests: text("interests"), 
  plan: jsonb("plan").notNull(), // The AI generated plan structure
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertItinerarySchema = createInsertSchema(itineraries).omit({
  id: true,
  userId: true,
  createdAt: true,
  plan: true 
}).extend({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  travelers: z.coerce.number().min(1),
});

export type Itinerary = typeof itineraries.$inferSelect;
export type InsertItinerary = z.infer<typeof insertItinerarySchema>;
