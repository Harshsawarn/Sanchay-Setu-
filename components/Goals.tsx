import React, { useState } from 'react';
import { UserProfile, Goal, Language, ProfileType } from '../types';
import { getTranslation } from '../translations';
import { Target, Plus, IndianRupee, GraduationCap, X, Wallet, Home as HomeIcon, Coins, ArrowRight } from 'lucide-react';

interface Props {
  profile: UserProfile;
  goals: Goal[];
  onAddGoal: (g: Goal) => void;
  onUpdateGoal: (g: Goal) => void;
}

const Goals: React.FC<Props> = ({ profile, goals, onAddGoal, onUpdateGoal }) => {
  const [showCreate, setShowCreate] = useState(false);
  const [newGoal, setNewGoal] = useState<Partial<Goal>>({ savedAmount: 0 });

  const handleCreate = () => {
    if (newGoal.name && newGoal.targetAmount) {
      onAddGoal({
        id: Date.now().toString(),
        name: newGoal.name,
        targetAmount: Number(newGoal.targetAmount),
        savedAmount: 0,
        targetDate: newGoal.targetDate || new Date().toISOString(),
        icon: 'target',
        presetType: newGoal.presetType
      });
      setShowCreate(false);
      setNewGoal({ savedAmount: 0 });
    }
  };

  const addSavings = (goal: Goal, amount: number) => {
    onUpdateGoal({
      ...goal,
      savedAmount: Math.min(goal.targetAmount, goal.savedAmount + amount)
    });
  };

  // Quick setup for Micro SIP
  const handleStartSIP = () => {
    // Check if SIP goal already exists to avoid duplicates in this demo
    const existingSIP = goals.find(g => g.name === "Chotu SIP");
    if (!existingSIP) {
        onAddGoal({
            id: Date.now().toString(),
            name: "Chotu SIP",
            targetAmount: 5000, // Arbitrary target for demo
            savedAmount: 20, // Initial deposit
            targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
            icon: 'coins',
            presetType: 'sip'
        });
        alert("Awesome! Chotu SIP started with ₹20.");
    } else {
        addSavings(existingSIP, 20);
        alert("Added ₹20 to your Chotu SIP!");
    }
  };

  // --- Presets based on Profile ---
  const renderPresets = () => {
    const presets = [];
    if (profile.state === 'Bihar' || profile.profileType === ProfileType.BIHAR_FAMILY) {
      presets.push({ label: getTranslation(profile.language, 'chhathFund'), type: 'chhath', amount: 5000, icon: <HomeIcon size={14} /> });
      presets.push({ label: 'Gaon House Repair', type: 'repair', amount: 20000, icon: <HomeIcon size={14} /> });
    }
    if (profile.profileType === ProfileType.STUDENT) {
      presets.push({ label: 'Exam Fees', type: 'fees', amount: 1500, icon: <GraduationCap size={14} /> });
      presets.push({ label: 'New Phone/Laptop', type: 'gadget', amount: 12000, icon: <Wallet size={14} /> });
    }
    
    // Always show Emergency
    presets.push({ label: 'Emergency Fund', type: 'emergency', amount: 5000, icon: <Wallet size={14} /> });

    return (
      <div className="flex gap-3 overflow-x-auto no-scrollbar py-2 pb-4">
        {presets.map(p => (
          <button 
            key={p.type}
            onClick={() => setNewGoal({ name: p.label, targetAmount: p.amount, presetType: p.type })}
            className="flex-shrink-0 pl-3 pr-4 py-2.5 bg-white border border-gray-100 shadow-sm text-gray-700 rounded-full text-sm font-bold flex items-center gap-2 hover:border-sanchay-500 hover:text-sanchay-600 transition-colors"
          >
            {p.icon} {p.label}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="p-5 space-y-8 min-h-full pb-28">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="text-3xl font-bold text-gray-900">{getTranslation(profile.language, 'goals')}</h2>
           <p className="text-sm text-gray-500">Save for your dreams.</p>
        </div>
        <button 
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 bg-gray-900 text-white pl-4 pr-5 py-3 rounded-full text-sm font-bold shadow-lg shadow-gray-200 active:scale-95 transition-all"
        >
          <Plus size={18} /> New Goal
        </button>
      </div>

      {/* Micro-SIP Feature Card */}
      <div className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-[2rem] p-6 text-white shadow-xl shadow-teal-200 relative overflow-hidden animate-slide-up group">
         <div className="absolute top-0 right-0 p-8 bg-white/10 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2"></div>
         
         <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
               <div>
                  <div className="flex items-center gap-2 mb-1">
                     <span className="bg-white/20 p-1.5 rounded-lg backdrop-blur-md">
                        <Coins size={16} />
                     </span>
                     <span className="text-xs font-bold uppercase tracking-wider text-teal-100">
                        {getTranslation(profile.language, 'microSip')}
                     </span>
                  </div>
                  <h3 className="text-2xl font-bold leading-tight">
                      {getTranslation(profile.language, 'startSip')}
                  </h3>
               </div>
               <div className="text-right">
                  <div className="text-3xl font-black">₹20</div>
                  <div className="text-[10px] uppercase font-bold text-teal-100">Daily</div>
               </div>
            </div>
            
            <p className="text-teal-50 text-sm mb-6 max-w-[80%]">
               {getTranslation(profile.language, 'sipDesc')}
            </p>

            <button 
              onClick={handleStartSIP}
              className="w-full bg-white text-teal-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-teal-50 transition-colors"
            >
              Start Saving Now <ArrowRight size={16} />
            </button>
         </div>
      </div>

      {/* Student Special Card */}
      {profile.profileType === ProfileType.STUDENT && (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-[2rem] text-white shadow-xl shadow-blue-200 relative overflow-hidden animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <GraduationCap className="absolute -right-6 -bottom-6 text-white/20 w-40 h-40 transform rotate-12" />
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-1 leading-tight w-3/4">{getTranslation(profile.language, 'studentCreditCard')}</h3>
            <p className="text-blue-100 text-sm mb-4 w-3/4">Plan your higher education loans wisely with government schemes.</p>
            <button className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-white hover:text-blue-600 transition-colors">
              Check Eligibility
            </button>
          </div>
        </div>
      )}

      {/* Goals List */}
      <div className="space-y-4">
        {goals.map((goal, idx) => {
          const percent = Math.round((goal.savedAmount / goal.targetAmount) * 100);
          return (
            <div 
              key={goal.id} 
              className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden"
              style={{ animation: `slideUp 0.5s ease-out ${idx * 0.1}s backwards` }}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-4">
                  <div className="w-14 h-14 bg-sanchay-50 rounded-2xl flex items-center justify-center text-sanchay-600 shadow-inner">
                    <Target size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 leading-tight mb-1">{goal.name}</h3>
                    <p className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded-md inline-block">Goal: ₹{goal.targetAmount.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-gray-900">{percent}%</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden mb-6">
                <div 
                  className="h-full bg-gradient-to-r from-sanchay-500 to-sanchay-400 rounded-full transition-all duration-1000 ease-out relative"
                  style={{ width: `${percent}%` }}
                >
                    <div className="absolute top-0 left-0 w-full h-full bg-white/20 animate-pulse"></div>
                </div>
              </div>

              <div className="flex justify-between items-center bg-gray-50 p-2 rounded-xl">
                 <div className="pl-2">
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Saved So Far</p>
                   <p className="text-lg font-bold text-gray-900">₹{goal.savedAmount.toLocaleString()}</p>
                 </div>
                 <button 
                   onClick={() => addSavings(goal, 100)} // Mock saving 100
                   className="bg-gray-900 text-white text-sm font-bold px-4 py-3 rounded-xl shadow-lg active:scale-95 transition-transform flex items-center gap-1"
                 >
                   <Plus size={14} /> ₹100
                 </button>
              </div>
            </div>
          );
        })}

        {goals.length === 0 && (
          <div className="text-center py-16 px-6">
            <div className="inline-block p-6 bg-sanchay-50 rounded-full mb-4 text-sanchay-300 animate-bounce-small">
               <Target size={40} />
            </div>
            <h3 className="text-gray-900 font-bold text-lg mb-1">No goals yet?</h3>
            <p className="text-gray-500 text-sm">Start small with an emergency fund.</p>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setShowCreate(false)} />
           <div className="bg-white w-full sm:max-w-sm sm:rounded-3xl rounded-t-[2.5rem] p-8 relative z-10 animate-slide-up shadow-2xl">
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-8 sm:hidden"></div>
              
              <div className="flex justify-between items-center mb-6">
                 <h3 className="text-2xl font-bold text-gray-900">Create New Goal</h3>
                 <button onClick={() => setShowCreate(false)} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"><X size={20}/></button>
              </div>
              
              <div className="mb-6">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block">Quick Presets</label>
                {renderPresets()}
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Goal Name</label>
                  <input 
                    type="text" 
                    value={newGoal.name || ''} 
                    onChange={e => setNewGoal({...newGoal, name: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl focus:bg-white focus:border-sanchay-500 focus:ring-4 focus:ring-sanchay-50 outline-none transition-all font-bold text-gray-900"
                    placeholder="e.g. Wedding"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Target Amount (₹)</label>
                  <input 
                    type="number" 
                    value={newGoal.targetAmount || ''} 
                    onChange={e => setNewGoal({...newGoal, targetAmount: Number(e.target.value)})}
                    className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl focus:bg-white focus:border-sanchay-500 focus:ring-4 focus:ring-sanchay-50 outline-none transition-all font-bold text-gray-900"
                    placeholder="5000"
                  />
                </div>
                <button 
                  onClick={handleCreate}
                  className="w-full bg-sanchay-600 text-white py-4 rounded-2xl font-bold mt-4 shadow-xl shadow-sanchay-200 active:scale-95 transition-transform"
                >
                  Create Goal
                </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Goals;