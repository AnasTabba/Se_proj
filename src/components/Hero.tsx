import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Calendar, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-travel.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Beautiful travel destination"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Plan Your Dream Trip in Minutes
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Get personalized itineraries with accommodations, transportation, and activities
            tailored to your budget and preferences.
          </p>

          {/* Quick Search Card */}
          <div className="bg-card/95 backdrop-blur-sm p-6 rounded-2xl shadow-hover">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2 relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Where do you want to go?"
                  className="pl-10 h-12"
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="date"
                  placeholder="Travel dates"
                  className="pl-10 h-12"
                />
              </div>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="number"
                  placeholder="Budget"
                  className="pl-10 h-12"
                />
              </div>
            </div>
            <Button
              asChild
              size="lg"
              className="w-full mt-4 h-12 bg-gradient-hero hover:shadow-hover transition-all duration-300"
            >
              <Link to="/planner">
                <Search className="mr-2 h-5 w-5" />
                Start Planning
              </Link>
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3 mt-8">
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm">
              ✈️ Flights & Hotels
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm">
              🏨 Best Accommodations
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm">
              🍽️ Food & Dining
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm">
              🎯 Personalized Itineraries
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};
