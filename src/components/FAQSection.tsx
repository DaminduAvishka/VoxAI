import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const FAQItem = ({ question, answer, index }: { question: string, answer: string, index: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-white/5 last:border-0"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex items-center justify-between text-left group gap-4"
      >
        <span className={`text-lg md:text-xl font-display transition-colors duration-300 ${isOpen ? "text-brand-orange" : "text-white/70 group-hover:text-white"}`}>
          {question}
        </span>
        <div className={`shrink-0 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-brand-orange border-brand-orange text-brand-dark" : "text-white/40 group-hover:border-white/20"}`}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-white/40 text-[13px] md:text-sm leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const FAQSection = () => {
  const faqs = [
    {
      question: "How human-like is the AI truly?",
      answer: "Our neural vocal engine uses proprietary latency-reduction and natural prosody algorithms. It handles interruptions, emotional nuances, and filler words exactly like a trained agent."
    },
    {
      question: "Can I integrate it with my current CRM?",
      answer: "Yes. VoxAI has native integrations for Salesforce, HubSpot, and Zapier. We can also build custom webhooks for any proprietary internal system."
    },
    {
      question: "What is the typical setup time?",
      answer: "For standard use cases, syncing your data and activating the neural engine takes less than 48 hours. Enterprise deployments typically take 1-2 weeks."
    },
    {
      question: "Does it handle multiple languages?",
      answer: "Currently, we support high-fidelity interactions in English, Spanish, French, and German, with 20+ more languages in beta."
    }
  ];

  return (
    <section className="relative py-16 md:py-20 px-6 md:px-16 lg:px-[100px] bg-[#050301] overflow-hidden">
      {/* Subtle Orange Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(242,125,38,0.03)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <header className="mb-10 text-center">
            <span className="uppercase tracking-[0.4em] text-brand-orange font-bold text-[9px] mb-3 block">Knowledge Base</span>
            <h2 className="text-3xl md:text-5xl font-display font-light tracking-tight mb-4">
                Common <span className="italic">Questions.</span>
            </h2>
        </header>

        <div className="bg-white/[0.02] border border-white/5 rounded-[2rem] p-6 md:p-10 backdrop-blur-3xl shadow-2xl">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} index={index} />
          ))}
        </div>
        
        <div className="mt-10 text-center">
            <p className="text-white/30 text-[10px] mb-6">Can't find what you're looking for?</p>
            <button className="px-6 py-2.5 rounded-full border border-white/10 text-white font-bold text-[9px] tracking-widest uppercase hover:bg-white hover:text-brand-dark transition-all">
                Contact Engineering Team
            </button>
        </div>
      </div>
    </section>
  );
};
