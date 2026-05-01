import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  TrendingUp, 
  PieChart, 
  Settings as SettingsIcon, 
  LogOut,
  Bell,
  Search,
  ShieldCheck,
  ChevronRight,
  Zap,
  Landmark,
  Newspaper,
  Bot,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn, formatCurrency } from '../lib/utils';
import { useSettings } from '../SettingsContext';

// Subcomponents
import Overview from './dashboard/Overview';
import AIAdvisor from './dashboard/AIAdvisor';
import TaxEngine from './dashboard/TaxEngine';
import SimulationLab from './dashboard/SimulationLab';
import News from './dashboard/News';
import Settings from './dashboard/Settings';
import NeuralCore from './dashboard/NeuralCore';
import MarketRecommendations from './dashboard/MarketRecommendations';
import AdminDashboard from './AdminDashboard';
import LegalConsent from './LegalConsent';

import { useAuth } from '../AuthContext';
import { db } from '../lib/firebase';
import { collection, query, orderBy, limit, onSnapshot, getDocs } from 'firebase/firestore';

export default function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { country, currency, city, region, requestLocation } = useSettings();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [announcement, setAnnouncement] = useState<string | null>(null);
  const [showAnnouncements, setShowAnnouncements] = useState(false);
  
  useEffect(() => {
    const q = query(collection(db, 'announcements'), orderBy('timestamp', 'desc'), limit(5));
    const unsub = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const data = snapshot.docs[0].data();
        // Show as banner if newer than 5 minutes
        if (Date.now() - data.timestamp < 300000) {
          setAnnouncement(data.message);
        }
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    // Request location on first load to personalize experience
    if (!city) {
      const timer = setTimeout(requestLocation, 1000);
      return () => clearTimeout(timer);
    }
  }, [city]);
  
  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      if (query.includes('tax') || query.includes('form') || query.includes('irs') || query.includes('itd')) {
        setActiveTab('tax-engine');
      } else if (query.includes('simulator') || query.includes('scenario') || query.includes('lab')) {
        setActiveTab('simulation');
      } else if (query.includes('portfolio') || query.includes('core') || query.includes('salary')) {
        setActiveTab('core');
      } else {
        setActiveTab('ai-chat');
      }
    }
  };

  const handleExecutePlan = (type: 'safe' | 'aggressive') => {
    setSearchQuery(`Execute ${type} plan for my portfolio.`);
    setActiveTab('ai-chat');
  };

  const handleLogout = async () => {
    await logout();
    onLogout();
  };

  const menu = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'core', label: 'Neural Core', icon: ShieldCheck, badge: 'Portfolio' },
    { id: 'ai-chat', label: 'Neural Chat', icon: MessageSquare, badge: 'Phase 4' },
    { id: 'simulation', label: 'Neural Lab', icon: Zap },
    { id: 'tax', label: 'Tax Engine', icon: Landmark },
    { id: 'market', label: 'Market Intelligence', icon: Landmark, badge: 'NEW' },
    { id: 'news', label: 'Intelligence', icon: Newspaper },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  if (user?.email === 'evareview07@gmail.com') {
    menu.splice(menu.length - 1, 0, { id: 'admin', label: 'Command Center', icon: ShieldCheck, badge: 'ROOT' });
  }

  if (activeTab === 'admin' && user?.email === 'evareview07@gmail.com') {
     // Don't reload, just render the component
  }

  return (
    <div className="flex h-screen bg-obsidian overflow-hidden relative">
      {announcement && (
        <motion.div 
          initial={{ y: -100 }} 
          animate={{ y: 0 }}
          className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-lg"
        >
          <div className="glass p-4 rounded-2xl border-teal/30 bg-teal/10 flex items-center justify-between gap-4">
             <div className="flex items-center gap-3">
               <Bell className="w-5 h-5 text-teal animate-bounce" />
               <p className="text-xs font-bold text-white uppercase tracking-tight">{announcement}</p>
             </div>
             <button onClick={() => setAnnouncement(null)} className="text-neutral-500 hover:text-white">
               <X className="w-4 h-4" />
             </button>
          </div>
        </motion.div>
      )}
      
      <LegalConsent />
      
      {/* Immersive Background Gradients */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0" style={{ 
        background: 'radial-gradient(circle at 20% 30%, #00F5FF 0%, transparent 40%), radial-gradient(circle at 80% 70%, #D4AF37 0%, transparent 40%)', 
        filter: 'blur(80px)' 
      }}></div>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-obsidian/80 backdrop-blur-xl border-b border-white/5 z-[60] flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center font-bold text-obsidian text-sm">N</div>
          <span className="font-display font-black text-lg tracking-tighter text-white">NEEV AI</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white"
        >
          {isMobileMenuOpen ? <X /> : <LayoutDashboard className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="fixed inset-0 z-[55] bg-obsidian lg:hidden p-8 pt-24"
          >
            <nav className="space-y-2">
              {menu.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); setIsMobileMenuOpen(false); }}
                  className={cn(
                    "w-full flex items-center justify-between p-4 rounded-2xl transition-all",
                    activeTab === item.id 
                      ? "bg-white/10 text-white" 
                      : "text-neutral-500 hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <item.icon className={cn("w-6 h-6", activeTab === item.id ? "text-teal" : "")} />
                    <span className="font-bold">{item.label}</span>
                  </div>
                </button>
              ))}
            </nav>
            <button 
               onClick={handleLogout}
               className="mt-12 w-full p-4 text-red-400 font-bold uppercase tracking-widest text-xs flex items-center gap-3"
            >
              <LogOut className="w-4 h-4" /> Shutdown
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar (Desktop) */}
      <aside className="w-72 border-r border-white/5 flex flex-col p-6 hidden lg:flex bg-obsidian/50 backdrop-blur-xl shrink-0 overflow-y-auto">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 rounded-xl bg-teal flex items-center justify-center font-bold text-obsidian text-lg">N</div>
          <span className="font-display font-black text-2xl tracking-tighter">NEEV <span className="text-teal">AI</span></span>
        </div>

        <nav className="flex-1 space-y-2">
          {menu.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center justify-between p-3.5 rounded-2xl transition-all group",
                activeTab === item.id 
                  ? "bg-white/10 text-white shadow-xl shadow-black/20" 
                  : "text-neutral-500 hover:bg-white/5 hover:text-neutral-300"
              )}
            >
              <div className="flex items-center gap-3">
                <item.icon className={cn("w-5 h-5", activeTab === item.id ? "text-teal" : "group-hover:text-teal")} />
                <span className="font-medium">{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] bg-teal/10 text-teal px-2 py-0.5 rounded-full font-bold uppercase tracking-tight">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 space-y-4">
          <div className="p-6 rounded-[32px] glass-gold border-gold/10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gold/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-center gap-2 mb-2 text-gold font-black text-[10px] uppercase tracking-[0.2em] relative z-10">
              <Zap className="w-3.5 h-3.5" /> NEEV Neural V4
            </div>
            <p className="text-[10px] text-neutral-400 leading-relaxed font-light mb-4 relative z-10">
              Deep reasoning and multi-region tax codes are now <span className="text-white font-bold italic">Unbound</span> for all users.
            </p>
            <div className="text-[9px] text-neutral-500 font-mono italic relative z-10 border-t border-white/5 pt-2">
              Status: FULL ACCESS
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 p-4 text-neutral-600 hover:text-red-400 transition-colors group"
          >
            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-black uppercase tracking-widest text-xs">Shutdown</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 transition-all duration-500">
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-obsidian/30 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-4 flex-1">
             <div className="relative w-full max-w-md group">
               <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 group-focus-within:text-teal transition-colors" />
               <input 
                 type="text" 
                 placeholder="Search investments, goals, or ask NEEV..." 
                 className="w-full bg-white/5 border border-white/5 rounded-full pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:border-white/10 transition-all font-light"
                 value={searchQuery}
                 onChange={(e) => {
                   setSearchQuery(e.target.value);
                   setShowSearchSuggestions(e.target.value.length > 1);
                 }}
                 onKeyDown={handleSearch}
                 onFocus={() => searchQuery.length > 1 && setShowSearchSuggestions(true)}
                 onBlur={() => setTimeout(() => setShowSearchSuggestions(false), 200)}
               />

               <AnimatePresence>
                 {showSearchSuggestions && (
                   <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 right-0 mt-2 glass rounded-2xl border-white/5 p-4 z-50 shadow-2xl"
                   >
                      <div className="space-y-3">
                         <p className="text-[9px] text-neutral-500 font-black uppercase tracking-widest px-2">Neural Knowledge Nodes</p>
                         {[
                           { label: 'Fixed Deposits (FD) Analysis', icon: Landmark, query: 'Analyze current FD rates and risks' },
                           { label: 'Federal Deposits (FDIC/DICGC)', icon: ShieldCheck, query: 'How safe are my bank deposits?' },
                           { label: 'Loan Interest Benchmarks', icon: TrendingUp, query: 'Current best home loan rates' },
                           { label: 'US Banking Analysis (High Yield)', icon: Landmark, query: 'Which US banks offer the best benefits currently?' },
                           { label: 'London/UK Interest Rates', icon: Landmark, query: 'Analyze London banking interest rates and perks' },
                           { label: 'Local Pune & Indian Bank Nodes', icon: Landmark, query: 'Find best local banking options in Pune and India' },
                           { label: 'Least Interest Loan Search', icon: TrendingUp, query: 'Which banks provide the least interest on loans?' },
                           { label: 'Neural Lab: 10Y Projection', icon: Zap, tab: 'simulation' },
                           { label: 'Regional Bank Clusters', icon: Landmark, tab: 'market' },
                           { label: 'Educational: Banking 101', icon: Bot, query: 'Explain banking interest in simple terms' }
                         ].filter(item => {
                           const search = searchQuery.toLowerCase();
                           return item.label.toLowerCase().includes(search) || (item.query && item.query.toLowerCase().includes(search));
                         }).map((item, i) => (
                           <button 
                            key={i}
                            onClick={() => {
                              if (item.tab) setActiveTab(item.tab);
                              if (item.query) {
                                setSearchQuery(item.query);
                                setActiveTab('ai-chat');
                              }
                              setShowSearchSuggestions(false);
                            }}
                            className="w-full flex items-center gap-3 p-2 hover:bg-white/5 rounded-xl transition-all text-xs text-neutral-300"
                           >
                             <item.icon className="w-4 h-4 text-teal" />
                             <span>{item.label}</span>
                           </button>
                         ))}
                      </div>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal/5 border border-teal/10">
               <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
               <span className="text-xs font-bold text-teal flex items-center gap-1 uppercase tracking-tighter">
                 <ShieldCheck className="w-3 h-3" /> Encrypted
               </span>
            </div>

            <div className="relative group">
              <button 
                onClick={() => setShowAnnouncements(!showAnnouncements)}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-neutral-400 hover:text-white transition-all ring-0 hover:ring-4 ring-white/5"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-teal rounded-full" />
              </button>
              
              <AnimatePresence>
                {showAnnouncements && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-4 w-80 glass rounded-3xl border-white/5 p-6 z-[100] shadow-2xl"
                  >
                    <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-teal">Neural Broadcasts</h4>
                       <X className="w-3 h-3 text-neutral-500 cursor-pointer" onClick={() => setShowAnnouncements(false)} />
                    </div>
                    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                       {announcement ? (
                         <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                            <p className="text-xs text-neutral-300 leading-relaxed">{announcement}</p>
                            <span className="text-[8px] text-neutral-600 uppercase mt-2 block">Live Feed</span>
                         </div>
                       ) : (
                         <p className="text-[10px] text-neutral-500 text-center py-8 italic uppercase tracking-widest">No active broadcasts</p>
                       )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.div 
               whileHover={{ scale: 1.1 }}
               whileTap={{ scale: 0.9 }}
               onClick={() => setActiveTab('ai-chat')}
               className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal to-gold flex items-center justify-center cursor-pointer shadow-xl shadow-teal/20 group relative hidden md:flex"
            >
               <Bot className="w-5 h-5 text-obsidian" />
               <motion.div 
                 initial={{ opacity: 0, x: 20 }}
                 whileHover={{ opacity: 1, x: 0 }}
                 className="absolute right-12 whitespace-nowrap bg-white text-obsidian px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest pointer-events-none shadow-2xl"
               >
                 Neevy Alpha v4
               </motion.div>
            </motion.div>

            <div 
              onClick={() => setActiveTab('settings')}
              className="flex items-center gap-3 p-1 rounded-full glass border-white/10 pl-2 cursor-pointer group hover:border-teal/30 transition-all"
            >
               <div className="flex flex-col items-end">
                 <span className="text-xs font-bold leading-none mb-1 group-hover:text-teal transition-colors">
                   {user?.displayName || user?.email?.split('@')[0] || 'Neural Node'}
                 </span>
                 <span className="text-[10px] text-neutral-500 font-medium">{country} • {currency}</span>
               </div>
               <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal to-gold flex items-center justify-center font-black text-obsidian text-xs group-hover:scale-105 transition-transform overflow-hidden">
                 {user?.photoURL ? (
                   <img src={user.photoURL} alt="profile" className="w-full h-full object-cover" />
                 ) : (
                   (user?.displayName?.[0] || user?.email?.[0] || 'N').toUpperCase()
                 )}
               </div>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            {activeTab === 'core' && (
              <motion.div
                key="core"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-7xl mx-auto"
              >
                <NeuralCore />
              </motion.div>
            )}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-7xl mx-auto"
              >
                <Overview onExecutePlan={handleExecutePlan} />
              </motion.div>
            )}
            {activeTab === 'ai-chat' && (
              <motion.div
                key="ai-chat"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
              >
                <AIAdvisor currentContext={activeTab} initialQuery={searchQuery} />
              </motion.div>
            )}
            {activeTab === 'tax' && (
              <motion.div
                key="tax"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-7xl mx-auto"
              >
                <TaxEngine />
              </motion.div>
            )}
            {activeTab === 'simulation' && (
              <motion.div
                key="simulation"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-7xl mx-auto"
              >
                <SimulationLab />
              </motion.div>
            )}
            {activeTab === 'news' && (
              <motion.div
                key="news"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-7xl mx-auto"
              >
                <News />
              </motion.div>
            )}
            {activeTab === 'market' && (
              <motion.div
                key="market"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-7xl mx-auto"
              >
                <MarketRecommendations />
              </motion.div>
            )}
            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Settings onLogout={onLogout} />
              </motion.div>
            )}
            {activeTab === 'admin' && user?.email === 'evareview07@gmail.com' && (
              <motion.div
                key="admin"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
              >
                <AdminDashboard onBack={() => setActiveTab('overview')} />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <footer className="h-10 px-8 flex items-center justify-between border-t border-white/5 bg-obsidian text-[9px] font-black uppercase tracking-[0.3em] text-neutral-600">
           <div className="flex gap-8">
             <span>Protocol: AES-256-GCM</span>
             <span>Region: {country} Cluster</span>
             <span className="text-teal">Node: NOMINAL</span>
           </div>
           <p className="italic">Educational Purpose Only • No Registered Advisory Provided</p>
        </footer>
      </main>
    </div>
  );
}
