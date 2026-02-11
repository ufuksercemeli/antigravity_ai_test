import {
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    CartesianGrid,
    BarChart,
    Bar
} from 'recharts';
import {
    ShoppingCart,
    Users,
    DollarSign,
    Activity,
    TrendingUp,
    TrendingDown,
    ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';

const overviewData = [
    { name: 'Jan', revenue: 4000, visitors: 2400 },
    { name: 'Feb', revenue: 3000, visitors: 1398 },
    { name: 'Mar', revenue: 2000, visitors: 9800 },
    { name: 'Apr', revenue: 2780, visitors: 3908 },
    { name: 'May', revenue: 1890, visitors: 4800 },
    { name: 'Jun', revenue: 2390, visitors: 3800 },
    { name: 'Jul', revenue: 3490, visitors: 4300 },
];

const salesData = [
    { name: 'Electronics', value: 400 },
    { name: 'Clothing', value: 300 },
    { name: 'Home', value: 300 },
    { name: 'Sports', value: 200 },
];

function MetricCard({ title, value, change, trend, icon: Icon, color }) {
    return (
        <div className="bg-card rounded-xl border border-border/50 shadow-sm p-6 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={cn("absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity", color)}>
                <Icon className="w-24 h-24 transform translate-x-4 -translate-y-4" />
            </div>
            <div className="flex items-center justify-between mb-4 relative z-10">
                <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
                <div className={cn("p-2 rounded-lg bg-opacity-10", color.replace("text-", "bg-"))}>
                    <Icon className={cn("w-5 h-5", color)} />
                </div>
            </div>
            <div className="relative z-10">
                <div className="text-2xl font-bold text-foreground mb-1">{value}</div>
                <div className="flex items-center text-xs">
                    {trend === 'up' ? (
                        <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                    ) : (
                        <TrendingDown className="w-3 h-3 text-red-500 mr-1" />
                    )}
                    <span className={trend === 'up' ? 'text-green-500 font-medium' : 'text-red-500 font-medium'}>
                        {change}
                    </span>
                    <span className="text-muted-foreground ml-1">vs last month</span>
                </div>
            </div>
        </div>
    );
}

export function Dashboard() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Overview</h1>
                    <p className="text-muted-foreground mt-1">Here's what's happening today.</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm shadow-primary/25">
                        Download Report
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    title="Total Revenue"
                    value="$45,231.89"
                    change="+20.1%"
                    trend="up"
                    icon={DollarSign}
                    color="text-emerald-500"
                />
                <MetricCard
                    title="Active Users"
                    value="+2350"
                    change="+180.1%"
                    trend="up"
                    icon={Users}
                    color="text-blue-500"
                />
                <MetricCard
                    title="Sales"
                    value="+12,234"
                    change="+19%"
                    trend="up"
                    icon={ShoppingCart}
                    color="text-indigo-500"
                />
                <MetricCard
                    title="Bounce Rate"
                    value="42.3%"
                    change="-4.5%"
                    trend="down" // Down is good for bounce rate but visualized as red usually, let's keep it consistent logic for now or adapt
                    icon={Activity}
                    color="text-rose-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-card rounded-xl border border-border/50 shadow-sm p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-semibold text-foreground">Revenue Overview</h2>
                            <p className="text-sm text-muted-foreground">Monthly revenue statistics</p>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={overviewData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-primary, #8b5cf6)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--color-primary, #8b5cf6)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.4} />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
                                    tickFormatter={(value) => `$${value}`}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'var(--card)',
                                        borderColor: 'var(--border)',
                                        borderRadius: '8px',
                                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                    }}
                                    cursor={{ stroke: 'var(--muted-foreground)', strokeWidth: 1, strokeDasharray: '4 4' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#8b5cf6"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-card rounded-xl border border-border/50 shadow-sm p-6 flex flex-col hover:shadow-md transition-shadow">
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-foreground">Sales by Category</h2>
                        <p className="text-sm text-muted-foreground">Where your money comes from</p>
                    </div>
                    <div className="flex-1 min-h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={salesData} layout="vertical" margin={{ left: -20 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="var(--border)" opacity={0.4} />
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--foreground)', fontSize: 12, fontWeight: 500 }}
                                    width={80}
                                />
                                <Tooltip
                                    cursor={{ fill: 'var(--secondary)', opacity: 0.5 }}
                                    contentStyle={{
                                        backgroundColor: 'var(--card)',
                                        borderColor: 'var(--border)',
                                        borderRadius: '8px'
                                    }}
                                />
                                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={32} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <button className="w-full mt-4 py-2 text-sm text-primary font-medium hover:bg-secondary rounded-lg transition-colors flex items-center justify-center gap-2 group">
                        View full report
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                </div>
            </div>
        </div>
    );
}
