import React, { useState } from 'react';
import { 
  Landmark, 
  FileText, 
  ExternalLink, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Calculator,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn, formatCurrency } from '../../lib/utils';
import { useSettings } from '../../SettingsContext';
import { usePortfolio } from '../../PortfolioContext';
import useSound from 'use-sound';

type Country = 'US' | 'IN' | 'UK';

interface TaxForm {
  id: string;
  name: string;
  description: string;
  guide: string[];
}

interface TaxRegime {
  name: string;
  officialLink: string;
  deductions: string[];
  portalName: string;
  forms: TaxForm[];
}

const REGIMES: Record<Country, TaxRegime> = {
  US: {
    name: 'Internal Revenue Service (IRS)',
    officialLink: 'https://www.irs.gov/filing',
    portalName: 'IRS e-file',
    deductions: ['Standard Deduction ($14,600)', '401(k) Contributions', 'IRA Deductions', 'Student Loan Interest', 'Mortgage Interest'],
    forms: [
      { id: 'w2', name: 'Form W-2', description: 'Wage and Tax Statement', guide: ['Enter Employer ID (EIN)', 'Verify Box 1 (Wages)', 'Check Box 2 (Federal Tax Withheld)'] },
      { id: '1040', name: 'Form 1040', description: 'Individual Income Tax Return', guide: ['Combine all income sources', 'Apply Standard Deduction', 'Calculate Total Tax'] }
    ]
  },
  IN: {
    name: 'Income Tax Department (India)',
    officialLink: 'https://www.incometax.gov.in/',
    portalName: 'e-Filing Portal 2.0',
    deductions: ['Section 80C (LIC, PPF, ELSS)', 'Section 80D (Health Insurance)', 'HRA (House Rent Allowance)', 'Standard Deduction (₹50,000)', 'Section 24 (Home Loan Interest)'],
    forms: [
      { id: 'f16', name: 'Form 16', description: 'Salary TDS Certificate', guide: ['Part A: TDS summary', 'Part B: Salary break-up', 'Verify name and PAN'] },
      { id: 'ais', name: 'AIS/TIS', description: 'Annual Information Statement', guide: ['Cross-check dividend income', 'Verify interest from savings', 'Check mutual fund transactions'] }
    ]
  },
  UK: {
    name: 'HM Revenue & Customs (HMRC)',
    officialLink: 'https://www.gov.uk/self-assessment-tax-returns',
    portalName: 'HMRC Online Services',
    deductions: ['Personal Allowance (£12,570)', 'Pension Contributions', 'Gift Aid', 'Business Expenses', 'ISA (Tax-free savings)'],
    forms: [
      { id: 'p60', name: 'Form P60', description: 'End of Year Certificate', guide: ['Check "Pay in this employment"', 'Verify "Tax deducted"', 'Keep for 22 months after deadline'] },
      { id: 'p11d', name: 'Form P11D', description: 'Expenses and Benefits', guide: ['Declare private medical insurance', 'Check company car benefits', 'Report low-interest loans'] }
    ]
  }
};

