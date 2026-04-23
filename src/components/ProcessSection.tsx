import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LineChart, Line, AreaChart, Area, 
  ResponsiveContainer, YAxis, XAxis, Tooltip 
} from "recharts";
import { 
  Zap, 
  Link as LinkIcon, 
  BarChart3, 
  ArrowRight,
  Database,
  Cpu,
  Trophy
} from "lucide-react";

// Mock data for the graphs
const generateData = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    name: i,
    val: Math.floor(Math.random() * 50) + 10 + (i * 2)
  }));
};

// Individual Visual Components for each step
const Step1Visual = () => (
  <div className="relative w-full h-40 flex items-center justify-center bg-white/[0.02] rounded-2xl border border-white/5 overflow-hidden group">
    <div className="absolute inset-0 bg-[#050301]/40 backdrop-blur-sm" />
    <div className="relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[0, 120, 240].map((rotation, i) => (
          <motion.div 
            key={i} 
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute w-32 h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" 
            style={{ rotate: `${rotation}deg` }} 
          />
        ))}
      </div>
      <div className="relative bg-[#050301] p-5 rounded-2xl border border-brand-orange/30 shadow-[0_0_20px_rgba(242,125,38,0.1)]">
        <Database className="w-8 h-8 text-brand-orange" />
      </div>
    </div>
  </div>
);

const Step2Visual = () => (
  <div className="relative w-full h-40 flex items-center justify-center bg-white/[0.02] rounded-2xl border border-white/5 overflow-hidden">
    <div className="absolute inset-0 bg-[#050301]/40 backdrop-blur-sm" />
    <div className="w-full h-full p-6">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={generateData().slice(0, 10)}>
          <defs>
            <linearGradient id="gridWave" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F27D26" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#F27D26" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area 
            type="stepAfter" 
            dataKey="val" 
            stroke="#F27D26" 
            strokeWidth={1}
            fill="url(#gridWave)" 
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
    <div className="absolute top-4 right-6 flex items-center gap-2">
      <div className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
      <span className="text-[8px] font-mono text-white/40 uppercase tracking-tighter">AI_Processing</span>
    </div>
  </div>
);

const Step3Visual = () => (
  <div className="relative w-full h-40 flex items-center justify-center bg-white/[0.02] rounded-2xl border border-white/5 overflow-hidden">
    <div className="absolute inset-0 bg-[#050301]/40 backdrop-blur-sm" />
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      className="relative flex flex-col items-center"
    >
      <div className="bg-brand-orange/10 p-4 rounded-xl border border-brand-orange/20 mb-3 shadow-[0_0_20px_rgba(242,125,38,0.1)]">
        <Trophy className="w-8 h-8 text-brand-orange" />
      </div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(i => (
          <motion.div 
            key={i}
            animate={{ height: [4, 12, 4] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
            className="w-1 bg-brand-orange/40 rounded-full"
          />
        ))}
      </div>
    </motion.div>
  </div>
);

export const ProcessSection = () => {
  const steps = [
    {
      id: 1,
      title: "Sync Sources",
      description: "Seamlessly connect your existing CRM, databases, and communication channels to build a comprehensive neural landscape.",
      icon: <LinkIcon className="w-5 h-5" />,
      visual: <Step1Visual />
    },
    {
      id: 2,
      title: "Neural Mapping",
      description: "Our core engine identifies conversational patterns and automates high-intent follow-ups with surgical precision.",
      icon: <Zap className="w-5 h-5" />,
      visual: <Step2Visual />
    },
    {
      id: 3,
      title: "Automated Scale",
      description: "Watch your output explode. Scale operations instantly and witness a measurable impact on your closing rates.",
      icon: <BarChart3 className="w-5 h-5" />,
      visual: <Step3Visual />
    }
  ];

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-16 lg:px-[100px] bg-[#050301] overflow-hidden">
      {/* Subtle Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(242,125,38,0.02)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-20 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="uppercase tracking-[0.5em] text-brand-orange font-bold text-[9px] mb-4 block"
          >
            Efficiency_Standard.sys
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-light tracking-tight mb-6"
          >
            Built for <span className="italic text-brand-orange">Performance.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-sm md:text-base max-w-xl mx-auto leading-relaxed"
          >
            We've distilled complex AI integration into a surgical three-step protocol designed for zero friction and absolute scale.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="bg-white/[0.02] border border-white/5 rounded-[2rem] p-8 h-full flex flex-col transition-all duration-500 hover:bg-white/[0.04] hover:border-white/10 hover:-translate-y-2">
                {/* Visual Area */}
                <div className="mb-8">
                  {step.visual}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-brand-orange/10 text-brand-orange">
                      {step.icon}
                    </div>
                    <span className="text-[10px] font-mono text-white/20 font-bold">STAGE_0{step.id}</span>
                  </div>
                  <h3 className="text-2xl font-display text-white mb-4 leading-tight group-hover:text-brand-orange transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-white/30 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Arrow Accent */}
                <div className="mt-8 flex justify-end">
                  <ArrowRight className="w-5 h-5 text-white/10 group-hover:text-brand-orange group-hover:translate-x-1 transition-all" />
                </div>
              </div>
              
              {/* Subtle Shadow Glow */}
              <div className="absolute inset-x-8 -bottom-2 h-8 bg-brand-orange/5 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
