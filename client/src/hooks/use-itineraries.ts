import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertItinerary } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

// Fetch all itineraries for the current user
export function useItineraries() {
  return useQuery({
    queryKey: [api.itineraries.list.path],
    queryFn: async () => {
      const res = await fetch(api.itineraries.list.path, { credentials: "include" });
      if (res.status === 401) throw new Error("Unauthorized");
      if (!res.ok) throw new Error("Failed to fetch itineraries");
      return api.itineraries.list.responses[200].parse(await res.json());
    },
  });
}

// Fetch a single itinerary by ID
export function useItinerary(id: number) {
  return useQuery({
    queryKey: [api.itineraries.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.itineraries.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 401) throw new Error("Unauthorized");
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch itinerary");
      return api.itineraries.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// Create a new itinerary
export function useCreateItinerary() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  return useMutation({
    mutationFn: async (data: InsertItinerary) => {
      // Ensure validation before sending
      const validated = api.itineraries.create.input.parse(data);
      
      const res = await fetch(api.itineraries.create.path, {
        method: api.itineraries.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (res.status === 401) throw new Error("Unauthorized");
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.itineraries.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create itinerary");
      }
      
      return api.itineraries.create.responses[201].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [api.itineraries.list.path] });
      toast({
        title: "Journey Planned!",
        description: "Your itinerary has been generated successfully.",
      });
      setLocation(`/itinerary/${data.id}`);
    },
    onError: (error) => {
      toast({
        title: "Planning Failed",
        description: error.message || "Could not generate itinerary. Please try again.",
        variant: "destructive",
      });
    },
  });
}
