import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState, useEffect } from "react";

interface PackingListProps {
    destination: string;
    season?: string;
}

export const PackingList = ({ destination, season = "summer" }: PackingListProps) => {
    const [items, setItems] = useState<{ id: string; label: string; checked: boolean; category: string }[]>([]);

    useEffect(() => {
        // Mock logic to generate items
        const baseItems = [
            { id: "1", label: "Passport & Visa", checked: false, category: "Essentials" },
            { id: "2", label: "Travel Insurance", checked: false, category: "Essentials" },
            { id: "3", label: "Phone Charger", checked: false, category: "Electronics" },
            { id: "4", label: "Power Bank", checked: false, category: "Electronics" },
            { id: "5", label: "Toiletries Kit", checked: false, category: "Hygiene" },
        ];

        const beachItems = [
            { id: "6", label: "Swimsuit", checked: false, category: "Clothing" },
            { id: "7", label: "Sunscreen", checked: false, category: "Hygiene" },
            { id: "8", label: "Sunglasses", checked: false, category: "Accessories" },
        ];

        const mountainItems = [
            { id: "9", label: "Hiking Boots", checked: false, category: "Clothing" },
            { id: "10", label: "Thermal Jacket", checked: false, category: "Clothing" },
            { id: "11", label: "First Aid Kit", checked: false, category: "Essentials" },
        ];

        // Simple heuristic
        const isBeach = destination.toLowerCase().includes("beach") || destination.toLowerCase().includes("maldives");
        const isMountain = destination.toLowerCase().includes("mountain") || destination.toLowerCase().includes("swiss");

        let finalItems = [...baseItems];
        if (isBeach) finalItems = [...finalItems, ...beachItems];
        if (isMountain) finalItems = [...finalItems, ...mountainItems];

        setItems(finalItems);
    }, [destination]);

    const toggleItem = (id: string) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, checked: !item.checked } : item
        ));
    };

    const categories = Array.from(new Set(items.map(i => i.category)));
    const progress = Math.round((items.filter(i => i.checked).length / items.length) * 100) || 0;

    return (
        <Card className="p-6 h-full">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Packing List</h2>
                <span className="text-sm font-medium text-muted-foreground">{progress}% Ready</span>
            </div>

            <div className="w-full bg-secondary h-2 rounded-full mb-6">
                <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>

            <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-6">
                    {categories.map(category => (
                        <div key={category}>
                            <h3 className="font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-wider">{category}</h3>
                            <div className="space-y-3">
                                {items.filter(i => i.category === category).map(item => (
                                    <div key={item.id} className="flex items-center space-x-3">
                                        <Checkbox
                                            id={item.id}
                                            checked={item.checked}
                                            onCheckedChange={() => toggleItem(item.id)}
                                        />
                                        <label
                                            htmlFor={item.id}
                                            className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${item.checked ? 'line-through text-muted-foreground' : ''}`}
                                        >
                                            {item.label}
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </Card>
    );
};
