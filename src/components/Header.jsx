import { Bell, Search, Sun, Moon, LayoutGrid } from "lucide-react";
import { useState, useEffect } from "react";

export function Header() {
    // Using a simple state for theme toggle demo. In a real app, use a context or customized hook.
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <header className="sticky top-0 z-30 flex items-center justify-between w-full h-16 px-6 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center gap-4 flex-1">
                <div className="md:hidden">
                    {/* Mobile menu trigger is handled in Sidebar, but we might need a spacer or logo here if sidebar is hidden */}
                </div>
                <div className="relative w-full max-w-md hidden md:block group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                        type="search"
                        placeholder="Search analytics, customers..."
                        className="flex h-10 w-full rounded-full border border-input bg-secondary/50 px-3 py-1 pl-10 text-sm ring-offset-background transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 hover:bg-secondary/80 focus:bg-background focus:w-[105%]"
                    />
                </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
                <button
                    className="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-secondary text-muted-foreground transition-all hover:text-foreground"
                    onClick={() => setIsDark(!isDark)}
                    title="Toggle Theme"
                >
                    {isDark ? <Sun className="h-5 w-5 transition-transform rotate-0 scale-100" /> : <Moon className="h-5 w-5 transition-transform rotate-0 scale-100" />}
                </button>
                <button className="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-secondary text-muted-foreground transition-all hover:text-foreground">
                    <LayoutGrid className="h-5 w-5" />
                </button>
                <button className="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-secondary text-muted-foreground transition-all hover:text-foreground">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-background animate-pulse"></span>
                </button>
            </div>
        </header>
    );
}
