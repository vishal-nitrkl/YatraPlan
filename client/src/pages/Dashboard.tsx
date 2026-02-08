import { useItineraries } from "@/hooks/use-itineraries";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Plus, Calendar, MapPin, Users, ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: itineraries, isLoading, error } = useItineraries();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 text-primary animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
        <h2 className="text-2xl font-bold text-destructive">Failed to load trips</h2>
        <p className="text-muted-foreground">Please try logging in again.</p>
        <Button asChild>
           <Link href="/api/login">Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background bg-texture pb-20">
      <div className="container px-4 sm:px-8 py-12">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground">My Journeys</h1>
            <p className="text-muted-foreground mt-2">Manage your upcoming adventures across India.</p>
          </div>
          <Link href="/create-trip">
            <Button size="lg" className="rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
              <Plus className="mr-2 h-5 w-5" /> Plan New Trip
            </Button>
          </Link>
        </div>

        {itineraries?.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {itineraries?.map((itinerary, index) => (
              <ItineraryCard key={itinerary.id} itinerary={itinerary} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ItineraryCard({ itinerary, index }: { itinerary: any, index: number }) {
  // Determine gradient based on index for variety
  const gradients = [
    "from-orange-500/20 to-rose-500/20",
    "from-blue-500/20 to-cyan-500/20",
    "from-emerald-500/20 to-teal-500/20",
  ];
  const bgGradient = gradients[index % gradients.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-white rounded-3xl border border-border/60 overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all duration-300"
    >
      <div className={`absolute top-0 inset-x-0 h-32 bg-gradient-to-br ${bgGradient} opacity-50`} />
      
      <div className="relative p-6 pt-12">
        <div className="mb-4">
           <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/80 backdrop-blur border border-black/5 shadow-sm text-foreground">
             {itinerary.budgetLevel.charAt(0).toUpperCase() + itinerary.budgetLevel.slice(1)} Budget
           </span>
        </div>
        
        <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-primary transition-colors">
          {itinerary.destination}
        </h3>

        <div className="space-y-3 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>
              {format(new Date(itinerary.startDate), "MMM d")} - {format(new Date(itinerary.endDate), "MMM d, yyyy")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>{itinerary.travelers} Traveler{itinerary.travelers > 1 ? 's' : ''}</span>
          </div>
        </div>

        <Link href={`/itinerary/${itinerary.id}`}>
          <Button className="w-full rounded-xl bg-white text-foreground border-2 border-border hover:bg-secondary/5 hover:border-secondary hover:text-secondary transition-all font-semibold">
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

function EmptyState() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-border rounded-3xl bg-white/50"
    >
      <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
        <MapPin className="h-10 w-10 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-bold font-display mb-2">No trips planned yet</h3>
      <p className="text-muted-foreground max-w-md mb-8">
        Your next Indian adventure is waiting. Start planning to get a personalized itinerary.
      </p>
      <Link href="/create-trip">
        <Button size="lg" className="rounded-full bg-secondary hover:bg-secondary/90 text-white shadow-lg shadow-secondary/25">
          Plan Your First Trip
        </Button>
      </Link>
    </motion.div>
  );
}
