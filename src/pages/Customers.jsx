import { useState } from "react";
import {
    Search,
    MapPin,
    Mail,
    Phone,
    Calendar,
    MoreVertical,
    Star,
    ArrowUpRight,
    MessageSquare,
    UserPlus
} from "lucide-react";
import { cn } from "../lib/utils";

const customers = [
    { id: 1, name: "Olivia Wilson", email: "olivia.w@example.com", phone: "+1 (555) 123-4567", location: "New York, USA", orders: 12, totalSpent: "$1,240.00", status: "Active", initials: "OW" },
    { id: 2, name: "Jackson Lee", email: "j.lee@example.com", phone: "+1 (555) 987-6543", location: "London, UK", orders: 8, totalSpent: "$850.50", status: "Active", initials: "JL" },
    { id: 3, name: "Isabella Nguyen", email: "isa.ng@example.com", phone: "+1 (555) 456-7890", location: "Paris, France", orders: 25, totalSpent: "$4,120.00", status: "Active", initials: "IN" },
    { id: 4, name: "William Smith", email: "will.s@example.com", phone: "+1 (555) 321-0987", location: "Berlin, Germany", orders: 3, totalSpent: "$310.00", status: "Inactive", initials: "WS" },
    { id: 5, name: "Mia Garcia", email: "mia.g@example.com", phone: "+1 (555) 678-9012", location: "Madrid, Spain", orders: 15, totalSpent: "$2,100.20", status: "Active", initials: "MG" },
    { id: 6, name: "James Johnson", email: "james.j@example.com", phone: "+1 (555) 210-9876", location: "Toronto, Canada", orders: 5, totalSpent: "$600.00", status: "Active", initials: "JJ" },
    { id: 7, name: "Sophia Chen", email: "s.chen@example.com", phone: "+1 (555) 543-2109", location: "Tokyo, Japan", orders: 1, totalSpent: "$45.00", status: "Active", initials: "SC" },
    { id: 8, name: "Liam Brown", email: "liam.b@example.com", phone: "+1 (555) 890-1234", location: "Sydney, Australia", orders: 10, totalSpent: "$1,320.00", status: "Active", initials: "LB" },
];

export function Customers() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredCustomers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Customers</h1>
                    <p className="text-muted-foreground mt-1">Manage your relationship with your customers.</p>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm shadow-primary/25 active:scale-95">
                    <UserPlus className="w-4 h-4" />
                    Add Customer
                </button>
            </div>

            <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    className="flex h-11 w-full max-w-md rounded-xl border border-input bg-card/50 px-3 py-1 pl-10 text-sm ring-offset-background transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-card"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCustomers.map((customer) => (
                    <div
                        key={customer.id}
                        className="group bg-card rounded-2xl border border-border/50 p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-300 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-4">
                            <button className="p-1 rounded-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                                <MoreVertical className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-bold text-lg ring-4 ring-primary/5 transition-transform group-hover:scale-105">
                                {customer.initials}
                            </div>
                            <div className="flex-1 min-w-0 pt-1">
                                <h3 className="font-bold text-lg text-foreground truncate group-hover:text-primary transition-colors">{customer.name}</h3>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <span className={cn(
                                        "w-2 h-2 rounded-full",
                                        customer.status === "Active" ? "bg-emerald-500" : "bg-rose-500"
                                    )} />
                                    <span className="text-xs font-medium text-muted-foreground uppercase">{customer.status}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                                <Mail className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                                <span className="truncate">{customer.email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                                <Phone className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                                <span>{customer.phone}</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                                <MapPin className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                                <span className="truncate">{customer.location}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-secondary/30 backdrop-blur-sm border border-border/20 transition-colors group-hover:bg-secondary/40">
                            <div className="space-y-1">
                                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Orders</p>
                                <div className="flex items-center gap-1.5 font-bold text-foreground">
                                    {customer.orders}
                                    <ArrowUpRight className="w-3 h-3 text-emerald-500" />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Total Spent</p>
                                <p className="font-bold text-foreground">{customer.totalSpent}</p>
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-border/50 flex items-center justify-between">
                            <button className="flex items-center gap-2 text-xs font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-widest">
                                View Profile
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                            <button className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors transition-all active:scale-90" title="Message">
                                <MessageSquare className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}

                {filteredCustomers.length === 0 && (
                    <div className="col-span-full py-20 text-center">
                        <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                        <h3 className="text-xl font-bold text-foreground">No customers found</h3>
                        <p className="text-muted-foreground">Try a different search term or check for typos.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
