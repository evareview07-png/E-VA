import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import SplashScreen from './components/SplashScreen';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import { SettingsProvider } from './SettingsContext';
import { AuthProvider, useAuth } from './AuthContext';
import { PortfolioProvider } from './PortfolioContext';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from './lib/firebase';

function AppContent() {
  const [stage, setStage] = useState<'splash' | 'landing' | 'dashboard' | 'admin'>('splash');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const { user, loading } = useAuth();

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'system', 'config'), (doc) => {
      if (doc.exists()) {
        setMaintenanceMode(doc.data().maintenanceMode);
      }
    });
    
    if (window.location.pathname === '/admin' || window.location.hash === '#admin') {
      setStage('admin');
    }
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!loading && stage !== 'splash') {
      if (user) {
        if (user.email === 'evareview07@gmail.com' && (window.location.pathname === '/admin' || window.location.hash === '#admin')) {
          setStage('admin');
        } else {
          setStage('dashboard');
        }
      } else if (window.location.pathname !== '/admin' && window.location.hash !== '#admin') {
        setStage('landing');
      }
    }
  }, [user, loading, stage]);

  if (maintenanceMode && user?.email !== 'evareview07@gmail.com' && stage !== 'splash') {
    return (
      <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 rounded-[32px] bg-red-500/20 flex items-center justify-center mb-8 border border-red-500/30">
          <div className="w-10 h-10 rounded-full bg-red-500 animate-pulse" />
        </div>
        <h1 className="text-4xl font-display font-black text-white mb-4 uppercase tracking-tighter">System Offline</h1>
        <p className="text-neutral-500 max-w-md font-mono text-sm leading-relaxed">
          NEEV AI is currently undergoing neural synchronization and maintenance. 
          The platform will be back online shortly. For urgent inquiries, contact <span className="text-red-400">evareview@gmail.com</span>.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070A] text-white selection:bg-[#00F5FF] selection:text-[#05070A]">
      <AnimatePresence mode="wait">
        {stage === 'splash' && (
          <SplashScreen onFinish={() => {
            const isAdminPath = window.location.pathname === '/admin' || window.location.hash === '#admin';
            if (!isAdminPath) {
              if (user) setStage('dashboard');
              else setStage('landing');
            } else if (user?.email === 'evareview07@gmail.com') {
              setStage('admin');
            } else {
              setStage('landing');
            }
          }} />
        )}
        
        {stage === 'landing' && (
          <LandingPage onEnterApp={() => {}} />
        )}

        {stage === 'dashboard' && (
          <Dashboard onLogout={() => {}} />
        )}

        {stage === 'admin' && user?.email === 'evareview07@gmail.com' ? (
          <AdminDashboard onBack={() => {
            window.location.hash = '';
            setStage(user ? 'dashboard' : 'landing');
          }} />
        ) : stage === 'admin' ? (
          <div className="min-h-screen flex items-center justify-center bg-obsidian text-red-500 font-mono">
            ACCESS_DENIED: UNAUTHORIZED_PROTOCOL
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <PortfolioProvider>
          <AppContent />
        </PortfolioProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}



