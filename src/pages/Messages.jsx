import { useState } from "react";
import {
    Search,
    Send,
    MoreVertical,
    Paperclip,
    Smile,
    Circle,
    Phone,
    Video
} from "lucide-react";
import { cn } from "../lib/utils";

const chats = [
    { id: 1, name: "Olivia Wilson", lastMsg: "The order has been received, thanks!", time: "10:30 AM", unread: 2, online: true, initials: "OW" },
    { id: 2, name: "Jackson Lee", lastMsg: "Can I change my delivery address?", time: "09:45 AM", unread: 0, online: false, initials: "JL" },
    { id: 3, name: "Isabella Nguyen", lastMsg: "Sent you the invoice for last month.", time: "Yesterday", unread: 0, online: true, initials: "IN" },
    { id: 4, name: "William Smith", lastMsg: "When will the restock happen?", time: "Feb 09", unread: 0, online: false, initials: "WS" },
    { id: 5, name: "Mia Garcia", lastMsg: "Excellent service, very happy!", time: "Feb 08", unread: 5, online: true, initials: "MG" },
];

const messages = [
    { id: 1, text: "Hello! I have a question about my recent order.", sender: "other", time: "10:25 AM" },
    { id: 2, text: "Sure, Olivia! How can I help you today?", sender: "me", time: "10:26 AM" },
    { id: 3, text: "I wanted to confirm if the delivery address is correct. I moved recently.", sender: "other", time: "10:28 AM" },
    { id: 4, text: "The current address on file is 123 Main St, New York. Is that correct?", sender: "me", time: "10:29 AM" },
    { id: 5, text: "Yes, that's correct! The order has been received, thanks!", sender: "other", time: "10:30 AM" },
];

export function Messages() {
    const [activeChat, setActiveChat] = useState(chats[0]);
    const [msgInput, setMsgInput] = useState("");

    return (
        <div className="h-[calc(100vh-160px)] flex bg-card rounded-2xl border border-border/50 overflow-hidden shadow-lg animate-in fade-in zoom-in-95 duration-500">
            {/* Sidebar - Chat List */}
            <div className="w-full md:w-80 border-r border-border/50 flex flex-col bg-card/50 backdrop-blur-md">
                <div className="p-4 border-b border-border/50">
                    <h2 className="text-xl font-bold text-foreground mb-4 px-2">Messages</h2>
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search chats..."
                            className="flex h-10 w-full rounded-xl border border-input bg-background/50 px-3 py-1 pl-10 text-sm ring-offset-background transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {chats.map((chat) => (
                        <button
                            key={chat.id}
                            onClick={() => setActiveChat(chat)}
                            className={cn(
                                "w-full p-4 flex items-start gap-3 transition-all hover:bg-secondary/50 relative border-l-2",
                                activeChat.id === chat.id ? "bg-secondary border-primary" : "border-transparent"
                            )}
                        >
                            <div className="relative shrink-0">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shadow-sm">
                                    {chat.initials}
                                </div>
                                {chat.online && (
                                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-card" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0 text-left">
                                <div className="flex items-center justify-between mb-0.5">
                                    <p className="font-bold text-sm text-foreground truncate">{chat.name}</p>
                                    <span className="text-[10px] text-muted-foreground whitespace-nowrap">{chat.time}</span>
                                </div>
                                <p className="text-xs text-muted-foreground truncate leading-relaxed">{chat.lastMsg}</p>
                            </div>
                            {chat.unread > 0 && (
                                <div className="shrink-0 w-5 h-5 bg-primary text-[10px] font-bold text-primary-foreground rounded-full flex items-center justify-center shadow-md shadow-primary/20">
                                    {chat.unread}
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="hidden md:flex flex-1 flex-col bg-background/50">
                {/* Chat Header */}
                <div className="p-4 border-b border-border/50 flex items-center justify-between bg-card/80 backdrop-blur-sm sticky top-0 z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                            {activeChat.initials}
                        </div>
                        <div>
                            <p className="font-bold text-sm text-foreground">{activeChat.name}</p>
                            <div className="flex items-center gap-1.5">
                                <div className={cn("w-1.5 h-1.5 rounded-full", activeChat.online ? "bg-emerald-500" : "bg-muted-foreground")} />
                                <span className="text-[10px] text-muted-foreground">{activeChat.online ? "Online" : "Away"}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-1">
                        <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground transition-colors"><Phone className="w-4 h-4" /></button>
                        <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground transition-colors"><Video className="w-4 h-4" /></button>
                        <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground transition-colors"><MoreVertical className="w-4 h-4" /></button>
                    </div>
                </div>

                {/* Message History */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gradient-to-b from-transparent to-primary/5">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={cn(
                                "flex w-full max-w-[80%] animate-in slide-in-from-bottom-2 duration-300",
                                msg.sender === "me" ? "ml-auto flex-row-reverse" : "mr-auto"
                            )}
                        >
                            <div className={cn(
                                "p-4 rounded-2xl text-sm shadow-sm",
                                msg.sender === "me"
                                    ? "bg-primary text-primary-foreground rounded-tr-none"
                                    : "bg-card border border-border/50 text-foreground rounded-tl-none"
                            )}>
                                <p className="leading-relaxed">{msg.text}</p>
                                <p className={cn(
                                    "text-[10px] mt-2 font-medium opacity-60",
                                    msg.sender === "me" ? "text-right" : "text-left"
                                )}>{msg.time}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-card/80 backdrop-blur-sm border-t border-border/50">
                    <div className="flex items-center gap-2 p-2 rounded-xl bg-background/50 border border-border/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                        <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground transition-colors"><Smile className="w-5 h-5" /></button>
                        <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground transition-colors"><Paperclip className="w-5 h-5" /></button>
                        <input
                            type="text"
                            placeholder="Type your message..."
                            value={msgInput}
                            onChange={(e) => setMsgInput(e.target.value)}
                            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2"
                            onKeyDown={(e) => e.key === 'Enter' && setMsgInput("")}
                        />
                        <button
                            onClick={() => setMsgInput("")}
                            className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all active:scale-95 shadow-md shadow-primary/25"
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
