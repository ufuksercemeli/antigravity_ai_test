import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import {
    TrendingUp,
    Users,
    Globe,
    Zap,
    ArrowUpRight,
    ArrowDownRight
} from "lucide-react";

const performanceData = [
    { name: 'Week 1', traffic: 400, sales: 240, conversion: 60 },
    { name: 'Week 2', traffic: 300, sales: 139, conversion: 45 },
    { name: 'Week 3', traffic: 200, sales: 980, conversion: 80 },
    { name: 'Week 4', traffic: 278, sales: 390, conversion: 55 },
    { name: 'Week 5', traffic: 189, sales: 480, conversion: 70 },
    { name: 'Week 6', traffic: 239, sales: 380, conversion: 65 },
];

const categoryData = [
    { name: 'Direct', value: 400 },
    { name: 'Social', value: 300 },
    { name: 'Referral', value: 300 },
    { name: 'Search', value: 200 },
];

const COLORS = ['#8b5cf6', '#3b82f6', '#ec4899', '#f59e0b'];

export function Analytics() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Analytics</h1>
                <p className="text-muted-foreground mt-1">Deep dive into your business performance and user metrics.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-card border border-border/50 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-primary/10 text-primary rounded-lg">
                            <Users className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-sm text-muted-foreground">User Retention</h3>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold">84.2%</span>
                        <span className="text-xs font-bold text-emerald-500 flex items-center">
                            <ArrowUpRight className="w-3 h-3" /> +2.4%
                        </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Retention rate improved by 5 points this month.</p>
                </div>
                <div className="p-6 bg-card border border-border/50 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-lg">
                            <Globe className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-sm text-muted-foreground">Global Reach</h3>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold">142</span>
                        <span className="text-xs font-bold text-rose-500 flex items-center">
                            <ArrowDownRight className="w-3 h-3" /> -1.2%
                        </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Active in 142 countries, slightly down from 144.</p>
                </div>
                <div className="p-6 bg-card border border-border/50 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
                            <Zap className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-sm text-muted-foreground">System Health</h3>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold">99.9%</span>
                        <span className="text-xs font-bold text-emerald-500 flex items-center">
                            <ArrowUpRight className="w-3 h-3" /> stable
                        </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">All systems operational with low latency.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card border border-border/50 rounded-2xl p-6 shadow-sm">
                    <h3 className="font-bold text-lg mb-6">Traffic vs Conversion</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={performanceData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.4} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                                <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '12px' }} />
                                <Line type="monotone" dataKey="traffic" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                                <Line type="monotone" dataKey="conversion" stroke="#ec4899" strokeWidth={3} dot={{ fill: '#ec4899', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-card border border-border/50 rounded-2xl p-6 shadow-sm">
                    <h3 className="font-bold text-lg mb-6">Traffic Sources</h3>
                    <div className="h-[300px] w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '12px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="space-y-3 pr-8">
                            {categoryData.map((item, i) => (
                                <div key={item.name} className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                                    <span className="text-xs font-medium text-muted-foreground">{item.name}</span>
                                    <span className="text-xs font-bold ml-auto">{item.value}k</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
