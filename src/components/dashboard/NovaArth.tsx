/// <reference types="vite/client" />
import React from 'react';
import { TrendingUp, TrendingDown, Clock, Search, Filter, BarChart3, PieChart as PieIcon, LineChart as LineIcon, BrainCircuit } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  Line,
  Scatter
} from 'recharts';

const hybridData = [
  { name: 'Jan', price: 210, trend: 200, volume: 400 },
  { name: 'Feb', price: 235, trend: 220, volume: 300 },
  { name: 'Mar', price: 220, trend: 230, volume: 500 },
  { name: 'Apr', price: 260, trend: 240, volume: 450 },
  { name: 'May', price: 250, trend: 250, volume: 600 },
];

const regionalComparisonData = [
  { name: 'US (S&P 500)', growth: 12.4, risk: 15, stability: 85 },
  { name: 'IN (SENSEX)', growth: 18.2, risk: 22, stability: 70 },
  { name: 'UK (FTSE 100)', growth: 6.8, risk: 12, stability: 90 },
];
import useSound from 'use-sound';
import { cn, formatCurrency } from '../../lib/utils';

const riskData = [
  { subject: 'Growth', A: 120, fullMark: 150 },
  { subject: 'Value', A: 98, fullMark: 150 },
  { subject: 'Safety', A: 86, fullMark: 150 },
  { subject: 'Liquidity', A: 99, fullMark: 150 },
  { subject: 'Innovation', A: 140, fullMark: 150 },
];

const sectorData = [
  { name: 'Tech', value: 45 },
  { name: 'Finance', value: 20 },
  { name: 'Energy', value: 15 },
  { name: 'Health', value: 10 },
  { name: 'Others', value: 10 },
];

const historicalData = [
  { time: '09:30', price: 238.10 },
  { time: '10:00', price: 239.45 },
  { time: '10:30', price: 238.80 },
  { time: '11:00', price: 240.20 },
  { time: '11:30', price: 241.50 },
  { time: '12:00', price: 242.12 },
  { time: '12:30', price: 241.80 },
  { time: '13:00', price: 242.45 },
  { time: '13:30', price: 243.10 },
  { time: '14:00', price: 242.85 },
];

const correlationData = [
  { x: 10, y: 30, z: 20 },
  { x: 30, y: 70, z: 40 },
  { x: 45, y: 15, z: 30 },
  { x: 60, y: 50, z: 50 },
  { x: 70, y: 80, z: 60 },
  { x: 80, y: 20, z: 20 },
  { x: 90, y: 90, z: 80 },
];

