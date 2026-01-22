"use client";

import GeneratorForm from "@/components/GeneratorForm";
import { Flame, LogOut } from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] flex flex-col">
      {/* Dashboard Navbar */}
      <nav className="w-full border-b border-[var(--color-border)] bg-[var(--color-card)]/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-[var(--color-primary)]" />
            <span className="font-bold tracking-tight">RizzPics.ai <span className="text-[var(--color-primary)] ml-1 text-xs uppercase px-2 py-0.5 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20">Pro</span></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-[var(--color-muted-foreground)] hidden md:block">Welcome back, King</span>
            <button className="p-2 hover:bg-[var(--color-muted)] rounded-full transition-colors" title="Log Out">
              <LogOut className="w-5 h-5 text-[var(--color-muted-foreground)]" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Create Your New Profile</h1>
          <p className="text-[var(--color-muted-foreground)]">Select your vibe and let our AI generate your high-value photos.</p>
        </div>
        
        <GeneratorForm />
      </div>
    </main>
  );
}
