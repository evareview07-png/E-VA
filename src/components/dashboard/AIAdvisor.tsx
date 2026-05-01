import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Brain, ShieldAlert, Sparkles, ChevronDown, Paperclip, FileText, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getFinancialInsight } from '../../services/aiService';
import { cn } from '../../lib/utils';
import { useSettings } from '../../SettingsContext';
import { usePortfolio } from '../../PortfolioContext';

interface Message {
  role: 'user' | 'ai';
  content: string;
  isAnalyzing?: boolean;
  file?: { name: string, type: string };
}

export default function AIAdvisor({ currentContext, initialQuery }: { currentContext?: string, initialQuery?: string }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: 'Neural core online. I am NEEV Assistant, current phase-4 analyst. How can I help optimize your financial future today?' }
  ]);
  const [input, setInput] = useState('');
  
  useEffect(() => {
    if (initialQuery) {
      setInput(initialQuery);
      // We need to wait for the state to update, or just use a ref/effect to trigger.
      // Better: Use a first-run effect.
    }
  }, [initialQuery]);

  useEffect(() => {
    if (initialQuery && messages.length === 1) {
      handleSend(initialQuery);
    }
  }, []);
  const [loading, setLoading] = useState(false);
  const [attachedFile, setAttachedFile] = useState<{ name: string, type: string } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { country, currency } = useSettings();
  const { portfolio } = usePortfolio();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile({ name: file.name, type: file.type });
    }
  };

  const handleSend = async (overrideQuery?: string) => {
    const queryToUse = overrideQuery || input;
    if ((!queryToUse.trim() && !attachedFile) || loading) return;

    const userQuery = queryToUse;
    const fileInfo = attachedFile;
    
    setInput('');
    setAttachedFile(null);
    
    setMessages(prev => [...prev, { 
      role: 'user', 
      content: userQuery || `Summary of ${fileInfo?.name}`,
      file: fileInfo || undefined
    }]);
    
    setLoading(true);

    try {
      setMessages(prev => [...prev, { role: 'ai', content: 'Connecting neural clusters...', isAnalyzing: true }]);
      
      const context = {
        view: currentContext || 'General',
        region: country,
        currency: currency,
        fileName: fileInfo?.name,
        portfolio: portfolio
      };

      const insight = await getFinancialInsight(context, userQuery || `Please analyze this file: ${fileInfo?.name}`);
      
      setMessages(prev => {
        const filtered = prev.filter(m => !m.isAnalyzing);
        return [...filtered, { role: 'ai', content: insight }];
      });
    } catch (error) {
      setMessages(prev => [
        ...prev.filter(m => !m.isAnalyzing), 
        { role: 'ai', content: "I encountered an error while processing your request. Please ensure context is valid and try again." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between p-4 glass rounded-3xl mb-4">
        <div className="flex items-center gap-4">
          <div className="relative">
             <div className="w-12 h-12 rounded-2xl bg-teal/10 flex items-center justify-center text-teal">
                <Brain className="w-6 h-6" />
             </div>
             <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-obsidian rounded-full" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg leading-tight">NEEV Dual AI</h2>
            <div className="flex items-center gap-2 text-[10px] text-neutral-500 uppercase tracking-widest font-bold">
               <Sparkles className="w-2.5 h-2.5 text-teal" /> Analyst Mode Active
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-neutral-400">
           Reasoning: <span className="text-white font-bold">Step-by-Step</span>
           <ChevronDown className="w-3 h-3" />
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-6 pr-4 custom-scrollbar"
      >
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-4",
                msg.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                msg.role === 'user' ? "bg-white/10 text-white" : "bg-teal text-obsidian"
              )}>
                {msg.role === 'user' ? <User className="w-5 h-5" /> : <Brain className="w-5 h-5" />}
              </div>
              
              <div className={cn(
                "p-5 rounded-3xl max-w-[80%] leading-relaxed",
                msg.role === 'user' 
                  ? "bg-white/5 border border-white/10 text-white rounded-tr-none" 
                  : "glass text-neutral-100 rounded-tl-none font-medium"
              )}>
                {msg.file && (
                  <div className="flex items-center gap-2 mb-2 p-2 rounded-xl bg-teal/10 border border-teal/20">
                    <FileText className="w-4 h-4 text-teal" />
                    <span className="text-[10px] font-bold text-teal uppercase tracking-widest">{msg.file.name}</span>
                  </div>
                )}
                {msg.isAnalyzing ? (
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-teal rounded-full" />
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-teal rounded-full" />
                      <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-teal rounded-full" />
                    </div>
                    <span className="text-xs text-teal font-bold uppercase tracking-widest">{msg.content}</span>
                  </div>
                ) : (
                  <div className="whitespace-pre-wrap text-sm">
                    {msg.content}
                  </div>
                )}
                
                {msg.role === 'ai' && !msg.isAnalyzing && (
                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-6">
                    <button className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 hover:text-teal transition-colors">
                      Copy Insights
                    </button>
                    <button className="text-[10px] uppercase tracking-widest font-bold text-neutral-500 hover:text-gold transition-colors">
                      Update Profile
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {attachedFile && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mx-4 p-3 glass rounded-2xl flex items-center justify-between border-teal/20"
          >
            <div className="flex items-center gap-3">
               <FileText className="w-4 h-4 text-teal" />
               <span className="text-xs font-bold text-neutral-300">{attachedFile.name}</span>
            </div>
            <button onClick={() => setAttachedFile(null)} className="p-1 hover:bg-white/10 rounded-lg">
              <X className="w-3 h-3 text-neutral-500" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative glass p-2 rounded-[32px] focus-within:ring-4 ring-teal/5 transition-all">
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          onChange={handleFileUpload} 
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-2xl hover:bg-white/5 flex items-center justify-center text-neutral-500 transition-all"
        >
          <Paperclip className="w-5 h-5" />
        </button>
        <textarea
          rows={1}
          placeholder="Ask NEEV about your money or upload context..."
          className="w-full bg-transparent border-none focus:ring-0 pl-16 pr-16 py-4 text-white placeholder:text-neutral-500 resize-none max-h-32"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <button 
          onClick={handleSend}
          disabled={loading || (!input.trim() && !attachedFile)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-2xl bg-teal text-obsidian flex items-center justify-center hover:scale-105 active:scale-95 disabled:bg-neutral-800 disabled:text-neutral-600 transition-all font-bold"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex items-center justify-center gap-6 text-[10px] text-neutral-600 uppercase tracking-widest font-bold">
        <div className="flex items-center gap-1.5">
          <ShieldAlert className="w-3 h-3" /> Encryption Active
        </div>
        <div className="flex items-center gap-1.5">
          <Brain className="w-3 h-3" /> Data Anonymized
        </div>
      </div>
    </div>
  );
}
