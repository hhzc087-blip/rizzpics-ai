"use client";

import { useState } from "react";
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from "recharts";
import { Share2, ShoppingCart, ExternalLink, Zap } from "lucide-react";
import { motion } from "framer-motion";

interface Scores {
  jawline: number;
  skin: number;
  hair: number;
  eyes: number;
  masculinity: number;
}

interface LooksmaxReportProps {
  data: {
    scores: Scores;
    roast_title: string;
    advice: string;
  };
}

export default function LooksmaxReport({ data }: LooksmaxReportProps) {
  const [copied, setCopied] = useState(false);

  const { scores, roast_title, advice } = data;

  // Prepare data for Radar Chart
  const chartData = [
    { subject: "Jawline", A: scores.jawline, fullMark: 10 },
    { subject: "Skin", A: scores.skin, fullMark: 10 },
    { subject: "Hair", A: scores.hair, fullMark: 10 },
    { subject: "Eyes", A: scores.eyes, fullMark: 10 },
    { subject: "Masc", A: scores.masculinity, fullMark: 10 },
  ];

  // Affiliate Logic
  const recommendations = [];

  if (scores.skin < 7) {
    recommendations.push({
      title: "Fix Your Skin Barrier",
      product: "CeraVe Hydrating Facial Cleanser",
      desc: "Stop using 3-in-1 soap. This is the bare minimum for clear skin.",
      link: "https://amazon.com/dp/B01MSSDEPK", // Placeholder
      color: "border-[var(--color-primary)] shadow-[var(--color-primary)]/20",
      btnColor: "bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-black"
    });
  }

  if (scores.hair < 7) {
    recommendations.push({
      title: "Save Your Hairline",
      product: "Hims 5% Minoxidil Solution",
      desc: "It's not 'maturing', it's receding. Start this ASAP.",
      link: "https://amazon.com/dp/B00JOPYQYM", // Placeholder
      color: "border-red-500 shadow-red-500/20",
      btnColor: "bg-red-600 hover:bg-red-700 text-white"
    });
  }

  if (scores.jawline < 7) {
    recommendations.push({
      title: "Chisel Your Jaw",
      product: "Jawliner Fitness Gum",
      desc: "Weak chin is a choice. Train your masseters while you code.",
      link: "https://amazon.com/dp/B08XMW1L2Z", // Placeholder
      color: "border-[var(--color-secondary)] shadow-[var(--color-secondary)]/20",
      btnColor: "bg-[var(--color-secondary)] hover:bg-fuchsia-600 text-white"
    });
  }

  // Fallback if scoring high on everything
  if (recommendations.length === 0) {
    recommendations.push({
      title: "Maintain The Mog",
      product: "Silk Pillowcase",
      desc: "Protect your high-value face while you sleep.",
      link: "https://amazon.com/dp/B00KDL108M",
      color: "border-purple-500 shadow-purple-500/20",
      btnColor: "bg-purple-600 hover:bg-purple-700 text-white"
    });
  }

  const handleShare = () => {
    navigator.clipboard.writeText(`I got roasted by RizzPics.ai: "${roast_title}". My Jawline is ${scores.jawline}/10.`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto p-4 md:p-8 glass-panel rounded-3xl box-glow"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block px-3 py-1 mb-2 text-xs font-bold tracking-widest text-[var(--color-primary)] uppercase border border-[var(--color-primary)] rounded-full bg-[var(--color-primary)]/10"
        >
          Analysis Complete
        </motion.div>
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-6xl font-black italic tracking-tighter text-white text-glow mb-2"
        >
          {roast_title.toUpperCase()}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto font-light border-l-2 border-[var(--color-primary)] pl-4 italic"
        >
          "{advice}"
        </motion.p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
        
        {/* Radar Chart Section */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="md:col-span-7 glass-panel rounded-2xl p-6 relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-50"></div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
            <Zap className="w-5 h-5 text-[var(--color-primary)]" /> 
            Stats Radar
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#333" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12, fontFamily: 'var(--font-oswald)' }} />
                <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
                <Radar
                  name="Stats"
                  dataKey="A"
                  stroke="var(--color-primary)"
                  strokeWidth={3}
                  fill="var(--color-primary)"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Scores List Section */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="md:col-span-5 flex flex-col gap-4"
        >
          <div className="glass-panel rounded-2xl p-6 flex-1 flex flex-col justify-center">
             <h3 className="text-lg font-bold mb-4 text-gray-300">Detailed Breakdown</h3>
             <div className="space-y-3">
               {chartData.map((item, index) => (
                 <motion.div 
                    key={item.subject} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + (index * 0.1) }}
                    className="flex items-center justify-between"
                 >
                   <span className="text-gray-400 font-medium font-oswald tracking-wide">{item.subject.toUpperCase()}</span>
                   <div className="flex items-center gap-3">
                     <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden">
                       <div 
                         className={`h-full rounded-full ${item.A >= 8 ? 'bg-[var(--color-primary)]' : item.A >= 5 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                         style={{ width: `${item.A * 10}%` }}
                       ></div>
                     </div>
                     <span className="font-bold w-6 text-right font-mono">{item.A}</span>
                   </div>
                 </motion.div>
               ))}
             </div>
          </div>
          
          <button 
            onClick={handleShare}
            className="w-full py-4 bg-[var(--color-secondary)] text-white font-bold rounded-xl hover:brightness-110 transition-all shadow-[0_0_20px_rgba(217,70,239,0.3)] flex items-center justify-center gap-2 group uppercase tracking-wider"
          >
            {copied ? (
              <span>Copied!</span>
            ) : (
              <>
                <Share2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Share Analysis
              </>
            )}
          </button>
        </motion.div>
      </div>

      {/* Affiliate Section */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="space-y-4"
      >
        <h3 className="text-xl font-bold mb-2 flex items-center gap-2 text-[var(--color-primary)]">
          <ShoppingCart className="w-5 h-5" />
          Looksmaxxing Protocol
        </h3>
        <p className="text-gray-400 text-sm mb-4">Based on your analysis, we recommend this routine to increase your SMV.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((item, index) => (
            <div 
              key={index} 
              className={`p-5 rounded-2xl glass-panel border ${item.color} flex flex-col justify-between transition-transform hover:-translate-y-1 duration-300 glass-panel-hover`}
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">{item.title}</div>
                <h4 className="text-lg font-bold mb-2 text-white font-oswald tracking-wide">{item.product}</h4>
                <p className="text-sm text-gray-400 mb-4">{item.desc}</p>
              </div>
              <a 
                href={item.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`w-full py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all uppercase tracking-wider ${item.btnColor}`}
              >
                Buy Now <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
