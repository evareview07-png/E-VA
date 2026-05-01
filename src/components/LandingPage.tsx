import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Brain, 
  TrendingUp, 
  Landmark, 
  ArrowRight, 
  CheckCircle2, 
  Globe, 
  Cpu, 
  Lock,
  Search,
  Mail,
  Chrome,
  X,
  Target,
  Sparkles,
  Bot,
  Zap,
  Activity,
  PieChart
} from 'lucide-react';
import useSound from 'use-sound';
import { cn } from '../lib/utils';
import { useAuth } from '../AuthContext';

export default function LandingPage({ onEnterApp }: { onEnterApp: () => void }) {
  const [showAuth, setShowAuth] = useState(false);
  const [email, setEmail] = useState('');
  const [magicSent, setMagicSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, sendMagicLink, user } = useAuth();
  const [playClick] = useSound('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
  const [playSuccess] = useSound('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');

  const handleLogin = async () => {
    playClick();
    setLoading(true);
    try {
      await login();
      playSuccess();
      onEnterApp();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLink = async () => {
    if (!email.trim()) return;
    playClick();
    setLoading(true);
    try {
      await sendMagicLink(email);
      setMagicSent(true);
      playSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-obsidian text-white overflow-x-hidden selection:bg-teal selection:text-obsidian font-sans">
      <AnimatePresence>
        {showAuth && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-obsidian/95 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass max-w-md w-full p-10 rounded-[48px] border-teal/20 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-teal to-transparent" />
              <button 
                onClick={() => setShowAuth(false)}
                className="absolute top-6 right-6 p-2 hover:bg-white/5 rounded-full text-neutral-500 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-10">
                <div className="w-20 h-20 bg-gradient-to-tr from-teal to-gold rounded-[32px] flex items-center justify-center mx-auto mb-6 rotate-12 shadow-2xl shadow-teal/20">
                  <span className="text-obsidian font-black text-3xl -rotate-12">N</span>
                </div>
                <h2 className="text-3xl font-display font-black tracking-tighter mb-2">Neural Access</h2>
                <p className="text-neutral-500 font-light text-sm italic">Unlock Phase 4 Intelligence</p>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={handleLogin}
                  disabled={loading}
                  className="w-full py-5 bg-white text-obsidian font-black uppercase tracking-widest rounded-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 shadow-2xl shadow-white/10 disabled:opacity-50 text-xs"
                >
                  <Chrome className="w-5 h-5" />
                  {loading ? 'Decrypting...' : 'Continue with Google'}
                </button>
                
                {!magicSent ? (
                  <div className="space-y-2">
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                      <input 
                        type="email"
                        placeholder="Neural ID (Email)"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full py-5 pl-12 pr-4 bg-white/5 border border-white/5 rounded-2xl text-white placeholder:text-neutral-600 focus:outline-none focus:border-teal/30 transition-all font-mono text-xs"
                      />
                    </div>
                    <button 
                      onClick={handleMagicLink}
                      disabled={loading || !email}
                      className="w-full py-4 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:bg-white/5 transition-all flex items-center justify-center gap-4 disabled:opacity-30"
                    >
                      Initialize Magic Link
                    </button>
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-teal/5 border border-teal/20 text-center">
                    <CheckCircle2 className="w-8 h-8 text-teal mx-auto mb-3" />
                    <p className="text-sm font-bold text-white mb-1">Transmission Sent</p>
                    <p className="text-[10px] text-neutral-500 uppercase tracking-widest leading-relaxed">
                      Check your encrypted inbox.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="fixed top-0 w-full z-50 px-8 py-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between glass px-8 py-4 rounded-[40px] border-white/5 relative group">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-gradient-to-tr from-teal to-gold rounded-2xl flex items-center justify-center rotate-12 shadow-2xl shadow-teal/20">
               <span className="text-obsidian font-black text-xl -rotate-12">N</span>
             </div>
             <span className="font-display font-black text-2xl tracking-tighter">NEEV <span className="text-teal">AI</span></span>
          </div>
          
          <div className="hidden lg:flex items-center gap-12 font-black uppercase tracking-widest text-[9px] text-neutral-500">
            <a href="#vision" className="hover:text-teal transition-colors">Vision</a>
            <a href="#protocols" className="hover:text-teal transition-colors">Protocols</a>
            <a href="#security" className="hover:text-teal transition-colors">Security</a>
          </div>

          <button 
            onClick={() => { playClick(); setShowAuth(true); }}
            className="px-8 py-3 bg-white text-obsidian font-black uppercase tracking-widest rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/10 flex items-center gap-3 group text-[10px]"
          >
            {user ? 'Open Dashboard' : 'Neural Login'}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <main className="relative z-10 pt-48">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-12"
          >
            <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal/5 border border-teal/20 text-teal text-[10px] font-black uppercase tracking-[0.3em]">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Neural Infrastructure Active
            </motion.div>
            
            <motion.h1 variants={item} className="text-7xl md:text-9xl font-display font-black leading-[0.85] tracking-tighter">
              Your Wealth, <br />
              <span className="text-teal">Neuralized.</span>
            </motion.h1>
            
            <motion.p variants={item} className="text-xl text-neutral-400 max-w-xl leading-relaxed font-light">
              NEEV is the high-performance neural framework for cross-border wealth management. Native intelligence for the <span className="text-white font-medium italic underline decoration-teal/50 decoration-2 underline-offset-4">US, India, and UK markets.</span>
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-6 pt-4">
              <button 
                onClick={() => { playClick(); setShowAuth(true); }}
                className="px-10 py-6 bg-teal text-obsidian font-black uppercase tracking-[0.2em] rounded-3xl hover:brightness-110 hover:scale-105 transition-all text-xs flex items-center gap-4 group"
              >
                Access Neural Terminal 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex -space-x-3 items-center">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-10 h-10 rounded-full border-2 border-obsidian overflow-hidden">
                     <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="user" />
                   </div>
                 ))}
                 <div className="w-10 h-10 rounded-full border-2 border-obsidian bg-panel flex items-center justify-center text-[9px] font-black text-neutral-400 italic shrink-0">+2k</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="relative"
          >
            {/* Mascot Container */}
            <div className="w-full aspect-square glass rounded-[60px] border-white/5 relative overflow-hidden group">
               <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-teal/20 to-transparent opacity-50" />
               
               {/* Animated Mascot "Neevy" */}
               <motion.div 
                 animate={{ 
                    y: [0, -20, 0],
                    rotate: [0, 5, -5, 0]
                 }}
                 transition={{ 
                   duration: 6,
                   repeat: Infinity,
                   ease: "easeInOut"
                 }}
                 className="absolute inset-0 flex flex-col items-center justify-center text-center p-12"
               >
                  <div className="w-36 h-36 rounded-[48px] bg-gradient-to-tr from-teal to-gold flex items-center justify-center shadow-2xl relative">
                    <Bot className="w-20 h-20 text-obsidian" />
                    <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-xl">
                      <Zap className="w-5 h-5 text-gold fill-current" />
                    </div>
                  </div>
                  <h3 className="mt-10 text-4xl font-display font-black tracking-tighter italic">"Ready to optimize?"</h3>
                  <p className="text-neutral-500 text-[10px] font-mono mt-3 uppercase tracking-[0.3em]">NEEVY • SYSTEM INTELLIGENCE</p>
                  
                  {/* Floating Mini-Graphs */}
                  <motion.div 
                    animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-12 right-12 w-28 p-4 glass rounded-2xl border-teal/30 rotate-12"
                  >
                     <Activity className="w-5 h-5 text-teal mb-3" />
                     <div className="space-y-1.5 font-mono text-[8px] text-teal/80">
                        <div className="flex justify-between"><span>SCAN</span><span>98%</span></div>
                        <div className="h-0.5 bg-teal/20 w-full rounded-full"><div className="h-full bg-teal w-[98%]" /></div>
                     </div>
                  </motion.div>

                  <motion.div 
                    animate={{ x: [0, -10, 0], y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute bottom-24 left-10 w-28 p-4 glass rounded-2xl border-gold/30 -rotate-12"
                  >
                     <PieChart className="w-5 h-5 text-gold mb-3" />
                     <div className="space-y-1.5 font-mono text-[8px] text-gold/80">
                        <div className="flex justify-between"><span>LTV</span><span>1.4x</span></div>
                        <div className="h-0.5 bg-gold/20 w-full rounded-full"><div className="h-full bg-gold w-[70%]" /></div>
                     </div>
                  </motion.div>
               </motion.div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute -inset-20 bg-teal/5 blur-[120px] rounded-full -z-10 animate-pulse" />
          </motion.div>
        </div>

        {/* Dynamic Statistics */}
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-4 gap-6 mt-32">
           {[
             { label: 'Protocols', value: '42+', sub: 'Active Logic Nodes' },
             { label: 'Logic Sync', value: '0.04s', sub: 'Cross-Region Latency' },
             { label: 'Integrations', value: 'Global', sub: 'US • IN • UK Markets' },
             { label: 'Security', value: 'Phase 4', sub: 'Identity Isolation' },
           ].map((stat, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="glass p-8 rounded-[40px] border-white/5 text-center group active:scale-95 transition-all"
             >
                <p className="text-[9px] text-neutral-500 font-black uppercase tracking-[0.3em] mb-2">{stat.label}</p>
                <div className="text-3xl font-display font-black text-white mb-1 tracking-tight">{stat.value}</div>
                <p className="text-[9px] text-teal font-bold uppercase">{stat.sub}</p>
             </motion.div>
           ))}
        </div>

        {/* Bank Nodes Highlight */}
        <section className="py-24 max-w-7xl mx-auto px-8">
           <div className="glass p-12 rounded-[60px] border-white/5 relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
                 <div className="max-w-xl">
                    <h2 className="text-5xl font-display font-black mb-6 tracking-tighter leading-tight">
                       Native Intelligence for <br />
                       <span className="text-teal">Global Banking Hubs</span>
                    </h2>
                    <p className="text-neutral-400 text-lg leading-relaxed font-light">
                       We've indexed over <span className="text-white font-black italic">140+ banking nodes</span> in London, Mumbai, and New York to provide you with the most efficient loan structures and interest benchmarks.
                    </p>
                 </div>
                 <div className="flex flex-wrap justify-center gap-4 max-w-sm">
                    {[
                      { city: 'LONDON', info: 'Barclays • Monzo' },
                      { city: 'PUNE', info: 'HDFC • SBI Nodes' },
                      { city: 'NEW YORK', info: 'Chase • Marcus GS' },
                      { city: 'MUMBAI', info: 'ICICI • Axis Lab' }
                    ].map((node, i) => (
                      <div key={i} className="px-6 py-4 rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center">
                         <span className="text-[10px] text-teal font-black uppercase tracking-widest">{node.city}</span>
                         <span className="text-[8px] text-neutral-600 mt-1 uppercase italic">{node.info}</span>
                      </div>
                    ))}
                 </div>
              </div>
              {/* Background Map Graphic (stylized) */}
              <div className="absolute inset-0 opacity-5 pointer-events-none grayscale contrast-150 scale-150 rotate-12 flex items-center justify-center -z-10">
                 <Globe className="w-[800px] h-[800px]" />
              </div>
           </div>
        </section>

        {/* Feature Highlights */}
        <section id="protocols" className="py-24 max-w-7xl mx-auto px-8 space-y-32">
           <div className="grid lg:grid-cols-3 gap-8">
              <div className="glass p-12 rounded-[60px] border-white/5 space-y-8 flex flex-col md:col-span-2">
                 <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center text-teal">
                    <Globe className="w-8 h-8" />
                 </div>
                 <div className="space-y-4">
                    <h3 className="text-4xl font-display font-black tracking-tighter leading-none">Universal <br /> <span className="text-teal">Tax Engine.</span></h3>
                    <p className="text-neutral-400 text-lg font-light leading-relaxed">Your Neural Core automatically detects your tax residency and applies native optimization logic. Switch from 401(k) to Section 80C seamlessly.</p>
                 </div>
                 <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['IRS Ready', 'ITD Compliant', 'HMRC Ready', 'Global Sync'].map(tag => (
                      <div key={tag} className="px-4 py-3 rounded-2xl bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest text-center text-neutral-500">{tag}</div>
                    ))}
                 </div>
              </div>

              <div className="glass p-12 rounded-[60px] border-gold/10 space-y-8 flex flex-col bg-gold/[0.02]">
                 <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold">
                    <TrendingUp className="w-8 h-8" />
                 </div>
                 <div className="space-y-4">
                    <h3 className="text-4xl font-display font-black tracking-tighter leading-none">Market <br /> <span className="text-gold">Intelligence.</span></h3>
                    <p className="text-neutral-400 text-sm font-light leading-relaxed">Real-world volatility modeling that provides probability bands for your future wealth, not just guesses.</p>
                 </div>
                 <button 
                  onClick={() => { playClick(); setShowAuth(true); }}
                  className="mt-auto py-5 w-full bg-gold text-obsidian rounded-3xl font-black uppercase tracking-widest text-[10px]"
                 >
                   Run Simulation
                 </button>
              </div>
           </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-24 bg-panel px-8">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
            <div className="flex flex-col items-center md:items-start gap-4">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-black">N</div>
                  <span className="font-display font-black text-2xl tracking-tighter">NEEV AI</span>
               </div>
               <p className="text-neutral-600 text-xs font-medium tracking-widest text-center md:text-left">THE NEURAL OPERATING SYSTEM FOR CAPITAL.</p>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-6">
               <div className="flex gap-12 text-[10px] font-black uppercase tracking-widest text-neutral-500">
                  <a href="#" className="hover:text-white transition-colors">Privacy Privacy</a>
                  <a href="#" className="hover:text-white transition-colors">Neural Protocols</a>
                  <a href="#" className="hover:text-white transition-colors">Disclaimers</a>
               </div>
               <p className="text-neutral-700 text-[10px] font-mono tracking-tighter uppercase italic">© 2026 NEURAL FRAMEWORK TECHNOLOGY • NO SEBI/IRS REGISTRATION PROVIDED</p>
            </div>
         </div>
      </footer>
    </div>
  );
}
