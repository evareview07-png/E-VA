import React, { createContext, useContext, useState, useEffect } from 'react';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from './lib/firebase';
import { useAuth } from './AuthContext';

interface PortfolioData {
  salary: number;
  mutualFunds: number;
  stocks: number;
  healthcare: number;
  needs: number;
  wants: number;
  lastUpdated: string;
}

interface PortfolioContextType {
  portfolio: PortfolioData;
  updatePortfolio: (data: Partial<PortfolioData>) => Promise<void>;
  loading: boolean;
}

const defaultPortfolio: PortfolioData = {
  salary: 0,
  mutualFunds: 0,
  stocks: 0,
  healthcare: 0,
  needs: 0,
  wants: 0,
  lastUpdated: new Date().toISOString(),
};

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [portfolio, setPortfolio] = useState<PortfolioData>(defaultPortfolio);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setPortfolio(defaultPortfolio);
      setLoading(false);
      return;
    }

    const docRef = doc(db, 'portfolios', user.uid);
    
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setPortfolio(docSnap.data() as PortfolioData);
      } else {
        // Initialize if not exists
        setDoc(docRef, defaultPortfolio);
        setPortfolio(defaultPortfolio);
      }
      setLoading(false);
    }, (error) => {
      console.error("Portfolio sync error:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const updatePortfolio = async (data: Partial<PortfolioData>) => {
    if (!user) return;
    const docRef = doc(db, 'portfolios', user.uid);
    const newData = { ...portfolio, ...data, lastUpdated: new Date().toISOString() };
    await setDoc(docRef, newData, { merge: true });
  };

  return (
    <PortfolioContext.Provider value={{ portfolio, updatePortfolio, loading }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