export default function TaxEngine() {
  const { country, currency } = useSettings();
  const { portfolio } = usePortfolio();
  const regime = REGIMES[country as Country] || REGIMES.IN;
  const [selectedForm, setSelectedForm] = useState<TaxForm | null>(null);
  const [showReport, setShowReport] = useState(false);
  const [playSuccess] = useSound('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3');

  const generateReport = () => {
    playSuccess();
    setShowReport(true);
  };

  const taxableIncome = portfolio.salary;
  const potentialSavings = (portfolio.mutualFunds + portfolio.healthcare + portfolio.stocks) * 0.15;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-display font-black mb-1">Tax <span className="text-teal">Optimization</span></h2>
          <p className="text-neutral-500 text-sm">AI-driven guidance for {regime.name}.</p>
        </div>
        <div className="px-4 py-2 rounded-xl bg-teal/10 border border-teal/20 text-teal text-xs font-bold flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" /> Compliance Level: REGULATORY+
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Assistant Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass p-8 rounded-[32px] border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Landmark className="w-24 h-24 text-teal" />
            </div>
            
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-teal" /> Filing Assistant
            </h3>
            
            <div className="space-y-6 relative z-10">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-xs text-neutral-400 font-bold uppercase tracking-widest mb-3">Next Action</p>
                <p className="text-sm text-neutral-200 leading-relaxed">
                  Based on your income profile in <span className="text-white font-bold">{country}</span>, you are eligible for the <span className="text-teal underline font-bold">Optimization Protocol</span>. 
                  Efficiency score: 72%.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Digital Tax Forms</p>
                  <div className="space-y-2">
                    {regime.forms.map((form) => (
                      <button 
                        key={form.id}
                        onClick={() => setSelectedForm(form)}
                        className={cn(
                          "w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between group",
                          selectedForm?.id === form.id 
                            ? "bg-teal/10 border-teal/30 text-white" 
                            : "bg-white/5 border-white/5 text-neutral-400 hover:border-white/20"
                        )}
                      >
                        <div>
                          <p className="text-xs font-black uppercase tracking-widest">{form.name}</p>
                          <p className="text-[10px] opacity-60">{form.description}</p>
                        </div>
                        <FileText className="w-4 h-4 opacity-20 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Neural Guidance</p>
                  <div className="p-4 rounded-2xl bg-obsidian/40 border border-white/5 min-h-[140px]">
                    {selectedForm ? (
                      <div className="space-y-3">
                        <p className="text-[10px] font-black text-teal uppercase tracking-widest">Filling Instructions</p>
                        <ul className="space-y-2">
                          {selectedForm.guide.map((step, i) => (
                            <li key={i} className="text-[11px] text-neutral-400 flex items-start gap-2">
                              <span className="text-teal font-bold">{i + 1}.</span> {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                        <ArrowRight className="w-6 h-6 mb-2" />
                        <p className="text-[10px] font-bold uppercase">Select a form to start</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 flex gap-4">
                <a 
                  href={regime.officialLink} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex-1 py-4 bg-teal text-obsidian rounded-2xl font-black uppercase tracking-widest text-center flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Visit Official {regime.portalName} <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass p-6 rounded-3xl border-white/5">
              <h4 className="font-bold text-sm mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-neutral-400" /> Required Documents
              </h4>
              <ul className="space-y-2">
                {['Form 16 / W-2 / P60', 'Investment Receipts', 'Rent Receipts', 'Bank Interest Certs'].map((doc, i) => (
                  <li key={i} className="text-xs text-neutral-500 flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-neutral-700" /> {doc}
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass p-6 rounded-3xl border-gold/20 bg-gold/5">
               <h4 className="font-bold text-sm mb-2 text-gold flex items-center gap-2">
                 <AlertCircle className="w-4 h-4" /> Legal Note
               </h4>
               <p className="text-[11px] text-neutral-400 leading-relaxed italic">
                 NEEV AI provides guidance based on publicly available tax codes. We recommend consulting a certified professional for complex filings. No loopholes or illegal practices are supported.
               </p>
            </div>
          </div>
        </div>

        {/* Status Tracker */}
        <div className="space-y-6">
           <div className="glass p-8 rounded-3xl">
              <h3 className="font-display font-bold text-xl mb-6">Filing Progress</h3>
              <div className="space-y-6">
                {[
                  { label: 'Profile Setup', done: true },
                  { label: 'Income Aggregation', done: true },
                  { label: 'Deduction Optimization', done: false },
                  { label: 'Final Review', done: false },
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center border",
                      step.done ? "bg-teal/20 border-teal text-teal" : "border-white/10 text-neutral-600"
                    )}>
                      {step.done ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-2 h-2 rounded-full bg-neutral-800" />}
                    </div>
                    <span className={cn("text-xs font-bold uppercase tracking-widest", step.done ? "text-white" : "text-neutral-600")}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-white/5">
                <button 
                  onClick={generateReport}
                  className="w-full py-4 border border-white/10 rounded-2xl text-xs font-bold text-neutral-400 hover:text-white hover:bg-white/5 transition-all flex items-center justify-center gap-2"
                >
                  Generate Summary Report <ArrowRight className="w-4 h-4" />
                </button>
              </div>
           </div>

           {showReport && (
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="glass p-6 rounded-3xl border-teal/20 bg-teal/5"
             >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-display font-black text-xs uppercase tracking-widest text-teal">Neural Summary 4.2</h4>
                  <button onClick={() => setShowReport(false)} className="text-neutral-500 hover:text-white">✕</button>
                </div>
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-obsidian/40 border border-white/5">
                    <p className="text-[10px] text-neutral-500 uppercase mb-1">Estimated Taxable Income</p>
                    <p className="text-lg font-display font-bold">{formatCurrency(taxableIncome, currency)}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-obsidian/40 border border-teal/20">
                    <p className="text-[10px] text-teal uppercase mb-1 font-black">AI Optimized Buffer</p>
                    <p className="text-lg font-display font-bold text-teal">{formatCurrency(potentialSavings, currency)}</p>
                  </div>
                  <p className="text-[10px] text-neutral-500 leading-relaxed italic border-l-2 border-teal pl-3">
                    <span className="text-white font-bold">Neural Insight:</span> "By leveraging {country}-specific tax codes for your {formatCurrency(portfolio.mutualFunds, currency)} in investments, we predict a {((potentialSavings/taxableIncome)*100 || 0).toFixed(1)}% reduction in effective liability."
                  </p>
                </div>
             </motion.div>
           )}

           <div className="glass p-6 rounded-3xl border-teal/10">
              <p className="text-[10px] font-bold text-teal uppercase tracking-widest mb-3">AI Prediction</p>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Applying all legal deductions could reduce your effective tax rate by <span className="text-white font-bold">4.8%</span> this year.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
