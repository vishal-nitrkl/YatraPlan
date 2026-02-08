import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replit_integrations/auth";
import { registerAuthRoutes } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
    baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // API Routes
  app.get(api.itineraries.list.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const items = await storage.getUserItineraries(userId);
    res.json(items);
  });

  app.get(api.itineraries.get.path, isAuthenticated, async (req, res) => {
    const userId = (req.user as any).claims.sub;
    const id = parseInt(req.params.id);
    const item = await storage.getItinerary(id);
    
    if (!item) {
      return res.status(404).json({ message: "Itinerary not found" });
    }
    
    // Simple ownership check
    if (item.userId !== userId) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    res.json(item);
  });

  app.post(api.itineraries.create.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.itineraries.create.input.parse(req.body);
      const userId = (req.user as any).claims.sub;

      // 1. Construct the prompt
      const prompt = `
        Plan a trip to ${input.destination} for ${input.travelers} people.
        Budget: ${input.budgetLevel}.
        Dates: ${new Date(input.startDate).toDateString()} to ${new Date(input.endDate).toDateString()}.
        Interests: ${input.interests || "General sightseeing"}.

        You are YatraPlan, an expert Indian travel planner.
        Create a realistic, logistics-heavy travel itinerary.
        
        CRITICAL RULES:
        1. Travel Times: India is huge. Be pessimistic about travel times. Account for traffic and train delays.
        2. Transport: Suggest specific trains (e.g., "Shatabdi Express", "Rajdhani") where possible. Mention if overnight.
        3. Realism: Warn about heat in May/June, Monsoons in July/Aug, Crowds in Oct/Nov/Dec.
        4. Budget: Provide estimates in INR.
        5. Return ONLY a JSON object with this structure:
        {
          "summary": "Trip summary string...",
          "total_budget_estimate": "₹X - ₹Y",
          "warnings": ["Warning 1", "Warning 2"],
          "days": [
            {
              "day": 1,
              "date": "YYYY-MM-DD",
              "title": "Arrival in Delhi",
              "activities": [
                { "time": "09:00", "description": "Visit...", "cost": "₹500" }
              ],
              "travel": { "type": "Train/Flight/Taxi", "details": "Train 123...", "duration": "4h" },
              "tips": "Book tickets early."
            }
          ]
        }
      `;

      // 2. Call OpenAI
      const response = await openai.chat.completions.create({
        model: "gpt-5.1", // or gpt-4o
        messages: [
            { role: "system", content: "You are a helpful travel assistant for India. Output JSON only." },
            { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" },
      });

      const planContent = response.choices[0].message.content;
      if (!planContent) throw new Error("Failed to generate plan");
      
      const plan = JSON.parse(planContent);

      // 3. Save to DB
      const itinerary = await storage.createItinerary({
        ...input,
        userId,
        plan
      });

      res.status(201).json(itinerary);

    } catch (err) {
      console.error(err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal Server Error" });
    }
  });

  return httpServer;
}
