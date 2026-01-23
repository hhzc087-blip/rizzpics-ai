"use client";

import { useState, useRef, useEffect } from "react";
import { Send, User, Flame, Dumbbell } from "lucide-react";
import { motion } from "framer-motion";

interface Message {
  role: "user" | "ai";
  content: string;
}

export default function CoachPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: "Sup King. I'm ChadBot. Here to fix your jawline and your life. What's the mission today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg }),
      });
      
      const data = await res.json();
      
      if (data.reply) {
        setMessages(prev => [...prev, { role: "ai", content: data.reply }]);
      } else {
        throw new Error("No reply");
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: "ai", content: "My bad G, connection issues. Try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      {/* Navbar */}
      <nav className="w-full border-b border-[#262626] bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--color-primary)] rounded-lg flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-black" />
            </div>
            <span className="font-bold font-oswald tracking-wide text-lg">AI COACH</span>
          </div>
          <div className="px-3 py-1 bg-[#171717] rounded-full text-xs font-medium text-gray-400 border border-[#262626]">
            Beta Access
          </div>
        </div>
      </nav>

      {/* Chat Area */}
      <div className="flex-1 w-full max-w-4xl mx-auto p-4 flex flex-col">
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar"
        >
          {messages.map((msg, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div 
                className={`max-w-[80%] p-4 rounded-2xl text-sm md:text-base leading-relaxed
                  ${msg.role === "user" 
                    ? "bg-[var(--color-primary)] text-black font-medium rounded-tr-sm" 
                    : "bg-[#171717] border border-[#262626] text-gray-200 rounded-tl-sm"
                  }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-[#171717] border border-[#262626] p-4 rounded-2xl rounded-tl-sm flex gap-1">
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-100"></span>
                <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></span>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about mewing, workouts, or style..."
            className="w-full bg-[#171717] border border-[#262626] rounded-xl pl-4 pr-12 py-4 text-white focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-black rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </main>
  );
}
