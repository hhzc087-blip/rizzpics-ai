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
import { Share2, Zap } from "lucide-react";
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
      className="w-full max-w-5xl mx-auto p-4 md:p-10 glass-panel rounded-3xl box-glow flex flex-col items-center justify-center min-h-[600px]"
    >
      {/* Header */}
      <div className="text-center mb-12 max-w-3xl">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-[var(--color-primary)] uppercase border border-[var(--color-primary)] rounded-full bg-[var(--color-primary)]/10"
        >
          Analysis Complete
        </motion.div>
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-7xl font-black italic tracking-tighter text-white text-glow mb-4"
        >
          {roast_title.toUpperCase()}
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-300 font-light border-l-4 border-[var(--color-primary)] pl-6 italic"
        >
          "{advice}"
        </motion.p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full items-center">
        
        {/* Radar Chart */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full h-[400px] glass-panel rounded-3xl p-4 relative overflow-hidden group flex items-center justify-center"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-50"></div>
          <div className="absolute top-4 left-6 flex items-center gap-2 text-white font-bold z-10">
            <Zap className="w-5 h-5 text-[var(--color-primary)]" /> 
            Stats Radar
          </div>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
              <PolarGrid stroke="#333" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 14, fontFamily: 'var(--font-oswald)', fontWeight: 'bold' }} />
              <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
              <Radar
                name="Stats"
                dataKey="A"
                stroke="var(--color-primary)"
                strokeWidth={4}
                fill="var(--color-primary)"
                fillOpacity={0.4}
              />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Detailed Scores */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col gap-6"
        >
          <div className="glass-panel rounded-3xl p-8 flex flex-col justify-center gap-4">
             <h3 className="text-xl font-bold mb-2 text-gray-300 font-oswald uppercase tracking-wider">Attribute Breakdown</h3>
             <div className="space-y-5">
               {chartData.map((item, index) => (
                 <motion.div 
                    key={item.subject} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + (index * 0.1) }}
                    className="flex items-center justify-between"
                 >
                   <span className="text-gray-400 font-bold font-oswald tracking-wide text-lg">{item.subject.toUpperCase()}</span>
                   <div className="flex items-center gap-4 flex-1 justify-end">
                     <div className="w-full max-w-[150px] h-3 bg-gray-800 rounded-full overflow-hidden">
                       <div 
                         className={`h-full rounded-full ${item.A >= 8 ? 'bg-[var(--color-primary)] box-glow' : item.A >= 5 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                         style={{ width: `${item.A * 10}%` }}
                       ></div>
                     </div>
                     <span className="font-black text-xl w-8 text-right font-mono text-white">{item.A}</span>
                   </div>
                 </motion.div>
               ))}
             </div>
          </div>
          
          <button 
            onClick={handleShare}
            className="w-full py-5 bg-[var(--color-secondary)] text-white font-bold rounded-2xl hover:brightness-110 transition-all shadow-[0_0_30px_rgba(217,70,239,0.4)] flex items-center justify-center gap-3 group uppercase tracking-widest text-lg font-oswald"
          >
            {copied ? (
              <span>Copied to Clipboard!</span>
            ) : (
              <>
                <Share2 className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                Share Your Results
              </>
            )}
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
