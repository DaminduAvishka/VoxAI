import { motion } from "motion/react";
import { ArrowRight, Zap } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="relative py-16 md:py-20 px-6 md:px-16 lg:px-[100px] overflow-hidden bg-[#050301]">
      {/* Subtle Orange Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(242,125,38,0.06)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 rounded-[2.5rem] p-10 md:p-16 text-center backdrop-blur-3xl overflow-hidden relative group">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/20 px-4 py-1.5 rounded-full mb-6">
              <Zap className="w-4 h-4 text-brand-orange fill-brand-orange" />
              <span className="text-[9px] font-bold uppercase tracking-widest text-brand-orange">Limited Pilot Access</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-display font-light tracking-tight leading-none mb-6">
              Ready to <span className="italic">Surgically</span> <br className="hidden md:block" /> 
              Automate Your Growth?
            </h2>
            
            <p className="max-w-xl mx-auto text-white/40 text-xs md:text-sm leading-relaxed mb-10">
              Join 2,500+ enterprises using VoxAI to handle millions of calls with 
              human-like intelligence and zero latency.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <button className="w-full md:w-auto bg-brand-orange hover:bg-brand-orange-light text-brand-dark px-8 py-4 rounded-full font-bold text-[10px] uppercase tracking-widest transition-all shadow-[0_0_25px_rgba(242,125,38,0.2)] active:scale-95 flex items-center justify-center gap-3 group">
                Apply for Priority Access
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full md:w-auto bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-full font-bold text-[10px] uppercase tracking-widest transition-all active:scale-95">
                Calculate Your ROI
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
