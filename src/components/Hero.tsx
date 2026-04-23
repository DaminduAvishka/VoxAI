import { motion, useMotionValue, useTransform, animate, AnimatePresence } from "motion/react";
import { Play } from "lucide-react";
import { useEffect, useState, useMemo } from "react";

const WavyBackground = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40">
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 1440 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[200%] h-full min-w-[2880px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="wave-gradient-aurora" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F27D26" stopOpacity="0" />
              <stop offset="25%" stopColor="#F27D26" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#F27D26" stopOpacity="1" />
              <stop offset="75%" stopColor="#F27D26" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F27D26" stopOpacity="0" />
            </linearGradient>
            <filter id="aurora-glow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Render 12 coordinated thin ribbon layers for a clean, sophisticated look */}
          {[...Array(12)].map((_, i) => (
            <motion.path
              key={i}
              // A long path that spans significantly more than the viewBox for seamless tiling
              d="M0 300 C 240 100 480 500 720 300 C 960 100 1200 500 1440 300 C 1680 100 1920 500 2160 300 C 2400 100 2640 500 2880 300"
              stroke="url(#wave-gradient-aurora)"
              strokeWidth={1 + i * 0.2}
              strokeLinecap="round"
              fill="none"
              animate={{
                x: [0, -720], // Perfectly tiling move
                y: [0, Math.sin(i) * 40, 0],
                opacity: [0.15, 0.45, 0.15]
              }}
              transition={{
                x: {
                  duration: 20 + i * 3,
                  repeat: Infinity,
                  ease: "linear"
                },
                y: {
                  duration: 6 + i,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                opacity: {
                  duration: 5 + i,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              style={{
                filter: "url(#aurora-glow)",
                translateY: (i - 6) * 20
              }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
};

export const Hero = () => {
  const [phase, setPhase] = useState<"typing" | "complete">("typing");
  const [showLineBreak, setShowLineBreak] = useState(false);
  const [displayText1, setDisplayText1] = useState("");
  const [displayText2, setDisplayText2] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  
  const line1 = "Automate Every Call ";
  const line2 = "With Human Intelligence";
  const fullText = line1 + line2;
  
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  
  const text1 = useTransform(rounded, (latest) => fullText.slice(0, Math.min(latest, line1.length)));
  const text2 = useTransform(rounded, (latest) => latest > line1.length ? fullText.slice(line1.length, latest) : "");

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener('resize', handleResize);

    const unsub1 = text1.on("change", (v) => setDisplayText1(v));
    const unsub2 = text2.on("change", (v) => setDisplayText2(v));
    
    const controls = animate(count, fullText.length, {
      type: "tween",
      duration: 3.5,
      ease: "linear",
      onUpdate: (latest) => {
        if (latest >= line1.length) setShowLineBreak(true);
      },
      onComplete: () => setPhase("complete"),
    });
    
    return () => {
      window.removeEventListener('resize', handleResize);
      unsub1();
      unsub2();
      controls.stop();
    };
  }, []);

  return (
    <main className="relative min-h-[100dvh] flex items-center justify-center pt-24 md:pt-20 pb-20 md:pb-16 px-6 md:px-16 lg:px-[100px] bg-[#050301] overflow-hidden">
      {/* Background Animation */}
      <WavyBackground />
      
      {/* Subtle Orange Glow Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(242,125,38,0.05)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full mb-8 md:mb-6 shadow-xl"
        >
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <img 
                key={i}
                src={`https://picsum.photos/seed/user${i}/32/32`} 
                alt="User" 
                className="w-5 h-5 rounded-full border-2 border-brand-dark"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
          <span className="text-[10px] md:text-xs font-semibold text-white/80">
            Trusted by <span className="text-white">2,500+</span> teams worldwide
          </span>
        </motion.div>

        {/* Headline with Unified Typing Animation */}
        <div className="relative mb-6 md:mb-4 min-h-[100px] sm:min-h-[140px] md:min-h-[130px] flex items-center justify-center">
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-display font-thin tracking-tight leading-[1.2] md:leading-[1.1] max-w-3xl"
          >
            <motion.span>{displayText1}</motion.span>{showLineBreak && <br className="hidden md:block" />}<span className="inline text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-orange-light">{displayText2}</span>{(!(phase === "complete" && isMobile)) && (
              <motion.span
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 0.8, 
                  times: [0, 0.5, 0.5, 1],
                  ease: "linear" 
                }}
                className="inline-block w-[2px] md:w-[4px] h-[0.7em] ml-1 bg-brand-orange align-middle mb-1 md:mb-2 shadow-[0_0_10px_rgba(242,125,38,0.5)]"
              />
            )}</motion.h1>
        </div>

        {/* Subheadline & CTAs fade in smoothly */}
        <div className="min-h-[160px]">
          <AnimatePresence>
            {phase === "complete" && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              >
                <motion.p className="text-xs sm:text-base md:text-lg text-white/60 max-w-lg mx-auto mb-10 md:mb-8 leading-relaxed font-light tracking-wide">
                  VoxAI handles your outbound and inbound calls with natural, human-like intelligence. 
                  Scale your operations without increasing headcount or compromising quality.
                </motion.p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                  <button className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-light text-brand-dark px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(242,125,38,0.2)] active:scale-95">
                    Start Automating
                  </button>
                  <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 group active:scale-95">
                    <Play className="w-3.5 h-3.5 fill-current transition-transform group-hover:scale-110" />
                    Watch Demo
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

    </main>
  );
};
