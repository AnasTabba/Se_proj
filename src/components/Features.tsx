import { Card } from "@/components/ui/card";
import { Hotel, Plane, Utensils, MapPin, Calendar, CreditCard } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Smart Destinations",
    description: "AI-powered recommendations based on your preferences and budget",
    color: "bg-blue-500",
  },
  {
    icon: Hotel,
    title: "Best Accommodations",
    description: "Curated hotels and stays with verified ratings and reviews",
    color: "bg-purple-500",
  },
  {
    icon: Plane,
    title: "Transportation",
    description: "Compare flights, trains, and car rentals for the best deals",
    color: "bg-green-500",
  },
  {
    icon: Utensils,
    title: "Food & Dining",
    description: "Discover local cuisine and top-rated restaurants",
    color: "bg-orange-500",
  },
  {
    icon: Calendar,
    title: "Complete Itineraries",
    description: "Day-by-day plans with all bookings in one place",
    color: "bg-pink-500",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Safe and flexible payment options for all bookings",
    color: "bg-cyan-500",
  },
];

export const Features = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need for the Perfect Trip
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From planning to booking, we've got you covered with smart tools and personalized recommendations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-hover transition-all duration-300 group cursor-pointer bg-gradient-card border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
