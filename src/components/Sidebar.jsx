import { NavLink } from "react-router-dom";
import {
    Monitor,
    Users,
    BarChart2,
    Settings,
    HelpCircle,
    Menu,
    X,
    LayoutDashboard,
    ShoppingCart,
    MessageSquare
} from "lucide-react";
import { cn } from "../lib/utils";
import { useState } from "react";

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/" },
    { icon: ShoppingCart, label: "Orders", path: "/orders" },
    { icon: Users, label: "Customers", path: "/customers" },
    { icon: BarChart2, label: "Analytics", path: "/analytics" },
    { icon: MessageSquare, label: "Messages", path: "/messages" },
    { icon: Settings, label: "Settings", path: "/settings" },
];

export function Sidebar({ className }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                className="md:hidden fixed top-4 left-4 z-50 p-2 bg-background border rounded-md shadow-sm hover:bg-secondary transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <aside className={cn(
                "fixed md:sticky top-0 left-0 h-screen w-64 bg-card border-r border-border flex flex-col transition-transform duration-300 z-40 shadow-sm",
                isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
                className
            )}>
                <div className="p-6 border-b border-border flex items-center justify-between bg-card">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/20">
                            N
                        </div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">Nexus</h1>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="md:hidden p-1 rounded-md hover:bg-secondary text-muted-foreground">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                    <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Main</p>
                    {navItems.slice(0, 3).map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group relative overflow-hidden",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                            )}
                            onClick={() => setIsOpen(false)}
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon className={cn("w-5 h-5 mr-3 shrink-0 transition-transform", !isActive && "group-hover:scale-110")} />
                                    <span className="font-medium">{item.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}

                    <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-6 mb-2">Management</p>
                    {navItems.slice(3).map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                            )}
                            onClick={() => setIsOpen(false)}
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon className={cn("w-5 h-5 mr-3 shrink-0 transition-transform", !isActive && "group-hover:scale-110")} />
                                    <span className="font-medium">{item.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-border bg-secondary/10">
                    <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-secondary transition-colors">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-500 to-primary flex items-center justify-center text-white font-bold text-sm ring-2 ring-background shadow-sm">
                            JD
                        </div>
                        <div className="flex-1 min-w-0 text-left">
                            <p className="text-sm font-semibold truncate text-foreground">John Doe</p>
                            <p className="text-xs text-muted-foreground truncate">john@nexus.com</p>
                        </div>
                        <Settings className="w-4 h-4 text-muted-foreground" />
                    </button>
                </div>
            </aside>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 md:hidden animate-in fade-in"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}
