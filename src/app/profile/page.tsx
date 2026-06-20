"use client";

import { motion } from "framer-motion";
import { User, Settings, Video, LogOut, CreditCard } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState("overview");

    const recentStories = [
        { id: 1, title: "The Cosmic Journey", date: "Oct 24, 2026", status: "Completed" },
        { id: 2, title: "Mystery of the Deep", date: "Oct 22, 2026", status: "Completed" },
        { id: 3, title: "Urban Legends", date: "Oct 19, 2026", status: "Failed" },
    ];

    return (
        <div className="flex-1 w-full flex flex-col items-center min-h-[calc(100vh-4rem)] bg-muted/20 py-10 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col md:flex-row gap-8"
                >
                    {/* Sidebar */}
                    <div className="w-full md:w-64 flex-shrink-0">
                        <div className="bg-card border border-border/50 rounded-2xl shadow-sm p-6 backdrop-blur-sm sticky top-24">
                            <div className="flex flex-col items-center mb-8">
                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent mb-4 flex items-center justify-center text-white text-3xl font-bold shadow-inner">
                                    JD
                                </div>
                                <h2 className="text-xl font-bold">John Doe</h2>
                                <p className="text-sm text-foreground/60">Pro Plan</p>
                            </div>

                            <nav className="space-y-2">
                                <button
                                    onClick={() => setActiveTab("overview")}
                                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "overview"
                                            ? "bg-primary/10 text-primary"
                                            : "text-foreground/70 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                        }`}
                                >
                                    <User size={18} />
                                    Overview
                                </button>
                                <button
                                    onClick={() => setActiveTab("stories")}
                                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "stories"
                                            ? "bg-primary/10 text-primary"
                                            : "text-foreground/70 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                        }`}
                                >
                                    <Video size={18} />
                                    My Stories
                                </button>
                                <button
                                    onClick={() => setActiveTab("billing")}
                                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "billing"
                                            ? "bg-primary/10 text-primary"
                                            : "text-foreground/70 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                        }`}
                                >
                                    <CreditCard size={18} />
                                    Billing
                                </button>
                                <button
                                    onClick={() => setActiveTab("settings")}
                                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === "settings"
                                            ? "bg-primary/10 text-primary"
                                            : "text-foreground/70 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                        }`}
                                >
                                    <Settings size={18} />
                                    Settings
                                </button>

                                <div className="h-px bg-border/50 my-4"></div>

                                <Link
                                    href="/"
                                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                                >
                                    <LogOut size={18} />
                                    Sign Out
                                </Link>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        <div className="bg-card border border-border/50 rounded-2xl shadow-sm p-6 sm:p-8 min-h-[400px]">

                            {activeTab === "overview" && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    key="overview"
                                >
                                    <h3 className="text-2xl font-bold mb-6">Dashboard Overview</h3>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                                        <div className="p-4 rounded-xl border border-border bg-background shadow-sm">
                                            <p className="text-sm font-medium text-muted-foreground mb-1">Generated Stories</p>
                                            <p className="text-3xl font-bold">24</p>
                                        </div>
                                        <div className="p-4 rounded-xl border border-border bg-background shadow-sm">
                                            <p className="text-sm font-medium text-muted-foreground mb-1">Total Viewers</p>
                                            <p className="text-3xl font-bold">1.2K</p>
                                        </div>
                                        <div className="p-4 rounded-xl border border-border bg-background shadow-sm">
                                            <p className="text-sm font-medium text-muted-foreground mb-1">Credits Left</p>
                                            <p className="text-3xl font-bold text-primary">156</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="text-lg font-bold">Recent Activity</h4>
                                        <button onClick={() => setActiveTab("stories")} className="text-sm text-primary hover:underline font-medium">View all</button>
                                    </div>

                                    <div className="space-y-3">
                                        {recentStories.map((story) => (
                                            <div key={story.id} className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-background/50 hover:bg-background transition-colors">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                        <Video size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-medium">{story.title}</p>
                                                        <p className="text-xs text-muted-foreground">{story.date}</p>
                                                    </div>
                                                </div>
                                                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${story.status === 'Completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                    }`}>
                                                    {story.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {activeTab === "stories" && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    key="stories"
                                >
                                    <h3 className="text-2xl font-bold mb-6">My Stories</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        View and manage all your generated stories. You can generate new stories from the <Link href="/story" className="text-primary hover:underline font-medium">Story Teller</Link> page.
                                    </p>
                                    {/* Additional detailed list would go here */}
                                </motion.div>
                            )}

                            {activeTab === "settings" && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    key="settings"
                                    className="max-w-md"
                                >
                                    <h3 className="text-2xl font-bold mb-6">Account Settings</h3>

                                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Display Name</label>
                                            <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" defaultValue="John Doe" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Email Address</label>
                                            <input type="email" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2" defaultValue="john.doe@example.com" />
                                        </div>
                                        <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md text-sm font-medium mt-4 transition-colors">
                                            Save Changes
                                        </button>
                                    </form>
                                </motion.div>
                            )}

                            {activeTab === "billing" && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    key="billing"
                                >
                                    <h3 className="text-2xl font-bold mb-6">Billing & Subscription</h3>
                                    <div className="p-6 rounded-xl border border-primary/20 bg-primary/5">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h4 className="font-bold text-lg mb-1">Pro Plan</h4>
                                                <p className="text-sm text-muted-foreground">Billed monthly. Next charge: Nov 24, 2026.</p>
                                            </div>
                                            <span className="font-bold text-xl">$19<span className="text-sm text-muted-foreground font-normal">/mo</span></span>
                                        </div>
                                        <button className="bg-background border border-input hover:bg-accent hover:text-accent-foreground px-4 py-2 rounded-md text-sm font-medium transition-colors">
                                            Manage Subscription
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
