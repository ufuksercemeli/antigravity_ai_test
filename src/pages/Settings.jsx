import {
    User,
    Bell,
    Lock,
    Palette,
    Globe,
    Shield,
    HelpCircle,
    LogOut,
    ChevronRight
} from "lucide-react";

const settingSections = [
    { id: "profile", title: "Profile", icon: User, desc: "Manage your public profile and personal info" },
    { id: "notifications", title: "Notifications", icon: Bell, desc: "Control how you receive alerts and updates" },
    { id: "security", title: "Security", icon: Lock, desc: "Password, two-factor auth, and sessions" },
    { id: "appearance", title: "Appearance", icon: Palette, desc: "Change theme, colors, and font scales" },
    { id: "language", title: "Language", icon: Globe, desc: "System language and region settings" },
    { id: "privacy", title: "Privacy", icon: Shield, desc: "Data usage and visibility preferences" },
];

export function Settings() {
    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
                <p className="text-muted-foreground mt-1">Manage your account preferences and application settings.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {settingSections.map((section) => (
                    <button
                        key={section.id}
                        className="group flex items-start gap-4 p-6 bg-card border border-border/50 rounded-2xl text-left hover:border-primary/50 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                    >
                        <div className="p-3 rounded-xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm border border-primary/10">
                            <section.icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1 min-w-0 pr-4">
                            <h3 className="font-bold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">{section.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{section.desc}</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground self-center opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                    </button>
                ))}
            </div>

            <div className="pt-8 border-t border-border flex flex-col md:flex-row gap-4 items-center justify-between font-medium">
                <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                        <HelpCircle className="w-4 h-4" />
                        Help Center
                    </button>
                    <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group text-rose-500 hover:text-rose-600">
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </button>
                </div>
                <p className="text-xs text-muted-foreground">Version 4.2.0-stable build 2026</p>
            </div>
        </div>
    );
}
