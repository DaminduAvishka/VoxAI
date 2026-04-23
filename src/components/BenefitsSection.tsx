import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { 
  Shield, 
  Zap, 
  Settings, 
  TrendingUp, 
  Clock, 
  MousePointer2,
  Lock,
  Globe,
  Plus
} from "lucide-react";

const BenefitRow = ({ feature, benefit, index }: { feature: string, benefit: string, index: number }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group py-5 border-b border-white/5 hover:bg-white/[0.02] transition-colors px-4 -mx-4 rounded-xl"
    >
      <div className="flex items-center gap-3 mb-1">
        <div className="w-1 h-1 rounded-full bg-brand-orange group-hover:scale-125 transition-transform" />
        <h4 className="text-lg font-display font-medium text-white group-hover:text-brand-orange transition-colors">
          {feature}
        </h4>
      </div>
      <p className="text-sm text-white/30 leading-relaxed group-hover:text-white/50 transition-colors pl-4">
        {benefit}
      </p>
    </motion.div>
  );
};

const EfficiencyVisual = () => {
    const [saved, setSaved] = useState(42);
    
    return (
        <div className="relative group">
            <div className="bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-[2rem] p-6 md:p-10 overflow-hidden shadow-2xl">
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-6">
                        <Zap className="w-3.5 h-3.5 text-brand-orange" />
                        <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40">Performance_Metrics</span>
                    </div>

                    <h3 className="text-2xl md:text-4xl font-display mb-8">
                        Why We <br/>
                        <span className="text-brand-orange italic font-normal text-3xl md:text-5xl">Lead.</span>
                    </h3>

                    <div className="space-y-10">
                        <div className="relative">
                            <div className="flex justify-between items-end mb-3">
                                <span className="text-[9px] uppercase tracking-widest text-white/30 font-bold">Success Rate</span>
                                <span className="text-2xl font-display text-white">99.8%</span>
                            </div>
                            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "99.8%" }}
                                    transition={{ duration: 1.5, ease: "circOut" }}
                                    className="h-full bg-brand-orange" 
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <div className="text-[8px] uppercase tracking-widest text-white/30 font-bold leading-none">Time Reclaimed</div>
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    className="text-3xl font-display text-white"
                                >
                                    {saved}<span className="text-brand-orange text-base ml-0.5">h+</span>
                                </motion.div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-[8px] uppercase tracking-widest text-white/30 font-bold leading-none">Cost Drop</div>
                                <motion.div 
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    className="text-3xl font-display text-white"
                                >
                                    74<span className="text-white/40 text-sm ml-0.5">%</span>
                                </motion.div>
                            </div>
                        </div>
                        
                        <button 
                            onMouseEnter={() => setSaved(saved + 1)}
                            className="w-full py-4 rounded-xl bg-white/[0.03] border border-white/5 text-white font-bold text-[9px] tracking-widest uppercase hover:bg-brand-orange hover:text-brand-dark transition-all active:scale-95 flex items-center justify-center gap-3"
                        >
                            Analyze Your Impact
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const BenefitsSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.99, 1]);

  const items = [
    {
      feature: "Neural Capture",
      benefit: "Qualify every prospect within seconds, 24/7."
    },
    {
      feature: "Silent Sync",
      benefit: "Direct integration with CRM. No manual entry."
    },
    {
      feature: "Live ROI",
      benefit: "Surgical visibility into claimed revenue."
    }
  ];

  return (
    <section ref={containerRef} className="relative py-16 md:py-24 px-6 md:px-16 lg:px-[100px] bg-[#050301] overflow-hidden">
      {/* Subtle Orange Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(242,125,38,0.03)_0%,transparent_60%)] pointer-events-none" />
      
      <motion.div 
        style={{ opacity, scale }}
        className="max-w-6xl mx-auto relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Persuasion Engine Visual */}
          <div className="lg:sticky lg:top-32 order-2 lg:order-1">
            <EfficiencyVisual />
          </div>

          {/* Right: Content & Features Grid */}
          <div className="space-y-8 order-1 lg:order-2 lg:pt-4">
            <div>
              <span className="uppercase tracking-[0.3em] text-brand-orange font-bold text-[9px] mb-3 block">Advantage</span>
              <h2 className="text-3xl md:text-5xl font-display font-light tracking-tight leading-tight mb-4">
                Beyond <span className="italic">Competition.</span>
              </h2>
              <p className="max-w-xs text-white/30 text-[11px] leading-relaxed">
                We pair innovation with measurable impact on your bottom line performance.
              </p>
            </div>

            <div className="space-y-1">
              <div className="grid grid-cols-1 border-b border-white/5 pb-2 mb-2">
                  <span className="text-[9px] uppercase tracking-[0.4em] text-white/20 font-bold">Strategic Impact</span>
              </div>
              {items.map((item, index) => (
                <BenefitRow key={index} {...item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
