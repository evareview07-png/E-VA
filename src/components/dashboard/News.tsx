import React from 'react';
import { Newspaper, TrendingUp, ExternalLink, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function News() {
  const news = [
    {
      id: 1,
      title: "Nifty 50 Hits Record High Amid Global Tech Surge",
      summary: "Indian markets continue to defy global inflation concerns as domestic accumulation hits multi-year high.",
      source: "Economic Times",
      tag: "India",
      time: "2h ago"
    },
    {
      id: 2,
      title: "Fed Signals 'Higher for Longer' Strategy",
      summary: "US Federal Reserve remains hawkish, impacting mortgage refinancing trajectories for 2026.",
      source: "Reuters",
      tag: "US",
      time: "4h ago"
    },
    {
      id: 3,
      title: "UK HMRC Updates ISA Threshold Guidelines",
      summary: "New tax-free savings allowances announced for UK residents starting FY2026/27.",
      source: "Financial Times",
      tag: "UK",
      time: "1m ago"
    },
    {
      id: 4,
      title: "Gold Prices Stabilize at 2-Year Support Level",
      summary: "Institutional buyers are moving back into bullion as a hedge against potential currency devaluations.",
      source: "Bloomberg",
      tag: "Commodity",
      time: "6h ago"
    },
    {
      id: 5,
      title: "NIO and Tesla Battle for EV Dominance in SE Asia",
      summary: "New manufacturing incentives in Vietnam and Thailand are heating up the regional price war.",
      source: "Asia Times",
      tag: "Tech",
      time: "12h ago"
    },
    {
      id: 6,
      title: "BOJ Signals Gradual Shift to Normalization",
      summary: "Bank of Japan hints at interest rate hikes as inflation exceeds targets for the 10th month.",
      source: "Nikkei Asia",
      tag: "Global",
      time: "15h ago"
    },
    {
      id: 7,
      title: "Copper Shortage Looms Amid Green Transition",
      summary: "Mining giants warns of supply gaps as demand for EV batteries and charging infrastructure surges.",
      source: "Reuters",
      tag: "Commodity",
      time: "18h ago"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header>
        <h2 className="text-4xl font-display font-black mb-2 tracking-tighter">Market <span className="text-teal">Intelligence</span></h2>
        <p className="text-neutral-500 text-sm">Real-time macro markers impacting your neural models.</p>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           {news.map((item, i) => (
             <motion.div 
               key={item.id}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="glass p-8 rounded-[32px] border-white/5 hover:border-teal/20 transition-all cursor-pointer group"
             >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2 py-0.5 bg-teal/10 text-teal text-[10px] font-black uppercase tracking-widest rounded-md">{item.tag}</span>
                  <div className="flex items-center gap-2 text-[10px] text-neutral-500 font-bold">
                    <Clock className="w-3 h-3" /> {item.time}
                  </div>
                </div>
                <h3 className="text-2xl font-display font-black mb-4 group-hover:text-teal transition-colors tracking-tight leading-none">{item.title}</h3>
                <p className="text-neutral-400 leading-relaxed mb-6 font-light">{item.summary}</p>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                   <div className="flex items-center gap-2 text-[10px] font-black text-neutral-500 uppercase tracking-widest">
                     <Newspaper className="w-4 h-4" /> {item.source}
                   </div>
                   <button className="text-teal flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                     Read Full <ExternalLink className="w-3 h-3" />
                   </button>
                </div>
             </motion.div>
           ))}
        </div>

        <div className="space-y-8">
           <div className="glass p-8 rounded-[40px] border-gold/10 bg-gold/[0.02]">
              <h4 className="text-xs font-black text-gold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" /> Impact Analysis
              </h4>
              <div className="space-y-6">
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                   <p className="text-[10px] text-neutral-500 uppercase mb-2">Portfolio Correlation</p>
                   <p className="text-sm text-neutral-200">The recent <span className="text-white font-bold">S&P 500 surge</span> has increased your aggressive scenario probability by <span className="text-teal font-bold">+4.2%</span>.</p>
                 </div>
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                   <p className="text-[10px] text-neutral-500 uppercase mb-2">Tax Opportunity</p>
                   <p className="text-sm text-neutral-200 font-medium italic">"UK Budget updates suggest shifting £5k to your ISA before end of quarter."</p>
                 </div>
              </div>
           </div>

           <div className="p-8 rounded-[32px] neural-border glass bg-teal/[0.01]">
              <p className="text-[10px] font-black text-teal uppercase tracking-widest mb-4">NEEV Insight</p>
              <p className="text-xs text-neutral-500 leading-relaxed italic border-l-2 border-teal/30 pl-4">
                "Market volatility is trending lower. This is an optimal window for lump-sum infusions in technology indices."
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
