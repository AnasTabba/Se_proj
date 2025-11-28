import { Card } from "@/components/ui/card";
import { UserPlus, Settings, Sparkles, ShoppingCart } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up or continue as a guest to get started with your travel planning",
  },
  {
    number: "02",
    icon: Settings,
    title: "Set Preferences",
    description: "Tell us your dream destinations, travel dates, and budget",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Get Recommendations",
    description: "Receive personalized itineraries with hotels, flights, and activities",
  },
  {
    number: "04",
    icon: ShoppingCart,
    title: "Book & Go",
    description: "Add your favorites to cart, complete payment, and you're ready to travel!",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-20 bg-accent/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Planning your perfect trip is easier than ever with our simple 4-step process
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection Lines (Desktop) */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-30" />

          {steps.map((step, index) => (
            <Card
              key={index}
              className="p-6 relative bg-card hover:shadow-hover transition-all duration-300 group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="absolute -top-4 left-6 bg-gradient-hero text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
                {step.number}
              </div>
              <div className="mt-8">
                <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
