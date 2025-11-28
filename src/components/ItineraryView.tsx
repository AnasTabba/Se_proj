import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sun, CloudRain, Cloud, Calendar as CalendarIcon, MapPin, Clock, Trash2 } from "lucide-react";

interface ItineraryItem {
    id: number;
    name: string;
    type: string;
    time?: string;
    price: number;
}

interface DayPlan {
    date: string;
    weather: "sunny" | "cloudy" | "rainy";
    temp: number;
    items: ItineraryItem[];
}

interface ItineraryViewProps {
    startDate: string;
    duration: number;
    items: ItineraryItem[];
    onRemoveItem: (id: number) => void;
}

export const ItineraryView = ({ startDate, duration, items, onRemoveItem }: ItineraryViewProps) => {
    // Mock function to generate days
    const generateDays = (): DayPlan[] => {
        const days: DayPlan[] = [];
        const start = new Date(startDate);

        for (let i = 0; i < duration; i++) {
            const date = new Date(start);
            date.setDate(start.getDate() + i);

            // Mock distribution of items across days
            const dayItems = items.filter((_, index) => index % duration === i);

            days.push({
                date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
                weather: i % 3 === 0 ? "sunny" : i % 3 === 1 ? "cloudy" : "rainy",
                temp: 25 + (i % 5), // Mock temp
                items: dayItems
            });
        }
        return days;
    };

    const days = generateDays();

    const getWeatherIcon = (weather: string) => {
        switch (weather) {
            case "sunny": return <Sun className="h-5 w-5 text-yellow-500" />;
            case "rainy": return <CloudRain className="h-5 w-5 text-blue-500" />;
            default: return <Cloud className="h-5 w-5 text-gray-500" />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Your Itinerary</h2>
                <Badge variant="outline" className="text-base px-4 py-1">
                    {duration} Days
                </Badge>
            </div>

            <div className="grid gap-6">
                {days.map((day, index) => (
                    <Card key={index} className="p-4 border-l-4 border-l-primary">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="bg-primary/10 p-2 rounded-lg">
                                    <CalendarIcon className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Day {index + 1}</h3>
                                    <p className="text-sm text-muted-foreground">{day.date}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 bg-muted px-3 py-1 rounded-full">
                                {getWeatherIcon(day.weather)}
                                <span className="font-medium">{day.temp}°C</span>
                            </div>
                        </div>

                        <div className="space-y-3 pl-4 border-l border-dashed border-muted-foreground/30 ml-4">
                            {day.items.length > 0 ? (
                                day.items.map((item) => (
                                    <div key={item.id} className="relative flex items-center gap-4 bg-card p-3 rounded-lg border shadow-sm group">
                                        <div className="absolute -left-[21px] top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <Badge variant="secondary" className="mb-1 text-xs">{item.type}</Badge>
                                                    <h4 className="font-medium">{item.name}</h4>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-destructive"
                                                    onClick={() => onRemoveItem(item.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <Clock className="h-3 w-3" /> 2h
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="h-3 w-3" /> 1.2km
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-sm text-muted-foreground italic py-2">
                                    No activities planned for this day. Drag items here!
                                </div>
                            )}
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};
