import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  Wallet, 
  HeartPulse, 
  ShoppingBag, 
  TrendingUp, 
  Plus, 
  Trash2, 
  Save,
  DollarSign,
  PieChart as PieIcon
} from 'lucide-react';
import { usePortfolio } from '../../PortfolioContext';
import { useSettings } from '../../SettingsContext';
import { formatCurrency } from '../../lib/utils';
import useSound from 'use-sound';

export default function NeuralCore() {
  const { portfolio, updatePortfolio, loading } = usePortfolio();
  const { currency } = useSettings();
  const [formData, setFormData] = useState(portfolio);
  const [isSaving, setIsSaving] = useState(false);
  const [playClick] = useSound('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
  const [playSave] = useSound('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');

  const handleChange = (field: string, value: string) => {
    const numValue = parseFloat(value) || 0;
    setFormData(prev => ({ ...prev, [field]: numValue }));
  };

  const handleSave = async () => {
    playClick();
    setIsSaving(true);
    try {
      await updatePortfolio(formData);
      playSave();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-teal border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const sections = [
    { id: 'salary', label: 'Primary Revenue (Annual)', icon: Briefcase, color: 'text-teal' },
    { id: 'mutualFunds', label: 'Mutual Funds / ETFs', icon: PieIcon, color: 'text-emerald-400' },
    { id: 'stocks', label: 'Direct Equities', icon: TrendingUp, color: 'text-blue-400' },
    { id: 'healthcare', label: 'Healthcare Allocation', icon: HeartPulse, color: 'text-rose-400' },
    { id: 'needs', label: 'Fixed Obligations (Needs)', icon: Wallet, color: 'text-neutral-400' },
    { id: 'wants', label: 'Lifestyle Allocation (Wants)', icon: ShoppingBag, color: 'text-purple-400' },
  ];

  const totalWealth = portfolio.salary + portfolio.mutualFunds + portfolio.stocks;

  const currencySymbols = {
    USD: '$',
    GBP: '£',
    INR: '₹'
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-display font-black mb-2 uppercase tracking-tighter">Neural <span className="text-teal">Core</span></h2>
          <p className="text-neutral-500 text-sm max-w-md leading-relaxed">
            Configure your financial telemetry. This data powers the AI's deep reasoning and tax optimization.
          </p>
        </div>
        <div className="glass px-6 py-4 rounded-3xl border-teal/20 bg-teal/5">
           <p className="text-[10px] font-black text-teal uppercase tracking-widest mb-1">Current Estimated Wealth</p>
           <p className="text-2xl font-display font-black text-white">{formatCurrency(totalWealth, currency)}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {sections.map((section) => (
          <div key={section.id} className="glass p-6 rounded-[32px] border-white/5 hover:border-white/10 transition-all flex items-center gap-6">
            <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${section.color}`}>
              <section.icon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <label className="block text-[10px] font-black text-neutral-500 uppercase tracking-widest mb-2 font-mono">
                {section.label}
              </label>
              <div className="relative">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-neutral-500 font-mono text-sm leading-none opacity-50">
                  {currencySymbols[currency as keyof typeof currencySymbols] || '$'}
                </span>
                <input 
                  type="number"
                  value={formData[section.id as keyof typeof formData] || ''}
                  onChange={(e) => handleChange(section.id, e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-transparent border-none p-0 pl-4 text-xl font-display font-bold text-white focus:outline-none placeholder:text-neutral-800"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-8 border-t border-white/5 flex justify-end">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="px-10 py-5 bg-teal text-obsidian font-black uppercase tracking-[0.2em] text-xs rounded-2xl flex items-center gap-3 hover:brightness-110 active:scale-95 transition-all shadow-[0_0_40px_rgba(0,245,255,0.2)] disabled:opacity-50"
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-obsidian border-t-transparent rounded-full animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {isSaving ? 'Synchronizing...' : 'Save Neural State'}
        </button>
      </div>

      <div className="glass p-8 rounded-[40px] border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent">
        <div className="flex items-center gap-4 mb-6">
          <DollarSign className="text-teal" />
          <h3 className="text-lg font-black text-white uppercase tracking-tighter">AI Advisory Note</h3>
        </div>
        <p className="text-sm text-neutral-400 leading-relaxed italic font-display">
          "Based on your current allocation, your Life vs Lifestyle ratio is **{(portfolio.needs / (portfolio.salary / 12) * 100 || 0).toFixed(1)}%**. 
          Optimizing 'Wants' could divert an additional {formatCurrency(portfolio.wants * 0.2, currency)} into 'Stocks' for compound growth acceleration."
        </p>
      </div>
    </div>
  );
}
