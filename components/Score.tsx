import React from 'react';
import { UserProfile, Transaction, Language } from '../types';
import { getTranslation } from '../translations';
import { TrendingUp, AlertCircle, CheckCircle, Award } from 'lucide-react';

interface Props {
  profile: UserProfile;
  transactions: Transaction[];
}

const Score: React.FC<Props> = ({ profile, transactions }) => {
  const score = Math.round(profile.sanchayScore);
  
  // Visual Helpers
  const getScoreColor = (s: number) => {
    if (s >= 80) return '#16a34a'; // Green
    if (s >= 50) return '#f59e0b'; // Amber
    return '#ef4444'; // Red
  };

  // SVG Gauge Calculations
  const radius = 80;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  // We want a semi-circle (half circumference)
  const strokeDashoffset = circumference - ((score / 100) * (circumference / 2)); 
  // Wait, for a simple semi-circle gauge from left to right:
  // Full Circle = 2PI * r.
  // We want to stroke from -180deg to 0deg (or similar).
  // Let's stick to a simpler CSS rotation or standard SVG arc.
  
  return (
    <div className="p-5 space-y-8 min-h-full pb-28">
      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-gray-900">{getTranslation(profile.language, 'sanchayScoreTitle')}</h2>
        <p className="text-sm text-gray-500">Your financial reliability index</p>
      </div>
      
      {/* Score Gauge */}
      <div className="relative flex justify-center items-center py-6">
        <div className="relative w-64 h-32 overflow-hidden">
           {/* Background Arc */}
           <div className="absolute top-0 left-0 w-64 h-64 border-[16px] border-gray-100 rounded-full box-border"></div>
           {/* Foreground Arc */}
           <div 
             className="absolute top-0 left-0 w-64 h-64 border-[16px] rounded-full box-border transition-all duration-1000 ease-out"
             style={{ 
               borderColor: getScoreColor(score),
               borderBottomColor: 'transparent',
               borderRightColor: 'transparent',
               borderLeftColor: 'transparent', // Actually we need rotation
               clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)', // Show only top half
               transform: `rotate(${(score / 100) * 180 - 180}deg)`, // Rotate from -180 (empty) to 0 (full) based on bottom center?
               // CSS rotation for gauges is tricky without SVG. Let's use a simpler overlapping div approach or SVG.
             }} 
           />
           
           {/* Better SVG Approach inline */}
           <svg width="256" height="128" viewBox="0 0 256 128" className="absolute top-0 left-0 overflow-visible">
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#16a34a" />
                </linearGradient>
              </defs>
              <path 
                d="M 28 128 A 100 100 0 0 1 228 128" 
                fill="none" 
                stroke="#f3f4f6" 
                strokeWidth="20" 
                strokeLinecap="round"
              />
              <path 
                d="M 28 128 A 100 100 0 0 1 228 128" 
                fill="none" 
                stroke="url(#scoreGradient)" 
                strokeWidth="20" 
                strokeLinecap="round"
                strokeDasharray="314" // approx PI * 100
                strokeDashoffset={314 - (314 * score) / 100}
                className="transition-all duration-1000 ease-out"
              />
           </svg>

           <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
             <div className="text-5xl font-black text-gray-900">{score}</div>
             <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">/ 100</div>
           </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Good Card */}
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-10">
             <CheckCircle size={80} className="text-green-500" />
           </div>
           <div className="relative z-10">
              <h3 className="font-bold text-gray-900 text-lg mb-3 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center"><CheckCircle size={16} /></span>
                {getTranslation(profile.language, 'doingWell')}
              </h3>
              <ul className="space-y-3">
                <li className="text-sm text-gray-600 flex gap-3 items-start">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></span>
                  <span>Logged income consistently this week.</span>
                </li>
                {score > 60 && (
                    <li className="text-sm text-gray-600 flex gap-3 items-start">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></span>
                      <span>Started a savings goal.</span>
                    </li>
                )}
              </ul>
           </div>
        </div>

        {/* Improvements Card */}
        <div className="bg-gray-900 p-6 rounded-[2rem] shadow-xl text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-10">
             <TrendingUp size={80} className="text-blue-500" />
           </div>
           <div className="relative z-10">
             <h3 className="font-bold text-white text-lg mb-3 flex items-center gap-2">
               <span className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center"><TrendingUp size={16} /></span>
               {getTranslation(profile.language, 'weeklyAction')}
             </h3>
             <p className="text-sm text-gray-300 leading-relaxed">
               Try to add at least <span className="text-white font-bold">₹50</span> to your goals this week to increase your score by <span className="text-green-400 font-bold">+5 points</span>.
             </p>
             <button className="mt-4 bg-white text-gray-900 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-100 transition-colors">
               Do it now
             </button>
           </div>
        </div>

        {/* Warning Card */}
        {score < 50 && (
          <div className="bg-red-50 p-6 rounded-[2rem] border border-red-100 flex gap-4 items-start">
             <AlertCircle className="text-red-500 shrink-0" size={24} />
             <div>
                <h3 className="font-bold text-red-700 mb-1">Attention Needed</h3>
                <p className="text-sm text-red-600 leading-relaxed">
                  You haven't logged expenses for 3 days. Consistency builds trust!
                </p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Score;