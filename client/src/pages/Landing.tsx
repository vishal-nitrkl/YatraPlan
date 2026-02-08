import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Train, Sun, Wallet, Clock, MapPin } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background bg-texture">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-32 lg:pt-32">
        <div className="container px-4 sm:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                Smart Travel Planning for India
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-display text-foreground leading-tight mb-6">
                Discover the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-teal-600 to-secondary">
                  Real India
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Forget generic itineraries. Plan trips that account for Indian realities—train schedules, crowd seasons, and your actual budget.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/create-trip">
                  <Button size="lg" className="rounded-full text-lg h-14 px-8 bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300">
                    Start Planning Free <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                   <Button variant="outline" size="lg" className="rounded-full text-lg h-14 px-8 border-2 hover:bg-muted/50">
                    View My Trips
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5"
            >
              {/* Using Unsplash image: Scenic Taj Mahal or Rajasthan landscape */}
              {/* Source: https://unsplash.com/photos/taj-mahal-india-I19O04_k4a4 */}
              <img 
                src="https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=2071&auto=format&fit=crop" 
                alt="Taj Mahal at Sunrise" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20">
                <div className="flex items-center gap-4 mb-3">
                  <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                    <Train className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">Vande Bharat Express</h3>
                    <p className="text-sm text-muted-foreground">Delhi to Varanasi • 8h 00m</p>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div className="bg-secondary h-full w-2/3 rounded-full" />
                </div>
                <div className="flex justify-between mt-2 text-xs font-medium text-muted-foreground">
                  <span>Departure: 06:00 AM</span>
                  <span className="text-green-600">On Time</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white border-t border-border/40">
        <div className="container px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold font-display mb-4">Why YatraPlan?</h2>
            <p className="text-lg text-muted-foreground">
              Traveling in India is unique. Your planning tool should be too.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Realistic Travel Times",
                desc: "We account for buffer times, train delays, and city traffic so you don't miss a beat.",
                color: "text-blue-600",
                bg: "bg-blue-50"
              },
              {
                icon: Sun,
                title: "Season & Crowd Aware",
                desc: "Know exactly when to visit to avoid the scorching heat or the overwhelming crowds.",
                color: "text-orange-600",
                bg: "bg-orange-50"
              },
              {
                icon: Wallet,
                title: "Budget Optimized",
                desc: "From backpacking hostels to luxury palaces, get plans that respect your wallet.",
                color: "text-emerald-600",
                bg: "bg-emerald-50"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-3xl bg-background border border-border/50 hover:border-border hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Decorative Footer Image */}
      {/* Source: https://unsplash.com/photos/hawa-mahal-jaipur-india-1Z2niiBPJ5A */}
      <div className="h-64 md:h-96 w-full relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070&auto=format&fit=crop" 
          alt="Hawa Mahal Jaipur" 
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
        <div className="absolute inset-0 flex items-center justify-center">
             <Link href="/create-trip">
              <Button size="lg" className="rounded-full text-lg h-16 px-10 bg-white text-primary hover:bg-white/90 shadow-2xl transform hover:scale-105 transition-all">
                Plan Your Journey Now
              </Button>
            </Link>
        </div>
      </div>
    </div>
  );
}
