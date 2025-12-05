
import React, { useState, useEffect } from 'react';
import { 
  UserProfile, 
  Transaction, 
  Goal, 
  Language 
} from './types';
import Onboarding from './components/Onboarding';
import Home from './components/Home';
import Goals from './components/Goals';
import Score from './components/Score';
import Learn from './components/Learn';
import BottomNav from './components/BottomNav';
import ProfileModal from './components/ProfileModal';

// Custom Logo Component
const Logo = () => (
  <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 60 C 10 60, 30 20, 50 20 C 70 20, 90 60, 90 60" stroke="#f97316" strokeWidth="8" strokeLinecap="round" />
    <path d="M15 60 L 15 80" stroke="#115e59" strokeWidth="8" strokeLinecap="round" />
    <path d="M30 50 L 30 80" stroke="#115e59" strokeWidth="8" strokeLinecap="round" />
    <path d="M50 25 L 50 80" stroke="#115e59" strokeWidth="8" strokeLinecap="round" />
    <path d="M70 50 L 70 80" stroke="#115e59" strokeWidth="8" strokeLinecap="round" />
    <path d="M85 60 L 85 80" stroke="#115e59" strokeWidth="8" strokeLinecap="round" />
    <path d="M10 80 L 90 80" stroke="#134e4a" strokeWidth="10" strokeLinecap="round" />
    <circle cx="75" cy="25" r="10" fill="#fbbf24" />
  </svg>
);

const App: React.FC = () => {
  // --- Global State ---
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [activeTab, setActiveTab] = useState<'home' | 'goals' | 'score' | 'learn'>('home');
  const [loading, setLoading] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // --- Persistence Logic ---
  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem('sanchay_user');
      const storedTx = localStorage.getItem('sanchay_transactions');
      const storedGoals = localStorage.getItem('sanchay_goals');

      if (storedProfile) {
        setUserProfile(JSON.parse(storedProfile));
      }
      if (storedTx) {
        setTransactions(JSON.parse(storedTx));
      }
      if (storedGoals) {
        setGoals(JSON.parse(storedGoals));
      }
    } catch (error) {
      console.error("Error loading data from localStorage:", error);
      // If data is corrupted, clear it to allow app to start
      localStorage.clear();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      if (userProfile) localStorage.setItem('sanchay_user', JSON.stringify(userProfile));
    } catch (e) { console.error("Save error", e); }
  }, [userProfile]);

  useEffect(() => {
    try {
      localStorage.setItem('sanchay_transactions', JSON.stringify(transactions));
    } catch (e) { console.error("Save error", e); }
  }, [transactions]);

  useEffect(() => {
    try {
      localStorage.setItem('sanchay_goals', JSON.stringify(goals));
    } catch (e) { console.error("Save error", e); }
  }, [goals]);

  // --- Handlers ---
  const handleLogin = (profile: UserProfile) => {
    setUserProfile(profile);
  };

  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
  };

  const handleLogout = () => {
    if(confirm("Are you sure you want to log out? Local data will be cleared for this demo.")) {
      localStorage.clear();
      setUserProfile(null);
      setTransactions([]);
      setGoals([]);
      setIsProfileOpen(false);
    }
  };

  const addTransaction = (tx: Transaction) => {
    setTransactions(prev => [tx, ...prev]);
    if (userProfile) {
      const newScore = Math.min(100, userProfile.sanchayScore + 1);
      setUserProfile({ ...userProfile, sanchayScore: newScore });
    }
  };

  const addGoal = (goal: Goal) => {
    setGoals(prev => [...prev, goal]);
    if (userProfile) {
      const newScore = Math.min(100, userProfile.sanchayScore + 5);
      setUserProfile({ ...userProfile, sanchayScore: newScore });
    }
  };

  const updateGoal = (updatedGoal: Goal) => {
    setGoals(prev => prev.map(g => g.id === updatedGoal.id ? updatedGoal : g));
  };

  // --- Render ---

  if (loading) return (
    <div className="flex h-screen items-center justify-center bg-sanchay-50">
      <div className="animate-pulse flex flex-col items-center">
        <Logo />
        <h1 className="text-2xl font-bold text-sanchay-800 mt-4 tracking-tight">Loading...</h1>
      </div>
    </div>
  );

  if (!userProfile) {
    return (
      <div className="max-w-md mx-auto h-screen bg-white">
        <Onboarding onComplete={handleLogin} Logo={Logo} />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto shadow-2xl overflow-hidden relative font-sans">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md px-5 py-4 flex justify-between items-center shadow-sm z-30 sticky top-0">
        <div className="flex items-center gap-3">
           <Logo />
           <div>
             <h1 className="text-lg font-bold text-gray-900 tracking-tight leading-none">Sanchay Setu</h1>
           </div>
        </div>
        
        {/* User Avatar - Click to Open Profile */}
        <button 
          onClick={() => setIsProfileOpen(true)}
          className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-sanchay-400 to-sanchay-600 p-0.5 shadow-md active:scale-95 transition-transform"
        >
          <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden">
             {/* Initials */}
             <span className="text-xs font-black text-sanchay-700 uppercase">{userProfile.name.slice(0, 2)}</span>
          </div>
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 no-scrollbar relative bg-gray-50">
        {activeTab === 'home' && (
          <Home 
            profile={userProfile} 
            transactions={transactions} 
            goals={goals}
            onAddTransaction={addTransaction}
          />
        )}
        {activeTab === 'goals' && (
          <Goals 
            profile={userProfile} 
            goals={goals} 
            onAddGoal={addGoal}
            onUpdateGoal={updateGoal}
          />
        )}
        {activeTab === 'score' && (
          <Score 
            profile={userProfile} 
            transactions={transactions} 
          />
        )}
        {activeTab === 'learn' && (
          <Learn profile={userProfile} />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        lang={userProfile.language} 
      />

      {/* Profile Modal */}
      <ProfileModal 
        profile={userProfile} 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)}
        onUpdate={handleUpdateProfile}
        onLogout={handleLogout}
      />
    </div>
  );
};

export default App;
