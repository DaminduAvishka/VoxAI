import { motion } from "motion/react";
import { 
  BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip,
  Cell, PieChart, Pie
} from "recharts";
import { Clock, Database, RefreshCw, AlertCircle, TrendingDown, Users, Zap } from "lucide-react";

const ProblemVisual = () => {
    const data = [
      { name: 'Human', cost: 100, color: '#444' },
      { name: 'VoxAI', cost: 12, color: '#F27D26' }
    ];

    const funnelData = [
      { name: 'Leads', value: 100, fill: '#333' },
      { name: 'Contacted', value: 40, fill: '#555' },
      { name: 'Closed', value: 5, fill: '#F27D26' }
    ];

    return (
        <div className="w-full h-full flex flex-col gap-6 md:gap-8 justify-center p-4">
            {/* Efficiency Matrix */}
            <div className="grid grid-cols-2 gap-4">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm"
                >
                    <div className="flex items-center gap-2 mb-4 text-brand-orange">
                        <TrendingDown className="w-4 h-4" />
                        <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Manual Cost</span>
                    </div>
                    <div className="h-32 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <Bar dataKey="cost" radius={[4, 4, 0, 0]}>
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm flex flex-col justify-between"
                >
                    <div className="flex items-center gap-2 mb-2 text-white/40">
                        <Users className="w-4 h-4" />
                        <span className="text-[10px] font-bold uppercase tracking-widest leading-none">Lead Fatigue</span>
                    </div>
                    <div className="space-y-4">
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: "85%" }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="h-full bg-red-500/50" 
                            />
                        </div>
                        <div className="flex justify-between items-end">
                            <span className="text-2xl font-display text-white">85%</span>
                            <span className="text-[10px] text-white/20 uppercase font-bold tracking-tighter mb-1">Human Cap</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Central Analysis Dashboard */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-black/40 border border-white/10 rounded-[2.5rem] p-8 relative overflow-hidden group shadow-2xl"
            >
                <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                    <Database className="w-32 h-32 text-white" />
                </div>
                
                <div className="relative z-10">
                    <div className="flex justify-between items-center mb-8">
                       <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-brand-orange animate-pulse shadow-[0_0_10px_#F27D26]" />
                            <span className="text-xs font-mono text-white/60 tracking-widest">ERROR_LOG_012</span>
                       </div>
                       <Zap className="w-4 h-4 text-brand-orange" />
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="w-32 h-32 shrink-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={funnelData}
                                        innerRadius={30}
                                        outerRadius={45}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {funnelData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.fill} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        
                        <div className="flex-1 space-y-4">
                            <h4 className="text-xl font-display">The Drop-off Crisis</h4>
                            <p className="text-white/40 text-xs leading-relaxed max-w-sm">
                                Manual teams lose 95% of leads between acquisition and closing. Our neural agents bridge the gap instantly.
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Bottom Status Ticker */}
            <div className="flex justify-between items-center px-4 opacity-30 text-[10px] font-mono tracking-[0.3em] uppercase">
                <div className="flex gap-4">
                    <span>CPU: 4%</span>
                    <span>HUMAN: 100% (LIMIT)</span>
                </div>
                <div className="animate-pulse">System Overload Detected</div>
            </div>
        </div>
    );
};

export const ProblemSection = () => {
    // ... items as before
  const painPoints = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Soul-Crushing Manual Outreach",
      description: "Spending 40+ hours a week on repetitive cold calls and follow-ups instead of closing deals."
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Fragmented Lead Data",
      description: "Managing leads across spreadsheets, emails, and sticky notes leads to missed opportunities."
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Inconsistent Follow-ups",
      description: "Human fatigue leads to dropped balls. 70% of leads go cold because of poor follow-up timing."
    },
    {
      icon: <AlertCircle className="w-6 h-6" />,
      title: "The 'Human Error' Tax",
      description: "Misspoken details, typos, and forgotten context damage your brand's reputation with every call."
    }
  ];

  return (
    <section className="relative py-24 md:py-32 px-6 md:px-16 lg:px-[100px] overflow-hidden bg-[#050301]">
      {/* Subtle Orange Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(242,125,38,0.03)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left: Interactive Analysis Dashboard */}
        <div className="relative order-2 lg:order-1 flex items-center justify-center">
          <ProblemVisual />
        </div>

        {/* Right: Pain Points */}
        <div className="order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="uppercase tracking-[0.2em] text-brand-orange font-bold text-xs mb-4 block">
              The Reality of Manual Scales
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-thin tracking-tight mb-8 leading-tight">
              Scaling shouldn't feel like <span className="text-white font-normal italic">suffering.</span>
            </h2>
            
            <div className="space-y-8">
              {painPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange/10 group-hover:border-brand-orange/20 transition-all">
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2 text-white/90 group-hover:text-white transition-colors">
                      {point.title}
                    </h4>
                    <p className="text-white/40 leading-relaxed text-sm">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
