import { itineraries, type InsertItinerary, type Itinerary } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Itineraries
  getItinerary(id: number): Promise<Itinerary | undefined>;
  getUserItineraries(userId: string): Promise<Itinerary[]>;
  createItinerary(itinerary: InsertItinerary & { plan: any; userId: string }): Promise<Itinerary>;
}

export class DatabaseStorage implements IStorage {
  // Itineraries
  async getItinerary(id: number): Promise<Itinerary | undefined> {
    const [itinerary] = await db.select().from(itineraries).where(eq(itineraries.id, id));
    return itinerary;
  }

  async getUserItineraries(userId: string): Promise<Itinerary[]> {
    return db
      .select()
      .from(itineraries)
      .where(eq(itineraries.userId, userId))
      .orderBy(desc(itineraries.createdAt));
  }

  async createItinerary(insertItinerary: InsertItinerary & { plan: any; userId: string }): Promise<Itinerary> {
    const [itinerary] = await db
      .insert(itineraries)
      .values(insertItinerary)
      .returning();
    return itinerary;
  }
}

export const storage = new DatabaseStorage();
