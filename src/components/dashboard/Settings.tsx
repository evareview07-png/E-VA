import React from 'react';
import { useSettings } from '../../SettingsContext';
import { Globe, Shield, LogOut, ShieldCheck, User, Download, Cloud, ExternalLink } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';
import { useAuth } from '../../AuthContext';

export default function Settings({ onLogout }: { onLogout: () => void }) {
  const { country, currency, setCountry } = useSettings();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    onLogout();
  };

  const regions = [
    { id: 'IN', label: 'India', currency: 'INR', symbol: '₹' },
    { id: 'US', label: 'United States', currency: 'USD', symbol: '$' },
    { id: 'UK', label: 'United Kingdom', currency: 'GBP', symbol: '£' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <header>
        <h2 className="text-4xl font-display font-black mb-2 tracking-tighter">Terminal <span className="text-teal">Settings</span></h2>
        <p className="text-neutral-500 text-sm">Configure your global financial neural framework.</p>
      </header>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
           <section className="glass p-8 rounded-[40px] space-y-8 border-white/5">
             <div className="flex items-center gap-3 mb-2">
                <Globe className="w-5 h-5 text-teal" />
                <h3 className="font-display font-bold text-xl uppercase tracking-tight">Regional Logic</h3>
             </div>
             
             <div className="grid grid-cols-1 gap-4">
                {regions.map((reg) => (
                  <button
                    key={reg.id}
                    onClick={() => setCountry(reg.id as any)}
                    className={cn(
                      "flex items-center justify-between p-6 rounded-3xl border transition-all group",
                      country === reg.id 
                        ? "bg-teal/10 border-teal/40" 
                        : "bg-white/5 border-white/5 hover:border-white/10"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl transition-all",
                        country === reg.id ? "bg-teal text-obsidian" : "bg-panel text-white opacity-40 group-hover:opacity-100 shadow-inner"
                      )}>
                        {reg.symbol}
                      </div>
                      <div className="text-left">
                        <p className="font-black text-white uppercase tracking-widest text-sm">{reg.label}</p>
                        <p className="text-[10px] text-neutral-500 font-mono italic">Compliance: {reg.currency} Engine</p>
                      </div>
                    </div>
                    {country === reg.id && (
                      <motion.div layoutId="active-reg" className="w-2 h-2 rounded-full bg-teal shadow-[0_0_15px_#00F5FF]" />
                    )}
                  </button>
                ))}
             </div>
           </section>

           <section className="glass p-8 rounded-[40px] space-y-6 border-teal/20 bg-teal/5">
              <div className="flex items-center gap-3">
                 <ShieldCheck className="w-5 h-5 text-teal" />
                 <h3 className="font-display font-bold text-xl uppercase tracking-tight">System Compliance</h3>
              </div>
              <div className="space-y-4">
                 <p className="text-xs text-neutral-400 leading-relaxed font-light">
                   NEEV AI operates under the Global Corridor Framework. Your data is localized based on your region selection for IRS, RBI, and HMRC compliance logic.
                 </p>
                 <div className="flex gap-4">
                    <div className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-[9px] font-black text-neutral-500 uppercase tracking-widest">
                       Logic Core: V4.2
                    </div>
                    <div className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-[9px] font-black text-neutral-500 uppercase tracking-widest">
                       Encryption: AES-256
                    </div>
                 </div>
              </div>
           </section>
        </div>

        <div className="space-y-8">
           <div className="glass p-8 rounded-[40px] text-center flex flex-col items-center border-white/5">
              <div className="w-24 h-24 rounded-[32px] bg-gradient-to-tr from-teal to-gold flex items-center justify-center font-black text-obsidian text-4xl mb-6 shadow-2xl shadow-teal/20 rotate-3 overflow-hidden">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="profile" className="w-full h-full object-cover" />
                ) : (
                  (user?.displayName?.[0] || user?.email?.[0] || 'N').toUpperCase()
                )}
              </div>
              <h4 className="text-2xl font-display font-black mb-1 tracking-tighter">
                {user?.displayName || user?.email?.split('@')[0] || 'User'}
              </h4>
              <p className="text-[9px] text-neutral-500 font-black uppercase tracking-[0.3em] mb-10">NEURAL PHASE 4 • ACTIVE</p>
              
              <button 
                onClick={handleLogout}
                className="w-full py-4 border border-red-500/30 text-red-500 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-red-500/10 transition-all flex items-center justify-center gap-2 group"
              >
                <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Shutdown Terminal
              </button>
           </div>

           <div className="p-8 rounded-[32px] neural-border glass border-white/5 space-y-4">
              <div className="flex items-center gap-2 text-[10px] text-neutral-500 font-black uppercase tracking-widest">
                 <Shield className="w-4 h-4" /> SECURE DISCLOSURE
              </div>
              <div className="space-y-4 text-[10px] text-neutral-500 leading-relaxed font-medium">
                <p>NEEV AI is for <span className="text-white font-bold">educational and demonstrative purposes only</span>. This platform does not provide regulated financial, tax, or legal advice.</p>
                <p>We are not a SEBI/SEC/FCA registered advisor. All logic is based on algorithmic modeling and high-probability neural simulations.</p>
                <p className="italic border-t border-white/5 pt-4">"Wealth is a logic problem. Solving it requires clarity, not luck."</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