export default function NovaArth() {
  const [playClick] = useSound('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
  const [playPulse] = useSound('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3', { volume: 0.5 });
  const [marketData, setMarketData] = React.useState<Record<string, number>>({});
  const [region, setRegion] = React.useState<'Global' | 'US' | 'IN' | 'UK'>('Global');

  React.useEffect(() => {
    const fetchPrices = async () => {
      const symbols = ['AAPL', 'TSLA', 'NVDA', 'MSFT', 'GOOGL'];
      const apiKey = import.meta.env.VITE_FINNHUB_KEY;
      
      if (!apiKey) return;

      try {
        const results: Record<string, number> = {};
        for (const symbol of symbols) {
          const resp = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`);
          const data = await resp.json();
          if (data.c) {
            results[symbol] = data.c;
          }
        }
        setMarketData(results);
      } catch (err) {
        console.error('Finnhub Fetch Error:', err);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const stocks = [
    { symbol: 'AAPL', name: 'Apple Inc', price: marketData['AAPL'] || 242.12, change: +1.45, vol: '62.4M', currency: 'USD', region: 'US' },
    { symbol: 'TSLA', name: 'Tesla Inc', price: marketData['TSLA'] || 268.85, change: +2.12, vol: '45.2M', currency: 'USD', region: 'US' },
    { symbol: 'NVDA', name: 'NVIDIA Corp', price: marketData['NVDA'] || 1242.12, change: +3.82, vol: '68.2M', currency: 'USD', region: 'US' },
    { symbol: 'MSFT', name: 'Microsoft', price: marketData['MSFT'] || 425.40, change: +0.85, vol: '22.1M', currency: 'USD', region: 'US' },
    { symbol: 'GOOGL', name: 'Alphabet Inc', price: marketData['GOOGL'] || 175.20, change: -0.12, vol: '15.4M', currency: 'USD', region: 'US' },
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2942.50, change: +1.24, vol: '2.4M', region: 'IN' },
    { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3840.10, change: -0.42, vol: '1.1M', region: 'IN' },
    { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', price: 1642.30, change: +0.15, vol: '8.4M', region: 'IN' },
    { symbol: 'BARC', name: 'Barclays PLC', price: 210.45, change: +0.65, vol: '15.2M', currency: 'GBP', region: 'UK' },
    { symbol: 'AZN', name: 'AstraZeneca', price: 11420.50, change: +1.12, vol: '2.1M', currency: 'GBP', region: 'UK' },
  ];

  const filteredStocks = region === 'Global' ? stocks : stocks.filter(s => s.region === region);

  const marketIndices = {
    Global: [
      { label: 'SENSEX', val: '72,420', change: '+0.8%' },
      { label: 'S&P 500', val: '5,124', change: '+1.2%' },
      { label: 'FTSE 100', val: '7,842', change: '-0.3%' },
      { label: 'MSCI World', val: '3,450', change: '+0.5%' },
    ],
    US: [
      { label: 'DOW JONES', val: '38,420', change: '+0.7%' },
      { label: 'NASDAQ', val: '15,842', change: '+1.5%' },
      { label: 'S&P 500', val: '5,124', change: '+1.2%' },
      { label: 'US 10Y Yield', val: '4.25%', change: '-0.02' },
    ],
    IN: [
      { label: 'NIFTY 50', val: '21,842', change: '+0.9%' },
      { label: 'SENSEX', val: '72,420', change: '+0.8%' },
      { label: 'BANK NIFTY', val: '48,124', change: '+1.1%' },
      { label: 'USD/INR', val: '83.12', change: '-0.05' },
    ],
    UK: [
      { label: 'FTSE 100', val: '7,842', change: '-0.3%' },
      { label: 'FTSE 250', val: '19,124', change: '+0.2%' },
      { label: 'GBP/USD', val: '1.26', change: '+0.01' },
      { label: 'UK 10Y Gilt', val: '3.98%', change: '+0.05' },
    ],
  };

  // Logic to fetch live prices from Finnhub/Polygon
  // React.useEffect(() => {
  //   const fetchLivePrices = async () => {
  //     if (process.env.VITE_FINNHUB_KEY) {
  //       // Fetch real prices here
  //     }
  //   };
  //   fetchLivePrices();
  // }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-display font-black mb-1">Nova <span className="text-teal">Arth</span></h2>
          <p className="text-neutral-500 text-sm">Real-time market intelligence across global corridors.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="p-1 rounded-2xl bg-white/5 border border-white/5 flex gap-1">
            {(['Global', 'US', 'IN', 'UK'] as const).map((r) => (
              <button
                key={r}
                onClick={() => { playPulse(); setRegion(r); }}
                className={cn(
                  "px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                  region === r 
                    ? "bg-teal text-obsidian shadow-[0_0_20px_rgba(0,245,255,0.3)]" 
                    : "text-neutral-500 hover:text-white"
                )}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input 
              type="text" 
              placeholder="Search symbols..." 
              className="bg-white/5 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-teal/30 transition-all w-48"
            />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {marketIndices[region].map((index, i) => (
          <div key={i} className="glass p-5 rounded-2xl border-white/5 group hover:border-white/10 transition-all">
             <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block mb-2">{index.label}</span>
             <div className="flex items-end justify-between">
                <span className="text-xl font-display font-bold leading-none">{index.val}</span>
                <span className={cn(
                  "text-[10px] font-bold px-1.5 py-0.5 rounded",
                  index.change.includes('+') ? "text-teal bg-teal/5" : "text-red-400 bg-red-400/5"
                )}>{index.change}</span>
             </div>
          </div>
        ))}
      </div>

      <div className="glass rounded-[32px] overflow-hidden border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5">
                <th className="px-8 py-5 text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Asset</th>
                <th className="px-8 py-5 text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Price</th>
                <th className="px-8 py-5 text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Change</th>
                <th className="px-8 py-5 text-[10px] font-bold text-neutral-500 uppercase tracking-widest">AI Intelligence</th>
                <th className="px-8 py-5 text-[10px] font-bold text-neutral-500 uppercase tracking-widest text-right">Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredStocks.map((stock, i) => (
                <tr key={i} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="px-8 py-6 cursor-pointer" onClick={() => playClick()}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-bold text-xs">
                        {stock.symbol[0]}
                      </div>
                      <div>
                        <div className="font-bold text-white group-hover:text-teal transition-colors">{stock.symbol}</div>
                        <div className="text-[10px] text-neutral-500 font-medium">{stock.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="font-display font-medium text-sm">
                      {formatCurrency(stock.price, stock.currency || 'INR')}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className={cn(
                      "flex items-center gap-1 font-bold text-sm",
                      stock.change >= 0 ? "text-teal" : "text-red-400"
                    )}>
                      {stock.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {stock.change >= 0 ? '+' : ''}{stock.change}%
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     <div className="px-3 py-1.5 rounded-full bg-teal/5 border border-teal/10 inline-flex items-center gap-2 group-hover:bg-teal/10 transition-all">
                        <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                        <span className="text-[10px] uppercase font-bold text-teal tracking-tighter">Bullish Pattern Detected</span>
                     </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className="text-neutral-500 text-xs font-medium tabular-nums">{stock.vol}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-[32px] border-white/5 h-[400px]">
           <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
             <BrainCircuit className="w-5 h-5 text-teal" /> Neural Risk Profile
           </h3>
           <ResponsiveContainer width="100%" height="80%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={riskData}>
                <PolarGrid stroke="#ffffff10" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#8E9299', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar
                  name="Portfolio"
                  dataKey="A"
                  stroke="#00F5FF"
                  fill="#00F5FF"
                  fillOpacity={0.2}
                />
              </RadarChart>
           </ResponsiveContainer>
        </div>

        <div className="glass p-8 rounded-[32px] border-white/5 h-[400px]">
           <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
             <BarChart3 className="w-5 h-5 text-teal" /> Sector Exposure
           </h3>
           <ResponsiveContainer width="100%" height="80%">
              <BarChart data={sectorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#8E9299', fontSize: 10 }} />
                <YAxis hide />
                <RechartsTooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ backgroundColor: '#0D1219', border: '1px solid #ffffff10', borderRadius: '12px' }}
                />
                <Bar dataKey="value" fill="#00F5FF" radius={[4, 4, 0, 0]} />
              </BarChart>
           </ResponsiveContainer>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-[32px] border-white/5">
           <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
             <Clock className="w-5 h-5 text-teal" /> Market Sentiment
           </h3>
           <div className="flex items-center gap-12">
              <div className="relative w-32 h-32 flex items-center justify-center">
                 <div className="absolute inset-0 rounded-full border-[10px] border-white/5" />
                 <div className="absolute inset-0 rounded-full border-[10px] border-teal border-l-transparent border-b-transparent transform rotate-[45deg]" />
                 <span className="text-3xl font-display font-black text-white">74%</span>
              </div>
              <div className="space-y-4">
                 <div>
                   <span className="text-xs text-neutral-500 block mb-1">Greed/Fear Index</span>
                   <span className="text-sm font-bold text-teal uppercase tracking-widest">Moderate Greed</span>
                 </div>
                 <p className="text-xs text-neutral-500 leading-relaxed max-w-xs italic">
                   "Market shows strong absorption levels at current prices despite UK inflation jitters."
                 </p>
              </div>
           </div>
        </div>

        <div className="glass p-8 rounded-[32px] border-teal/20 bg-teal/5 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-4">
              <TrendingUp className="w-12 h-12 text-teal opacity-10 group-hover:opacity-20 transition-all group-hover:scale-125" />
           </div>
           <h3 className="font-display font-bold text-xl mb-4 text-white">AI Strategy Insight</h3>
           <p className="text-neutral-300 text-sm leading-relaxed mb-6">
             Based on global data for India-US corridors, diversifying into <span className="text-teal font-bold underline">Tech Index Funds</span> has historically yielded 14% CAGR for mid-income profiles.
           </p>
           <button className="flex items-center gap-2 text-teal font-bold text-xs uppercase tracking-widest group">
             Explore Mutual Funds <Search className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-[32px] border-white/5 h-[400px]">
           <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2 text-gold">
             <TrendingUp className="w-5 h-5" /> Historical Analysis (AAPL)
           </h3>
           <ResponsiveContainer width="100%" height="80%">
              <AreaChart data={historicalData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#8E9299', fontSize: 10 }} />
                <YAxis domain={['auto', 'auto']} hide />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0D1219', border: '1px solid #ffffff10', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="price" stroke="#D4AF37" fillOpacity={1} fill="url(#colorPrice)" />
              </AreaChart>
           </ResponsiveContainer>
        </div>

        <div className="glass p-8 rounded-[32px] border-white/5 h-[400px]">
           <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2 text-teal">
             <PieIcon className="w-5 h-5" /> Sector Composition
           </h3>
           <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#00F5FF', '#D4AF37', '#3B82F6', '#EF4444', '#10B981'][index % 5]} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0D1219', border: '1px solid #ffffff10', borderRadius: '12px' }}
                />
              </PieChart>
           </ResponsiveContainer>
        </div>
      <div className="glass p-8 rounded-[32px] border-white/5 h-[450px]">
           <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2">
             <LineIcon className="w-5 h-5 text-teal" /> Hybrid Model Performance
           </h3>
           <ResponsiveContainer width="100%" height="80%">
              <ComposedChart data={hybridData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#8E9299', fontSize: 10 }} />
                <YAxis yAxisId="left" hide />
                <YAxis yAxisId="right" orientation="right" hide />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0D1219', border: '1px solid #ffffff10', borderRadius: '12px' }}
                />
                <Bar yAxisId="right" dataKey="volume" fill="#ffffff10" radius={[4, 4, 0, 0]} />
                <Area yAxisId="left" type="monotone" dataKey="price" fill="#00F5FF10" stroke="#00F5FF" strokeWidth={3} />
                <Line yAxisId="left" type="monotone" dataKey="trend" stroke="#D4AF37" strokeDasharray="5 5" dot={false} />
              </ComposedChart>
           </ResponsiveContainer>
        </div>
        <div className="glass p-8 rounded-[32px] border-white/5 h-[400px]">
           <h3 className="font-display font-bold text-xl mb-6 flex items-center gap-2 text-teal">
             <BrainCircuit className="w-5 h-5" /> Neural Correlation
           </h3>
           <ResponsiveContainer width="100%" height="80%">
              <BarChart data={correlationData}>
                 <XAxis type="number" dataKey="x" hide />
                 <YAxis type="number" dataKey="y" hide />
                 <RechartsTooltip cursor={{ strokeDasharray: '3 3' }} />
                 <Bar dataKey="z" fill="#00F5FF" radius={[4, 4, 0, 0]} />
              </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
