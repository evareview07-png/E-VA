
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, TrendingUp, ShieldCheck, ChevronRight, Award, X, Bot, CheckCircle2, AlertCircle } from 'lucide-react';
import { useSettings } from '../../SettingsContext';
import { banks, BankRecommendation } from '../../data/banks';
import { cn } from '../../lib/utils';
import useSound from 'use-sound';

export default function MarketRecommendations() {
  const { country, city, region } = useSettings();
  const [playClick] = useSound('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
  const [selectedBank, setSelectedBank] = useState<BankRecommendation | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const filteredBanks = banks.filter(b => {
    if (city && b.city?.toLowerCase() === city.toLowerCase()) return true;
    return b.region === country;
  }).sort((a, b) => {
    const grades = { 'AAA': 4, 'AA': 3, 'A': 2, 'B': 1 };
    return (grades[b.grade as keyof typeof grades] || 0) - (grades[a.grade as keyof typeof grades] || 0);
  });

  const handleBankClick = (bank: BankRecommendation) => {
    playClick();
    setSelectedBank(bank);
    setIsAnalyzing(true);
    // Simulate AI thinking
    setTimeout(() => setIsAnalyzing(false), 1500);
  };

  return (
    <div className="space-y-12 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="text-5xl font-display font-black mb-3 tracking-tighter">
            Banking <span className="text-teal">Intelligence</span>
          </h2>
          <p className="text-neutral-500 text-sm font-mono uppercase tracking-[0.3em] font-bold">
            Localized Nodes: {city?.toUpperCase() || country} CLUSTER
          </p>
        </div>
        <div className="px-5 py-3 rounded-2xl bg-teal/5 border border-teal/20 text-teal text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3 backdrop-blur-xl">
           <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
           Market Telemetry Active
        </div>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBanks.length > 0 ? (
          filteredBanks.map((bank, i) => (
            <motion.div 
              key={bank.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass p-10 rounded-[48px] border-white/5 group hover:border-teal/40 hover:shadow-[0_20px_50px_rgba(0,245,255,0.1)] transition-all relative overflow-hidden cursor-pointer"
              onClick={() => handleBankClick(bank)}
            >
              <div className="absolute top-8 right-8">
                 <div className={cn(
                   "px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase border backdrop-blur-md",
                   bank.grade === 'AAA' ? "bg-teal/10 border-teal/30 text-teal" : "bg-gold/10 border-gold/30 text-gold"
                 )}>
                   {bank.grade}
                 </div>
              </div>

              <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center text-neutral-400 mb-8 group-hover:bg-teal group-hover:text-obsidian transition-all duration-500 shadow-inner">
                <Landmark className="w-8 h-8" />
              </div>

              <h3 className="text-3xl font-display font-black mb-1 leading-none group-hover:text-teal transition-colors">{bank.name}</h3>
              <p className="text-[11px] text-neutral-500 font-black uppercase tracking-[0.2em] mb-8">{bank.bestFor}</p>

              <div className="space-y-8">
                <div className="p-5 rounded-[28px] bg-white/[0.03] border border-white/5 group-hover:border-teal/20 transition-all">
                   <div className="flex items-center gap-2 mb-3">
                      <Bot className="w-3.5 h-3.5 text-teal" />
                      <span className="text-[10px] text-neutral-500 font-black uppercase tracking-widest">Neevy Insight</span>
                   </div>
                   <p className="text-xs text-neutral-300 italic font-light leading-relaxed">"{bank.analogy}"</p>
                </div>

                <div className="flex justify-between items-end">
                   <div className="space-y-1">
                      <span className="text-[10px] text-neutral-500 font-black uppercase tracking-widest block opacity-70">Reference Rate</span>
                      <span className="text-3xl font-display font-black text-white">{bank.interestRate}</span>
                   </div>
                   <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-neutral-500 group-hover:bg-teal group-hover:text-obsidian group-hover:rotate-45 transition-all duration-500">
                     <ChevronRight className="w-6 h-6" />
                   </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-40 text-center glass rounded-[60px] border-white/5">
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="inline-block"
             >
                <Landmark className="w-16 h-16 text-neutral-800 mb-6" />
             </motion.div>
             <p className="text-neutral-500 font-display italic text-2xl uppercase tracking-widest">Scanning local nodes...</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedBank && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBank(null)}
              className="absolute inset-0 bg-obsidian/90 backdrop-blur-2xl"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative w-full max-w-4xl glass rounded-[60px] border-white/10 overflow-hidden shadow-[0_0_100px_rgba(0,245,255,0.1)] flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedBank(null)}
                className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all z-10"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Left Column: Context */}
              <div className="w-full md:w-1/3 p-10 bg-white/[0.02] border-r border-white/5 flex flex-col justify-between">
                <div>
                   <div className="w-16 h-16 rounded-3xl bg-teal flex items-center justify-center text-obsidian mb-8">
                      <Landmark className="w-8 h-8" />
                   </div>
                   <h2 className="text-4xl font-display font-black mb-2 leading-none">{selectedBank.name}</h2>
                   <div className="px-3 py-1 bg-teal/10 border border-teal/20 rounded-full inline-block mb-8">
                      <span className="text-[10px] font-black text-teal uppercase tracking-widest">{selectedBank.grade} CLASSIFICATION</span>
                   </div>
                   
                   <div className="space-y-6">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-neutral-500">
                            <TrendingUp className="w-5 h-5" />
                         </div>
                         <div>
                            <span className="text-[9px] text-neutral-600 font-bold uppercase tracking-widest block">Reference</span>
                            <span className="text-lg font-black text-white">{selectedBank.interestRate}</span>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="pt-10">
                   <p className="text-[10px] text-neutral-600 font-medium tracking-widest uppercase mb-4">Localized Cluster</p>
                   <p className="text-neutral-400 font-light text-sm italic leading-relaxed">
                     "{selectedBank.reason}"
                   </p>
                </div>
              </div>

              {/* Right Column: AI Analysis */}
              <div className="flex-1 p-10 space-y-10 overflow-y-auto max-h-[80vh]">
                <header className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-gold/5 border border-gold/20 flex items-center justify-center text-gold">
                      <Bot className="w-6 h-6" />
                   </div>
                   <div>
                      <h3 className="text-2xl font-display font-black text-white">Neural Analysis</h3>
                      <p className="text-[10px] text-neutral-500 font-black uppercase tracking-[0.2em]">Deep Learning Intelligence v4.0</p>
                   </div>
                </header>

                {isAnalyzing ? (
                  <div className="space-y-8 py-10">
                     {[1, 2, 3].map(i => (
                       <div key={i} className="h-20 bg-white/5 rounded-3xl animate-pulse" />
                     ))}
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="grid md:grid-cols-2 gap-8"
                  >
                    <div className="space-y-6">
                       <h4 className="flex items-center gap-2 text-teal text-xs font-black uppercase tracking-widest">
                         <CheckCircle2 className="w-4 h-4" /> Strategic Pros
                       </h4>
                       <div className="space-y-4">
                          {selectedBank.pros?.map((pro, i) => (
                            <div key={i} className="p-4 rounded-2xl bg-teal/[0.03] border border-teal/10 text-xs text-neutral-300 font-light leading-relaxed">
                              {pro}
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="space-y-6">
                       <h4 className="flex items-center gap-2 text-gold text-xs font-black uppercase tracking-widest">
                         <AlertCircle className="w-4 h-4" /> Protocol Risks
                       </h4>
                       <div className="space-y-4">
                          {selectedBank.cons?.map((con, i) => (
                            <div key={i} className="p-4 rounded-2xl bg-gold/[0.03] border border-gold/10 text-xs text-neutral-400 font-light leading-relaxed">
                              {con}
                            </div>
                          ))}
                       </div>
                    </div>

                    <div className="col-span-full pt-10 border-t border-white/5">
                       <h4 className="text-[10px] text-neutral-500 font-black uppercase tracking-[0.2em] mb-4">Optimized Benefits</h4>
                       <div className="flex flex-wrap gap-2">
                          {selectedBank.benefits.map((benefit, i) => (
                            <span key={i} className="px-5 py-2 rounded-xl bg-white/5 text-[11px] text-neutral-300 border border-white/5">
                              {benefit}
                            </span>
                          ))}
                       </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="p-12 rounded-[60px] bg-gradient-to-tr from-teal/[0.03] to-gold/[0.03] border border-white/5 text-center">
         <div className="flex flex-wrap items-center justify-center gap-8 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all font-display font-black text-[10px] uppercase tracking-[0.4em] overflow-x-auto pb-4">
            <span>Verified Logic</span>
            <span>AES-256 Entropy</span>
            <span>Regulator Compliant</span>
            <span>Phase 4 Active</span>
            <span>Real-time Benchmarking</span>
         </div>
         <p className="text-[10px] text-neutral-700 font-medium tracking-[0.1em] mt-6 max-w-2xl mx-auto leading-relaxed">
           DATA AGGREGATED FROM PUBLIC INDICES • NO PERSONAL ADVICE PROVIDED • NEURAL RECOMMENDATIONS ARE PROBABILISTIC MODELS BASED ON MACRO-ECONOMIC TELEMETRY
         </p>
      </div>
    </div>
  );
}
