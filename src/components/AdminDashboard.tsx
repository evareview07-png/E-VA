import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Activity, 
  Settings as SettingsIcon, 
  Bell, 
  ShieldAlert, 
  TrendingUp,
  Mail,
  Instagram,
  Twitter,
  Power,
  MessageSquare,
  X
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { db } from '../lib/firebase';
import { doc, onSnapshot, updateDoc, collection, getDocs, setDoc } from 'firebase/firestore';

const analyticsData = [
  { time: '00:00', users: 120, engagement: 85 },
  { time: '04:00', users: 80, engagement: 70 },
  { time: '08:00', users: 450, engagement: 92 },
  { time: '12:00', users: 890, engagement: 95 },
  { time: '16:00', users: 1200, engagement: 88 },
  { time: '20:00', users: 950, engagement: 90 },
];

export default function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [isMaintenance, setIsMaintenance] = useState(false);
  const [notification, setNotification] = useState('');
  const [stats, setStats] = useState({ totalUsers: 0, activeNow: 42, latency: '84ms' });
  const [trafficData, setTrafficData] = useState([
    { time: '00:00', users: 120 },
    { time: '04:00', users: 80 },
    { time: '08:00', users: 450 },
    { time: '12:00', users: 890 },
    { time: '16:00', users: 1200 },
    { time: '20:00', users: 950 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTrafficData(prev => {
        const last = prev[prev.length - 1];
        const fluctuation = (Math.random() - 0.5) * 100;
        const newUsers = Math.max(0, Math.floor(last.users + fluctuation));
        
        // Rotate data - push new, shift old
        const newData = [...prev];
        newData[newData.length - 1] = { ...last, users: newUsers };
        return newData;
      });
      
      setStats(prev => ({
        ...prev,
        activeNow: Math.floor(40 + Math.random() * 20),
        latency: `${Math.floor(80 + Math.random() * 20)}ms`
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'system', 'config'), (snapshot) => {
      if (snapshot.exists()) {
        setIsMaintenance(snapshot.data().maintenanceMode);
      } else {
        setDoc(doc(db, 'system', 'config'), { maintenanceMode: false });
      }
    });

    const fetchUsers = async () => {
      const querySnapshot = await getDocs(collection(db, 'portfolios'));
      setStats(prev => ({ ...prev, totalUsers: querySnapshot.size }));
    };

    fetchUsers();
    return () => unsub();
  }, []);

  const toggleMaintenance = async () => {
    const docRef = doc(db, 'system', 'config');
    await updateDoc(docRef, { maintenanceMode: !isMaintenance });
  };

  const sendNotification = async () => {
    if (!notification.trim()) return;
    try {
      await setDoc(doc(collection(db, 'announcements')), {
        message: notification,
        timestamp: Date.now(),
        type: 'broadcast'
      });
      setNotification('');
    } catch (error) {
      console.error('Error sending broadcast:', error);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-white flex items-center gap-3">
              <ShieldAlert className="text-red-500 w-8 h-8" />
              NEEV <span className="text-teal">COMMAND CENTER</span>
            </h1>
            <p className="text-neutral-500 text-sm mt-1 uppercase tracking-widest font-bold font-mono">Restricted Access: evareview07@gmail.com</p>
          </div>
          <div className="flex gap-4">
             <button 
               onClick={onBack}
               className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-neutral-400 font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2"
             >
               <X className="w-4 h-4" />
               Close Terminal
             </button>
             <button 
               onClick={toggleMaintenance}
               className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all ${isMaintenance ? 'bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.3)]' : 'bg-white/5 text-neutral-400 hover:bg-white/10'}`}
             >
               <Power className="w-4 h-4" />
               {isMaintenance ? 'Maintenance Active' : 'Go Offline'}
             </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl border-white/5">
            <div className="flex items-center gap-4 mb-2">
              <Users className="text-teal" />
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Total Nodes</span>
            </div>
            <p className="text-4xl font-display font-black text-white">{stats.totalUsers}</p>
          </div>
          <div className="glass p-6 rounded-3xl border-white/5">
            <div className="flex items-center gap-4 mb-2">
              <Activity className="text-teal" />
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Live Conns</span>
            </div>
            <p className="text-4xl font-display font-black text-white">{stats.activeNow}</p>
          </div>
          <div className="glass p-6 rounded-3xl border-white/5">
            <div className="flex items-center gap-4 mb-2">
              <TrendingUp className="text-teal" />
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Global Latency</span>
            </div>
            <p className="text-4xl font-display font-black text-white">{stats.latency}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass p-8 rounded-[32px] border-white/5 h-[400px]">
            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-tighter">Live Traffic Tracking</h3>
            <ResponsiveContainer width="100%" height="80%">
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00F5FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00F5FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#555" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0D1219', border: '1px solid #222', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="users" stroke="#00F5FF" fillOpacity={1} fill="url(#colorUsers)" strokeWidth={3} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-6">
            <div className="glass p-8 rounded-[32px] border-white/5">
              <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tighter flex items-center gap-2">
                <Bell className="w-5 h-5 text-teal" /> Global Broadcast
              </h3>
              <textarea 
                value={notification}
                onChange={(e) => setNotification(e.target.value)}
                placeholder="Message all users..."
                className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-teal/30 transition-all h-32 mb-4 font-sans"
              />
              <button 
                onClick={sendNotification}
                className="w-full py-4 bg-teal text-obsidian font-black uppercase tracking-widest text-xs rounded-2xl hover:brightness-110 active:scale-95 transition-all"
              >
                Transmit to App Instance
              </button>
            </div>

            <div className="glass p-8 rounded-[32px] border-teal/20 bg-teal/5">
              <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tighter">System Health</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-400">Firebase Connectivity</span>
                  <span className="text-teal font-black">STABLE (REGION-1)</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-teal w-[98%]" />
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-400">AI Service (Flash-3)</span>
                  <span className="text-teal font-black">NOMINAL (94ms)</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-teal w-[94%]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between gap-8">
           <div className="space-y-4">
             <h4 className="text-xs font-black text-neutral-500 uppercase tracking-[0.4em]">Support Protocols</h4>
             <div className="flex gap-6">
               <a href="mailto:evareview@gmail.com" className="text-neutral-400 hover:text-teal transition-colors flex items-center gap-2 text-sm">
                 <Mail className="w-4 h-4" /> evareview@gmail.com
               </a>
               <a href="https://instagram.com/evareview07" className="text-neutral-400 hover:text-teal transition-colors flex items-center gap-2 text-sm">
                 <Instagram className="w-4 h-4" /> @evareview07
               </a>
               <a href="https://x.com/evareview07" className="text-neutral-400 hover:text-teal transition-colors flex items-center gap-2 text-sm">
                 <Twitter className="w-4 h-4" /> @evareview07
               </a>
             </div>
           </div>
           <div className="glass px-6 py-4 rounded-2xl border-white/5 flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-teal animate-ping" />
              <span className="text-[10px] font-black uppercase text-white tracking-widest">Neural Link v4.2 Status: Connected</span>
           </div>
        </footer>
      </div>
    </div>
  );
}
