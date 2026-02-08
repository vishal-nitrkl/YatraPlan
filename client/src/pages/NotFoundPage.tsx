import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-center p-4">
      <div className="mb-8 p-6 bg-primary/5 rounded-full animate-pulse">
        <Compass className="h-24 w-24 text-primary" />
      </div>
      
      <h1 className="text-6xl font-display font-bold text-foreground mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-6">Lost your way?</h2>
      
      <p className="text-muted-foreground max-w-md mb-8">
        The path you are looking for doesn't exist. But every wrong turn is a new adventure waiting to happen.
      </p>

      <Button asChild size="lg" className="rounded-full px-8">
        <Link href="/">Return Home</Link>
      </Button>
    </div>
  );
}
