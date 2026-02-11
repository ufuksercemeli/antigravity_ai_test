import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function Layout() {
    return (
        <div className="flex h-screen overflow-hidden bg-background text-foreground transition-colors duration-300">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-0">
                <Header />
                <main className="flex-1 overflow-auto p-4 md:p-8 scroll-smooth scrollbar-thin scrollbar-thumb-secondary scrollbar-track-transparent">
                    <div className="max-w-7xl mx-auto w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
