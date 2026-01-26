"use client";

import { useState } from "react";
import { Upload, Check, Lock, Zap, User, Flame, ArrowRight, Menu, X } from "lucide-react";
import RoastSection from "@/components/RoastSection";
import LoginModal from "@/components/LoginModal";
import Link from "next/link";

export default function LandingPage() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToPricing = () => {
    const pricingSection = document.getElementById("pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between bg-[var(--color-background)] text-[var(--color-foreground)]">
      {/* Navbar */}
      <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center relative z-40">
        <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <Flame className="w-8 h-8 text-[var(--color-primary)]" />
          <span>RizzPics.ai</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
           <button onClick={scrollToPricing} className="text-sm font-medium hover:text-[var(--color-primary)] transition-colors">Pricing</button>
           <button 
             onClick={() => setIsLoginOpen(true)}
             className="px-6 py-2 rounded-full border border-[var(--color-border)] hover:bg-[var(--color-muted)] transition-colors cursor-pointer"
           >
             Log In
           </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-black/95 pt-24 px-6 flex flex-col items-center gap-8 md:hidden">
          <button onClick={scrollToPricing} className="text-2xl font-bold hover:text-[var(--color-primary)]">Pricing</button>
          <button 
            onClick={() => {
              setIsLoginOpen(true);
              setIsMobileMenuOpen(false);
            }}
            className="text-2xl font-bold hover:text-[var(--color-primary)]"
          >
            Log In
          </button>
        </div>
      )}

      {/* Hero Section */}
      <section className="w-full max-w-5xl mx-auto px-6 py-20 md:py-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-muted)] text-sm font-medium mb-8 border border-[var(--color-border)]">
          <Zap className="w-4 h-4 text-[var(--color-accent)]" />
          <span>#1 AI Photo Enhancer for Men</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Stop Getting Left-Swiped. <br className="hidden md:block" />
          Turn Your Selfies into Dates.
        </h1>
        <p className="text-xl text-[var(--color-muted-foreground)] max-w-2xl mb-10">
          AI-powered photo enhancement built specifically for men. Fix your lighting, background, and vibe in seconds without looking fake.
        </p>
        <button 
          onClick={scrollToPricing}
          className="group relative px-8 py-4 bg-[var(--color-primary)] hover:bg-blue-600 text-white font-bold text-lg rounded-full transition-all shadow-[0_0_20px_rgba(37,99,235,0.5)] flex items-center gap-2"
        >
          <Upload className="w-5 h-5" />
          Upload Your Photo
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        <p className="mt-4 text-sm text-[var(--color-muted-foreground)]">
          No credit card required for preview.
        </p>
      </section>

      {/* Comparison Section */}
      <section className="w-full bg-[var(--color-card)] py-20 border-y border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">See the Difference</h2>
            <p className="text-[var(--color-muted-foreground)]">Drag the slider to see how we transform average selfies into date magnets.</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <ComparisonSlider />
          </div>
        </div>
      </section>

      {/* Roast Me Section */}
      <section className="w-full max-w-7xl mx-auto px-6 py-24">
        <RoastSection />
      </section>

      {/* Features Grid */}
      <section className="w-full max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Why Men Choose RizzPics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<User className="w-10 h-10 text-[var(--color-primary)]" />}
            title="Identity Consistency"
            description="Our AI preserves your facial features so you still look like you—just your best version. No catfish accusations."
          />
          <FeatureCard 
            icon={<Flame className="w-10 h-10 text-[var(--color-accent)]" />}
            title="Tinder Optimized"
            description="Trained on millions of successful dating profiles to maximize your match rate on Tinder, Hinge, and Bumble."
          />
          <FeatureCard 
            icon={<Lock className="w-10 h-10 text-green-500" />}
            title="Private & Secure"
            description="Your photos are processed securely and deleted from our servers after generation. We value your privacy."
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="w-full max-w-7xl mx-auto px-6 py-24 pb-40">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Simple Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Quick Fix Plan */}
          <div className="p-8 rounded-2xl bg-[var(--color-muted)] border border-[var(--color-border)] flex flex-col relative overflow-hidden group hover:border-[var(--color-primary)] transition-colors">
            <h3 className="text-2xl font-bold mb-2">Quick Fix</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold">$29.99</span>
              <span className="text-[var(--color-muted-foreground)]">/ one-time</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <ListItem>40 Professional AI Photos</ListItem>
              <ListItem>5 Different Styles/Outfits</ListItem>
              <ListItem>High Resolution Download</ListItem>
              <ListItem>24-hour Turnaround</ListItem>
            </ul>
            <a 
              href="https://rizzpics.lemonsqueezy.com/checkout/buy/8a42f823-9358-434b-9b82-cf1aaf75c7ce"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-lg bg-[var(--color-card)] border border-[var(--color-border)] hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] hover:text-white transition-all font-semibold flex items-center justify-center"
            >
              Get Started
            </a>
          </div>

          {/* Dating Coach Plan */}
          <div className="p-8 rounded-2xl bg-[var(--color-card)] border border-[var(--color-primary)] flex flex-col relative overflow-hidden shadow-[0_0_40px_rgba(37,99,235,0.1)]">
            <div className="absolute top-0 right-0 bg-[var(--color-primary)] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
              POPULAR
            </div>
            <h3 className="text-2xl font-bold mb-2 text-[var(--color-primary)]">Dating Coach</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold">$19.99</span>
              <span className="text-[var(--color-muted-foreground)]">/ month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <ListItem>20 New Photos every month</ListItem>
              <ListItem>AI Rizz Chatbot Access</ListItem>
              <ListItem>Profile Bio Generator</ListItem>
              <ListItem>Priority Support</ListItem>
              <ListItem>Cancel Anytime</ListItem>
            </ul>
            <a 
              href="https://rizzpics.lemonsqueezy.com/checkout/buy/7693723c-2fb3-4c43-b3b8-cc6b3547ce36"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-lg bg-[var(--color-primary)] hover:bg-blue-600 text-white font-semibold transition-colors flex items-center justify-center"
            >
              Subscribe Now
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-[var(--color-muted-foreground)]" />
            <span className="font-semibold text-[var(--color-muted-foreground)]">RizzPics.ai</span>
          </div>
          <div className="flex gap-6 text-sm text-[var(--color-muted-foreground)]">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <p className="text-sm text-[var(--color-muted-foreground)]">
            © {new Date().getFullYear()} RizzPics.ai. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Login Modal */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-[var(--color-muted)] border border-[var(--color-border)] hover:bg-[var(--color-card)] transition-colors duration-300">
      <div className="mb-4 bg-[var(--color-card)] w-16 h-16 rounded-xl flex items-center justify-center border border-[var(--color-border)]">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-[var(--color-muted-foreground)] leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3">
      <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
        <Check className="w-3 h-3 text-[var(--color-primary)]" />
      </div>
      <span className="text-gray-300">{children}</span>
    </li>
  );
}

function ComparisonSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = 'touches' in event ? event.touches[0].clientX : (event as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    
    setSliderPosition(Math.min(100, Math.max(0, position)));
  };

  return (
    <div 
      className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-2xl overflow-hidden cursor-ew-resize select-none border-4 border-[var(--color-muted)]"
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={handleMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
      onTouchMove={handleMove}
    >
      {/* After Image (Full width background) */}
      <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
        {/* Placeholder for After Image */}
        <div className="text-center">
           <div className="w-full h-full absolute inset-0 bg-gradient-to-br from-blue-900 to-black opacity-80 z-0"></div>
           <span className="relative z-10 text-white font-bold text-lg bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">AFTER (Professional)</span>
           {/* Simulate a good photo with CSS pattern or gradient */}
           <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent"></div>
        </div>
      </div>

      {/* Before Image (Clipped) */}
      <div 
        className="absolute inset-0 bg-gray-600 flex items-center justify-center border-r-2 border-white"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        {/* Placeholder for Before Image */}
        <div className="text-center w-full">
            <div className="w-full h-full absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 z-0"></div>
            <span className="relative z-10 text-white font-bold text-lg bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">BEFORE (Selfie)</span>
             {/* Simulate a bad photo with noise or dull colors */}
        </div>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_20px_rgba(255,255,255,0.5)] z-20"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-black">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </div>
      </div>
      
      {/* Labels */}
      <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
        <span className="bg-black/60 text-white px-3 py-1 rounded-md text-sm font-medium backdrop-blur-sm">Original</span>
      </div>
      <div className="absolute bottom-4 right-4 z-10 pointer-events-none">
        <span className="bg-[var(--color-primary)] text-white px-3 py-1 rounded-md text-sm font-medium shadow-lg">Enhanced</span>
      </div>
    </div>
  );
}
