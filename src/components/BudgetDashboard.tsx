import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface BudgetDashboardProps {
    budget: number;
    spent: number;
    currencySymbol: string;
    expenses: { name: string; value: number; color: string }[];
}

export const BudgetDashboard = ({ budget, spent, currencySymbol, expenses }: BudgetDashboardProps) => {
    const percentage = Math.min((spent / budget) * 100, 100);
    const remaining = Math.max(budget - spent, 0);

    return (
        <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">Budget Manager</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm font-medium text-muted-foreground">Total Budget</span>
                            <span className="font-bold">{currencySymbol}{budget.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm font-medium text-muted-foreground">Spent</span>
                            <span className="font-bold text-primary">{currencySymbol}{spent.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-sm font-medium text-muted-foreground">Remaining</span>
                            <span className="font-bold text-green-600">{currencySymbol}{remaining.toLocaleString()}</span>
                        </div>
                        <Progress value={percentage} className="h-3" />
                        {percentage >= 90 && (
                            <p className="text-xs text-destructive mt-1 font-medium">Warning: You are nearing your budget limit!</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold text-sm text-muted-foreground">Expense Breakdown</h3>
                        {expenses.map((item, index) => (
                            <div key={index} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span>{item.name}</span>
                                </div>
                                <span className="font-medium">{currencySymbol}{item.value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={expenses}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {expenses.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value: number) => `${currencySymbol}${value.toLocaleString()}`}
                                contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </Card>
    );
};
