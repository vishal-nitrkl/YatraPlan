import { useItinerary } from "@/hooks/use-itineraries";
import { useRoute } from "wouter";
import { Loader2, Calendar, MapPin, Wallet, Train, Info, AlertTriangle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function ItineraryView() {
  const [match, params] = useRoute("/itinerary/:id");
  const id = params?.id ? parseInt(params.id) : 0;
  const { data: itinerary, isLoading, error } = useItinerary(id);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <Loader2 className="h-12 w-12 text-primary animate-spin" />
        <p className="text-muted-foreground font-medium">Fetching your journey...</p>
      </div>
    );
  }

  if (error || !itinerary) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
        <h2 className="text-2xl font-bold text-destructive">Itinerary Not Found</h2>
        <Button asChild variant="outline">
          <Link href="/dashboard">Return to Dashboard</Link>
        </Button>
      </div>
    );
  }

  // Parse plan from JSONB
  const plan = itinerary.plan as any;
  const days = plan.days || [];
  const tips = plan.tips || [];
  const warnings = plan.warnings || [];

  return (
    <div className="min-h-screen bg-background bg-texture pb-20">
      
      {/* Header Banner */}
      <div className="bg-primary/5 border-b border-primary/10 pt-10 pb-16">
        <div className="container px-4 sm:px-8">
          <Link href="/dashboard">
            <a className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
            </a>
          </Link>
          
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge variant="secondary" className="bg-secondary/10 text-secondary hover:bg-secondary/20 px-3 py-1 text-sm">
                  {itinerary.budgetLevel} Budget
                </Badge>
                <Badge variant="outline" className="border-primary/20 text-primary px-3 py-1 text-sm">
                  {itinerary.travelers} Traveler{itinerary.travelers > 1 ? 's' : ''}
                </Badge>
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground mb-4">
                {itinerary.destination}
              </h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>{format(new Date(itinerary.startDate), "MMMM d")} — {format(new Date(itinerary.endDate), "MMMM d, yyyy")}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
               <Button variant="outline" className="rounded-full border-2" onClick={() => window.print()}>
                  Print Plan
               </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 sm:px-8 -mt-8">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Itinerary Column */}
          <div className="lg:col-span-2 space-y-8">
            {days.map((day: any, index: number) => (
              <DayCard key={index} day={day} index={index} />
            ))}
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            {/* Practical Info Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6 rounded-2xl shadow-lg border-primary/10 bg-white/80 backdrop-blur">
                <h3 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
                  <Info className="h-5 w-5 text-secondary" /> Smart Tips
                </h3>
                <ul className="space-y-3">
                  {tips.map((tip: string, i: number) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-3 items-start">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>

            {/* Warnings Card */}
            {warnings.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="p-6 rounded-2xl shadow-lg border-destructive/20 bg-destructive/5">
                  <h3 className="text-lg font-bold font-display mb-4 flex items-center gap-2 text-destructive">
                    <AlertTriangle className="h-5 w-5" /> Travel Alerts
                  </h3>
                  <ul className="space-y-3">
                    {warnings.map((warn: string, i: number) => (
                      <li key={i} className="text-sm text-foreground/80 flex gap-3 items-start">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-destructive flex-shrink-0" />
                        {warn}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function DayCard({ day, index }: { day: any, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1 }}
    >
      <div className="flex gap-4 sm:gap-6">
        {/* Date Column */}
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-lg z-10">
            {index + 1}
          </div>
          <div className="w-0.5 flex-1 bg-border my-2" />
        </div>

        {/* Content Card */}
        <Card className="flex-1 p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow border-border/60 bg-white mb-8">
          <h3 className="text-xl font-bold font-display mb-2">{day.title}</h3>
          <p className="text-muted-foreground mb-6 text-sm">{day.description}</p>

          <div className="space-y-4">
            {day.activities?.map((activity: any, i: number) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl bg-muted/30 border border-border/40 hover:bg-muted/50 transition-colors">
                <div className="mt-1">
                  {activity.type === 'transport' ? (
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                      <Train className="h-4 w-4" />
                    </div>
                  ) : (
                    <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                      <MapPin className="h-4 w-4" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-foreground">{activity.time}</span>
                    {activity.duration && <span className="text-xs text-muted-foreground">• {activity.duration}</span>}
                  </div>
                  <p className="text-sm text-foreground/80">{activity.description}</p>
                  {activity.cost && (
                    <div className="mt-2 text-xs font-medium text-emerald-600 flex items-center gap-1">
                      <Wallet className="h-3 w-3" /> Est. Cost: {activity.cost}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
