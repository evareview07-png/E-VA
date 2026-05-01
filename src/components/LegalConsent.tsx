import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, FileText, ChevronRight, X } from 'lucide-react';

export default function LegalConsent() {
  const [show, setShow] = useState(false);
  const [step, setStep] = useState(1);

  useEffect(() => {
    const hasConsented = localStorage.getItem('neev_legal_consent');
    if (!hasConsented) {
      setShow(true);
    }
  }, []);

  const handleStep = () => {
    if (step === 1) setStep(2);
    else {
      localStorage.setItem('neev_legal_consent', 'true');
      setShow(false);
    }
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-obsidian/90 backdrop-blur-xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="glass max-w-lg w-full p-8 rounded-[40px] border-white/5 shadow-2xl relative overflow-hidden"
        >
          {/* Background Gradient */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-teal/20 blur-[100px]" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-teal/10 flex items-center justify-center">
                {step === 1 ? <ShieldCheck className="text-teal" /> : <FileText className="text-teal" />}
              </div>
              <h2 className="text-2xl font-display font-black text-white uppercase tracking-tighter">
                {step === 1 ? 'Privacy Protocol' : 'Terms of Service'}
              </h2>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar mb-8">
              {step === 1 ? (
                <div className="space-y-4 text-xs text-neutral-400 font-mono tracking-wide leading-relaxed">
                  <p>1. <span className="text-white">ENCRYPTION:</span> All financial telemetry is AES-256 encrypted at rest. We do not store banking credentials.</p>
                  <p>2. <span className="text-white">TELEMETRY:</span> Usage patterns are processed by NEEV Neural Analyst (Phase 4) for optimization exclusively.</p>
                  <p>3. <span className="text-white">RIGHT TO PURGE:</span> Users may request absolute data termination via the Command Center at any time.</p>
                  <p>4. <span className="text-white">AI FEEDBACK:</span> Your interaction data helps train the local model instance for your specific profile.</p>
                </div>
              ) : (
                <div className="space-y-4 text-xs text-neutral-400 font-mono tracking-wide leading-relaxed">
                  <p>1. <span className="text-white">USE OF SERVICE:</span> NEEV AI provides data-driven simulations. These are NOT regulated financial advice.</p>
                  <p>2. <span className="text-white">LIABILITY:</span> Simulation outcomes are probabilistic. Users retain 100% liability for any real-world execution.</p>
                  <p>3. <span className="text-white">ACCESS:</span> evareview07@gmail.com reserves the right to modify system protocols for maintenance.</p>
                  <p>4. <span className="text-white">COMMUNICATION:</span> By entering, you agree to receive neural broadcast notifications in-app.</p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={handleStep}
                className="w-full py-4 bg-white text-obsidian font-black uppercase tracking-widest text-[10px] rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all"
              >
                {step === 1 ? 'Acknowledge Privacy Core' : 'Authorize Final Sync'}
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="text-center">
                <span className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest">Unskippable System Protocol</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
