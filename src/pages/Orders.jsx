import { useState } from "react";
import {
    Search,
    Filter,
    MoreHorizontal,
    ChevronDown,
    Download,
    Eye,
    Trash2,
    CheckCircle2,
    Clock,
    AlertCircle
} from "lucide-react";
import { cn } from "../lib/utils";

const orders = [
    { id: "#ORD-7421", customer: "Olivia Wilson", date: "Feb 10, 2026", amount: "$350.00", status: "Delivered", email: "olivia.w@example.com" },
    { id: "#ORD-7422", customer: "Jackson Lee", date: "Feb 10, 2026", amount: "$120.50", status: "Processing", email: "j.lee@example.com" },
    { id: "#ORD-7423", customer: "Isabella Nguyen", date: "Feb 09, 2026", amount: "$890.00", status: "Shipped", email: "isa.ng@example.com" },
    { id: "#ORD-7424", customer: "William Smith", date: "Feb 09, 2026", amount: "$210.00", status: "Cancelled", email: "will.s@example.com" },
    { id: "#ORD-7425", customer: "Mia Garcia", date: "Feb 08, 2026", amount: "$540.20", status: "Delivered", email: "mia.g@example.com" },
    { id: "#ORD-7426", customer: "James Johnson", date: "Feb 08, 2026", amount: "$1,200.00", status: "Processing", email: "james.j@example.com" },
    { id: "#ORD-7427", customer: "Sophia Chen", date: "Feb 07, 2026", amount: "$45.00", status: "Delivered", email: "s.chen@example.com" },
    { id: "#ORD-7428", customer: "Liam Brown", date: "Feb 07, 2026", amount: "$320.00", status: "Shipped", email: "liam.b@example.com" },
];

const statusStyles = {
    Delivered: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    Processing: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    Shipped: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    Cancelled: "bg-rose-500/10 text-rose-500 border-rose-500/20",
};

const statusIcons = {
    Delivered: CheckCircle2,
    Processing: Clock,
    Shipped: CheckCircle2,
    Cancelled: AlertCircle,
};

export function Orders() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredOrders = orders.filter(order =>
        order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Orders</h1>
                    <p className="text-muted-foreground mt-1">Manage and track your customer orders.</p>
                </div>
                <div className="flex gap-2">
                    <button className="inline-flex items-center gap-2 px-4 py-2 border border-border bg-card rounded-lg text-sm font-medium hover:bg-secondary transition-colors transition-all active:scale-95">
                        <Download className="w-4 h-4" />
                        Export
                    </button>
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm shadow-primary/25 active:scale-95">
                        Create Order
                    </button>
                </div>
            </div>

            <div className="bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden transition-all hover:shadow-md">
                <div className="p-4 border-b border-border/50 flex flex-col md:flex-row gap-4 justify-between bg-card/50 backdrop-blur-sm">
                    <div className="relative max-w-sm w-full group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Filter orders..."
                            className="flex h-10 w-full rounded-lg border border-input bg-background/50 px-3 py-1 pl-10 text-sm ring-offset-background transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-background"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="inline-flex items-center gap-2 px-3 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
                            <Filter className="w-4 h-4" />
                            Status
                            <ChevronDown className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-muted/50 text-muted-foreground text-xs uppercase tracking-wider font-semibold border-b border-border/50">
                                <th className="px-6 py-4 font-semibold">Order</th>
                                <th className="px-6 py-4 font-semibold">Customer</th>
                                <th className="px-6 py-4 font-semibold">Date</th>
                                <th className="px-6 py-4 font-semibold">Amount</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            {filteredOrders.map((order) => {
                                const StatusIcon = statusIcons[order.status];
                                return (
                                    <tr key={order.id} className="group hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <span className="font-medium text-foreground group-hover:text-primary transition-colors cursor-pointer">{order.id}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-foreground">{order.customer}</span>
                                                <span className="text-xs text-muted-foreground">{order.email}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-foreground">
                                            {order.date}
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                                            {order.amount}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={cn(
                                                "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border",
                                                statusStyles[order.status]
                                            )}>
                                                <StatusIcon className="w-3.5 h-3.5" />
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-1.5 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors" title="View details">
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button className="p-1.5 rounded-md hover:bg-rose-500/10 text-muted-foreground hover:text-rose-500 transition-colors" title="Delete">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                                <button className="p-1.5 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <div className="group-hover:hidden">
                                                <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {filteredOrders.length === 0 && (
                    <div className="p-12 text-center">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted mb-4">
                            <Search className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground">No orders found</h3>
                        <p className="text-muted-foreground">Try adjusting your search or filters.</p>
                    </div>
                )}

                <div className="p-4 border-t border-border/50 flex items-center justify-between text-sm text-muted-foreground bg-card/50 backdrop-blur-sm">
                    <p>Showing <span className="font-medium text-foreground">{filteredOrders.length}</span> of <span className="font-medium text-foreground">{orders.length}</span> results</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-border rounded-md hover:bg-secondary disabled:opacity-50 transition-colors" disabled>Previous</button>
                        <button className="px-3 py-1 border border-border rounded-md hover:bg-secondary transition-colors font-medium text-foreground">1</button>
                        <button className="px-3 py-1 border border-border rounded-md hover:bg-secondary transition-colors">2</button>
                        <button className="px-3 py-1 border border-border rounded-md hover:bg-secondary transition-colors">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
