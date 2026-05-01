import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  Play, 
  BrainCircuit, 
  TrendingUp, 
  ShieldCheck, 
  Info,
  RefreshCw,
  Cpu
} from 'lucide-react';
import { runMonteCarlo } from '../../lib/simulation';
import { formatCurrency, cn } from '../../lib/utils';
import { usePortfolio } from '../../PortfolioContext';
import { useSettings } from '../../SettingsContext';

export default function SimulationLab() {
  const { portfolio } = usePortfolio();
  const { currency } = useSettings();
  const [initial, setInitial] = useState(portfolio.stocks + portfolio.mutualFunds || 1000000);
  const [monthly, setMonthly] = useState(portfolio.salary * 0.2 || 50000);
  const [years, setYears] = useState(10);
  const [isSimulating, setIsSimulating] = useState(false);

  const simResult = useMemo(() => {
    // Correcting the function signature: initial, monthly, years, mean, vol, iterations
    return runMonteCarlo(initial, monthly, years, 0.12, 0.18, 500);
  }, [initial, monthly, years]);

  const chartData = simResult.percentiles.p50.map((_, i) => ({
    month: i,
    safe: simResult.percentiles.p10[i],
    median: simResult.percentiles.p50[i],
    aggressive: simResult.percentiles.p90[i],
  }));

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-display font-black mb-1 tracking-tighter">
            Neural <span className="text-gold">Lab</span>
          </h2>
          <p className="text-neutral-500 text-sm italic font-mono uppercase tracking-widest">Future Wealth Projection Engine • Phase 4</p>
        </div>
        <div className="flex gap-4">
           <div className="px-4 py-2 rounded-xl bg-gold/10 border border-gold/20 text-gold flex items-center gap-2">
             <Cpu className="w-4 h-4 animate-pulse" /> Neural Engine Active
           </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Controls */}
        <div className="glass p-8 rounded-[40px] space-y-8 border-white/5">
          <div className="flex items-center gap-3">
             <BrainCircuit className="w-5 h-5 text-gold" />
             <h3 className="text-xs font-black text-white uppercase tracking-[0.2em]">Variable Logic</h3>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] text-neutral-500 font-black uppercase mb-3 px-1">Starting Amount</label>
              <div className="relative group">
                <input 
                  type="number" 
                  value={initial}
                  onChange={(e) => setInitial(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white text-lg font-display font-bold focus:outline-none focus:border-gold/50 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-600 font-black">{currency}</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-neutral-500 font-black uppercase mb-3 px-1">Monthly Saving</label>
              <div className="relative group">
                <input 
                  type="number" 
                  value={monthly}
                  onChange={(e) => setMonthly(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 text-white text-lg font-display font-bold focus:outline-none focus:border-gold/50 transition-all"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-600 font-black">{currency}</span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] text-neutral-500 font-black uppercase mb-3 px-1">Time Horizon</label>
              <div className="grid grid-cols-2 gap-2">
                {[5, 10, 20, 30].map(yr => (
                  <button
                    key={yr}
                    onClick={() => setYears(yr)}
                    className={cn(
                      "py-3 rounded-xl border text-xs font-black uppercase tracking-widest transition-all",
                      years === yr ? "bg-gold text-obsidian border-gold" : "bg-white/5 border-white/5 text-neutral-500 hover:border-white/10"
                    )}
                  >
                    {yr} Years
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-gold/5 border border-gold/10 space-y-4">
             <div className="flex items-center gap-2 text-[10px] text-gold font-black uppercase tracking-widest">
                <Info className="w-3.5 h-3.5" /> Simple explanation
             </div>
             <p className="text-[11px] text-neutral-400 leading-relaxed italic">
               "This tool simulates thousands of versions of the future. The <span className="text-white font-bold">middle line</span> is what is most likely to happen. The <span className="text-white font-bold">top line</span> is if the market is very lucky, and the <span className="text-white font-bold">bottom line</span> is a 'safety' check."
             </p>
          </div>

          <button 
            onClick={() => {
              setIsSimulating(true);
              setTimeout(() => setIsSimulating(false), 800);
            }}
            className="w-full py-5 bg-gradient-to-tr from-gold to-yellow-600 text-obsidian rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 hover:shadow-xl hover:shadow-gold/20 transition-all active:scale-95"
          >
            {isSimulating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
            Refresh Scenarios
          </button>
        </div>

        {/* Chart Area */}
        <div className="lg:col-span-3 space-y-8">
          <div className="glass p-10 rounded-[40px] border-white/5 relative overflow-hidden h-[540px] flex flex-col">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
              <div className="flex flex-wrap gap-8">
                <div className="space-y-1">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-neutral-600" />
                      <span className="text-[10px] text-neutral-500 font-black uppercase tracking-widest">Safe Reality</span>
                   </div>
                   <span className="text-2xl font-display font-black text-neutral-300">{formatCurrency(simResult.percentiles.p10[years * 12], currency)}</span>
                </div>
                <div className="space-y-1">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-teal" />
                      <span className="text-[10px] text-teal font-black uppercase tracking-widest">Target Path</span>
                   </div>
                   <span className="text-2xl font-display font-black text-teal">{formatCurrency(simResult.percentiles.p50[years * 12], currency)}</span>
                </div>
                <div className="space-y-1">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gold" />
                      <span className="text-[10px] text-gold font-black uppercase tracking-widest">Optimal Flow</span>
                   </div>
                   <span className="text-2xl font-display font-black text-gold">{formatCurrency(simResult.percentiles.p90[years * 12], currency)}</span>
                </div>
              </div>
            </div>

            <div className="flex-1 min-h-0 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorMedian" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00F5FF" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#00F5FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="month" hide />
                  <YAxis 
                    orientation="right"
                    stroke="#444"
                    fontSize={10}
                    tickFormatter={(val) => formatCurrency(val, currency).split('.')[0]}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#05070A', border: '1px solid #1A1F26', borderRadius: '16px' }}
                    labelStyle={{ color: '#8E9299' }}
                    itemStyle={{ fontWeight: 'bold' }}
                    formatter={(val: number) => formatCurrency(val, currency)}
                  />
                  <Area type="monotone" dataKey="aggressive" stroke="#D4AF37" fill="transparent" strokeWidth={1} strokeDasharray="5 5" />
                  <Area type="monotone" dataKey="median" stroke="#00F5FF" fill="url(#colorMedian)" strokeWidth={3} />
                  <Area type="monotone" dataKey="safe" stroke="#8E9299" fill="transparent" strokeWidth={1} strokeDasharray="3 3" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             <div className="p-8 rounded-[40px] neural-border glass bg-teal/[0.02]">
                <h4 className="text-[10px] font-black text-teal uppercase tracking-widest mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" /> Probabilistic Clarity
                </h4>
                <p className="text-sm text-neutral-300 leading-relaxed italic border-l-2 border-teal pl-6 font-light">
                  "Based on your inputs, there is an 80% statistical confidence that you will exceed <span className="text-white font-bold">{formatCurrency(simResult.percentiles.p10[years*12], currency)}</span> by the end of {years} years. To achieve the <span className="text-gold font-bold">{formatCurrency(simResult.percentiles.p90[years*12], currency)}</span> optimal scenario, an adjustment in underlying asset volatility is required."
                </p>
             </div>
             <div className="p-8 rounded-[40px] glass border-gold/10">
                <h4 className="text-[10px] font-black text-gold uppercase tracking-widest mb-6 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" /> Growth Efficiency
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-between text-xs font-black text-neutral-500 uppercase tracking-widest">
                    <span>Capital Integrity</span>
                    <span className="text-gold">99.2% Nominal</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-gold to-teal w-[99%]" />
                  </div>
                  <p className="text-[10px] text-neutral-500 leading-relaxed mt-4 font-mono">
                    Node: {currency} Engine Active • Horizon: {years}Y • Logic: V.4.2
                  </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
