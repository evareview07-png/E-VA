import React, { useState } from 'react';
import useSound from 'use-sound';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  ShieldCheck, 
  Target,
  BrainCircuit,
  Zap,
  Info,
  Loader2
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn, formatCurrency } from '../../lib/utils';
import { executePlan } from '../../services/aiService';
import { useSettings } from '../../SettingsContext';

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 4500 },
  { name: 'Mar', value: 5200 },
  { name: 'Apr', value: 4800 },
  { name: 'May', value: 6100 },
  { name: 'Jun', value: 7500 },
  { name: 'Jul', value: 9200 },
];

const budgetData = [
  { name: 'Needs', value: 45, color: '#00F5FF' },
  { name: 'Wants', value: 25, color: '#D4AF37' },
  { name: 'Savings', value: 20, color: '#E0E0E0' },
  { name: 'Waste', value: 10, color: '#EF4444' },
];

export default function Overview({ onExecutePlan }: { onExecutePlan?: (type: 'safe' | 'aggressive') => void }) {
  const { currency } = useSettings();
  const [playClick] = useSound('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
  const [isExecuting, setIsExecuting] = useState<'safe' | 'aggressive' | null>(null);
  const [stocks, setStocks] = useState([
    { name: 'INDEX: US', symbol: 'S&P 500', price: 5242.12, basePrice: 5242.12, change: '+1.15%', up: true },
    { name: 'INDEX: IN', symbol: 'NIFTY 50', price: 22464.85, basePrice: 22464.85, change: '+0.82%', up: true },
    { name: 'INDEX: UK', symbol: 'FTSE 100', price: 7942.00, basePrice: 7942.00, change: '-0.32%', up: false },
  ]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev => prev.map(stock => {
        const fluctuation = (Math.random() - 0.5) * 2; // Random change between -1 and 1
        const newPrice = stock.price + fluctuation;
        const totalChange = ((newPrice - stock.basePrice) / stock.basePrice) * 100;
        const up = newPrice >= stock.basePrice;
        
        return {
          ...stock,
          price: newPrice,
          change: `${up ? '+' : ''}${totalChange.toFixed(2)}%`,
          up
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleExecuteAction = (type: 'safe' | 'aggressive') => {
    playClick();
    if (onExecutePlan) {
      onExecutePlan(type);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      
      {/* 12-Column Grid Layout inspired by Immersive UI */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Left Column: Health & Intelligence (col-span-3) */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
          <div className="glass p-8 rounded-[32px] neural-border bg-panel flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-teal to-transparent opacity-50"></div>
            <span className="text-[10px] font-bold text-neutral-500 mb-6 tracking-[0.3em] uppercase">NEURAL HEALTH</span>
            
            <div className="w-40 h-40 rounded-full border-[12px] border-border flex items-center justify-center relative glow-teal/20">
               <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 100 100">
                 <circle 
                   cx="50" 
                   cy="50" 
                   r="44" 
                   fill="none" 
                   stroke="#00F5FF" 
                   strokeWidth="12" 
                   strokeDasharray="276" 
                   strokeDashoffset="44" 
                   strokeLinecap="round" 
                   className="opacity-80 transition-all duration-1000"
                 />
               </svg>
               <div className="text-center group-hover:scale-110 transition-transform">
                 <span className="text-5xl font-display font-black text-white">84</span>
                 <p className="text-[10px] font-bold text-teal mt-1">OPTIMAL</p>
               </div>
            </div>
            <p className="mt-6 text-xs text-center text-neutral-500 leading-relaxed">
              Your financial brain is in <span className="text-teal font-bold italic">Optimal Growth</span> state.
            </p>
          </div>

          <div className="glass p-6 rounded-[32px] flex-1">
            <h3 className="text-[10px] font-bold text-neutral-500 mb-6 tracking-[0.2em] uppercase flex items-center gap-2">
              <BrainCircuit className="w-3.5 h-3.5 text-teal" /> SMART PURCHASE ADVISOR
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Tesla Model Y', status: 'Safe', apr: '4.2%', source: 'Bank A' },
                { label: 'Brooklyn Flat', status: 'Inquiry', apr: 'Buffer Alert', source: 'Savings' }
              ].map((item, i) => (
                <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-teal/30 transition-all">
                   <p className="text-[10px] text-neutral-500 mb-1 italic">Analyzing: {item.label}</p>
                   <p className="text-xs text-white leading-relaxed">
                     "{item.status}. Recommended with <span className="text-teal">{item.apr}</span> via {item.source}."
                   </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Column: Analyst Engine (col-span-6) */}
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
          <div className="glass p-8 rounded-[40px] neural-border bg-panel relative overflow-hidden flex flex-col min-h-[400px]">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-teal/10 rounded-2xl text-teal">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-sm font-black text-white uppercase tracking-tighter">NEEV ANALYST ENGINE</h2>
                <p className="text-[10px] text-teal font-mono tracking-widest uppercase">Reasoning Active • Neural Phase 4</p>
              </div>
            </div>

            <div className="flex-1 space-y-6 font-display italic text-xl leading-relaxed text-neutral-400">
               <motion.p 
                 initial={{ opacity: 0, x: -10 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 className="border-l-4 border-gold/30 pl-6"
               >
                 "Based on your current Indian taxable income profile and active <span className="text-white font-bold">8.2% Home Loan</span> corridor..."
               </motion.p>
               <motion.p 
                 initial={{ opacity: 0, x: -10 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ delay: 0.2 }}
                 className="border-l-4 border-teal/30 pl-6"
               >
                 "I have identified a recurrent <span className="text-teal font-bold underline">Waste Pattern</span> in high-interest CC debt from 2023. Restructuring this to a P-Loan would save {formatCurrency(14000, currency)} monthly."
               </motion.p>
               <div className="border-l-4 border-white/10 pl-6 text-white font-sans not-italic text-sm pt-4">
                  <strong className="block text-[10px] text-gold mb-2 uppercase font-black tracking-widest">Neural Strategy Recommendation:</strong>
                  Maximize VPF contributions while maintaining 3-month emergency liquidity. This balances tax efficiency with your current 12.4% growth target.
               </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button 
                onClick={() => handleExecuteAction('safe')}
                disabled={isExecuting !== null}
                className="flex-1 py-4 bg-teal text-obsidian font-black text-xs rounded-2xl hover:brightness-110 active:scale-95 transition-all uppercase tracking-widest glow-teal disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isExecuting === 'safe' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Execute Neural Plan'}
              </button>
              <button 
                onClick={() => handleExecuteAction('aggressive')}
                disabled={isExecuting !== null}
                className="flex-1 py-4 border border-white/10 text-white font-black text-xs rounded-2xl hover:bg-white/5 active:scale-95 transition-all uppercase tracking-widest disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isExecuting === 'aggressive' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Explore Aggressive 90th'}
              </button>
            </div>
          </div>

          {/* Quick Stats Bar */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { label: 'Available', val: 142000, trend: '+4.2%' },
              { label: 'Liquidity', val: 84000, trend: 'SAFE' },
              { label: 'Net Future', val: 4500000, trend: '+124%' }
            ].map((stat, i) => (
              <div key={i} className="glass p-5 rounded-3xl group">
                 <span className="text-[9px] font-bold text-neutral-600 mb-1 block uppercase tracking-widest">{stat.label}</span>
                 <div className="flex items-center justify-between">
                    <span className="text-lg font-display font-black">{formatCurrency(stat.val, currency)}</span>
                    <span className="text-[8px] font-bold text-teal">{stat.trend}</span>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Nova Arth & Spending (col-span-3) */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
          <div className="glass p-6 rounded-[32px] border-border">
            <h3 className="text-[10px] font-bold text-neutral-500 mb-6 tracking-[0.2em] flex items-center justify-between uppercase">
              NEURAL PULSE <span className="text-teal animate-pulse">LIVE</span>
            </h3>
            <div className="space-y-6">
              {stocks.map((stock, i) => (
                <div key={i} className="flex justify-between items-center group cursor-pointer" onClick={() => playClick()}>
                  <div>
                    <p className="text-xs font-black text-white group-hover:text-teal transition-colors uppercase">{stock.name}</p>
                    <p className="text-[9px] text-neutral-500 font-mono italic">{stock.symbol}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-white leading-none font-mono">
                      {stock.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <p className={cn("text-[10px] font-bold transition-colors duration-500", stock.up ? "text-teal" : "text-red-500")}>{stock.change}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-6 rounded-[32px] flex-1 overflow-hidden relative">
            <h3 className="text-[10px] font-bold text-neutral-500 mb-6 tracking-[0.2em] uppercase">SPENDING ENGINE</h3>
            <div className="space-y-6">
               {budgetData.map((item, i) => (
                 <div key={i}>
                    <div className="flex justify-between items-baseline mb-2">
                       <span className="text-[10px] text-white font-bold uppercase tracking-tighter">{item.name}</span>
                       <span className="text-[9px] text-neutral-500 font-mono">{item.value}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }}
                         animate={{ width: `${item.value}%` }}
                         transition={{ duration: 1.5, delay: i * 0.2 }}
                         className="h-full rounded-full" 
                         style={{ backgroundColor: item.color }}
                       />
                    </div>
                 </div>
               ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 group bg-teal/5 -mx-6 px-6 pb-6 cursor-pointer">
               <p className="text-[10px] font-black text-neutral-500 mb-3 uppercase tracking-widest">URGENT INTELLIGENCE</p>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-panel border border-teal/20 flex items-center justify-center text-teal text-xl animate-pulse">⚡</div>
                  <div>
                    <p className="text-xs text-white font-bold uppercase">Utilities Breach</p>
                    <p className="text-[10px] text-red-400 font-mono">15.2% Over Median History</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

      </div>

      {/* Trajectory Insight */}
      <div className="p-8 rounded-[40px] glass bg-panel neural-border flex flex-col md:flex-row items-center gap-10">
         <div className="flex-1">
            <h3 className="text-xl font-display font-black text-white mb-2">Compound Trajectory</h3>
            <p className="text-neutral-500 text-sm leading-relaxed mb-6">
              Your neural simulation reveals a <span className="text-teal font-bold underline">82% probability</span> of capital over-preservation. NEEV suggests increasing index exposure by {formatCurrency(200000, currency)} per quarter.
            </p>
            <div className="flex gap-4">
               <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase">2030 TARGET</span>
                  <span className="text-xl font-display font-black text-white">{formatCurrency(14200000, currency)}</span>
               </div>
               <div className="w-[1px] h-10 bg-white/10" />
               <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase">NEURAL ADVICE</span>
                  <span className="text-xl font-display font-black text-teal">BUY TECH</span>
               </div>
            </div>
         </div>
         <div className="w-full md:w-1/3 h-[180px] group">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorTrajectory" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00F5FF" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#00F5FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#00F5FF" 
                    strokeWidth={4} 
                    fill="url(#colorTrajectory)" 
                    className="group-hover:stroke-teal transition-all"
                  />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

    </div>
  );
}
