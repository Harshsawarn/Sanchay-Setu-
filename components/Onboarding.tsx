import React, { useState } from 'react';
import { UserProfile, Language, ProfileType, BIHAR_DISTRICTS } from '../types';
import { User, ChevronRight, Check, MapPin, Briefcase } from 'lucide-react';

interface Props {
  onComplete: (profile: UserProfile) => void;
  Logo: React.FC;
}

const Onboarding: React.FC<Props> = ({ onComplete, Logo }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    language: Language.ENGLISH,
    profileType: ProfileType.GIG_WORKER,
    state: 'Bihar',
    district: 'Patna',
    mainExpenses: [],
    sanchayScore: 50, // Start score
    joinDate: new Date().toISOString()
  });

  const handleChange = (field: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => setStep(p => p + 1);

  const handleSubmit = () => {
    if (formData.name && formData.phone) {
      onComplete(formData as UserProfile);
    }
  };

  // --- Step Components ---

  const renderLanguageStep = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Choose your language</h2>
        <p className="text-gray-500">आपकी अपनी भाषा चुनें</p>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {Object.values(Language).map(lang => (
          <button
            key={lang}
            onClick={() => { handleChange('language', lang); handleNext(); }}
            className={`group relative w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all duration-300 ${
              formData.language === lang 
                ? 'border-sanchay-500 bg-sanchay-50 shadow-lg shadow-sanchay-100 scale-[1.02]' 
                : 'border-gray-100 bg-white hover:border-sanchay-200 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-4">
               <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-colors ${
                 formData.language === lang ? 'bg-sanchay-500 text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-sanchay-100 group-hover:text-sanchay-600'
               }`}>
                 {lang.charAt(0).toUpperCase()}
               </div>
               <div className="text-left">
                  <span className="block text-lg font-bold text-gray-800 capitalize">
                    {lang === 'en' ? 'English' : 
                     lang === 'hi' ? 'हिंदी (Hindi)' : 
                     lang === 'mai' ? 'मैथिली (Maithili)' :
                     lang === 'bho' ? 'भोजपुरी (Bhojpuri)' : 'मगही (Magahi)'}
                  </span>
                  <span className="text-xs text-gray-400">Select</span>
               </div>
            </div>
            {formData.language === lang && <div className="bg-sanchay-500 rounded-full p-1"><Check size={14} className="text-white" /></div>}
          </button>
        ))}
      </div>
    </div>
  );

  const renderProfileDetails = () => (
    <div className="space-y-6 animate-slide-in-right">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create your profile</h2>
        <p className="text-gray-500">Just a few details to get started.</p>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Full Name</label>
          <div className="relative group">
            <User className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-sanchay-500 transition-colors" size={20} />
            <input 
              type="text" 
              className="w-full pl-12 p-3.5 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-sanchay-500 focus:ring-4 focus:ring-sanchay-100 outline-none transition-all"
              placeholder="e.g. Rahul Kumar"
              value={formData.name || ''}
              onChange={e => handleChange('name', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Nickname</label>
          <input 
            type="text" 
            className="w-full p-3.5 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-sanchay-500 focus:ring-4 focus:ring-sanchay-100 outline-none transition-all"
            placeholder="What should we call you?"
            value={formData.nickname || ''}
            onChange={e => handleChange('nickname', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Mobile Number</label>
          <input 
            type="tel" 
            className="w-full p-3.5 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-sanchay-500 focus:ring-4 focus:ring-sanchay-100 outline-none transition-all"
            placeholder="98765 43210"
            value={formData.phone || ''}
            onChange={e => handleChange('phone', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Age Range</label>
          <select 
            className="w-full p-3.5 rounded-2xl border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-sanchay-500 outline-none transition-all appearance-none"
            value={formData.ageRange}
            onChange={e => handleChange('ageRange', e.target.value)}
          >
            <option value="18-24">18-24 years</option>
            <option value="25-35">25-35 years</option>
            <option value="36-50">36-50 years</option>
            <option value="50+">50+ years</option>
          </select>
        </div>
      </div>

      <button 
        onClick={handleNext}
        disabled={!formData.name || !formData.phone}
        className="w-full mt-8 bg-gray-900 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-gray-200 active:scale-95 transition-all"
      >
        Next Step <ChevronRight size={20} />
      </button>
    </div>
  );

  const renderContextDetails = () => (
    <div className="space-y-6 animate-slide-in-right">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Customize Sanchay</h2>
        <p className="text-gray-500">We adapt the app to your lifestyle.</p>
      </div>
      
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Who describes you best?</label>
        <div className="grid grid-cols-1 gap-3">
          {[
            { id: ProfileType.GIG_WORKER, label: 'Gig / Daily Worker', desc: 'Irregular income, daily expenses', icon: '🛵' },
            { id: ProfileType.BIHAR_FAMILY, label: 'Bihar Family', desc: 'Managing home with remittance', icon: '🏡' },
            { id: ProfileType.STUDENT, label: 'Student', desc: 'Fees, exams, pocket money', icon: '🎓' },
            { id: ProfileType.OTHER, label: 'Other', desc: 'General savings', icon: '💼' }
          ].map(type => (
            <button
              key={type.id}
              onClick={() => handleChange('profileType', type.id)}
              className={`p-4 rounded-2xl border-2 text-left transition-all duration-300 relative overflow-hidden ${
                formData.profileType === type.id 
                ? 'border-sanchay-500 bg-sanchay-50 ring-0 ring-sanchay-500 shadow-md' 
                : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <div className="flex items-start gap-4 z-10 relative">
                <span className="text-2xl bg-white w-10 h-10 flex items-center justify-center rounded-full shadow-sm">{type.icon}</span>
                <div>
                   <div className={`font-bold ${formData.profileType === type.id ? 'text-sanchay-900' : 'text-gray-800'}`}>{type.label}</div>
                   <div className="text-xs text-gray-500 mt-0.5">{type.desc}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
         <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">State</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3.5 text-gray-400" size={16} />
              <select 
                className="w-full pl-9 p-3 rounded-2xl border-2 border-gray-100 bg-white focus:border-sanchay-500 outline-none"
                value={formData.state}
                onChange={e => handleChange('state', e.target.value)}
              >
                <option value="Bihar">Bihar</option>
                <option value="Delhi">Delhi</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Other">Other</option>
              </select>
            </div>
         </div>
         {formData.state === 'Bihar' && (
           <div className="animate-fade-in">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">District</label>
              <select 
                className="w-full p-3 rounded-2xl border-2 border-gray-100 bg-white focus:border-sanchay-500 outline-none"
                value={formData.district}
                onChange={e => handleChange('district', e.target.value)}
              >
                {BIHAR_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
           </div>
         )}
      </div>

      <button 
        onClick={handleSubmit}
        className="w-full mt-8 bg-gradient-to-r from-sanchay-600 to-sanchay-500 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-sanchay-200 active:scale-95 transition-all"
      >
        Start My Journey <Check size={20} />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-white p-6 flex flex-col justify-center relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sanchay-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-bihar-orange/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-60 pointer-events-none"></div>

      <div className="mb-8 flex justify-center z-10">
        <div className="animate-float">
          <Logo />
        </div>
      </div>
      
      <div className="z-10 bg-white/50 backdrop-blur-sm rounded-3xl p-2">
         {step === 1 && renderLanguageStep()}
         {step === 2 && renderProfileDetails()}
         {step === 3 && renderContextDetails()}
      </div>
      
      <div className="mt-8 flex justify-center gap-2 z-10">
        {[1, 2, 3].map(i => (
          <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${step === i ? 'w-8 bg-sanchay-500' : 'w-2 bg-gray-200'}`} />
        ))}
      </div>
    </div>
  );
};

export default Onboarding;