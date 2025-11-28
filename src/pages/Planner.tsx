import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MapPin, DollarSign, Calendar, Users, Hotel, Plane, Utensils, ShoppingCart, Star, Plus, X, Loader2, Trash2, Sparkles, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ItineraryView } from "@/components/ItineraryView";
import { BudgetDashboard } from "@/components/BudgetDashboard";
import { PackingList } from "@/components/PackingList";

const Planner = () => {
  const [preferences, setPreferences] = useState({
    destinations: [""] as string[],
    budget: "",
    travelers: "2",
    startDate: "",
    endDate: "",
  });

  const [currency, setCurrency] = useState("USD");
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [cart, setCart] = useState<any[]>([]);
  const [aiMessage, setAiMessage] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  const currencies = {
    USD: { symbol: "$", rate: 1 },
    EUR: { symbol: "€", rate: 0.92 },
    GBP: { symbol: "£", rate: 0.79 },
    JPY: { symbol: "¥", rate: 150 },
    PKR: { symbol: "Rs", rate: 278 },
  };

  const formatPrice = (price: number) => {
    const { symbol, rate } = currencies[currency as keyof typeof currencies];
    return `${symbol}${Math.round(price * rate).toLocaleString()}`;
  };

  const handleAddDestination = () => {
    if (preferences.destinations.length < 5) {
      setPreferences({
        ...preferences,
        destinations: [...preferences.destinations, ""],
      });
    } else {
      toast.error("Maximum 5 destinations allowed");
    }
  };

  const handleRemoveDestination = (index: number) => {
    const newDestinations = preferences.destinations.filter((_, i) => i !== index);
    setPreferences({ ...preferences, destinations: newDestinations });
  };

  const handleDestinationChange = (index: number, value: string) => {
    const newDestinations = [...preferences.destinations];
    newDestinations[index] = value;
    setPreferences({ ...preferences, destinations: newDestinations });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (preferences.destinations.some(d => !d.trim())) {
      toast.error("Please fill in all destinations");
      return;
    }
    setIsLoading(true);
    toast.info("Finding the best options for you...");

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setShowResults(true);
      toast.success("Itinerary generated!");
    }, 1500);
  };

  const handleAiPlan = () => {
    if (!aiMessage.trim()) return;
    setIsAiLoading(true);

    // Simulate AI processing
    setTimeout(() => {
      setPreferences({
        destinations: ["Istanbul", "Cappadocia"],
        budget: "80000",
        travelers: "2",
        startDate: "2024-06-15",
        endDate: "2024-06-20",
      });
      setCurrency("PKR");
      setIsAiLoading(false);
      setAiMessage("");
      toast.success("AI has planned your trip! Review the details below.");
    }, 2000);
  };

  const addToCart = (item: any) => {
    setCart([...cart, item]);
    toast.success(`Added ${item.name} to cart!`);
  };

  const removeFromCart = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    toast.success("Removed from cart");
  };

  const accommodations = [
    {
      id: 1,
      name: "Sunset Beach Resort",
      price: 150,
      rating: 4.8,
      type: "Resort",
      images: ["/images/hotels/sunset_exterior.png", "/images/hotels/sunset_room.png"]
    },
    {
      id: 2,
      name: "Mountain View Hotel",
      price: 120,
      rating: 4.6,
      type: "Hotel",
      images: ["/images/hotels/mountain_exterior.png", "/images/hotels/mountain_room.png"]
    },
    {
      id: 3,
      name: "City Center Apartment",
      price: 80,
      rating: 4.5,
      type: "Apartment",
      images: ["/images/hotels/city_exterior.png", "/images/hotels/city_room.png"]
    },
  ];

  const transportation = [
    {
      id: 4,
      name: "Direct Flight",
      price: 350,
      rating: 4.7,
      type: "Flight",
      duration: "5h 30m",
      images: ["/images/transport/flight_exterior.png", "https://images.unsplash.com/photo-1542296332-2e44a996aa0d?auto=format&fit=crop&w=800&q=80"]
    },
    {
      id: 5,
      name: "Economy Flight",
      price: 280,
      rating: 4.4,
      type: "Flight",
      duration: "7h 45m",
      images: ["/images/transport/flight_exterior.png", "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80"]
    },
    {
      id: 6,
      name: "Premium Train",
      price: 200,
      rating: 4.6,
      type: "Train",
      duration: "12h",
      images: ["https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1535535112387-56ffe8db21ff?auto=format&fit=crop&w=800&q=80"]
    },
  ];

  const foodOptions = [
    {
      id: 7,
      name: "Seafood Paradise",
      price: 45,
      rating: 4.9,
      type: "Fine Dining",
      images: ["https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80"]
    },
    {
      id: 8,
      name: "Local Street Food Tour",
      price: 25,
      rating: 4.7,
      type: "Experience",
      images: ["https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"]
    },
    {
      id: 9,
      name: "Mountain Peak Restaurant",
      price: 60,
      rating: 4.8,
      type: "Fine Dining",
      images: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80", "https://images.unsplash.com/photo-1514362545857-3bc16549766b?auto=format&fit=crop&w=800&q=80"]
    },
  ];

  // Calculate expenses for BudgetDashboard
  const calculateExpenses = () => {
    const expenses = [
      { name: "Accommodation", value: 0, color: "#8884d8" },
      { name: "Transportation", value: 0, color: "#82ca9d" },
      { name: "Food", value: 0, color: "#ffc658" },
    ];

    cart.forEach(item => {
      if (item.type === "Resort" || item.type === "Hotel" || item.type === "Apartment") {
        expenses[0].value += item.price;
      } else if (item.type === "Flight" || item.type === "Train") {
        expenses[1].value += item.price;
      } else {
        expenses[2].value += item.price;
      }
    });

    return expenses;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in relative">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Plan Your Perfect Trip</h1>
            <p className="text-xl text-muted-foreground mb-6">
              Tell us your preferences and we'll create a personalized itinerary
            </p>

            {/* AI Agent Trigger */}
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Ask AI Agent
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>AI Travel Assistant</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="bg-muted p-4 rounded-lg text-sm">
                    Try: "Plan me a 5-day trip to Turkey in 80k PKR."
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Describe your dream trip..."
                      value={aiMessage}
                      onChange={(e) => setAiMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAiPlan()}
                    />
                    <Button size="icon" onClick={handleAiPlan} disabled={isAiLoading}>
                      {isAiLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Preferences Form */}
          <Card className="p-6 mb-8 shadow-soft">
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="space-y-4">
                <Label>Destinations</Label>
                {preferences.destinations.map((dest, index) => (
                  <div key={index} className="flex gap-2 animate-fade-in">
                    <div className="relative flex-1">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder={`Destination ${index + 1}`}
                        className="pl-10"
                        value={dest}
                        onChange={(e) => handleDestinationChange(index, e.target.value)}
                        required
                      />
                    </div>
                    {preferences.destinations.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveDestination(index)}
                        className="text-destructive hover:text-destructive/90"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                {preferences.destinations.length < 5 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleAddDestination}
                    className="mt-2"
                  >
                    <Plus className="h-4 w-4 mr-2" /> Add Destination
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget</Label>
                  <div className="flex gap-2">
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger className="w-[100px]">
                        <SelectValue placeholder="Currency" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(currencies).map((curr) => (
                          <SelectItem key={curr} value={curr}>
                            {curr}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <div className="relative flex-1">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                        {currencies[currency as keyof typeof currencies].symbol}
                      </div>
                      <Input
                        id="budget"
                        type="number"
                        placeholder="5000"
                        className="pl-8"
                        value={preferences.budget}
                        onChange={(e) => setPreferences({ ...preferences, budget: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="travelers">Travelers</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="travelers"
                      type="number"
                      min="1"
                      placeholder="2"
                      className="pl-10"
                      value={preferences.travelers}
                      onChange={(e) => setPreferences({ ...preferences, travelers: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="start">Start Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="start"
                      type="date"
                      className="pl-10"
                      value={preferences.startDate}
                      onChange={(e) => setPreferences({ ...preferences, startDate: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end">End Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="end"
                      type="date"
                      className="pl-10"
                      min={preferences.startDate}
                      value={preferences.endDate}
                      onChange={(e) => setPreferences({ ...preferences, endDate: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full bg-gradient-hero h-11" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  "Search Options"
                )}
              </Button>
            </form>
          </Card>

          {/* Results */}
          {showResults && (
            <div className="space-y-8 animate-fade-in">
              <Tabs defaultValue="itinerary" className="w-full">
                <TabsList className="grid w-full grid-cols-5 mb-8">
                  <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
                  <TabsTrigger value="stays">Stays</TabsTrigger>
                  <TabsTrigger value="transport">Transport</TabsTrigger>
                  <TabsTrigger value="food">Food</TabsTrigger>
                  <TabsTrigger value="packing">Packing</TabsTrigger>
                </TabsList>

                <TabsContent value="itinerary">
                  <ItineraryView
                    startDate={preferences.startDate}
                    duration={5} // Mock duration
                    items={cart}
                    onRemoveItem={(id) => {
                      const index = cart.findIndex(item => item.id === id);
                      if (index !== -1) removeFromCart(index);
                    }}
                  />
                </TabsContent>

                <TabsContent value="stays" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {accommodations.map((acc) => (
                      <Card key={acc.id} className="overflow-hidden hover:shadow-hover transition-all group">
                        <div className="h-48 bg-muted relative">
                          <Carousel className="w-full h-full">
                            <CarouselContent>
                              {acc.images.map((img, i) => (
                                <CarouselItem key={i}>
                                  <div className="h-48 w-full relative">
                                    <img
                                      src={img}
                                      alt={`${acc.name} view ${i + 1}`}
                                      className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                  </div>
                                </CarouselItem>
                              ))}
                            </CarouselContent>
                            <CarouselPrevious className="left-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <CarouselNext className="right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Carousel>
                          <div className="absolute bottom-4 left-4 text-white pointer-events-none z-10">
                            <Badge variant="secondary" className="mb-2">{acc.type}</Badge>
                            <h3 className="font-semibold text-lg">{acc.name}</h3>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{acc.rating}</span>
                            </div>
                            <p className="text-xl font-bold text-primary">{formatPrice(acc.price)}<span className="text-sm text-muted-foreground font-normal">/night</span></p>
                          </div>
                          <Button onClick={() => addToCart(acc)} className="w-full" variant="outline">
                            Add to Itinerary
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="transport" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {transportation.map((trans) => (
                      <Card key={trans.id} className="overflow-hidden hover:shadow-hover transition-all group">
                        <div className="h-48 bg-muted relative">
                          <Carousel className="w-full h-full">
                            <CarouselContent>
                              {trans.images.map((img, i) => (
                                <CarouselItem key={i}>
                                  <div className="h-48 w-full relative">
                                    <img
                                      src={img}
                                      alt={`${trans.name} view ${i + 1}`}
                                      className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                  </div>
                                </CarouselItem>
                              ))}
                            </CarouselContent>
                            <CarouselPrevious className="left-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <CarouselNext className="right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Carousel>
                          <div className="absolute bottom-4 left-4 text-white pointer-events-none z-10">
                            <Badge variant="secondary" className="mb-2">{trans.type}</Badge>
                            <h3 className="font-semibold text-lg">{trans.name}</h3>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{trans.rating}</span>
                            </div>
                            <p className="text-xl font-bold text-primary">{formatPrice(trans.price)}</p>
                          </div>
                          <Button onClick={() => addToCart(trans)} className="w-full" size="sm">
                            Add to Itinerary
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="food" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {foodOptions.map((food) => (
                      <Card key={food.id} className="overflow-hidden hover:shadow-hover transition-all group">
                        <div className="h-48 bg-muted relative">
                          <Carousel className="w-full h-full">
                            <CarouselContent>
                              {food.images.map((img, i) => (
                                <CarouselItem key={i}>
                                  <div className="h-48 w-full relative">
                                    <img
                                      src={img}
                                      alt={`${food.name} view ${i + 1}`}
                                      className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                  </div>
                                </CarouselItem>
                              ))}
                            </CarouselContent>
                            <CarouselPrevious className="left-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <CarouselNext className="right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </Carousel>
                          <div className="absolute bottom-4 left-4 text-white pointer-events-none z-10">
                            <Badge variant="secondary" className="mb-2">{food.type}</Badge>
                            <h3 className="font-semibold text-lg">{food.name}</h3>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex justify-between items-center mb-4">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{food.rating}</span>
                            </div>
                            <p className="text-xl font-bold text-primary">{formatPrice(food.price)}<span className="text-sm text-muted-foreground font-normal">/person</span></p>
                          </div>
                          <Button onClick={() => addToCart(food)} className="w-full" size="sm">
                            Add to Itinerary
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="packing">
                  <PackingList destination={preferences.destinations[0]} />
                </TabsContent>
              </Tabs>

              {/* Budget Dashboard Button */}
              {cart.length > 0 && (
                <div className="fixed bottom-8 right-8 z-50">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button className="h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 relative">
                        <DollarSign className="h-6 w-6" />
                        <span className="absolute -top-2 -right-2 bg-destructive text-white text-xs font-bold h-6 w-6 flex items-center justify-center rounded-full border-2 border-background">
                          {cart.length}
                        </span>
                      </Button>
                    </SheetTrigger>
                    <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
                      <SheetHeader>
                        <SheetTitle>Budget Dashboard</SheetTitle>
                        <SheetDescription>
                          Track your expenses and manage your budget.
                        </SheetDescription>
                      </SheetHeader>
                      <div className="mt-8">
                        <BudgetDashboard
                          budget={Number(preferences.budget) || 5000}
                          spent={cart.reduce((sum, item) => sum + item.price, 0)}
                          currencySymbol={currencies[currency as keyof typeof currencies].symbol}
                          expenses={calculateExpenses()}
                        />
                        <div className="mt-8 space-y-4">
                          <h3 className="font-semibold">Items in Itinerary</h3>
                          {cart.map((item, index) => (
                            <div key={index} className="flex justify-between items-center p-4 bg-muted rounded-lg">
                              <div>
                                <h4 className="font-medium">{item.name}</h4>
                                <p className="text-sm text-muted-foreground">{formatPrice(item.price)}</p>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeFromCart(index)}
                                className="text-destructive hover:bg-destructive/10"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Planner;
