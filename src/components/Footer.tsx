import { Github, Twitter, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="pt-20 pb-10 px-6 md:px-16 lg:px-[100px] bg-[#050301] overflow-hidden relative">
      {/* Subtle Orange Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(242,125,38,0.05)_0%,transparent_60%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 text-center md:text-left">
          <div className="col-span-1 md:col-span-1 flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-6 cursor-pointer group">
              <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
                <span className="font-bold text-brand-dark">V</span>
              </div>
              <span className="text-xl font-display font-bold tracking-tight">VoxAI</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Next-generation AI caller agents delivering human-like intelligence for your business calls.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-[10px] uppercase tracking-widest mb-6 opacity-30">Product</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/40 hover:text-brand-orange transition-colors text-sm font-light">API Documentation</a></li>
              <li><a href="#" className="text-white/40 hover:text-brand-orange transition-colors text-sm font-light">Solutions</a></li>
              <li><a href="#" className="text-white/40 hover:text-brand-orange transition-colors text-sm font-light">Success Stories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-[10px] uppercase tracking-widest mb-6 opacity-30">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/40 hover:text-brand-orange transition-colors text-sm font-light">Contact Sales</a></li>
              <li><a href="#" className="text-white/40 hover:text-brand-orange transition-colors text-sm font-light">About VoxAI</a></li>
              <li>
                <div className="flex gap-4 mt-2 justify-center md:justify-start">
                  <a href="#" className="text-white/20 hover:text-brand-orange transition-all"><Twitter size={18} /></a>
                  <a href="#" className="text-white/20 hover:text-brand-orange transition-all"><Github size={18} /></a>
                  <a href="#" className="text-white/20 hover:text-brand-orange transition-all"><Linkedin size={18} /></a>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-[10px] uppercase tracking-widest mb-6 opacity-30">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/40 hover:text-brand-orange transition-colors text-sm font-light">Privacy Policy</a></li>
              <li><a href="#" className="text-white/40 hover:text-brand-orange transition-colors text-sm font-light">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-[10px] font-mono tracking-widest uppercase">
            © 2026 VOXAI CORP. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-2 text-white/20 text-[10px] uppercase tracking-[0.3em] font-mono">
            <span className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-pulse shadow-[0_0_8px_#F27D26]"></span>
            System: Fully Operational
          </div>
        </div>
      </div>
    </footer>
  );
};
