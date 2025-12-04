import React, { useState } from 'react';
import { UserProfile, Language, ProfileType } from '../types';
import { getTranslation } from '../translations';
import { X, User, Phone, MapPin, Globe, LogOut, Save } from 'lucide-react';

interface Props {
  profile: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (p: UserProfile) => void;
  onLogout: () => void;
}

const ProfileModal: React.FC<Props> = ({ profile, isOpen, onClose, onUpdate, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>(profile);

  if (!isOpen) return null;

  const handleSave = () => {
    onUpdate(formData);
    setIsEditing(false);
  };

  const handleChange = (key: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity" onClick={onClose}></div>
      
      {/* Modal Content */}
      <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-6 relative z-10 animate-slide-up shadow-2xl max-h-[90vh] overflow-y-auto no-scrollbar">
        <div className="flex justify-between items-center mb-6">
           <h2 className="text-2xl font-bold text-gray-900">{getTranslation(profile.language, 'profile')}</h2>
           <button onClick={onClose} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-600 transition-colors">
             <X size={20} />
           </button>
        </div>

        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-8">
           <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sanchay-400 to-sanchay-600 p-1 shadow-xl mb-4">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden">
                {/* Fallback Initials */}
                <span className="text-3xl font-black text-sanchay-700 uppercase">{formData.name.slice(0,2)}</span>
              </div>
           </div>
           {!isEditing ? (
             <div className="text-center">
               <h3 className="text-xl font-bold text-gray-900">{formData.name}</h3>
               <p className="text-sanchay-600 font-medium">@{formData.nickname}</p>
             </div>
           ) : (
             <div className="w-full space-y-3">
               <input 
                 className="w-full text-center font-bold text-lg border-b-2 border-sanchay-200 focus:border-sanchay-500 outline-none pb-1"
                 value={formData.name}
                 onChange={(e) => handleChange('name', e.target.value)}
                 placeholder="Full Name"
               />
               <input 
                 className="w-full text-center text-sm text-gray-500 border-b-2 border-gray-100 focus:border-gray-400 outline-none pb-1"
                 value={formData.nickname}
                 onChange={(e) => handleChange('nickname', e.target.value)}
                 placeholder="Nickname"
               />
             </div>
           )}
        </div>

        {/* Details List */}
        <div className="space-y-4 mb-8">
           {/* Phone */}
           <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 shadow-sm">
                <Phone size={18} />
              </div>
              <div className="flex-1">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone</p>
                 <p className="font-bold text-gray-800">{formData.phone}</p>
              </div>
           </div>

           {/* Location */}
           <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 shadow-sm">
                <MapPin size={18} />
              </div>
              <div className="flex-1">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Location</p>
                 <p className="font-bold text-gray-800">{formData.district}, {formData.state}</p>
              </div>
           </div>

           {/* Language Selector */}
           <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 shadow-sm">
                <Globe size={18} />
              </div>
              <div className="flex-1">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Language</p>
                 <select 
                   className="w-full bg-transparent font-bold text-gray-800 outline-none"
                   value={formData.language}
                   onChange={(e) => handleChange('language', e.target.value)}
                   disabled={!isEditing}
                 >
                   {Object.values(Language).map(lang => (
                     <option key={lang} value={lang}>{lang.toUpperCase()}</option>
                   ))}
                 </select>
              </div>
           </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mb-8">
           {isEditing ? (
             <button onClick={handleSave} className="flex-1 bg-sanchay-600 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-sanchay-200">
               <Save size={18} /> Save Details
             </button>
           ) : (
             <button onClick={() => setIsEditing(true)} className="flex-1 bg-gray-900 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-gray-200">
               <User size={18} /> {getTranslation(profile.language, 'editProfile')}
             </button>
           )}
           <button onClick={onLogout} className="px-4 bg-red-50 text-red-500 rounded-xl font-bold hover:bg-red-100 transition-colors">
             <LogOut size={20} />
           </button>
        </div>

        {/* Credits */}
        <div className="text-center border-t border-gray-100 pt-6">
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
             {getTranslation(profile.language, 'builtBy')}
           </p>
           <p className="text-[10px] font-bold text-sanchay-600 uppercase tracking-widest">
             {getTranslation(profile.language, 'designedBy')}
           </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;