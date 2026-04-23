import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ease-in-out ${
        isScrolled || isMenuOpen
          ? "bg-brand-dark/80 backdrop-blur-xl py-3 md:py-4" 
          : "py-6 md:py-8 bg-transparent"
      }`}>
        {/* Bottom Border Gradient - Only visible on scroll */}
        {(isScrolled && !isMenuOpen) && (
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        )}
        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-[100px] flex items-center justify-between relative z-[110]">
          <div className="flex-1 flex items-center gap-2">
            <span className="text-xl md:text-2xl font-display font-bold tracking-tight">Vox<span className="text-brand-orange">AI</span></span>
          </div>

          {/* Desktop Nav - Centered */}
          <div className={`hidden lg:flex flex-initial absolute left-1/2 -translate-x-1/2 items-center gap-8 transition-all duration-300 ${
            isScrolled 
              ? "px-0" 
              : "px-8 py-3 bg-white/10 backdrop-blur-xl rounded-full"
          }`}>
            <a href="#" className="text-sm font-medium hover:text-brand-orange transition-colors font-sans no-underline">Home</a>
            <a href="#" className="text-sm font-medium hover:text-brand-orange transition-colors font-sans no-underline">Solutions</a>
            <a href="#" className="text-sm font-medium hover:text-brand-orange transition-colors font-sans no-underline">Pricing</a>
            <a href="#" className="text-sm font-medium hover:text-brand-orange transition-colors font-sans no-underline">Resources</a>
          </div>

          <div className="flex-1 flex justify-end">
            <div className="hidden lg:block">
              <button className="bg-gradient-to-r from-brand-orange to-brand-orange-light text-brand-dark px-8 py-2 md:py-2.5 rounded-full font-bold text-sm transition-all outline-none focus:outline-none focus:ring-0 ring-0 flex items-center gap-2 group active:scale-95">
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Mobile/Tablet Menu Toggle */}
            <button 
              className={`lg:hidden p-2 text-white rounded-lg relative z-[120] transition-all outline-none focus:outline-none focus:ring-0 ring-0 ${isMenuOpen ? "bg-white/15 rotate-90" : "bg-white/10"}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile/Tablet Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="lg:hidden fixed inset-0 bg-[#050301] z-[90] flex flex-col p-6 pt-32"
          >
            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 -right-20 w-64 h-64 bg-brand-orange/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 -left-20 w-64 h-64 bg-brand-orange/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="flex flex-col items-center gap-8 relative z-10 w-full">
              <motion.div
                initial="closed"
                animate="open"
                variants={{
                  open: {
                    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                  },
                  closed: {
                    transition: { staggerChildren: 0.05, staggerDirection: -1 }
                  }
                }}
                className="flex flex-col items-center gap-6 w-full"
              >
                {["Home", "Solutions", "Pricing", "Resources"].map((item) => (
                  <motion.a
                    key={item}
                    href="#"
                    onClick={() => setIsMenuOpen(false)}
                    variants={{
                      open: { opacity: 1, y: 0 },
                      closed: { opacity: 0, y: 20 }
                    }}
                    className="text-xl md:text-2xl font-display font-medium tracking-[0.1em] text-white/60 hover:text-brand-orange transition-colors no-underline block py-1"
                  >
                    {item}
                  </motion.a>
                ))}
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="w-full max-w-[220px] pt-8 border-t border-white/5"
              >
                <button className="w-full bg-gradient-to-r from-brand-orange to-brand-orange-light text-brand-dark py-3 rounded-full font-bold text-[10px] uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(242,125,38,0.2)] active:scale-95 transition-all outline-none">
                  Get Started
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
