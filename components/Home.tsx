import React, { useState, useEffect } from 'react';
import { UserProfile, Transaction, Goal, Language, Nudge } from '../types';
import { getTranslation } from '../translations';
import { TrendingUp, TrendingDown, Wallet, X, Sparkles, MessageSquare, ChevronRight } from 'lucide-react';
import { generateFinancialTip } from '../geminiService';

interface Props {
  profile: UserProfile;
  transactions: Transaction[];
  goals: Goal[];
  onAddTransaction: (t: Transaction) => void;
}

const Home: React.FC<Props> = ({ profile, transactions, goals, onAddTransaction }) => {
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [transactionType, setTransactionType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [aiTip, setAiTip] = useState<string | null>(null);
  const [nudges, setNudges] = useState<Nudge[]>([]);
  const [loadingTip, setLoadingTip] = useState(false);

  // Calculate Totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // --- Rule-Based Agentic Nudges ---
  useEffect(() => {
    const newNudges: Nudge[] = [];
    
    // Rule 1: High Expense
    if (totalExpense > totalIncome * 0.8 && totalIncome > 0) {
      newNudges.push({
        id: '1',
        type: 'warning',
        text: getTranslation(profile.language, 'nudgeExpense'),
        isDismissed: false
      });
    }

    // Rule 2: Goal Tracking
    const activeGoal = goals.find(g => g.savedAmount < g.targetAmount);
    if (activeGoal && activeGoal.savedAmount < activeGoal.targetAmount * 0.5) {
       newNudges.push({
        id: '2',
        type: 'action',
        text: getTranslation(profile.language, 'nudgeGoal'),
        isDismissed: false
      });
    }

    setNudges(newNudges);
  }, [transactions, goals, profile.language]);

  // --- Get AI Tip ---
  const handleGetAITip = async () => {
    setLoadingTip(true);
    const tip = await generateFinancialTip(profile, transactions, goals);
    setAiTip(tip);
    setLoadingTip(false);
  };

  // --- Transaction Handler ---
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;

    const newTx: Transaction = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      type: transactionType,
      category: category || 'General',
      date: new Date().toISOString()
    };

    onAddTransaction(newTx);
    setShowAddSheet(false);
    setAmount('');
    setCategory('');
  };

  return (
    <div className="p-5 space-y-6 min-h-full">
      {/* Decorative Background for Header */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-sanchay-50 to-transparent -z-10 rounded-b-[3rem]"></div>

      {/* Greeting Area */}
      <div className="pt-2 animate-fade-in">
        <div className="flex justify-between items-start mb-1">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              {getTranslation(profile.language, 'welcome')}, <span className="text-sanchay-600">{profile.nickname}</span>!
            </h2>
            <p className="text-sm text-gray-500 font-medium">
              {getTranslation(profile.language, 'dailyTip')}
            </p>
          </div>
        </div>
      </div>

      {/* Main Balance Card */}
      <div className="relative overflow-hidden bg-gray-900 rounded-3xl p-6 shadow-xl shadow-gray-200 text-white animate-slide-up">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-sanchay-500/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2 opacity-80">
            <Wallet size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">{getTranslation(profile.language, 'balance')}</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight mb-6">₹{balance.toLocaleString()}</h1>
          
          <div className="flex gap-4">
             <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-2xl p-3 flex items-center gap-3 border border-white/5">
                <div className="bg-green-500/20 p-2 rounded-full text-green-400">
                  <TrendingUp size={18} />
                </div>
                <div>
                   <div className="text-[10px] opacity-70">INCOME</div>
                   <div className="font-bold">₹{totalIncome}</div>
                </div>
             </div>
             <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-2xl p-3 flex items-center gap-3 border border-white/5">
                <div className="bg-red-500/20 p-2 rounded-full text-red-400">
                  <TrendingDown size={18} />
                </div>
                <div>
                   <div className="text-[10px] opacity-70">EXPENSE</div>
                   <div className="font-bold">₹{totalExpense}</div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Compact Gemini AI Coach Button/Pill */}
      {!aiTip && (
        <button 
          onClick={handleGetAITip}
          disabled={loadingTip}
          className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 p-1 rounded-full shadow-lg shadow-indigo-100 active:scale-95 transition-all group animate-fade-in"
        >
          <div className="bg-white rounded-full px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-50 p-2 rounded-full text-indigo-600 animate-pulse-slow">
                 <Sparkles size={16} />
              </div>
              <div>
                <span className="block text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {loadingTip ? "Thinking..." : "Ask Sanchay Coach"}
                </span>
                <span className="block text-[10px] text-gray-500">Get a smart financial tip</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-gray-300 group-hover:text-indigo-600 transition-colors" />
          </div>
        </button>
      )}

      {/* Expanded AI Tip */}
      {aiTip && (
        <div className="bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-100 p-4 rounded-2xl animate-slide-up relative">
          <div className="flex items-start gap-3">
             <div className="bg-white p-2 rounded-full text-indigo-600 shadow-sm shrink-0">
               <Sparkles size={18} />
             </div>
             <div className="flex-1">
               <p className="text-sm text-gray-800 font-medium leading-relaxed">{aiTip}</p>
               <div className="flex justify-end mt-2">
                 <button onClick={() => setAiTip(null)} className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider hover:text-indigo-600">Close</button>
               </div>
             </div>
          </div>
        </div>
      )}

      {/* Agent Nudges (Feed) */}
      <div className="space-y-3">
        {nudges.map(nudge => (
          <div key={nudge.id} className="bg-white border-l-4 border-amber-400 p-4 rounded-r-xl shadow-sm flex gap-4 items-start animate-fade-in relative overflow-hidden">
             <div className="relative z-10 p-2 bg-amber-50 rounded-full text-amber-600 mt-1 shrink-0">
               <MessageSquare size={16} />
             </div>
             <div className="relative z-10 flex-1">
               <p className="text-sm text-gray-800 leading-relaxed font-semibold">{nudge.text}</p>
             </div>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex justify-between items-end mb-4 px-1">
           <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
           <span className="text-xs font-bold text-sanchay-600 uppercase tracking-wider">View All</span>
        </div>
        <div className="space-y-3">
          {transactions.slice(0, 5).map((tx, idx) => (
            <div 
              key={tx.id} 
              className="flex justify-between items-center bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div className="flex items-center gap-4">
                 <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-inner ${
                   tx.type === 'income' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                 }`}>
                    {tx.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                 </div>
                 <div>
                   <p className="font-bold text-gray-900 capitalize text-sm">{tx.category}</p>
                   <p className="text-xs text-gray-400 font-medium">{new Date(tx.date).toLocaleDateString()}</p>
                 </div>
              </div>
              <p className={`font-black text-lg ${tx.type === 'income' ? 'text-green-600' : 'text-gray-900'}`}>
                {tx.type === 'income' ? '+' : '-'}₹{tx.amount}
              </p>
            </div>
          ))}
          {transactions.length === 0 && (
            <div className="text-center py-12 bg-white rounded-3xl border-2 border-dashed border-gray-200">
               <div className="text-4xl mb-2">🥥</div>
               <p className="text-gray-400 font-medium">No coconut broken yet!</p>
               <p className="text-xs text-gray-400">Add your first transaction.</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Spacer for FAB */}
      <div className="h-28"></div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-24 right-6 flex flex-col gap-4 z-20">
        <button 
          onClick={() => { setTransactionType('income'); setShowAddSheet(true); }}
          className="group relative flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-lg shadow-gray-200 text-green-600 hover:scale-110 transition-transform"
        >
          <TrendingUp size={20} />
          <span className="absolute right-full mr-3 bg-white px-2 py-1 rounded-lg text-xs font-bold shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-gray-600 pointer-events-none">Add Income</span>
        </button>
        <button 
          onClick={() => { setTransactionType('expense'); setShowAddSheet(true); }}
          className="flex items-center justify-center w-14 h-14 bg-gray-900 rounded-full shadow-xl shadow-gray-400 text-white hover:scale-105 active:scale-95 transition-transform"
        >
          <PlusIcon />
        </button>
      </div>

      {/* Add Transaction Bottom Sheet */}
      {showAddSheet && (
        <div className="fixed inset-0 z-50 flex items-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setShowAddSheet(false)}></div>
          <div className="bg-white w-full rounded-t-[2.5rem] p-8 relative animate-slide-up max-w-md mx-auto shadow-2xl">
             {/* Handle bar */}
             <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-8"></div>
             
             <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  {transactionType === 'income' ? getTranslation(profile.language, 'addIncome') : getTranslation(profile.language, 'addExpense')}
                </h3>
                <button onClick={() => setShowAddSheet(false)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                  <X size={20} />
                </button>
             </div>

             <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 focus-within:border-sanchay-500 focus-within:ring-4 focus-within:ring-sanchay-50 transition-all">
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{getTranslation(profile.language, 'amount')}</label>
                  <div className="flex items-center">
                    <span className="text-2xl text-gray-400 font-bold mr-2">₹</span>
                    <input 
                      type="number" 
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      className="w-full text-4xl font-bold text-gray-900 bg-transparent outline-none placeholder-gray-300"
                      placeholder="0"
                      autoFocus
                    />
                  </div>
                </div>

                <div>
                   <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">{getTranslation(profile.language, 'category')}</label>
                   <div className="flex flex-wrap gap-2">
                     {(transactionType === 'income' ? ['Salary', 'Daily Wage', 'Remittance', 'Cash Gift'] : ['Food', 'Rent', 'Travel', 'Fees', 'Recharge', 'Loan', 'Festival']).map(c => (
                       <button
                         key={c}
                         type="button"
                         onClick={() => setCategory(c)}
                         className={`px-4 py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${category === c ? 'bg-gray-900 border-gray-900 text-white shadow-lg shadow-gray-200 scale-105' : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'}`}
                       >
                         {c}
                       </button>
                     ))}
                   </div>
                </div>

                <button type="submit" className="w-full bg-sanchay-600 text-white p-4 rounded-2xl font-bold text-lg mt-4 shadow-lg shadow-sanchay-200 active:scale-95 transition-transform">
                   Save Transaction
                </button>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

const PlusIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

export default Home;