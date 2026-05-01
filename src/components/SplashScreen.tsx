import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const sequence = [
      { delay: 800, next: 1 },
      { delay: 1800, next: 2 },
      { delay: 3000, next: 'finish' }
    ];

    const timeouts = sequence.map((s, i) => 
      setTimeout(() => {
        if (s.next === 'finish') onFinish();
        else setPhase(s.next as number);
      }, s.delay)
    );

    return () => timeouts.forEach(clearTimeout);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian overflow-hidden"
    >
      {/* Neural Lines Concept */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00F5FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#00F5FF" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#00F5FF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.line
            key={i}
            x1={Math.random() * 100 + "%"}
            y1={Math.random() * 100 + "%"}
            x2={Math.random() * 100 + "%"}
            y2={Math.random() * 100 + "%"}
            stroke="url(#lineGrad)"
            strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ 
              duration: 3 + Math.random() * 5, 
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          />
        ))}
      </svg>

      <div className="relative">
        <AnimatePresence mode="wait">
          {phase === 0 && (
            <motion.div
              key="p1"
              initial={{ opacity: 0, letterSpacing: '2em' }}
              animate={{ opacity: 1, letterSpacing: '0.4em' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              className="text-center relative"
            >
              <h1 className="text-5xl font-display font-light text-white tracking-[0.4em] uppercase">CHAOS</h1>
              <div className="mt-4 text-[10px] text-neutral-500 font-mono tracking-[1em] uppercase">entropy scanning...</div>
              
              <motion.div 
                animate={{ opacity: [0, 1, 0], top: ['10%', '90%', '20%'] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="absolute left-0 w-full h-[1px] bg-red-500/20"
              />
            </motion.div>
          )}

          {phase === 1 && (
            <motion.div
              key="p2"
              initial={{ opacity: 0, scale: 1.2 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, filter: 'blur(5px)' }}
              className="text-center"
            >
               <h1 className="text-5xl font-display font-bold text-teal tracking-[0.2em] uppercase blur-[0.5px]">CLARITY</h1>
               <div className="mt-4 text-[10px] text-teal/50 font-mono tracking-[1em] uppercase">neural core alignment</div>
            </motion.div>
          )}

          {phase === 2 && (
            <motion.div
              key="p3"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center"
            >
               <div className="flex items-center gap-6 mb-8 relative">
                 <motion.div 
                   animate={{ rotate: [12, 12, 0, 12] }}
                   transition={{ duration: 4, repeat: Infinity }}
                   className="w-20 h-20 rounded-[32px] bg-gradient-to-tr from-teal to-gold flex items-center justify-center font-black text-obsidian text-4xl shadow-[0_0_60px_rgba(0,245,255,0.3)] border-4 border-white/20"
                 >
                   N
                 </motion.div>
                 <span className="text-7xl font-display font-black tracking-tighter text-white">NEEV <span className="text-teal">AI</span></span>
                 
                 <motion.div
                   initial={{ top: '-20%' }}
                   animate={{ top: '120%' }}
                   transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                   className="absolute left-0 w-full h-[2px] bg-teal/50 shadow-[0_0_15px_#00F5FF] pointer-events-none"
                 />
               </div>

               <div className="h-[2px] w-80 bg-white/5 overflow-hidden relative">
                  <motion.div 
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="h-full w-full bg-gradient-to-r from-transparent via-teal to-transparent"
                  />
                  <div className="absolute inset-0 border-x border-white/10" />
               </div>
               <p className="mt-10 text-[10px] font-black text-neutral-600 uppercase tracking-[0.8em] animate-pulse">Phase 4 Active (v4.2.0)</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
