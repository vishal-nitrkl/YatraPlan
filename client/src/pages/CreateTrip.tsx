import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateItinerary } from "@/hooks/use-itineraries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Loader2, Plane, CalendarDays, Wallet, Users, Palmtree } from "lucide-react";
import { motion } from "framer-motion";
import { insertItinerarySchema } from "@shared/schema";

// Form Schema extended from shared schema for UI specific handling
const formSchema = insertItinerarySchema.extend({
  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date"),
  endDate: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date"),
});

type FormValues = z.infer<typeof formSchema>;

export default function CreateTrip() {
  const { mutate, isPending } = useCreateItinerary();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      destination: "",
      travelers: 1,
      budgetLevel: "medium",
      interests: "",
    }
  });

  const onSubmit = (data: FormValues) => {
    mutate({
      ...data,
      startDate: new Date(data.startDate),
      endDate: new Date(data.endDate),
    });
  };

  return (
    <div className="min-h-screen bg-background bg-texture py-12">
      <div className="container max-w-3xl px-4 sm:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
            Craft Your Journey
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Tell us where you want to go, and our AI will build a culturally rich, practical itinerary just for you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8 shadow-xl border-border/60 bg-white/80 backdrop-blur-sm rounded-3xl">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Destination */}
              <div className="space-y-3">
                <Label className="text-base font-semibold flex items-center gap-2">
                  <Plane className="h-4 w-4 text-primary" /> Destination
                </Label>
                <Input 
                  {...form.register("destination")}
                  placeholder="e.g., Rajasthan, Kerala, Himachal Pradesh..." 
                  className="h-14 text-lg rounded-xl border-2 focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all bg-background"
                />
                {form.formState.errors.destination && (
                  <p className="text-sm text-destructive">{form.formState.errors.destination.message}</p>
                )}
              </div>

              {/* Dates */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-primary" /> Start Date
                  </Label>
                  <Input 
                    type="date"
                    {...form.register("startDate")}
                    className="h-12 rounded-xl border-2 bg-background"
                  />
                  {form.formState.errors.startDate && (
                    <p className="text-sm text-destructive">{form.formState.errors.startDate.message}</p>
                  )}
                </div>
                <div className="space-y-3">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-primary" /> End Date
                  </Label>
                  <Input 
                    type="date"
                    {...form.register("endDate")}
                    className="h-12 rounded-xl border-2 bg-background"
                  />
                  {form.formState.errors.endDate && (
                     <p className="text-sm text-destructive">{form.formState.errors.endDate.message}</p>
                  )}
                </div>
              </div>

              {/* Budget & Travelers */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <Wallet className="h-4 w-4 text-primary" /> Budget Level
                  </Label>
                  <Select 
                    onValueChange={(val) => form.setValue("budgetLevel", val)} 
                    defaultValue="medium"
                  >
                    <SelectTrigger className="h-12 rounded-xl border-2 bg-background">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Backpacking / Economy</SelectItem>
                      <SelectItem value="medium">Mid-Range / Comfort</SelectItem>
                      <SelectItem value="high">Luxury / Premium</SelectItem>
                      <SelectItem value="luxury">Ultra Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-base font-semibold flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" /> Travelers
                  </Label>
                  <Input 
                    type="number"
                    min={1}
                    {...form.register("travelers", { valueAsNumber: true })}
                    className="h-12 rounded-xl border-2 bg-background"
                  />
                </div>
              </div>

              {/* Interests */}
              <div className="space-y-3">
                <Label className="text-base font-semibold flex items-center gap-2">
                  <Palmtree className="h-4 w-4 text-primary" /> Interests & Preferences
                </Label>
                <Textarea 
                  {...form.register("interests")}
                  placeholder="e.g., Interested in history, food tours, avoiding heavy crowds. Prefer trains over flights." 
                  className="min-h-[120px] rounded-xl border-2 bg-background resize-none text-base p-4"
                />
              </div>

              <div className="pt-4">
                <Button 
                  type="submit" 
                  disabled={isPending}
                  className="w-full h-14 text-lg rounded-full font-bold bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all hover:-translate-y-1"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating Plan...
                    </>
                  ) : (
                    "Generate My Itinerary"
                  )}
                </Button>
                {isPending && (
                  <p className="text-center text-sm text-muted-foreground mt-4 animate-pulse">
                    This might take 10-20 seconds. We are calculating travel times and checking seasons...
                  </p>
                )}
              </div>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
