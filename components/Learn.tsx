import React, { useState } from 'react';
import { UserProfile, Language } from '../types';
import { getTranslation } from '../translations';
import { BookOpen, PlayCircle, X, ArrowRight, Lightbulb } from 'lucide-react';

interface Props {
  profile: UserProfile;
}

const Learn: React.FC<Props> = ({ profile }) => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const topics = [
    {
      id: 'budget',
      title: "Budget kya hota hai?",
      color: 'from-blue-500 to-cyan-400',
      icon: <Wallet size={20} className="text-white" />,
      content: "A budget is simply writing down how much money comes in and how much goes out. It helps you stop overspending and start saving for your dreams."
    },
    {
      id: 'loan',
      title: "Loan ke chakkar se kaise bachein?",
      color: 'from-orange-500 to-amber-400',
      icon: <AlertCircle size={20} className="text-white" />,
      content: "Avoid Sahukars (money lenders). Always prefer bank loans or SHGs (Self Help Groups). High interest eats your future."
    },
    {
      id: 'score',
      title: "Sanchay Score kaise badhayein?",
      color: 'from-green-500 to-emerald-400',
      icon: <ShieldCheck size={20} className="text-white" />,
      content: "1. Log transactions daily.\n2. Save a small amount weekly.\n3. Don't spend more than you earn for 2 months straight."
    }
  ];

  return (
    <div className="p-5 space-y-6 min-h-full pb-28">
       <div className="flex items-center gap-3 mb-2">
         <div className="bg-sanchay-100 p-2 rounded-full text-sanchay-600">
           <BookOpen size={24} />
         </div>
         <h2 className="text-2xl font-bold text-gray-900">{getTranslation(profile.language, 'learn')}</h2>
       </div>
       
       {/* Featured Video Card */}
       <div className="bg-gray-900 rounded-[2rem] p-1 shadow-xl overflow-hidden group cursor-pointer active:scale-95 transition-transform">
          <div className="bg-gray-800 rounded-[1.8rem] relative h-48 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
              {/* Mock Thumbnail */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
              
              <PlayCircle size={48} className="text-white relative z-20 opacity-90 shadow-xl" />
              
              <div className="absolute bottom-4 left-4 z-20">
                 <span className="bg-sanchay-500 text-white text-[10px] font-bold px-2 py-1 rounded-md mb-2 inline-block">NEW</span>
                 <p className="font-bold text-white text-lg leading-tight">Tyohar ke liye planning kaise karein?</p>
                 <p className="text-xs text-gray-300 mt-1">Coming soon in Bhojpuri & Maithili</p>
              </div>
          </div>
       </div>

       {/* Topics Grid */}
       <div className="grid grid-cols-1 gap-4">
         {topics.map((topic, idx) => (
           <button 
             key={topic.id}
             onClick={() => setSelectedTopic(topic.id)}
             className="bg-white p-5 rounded-[2rem] shadow-sm border border-gray-100 text-left flex items-center gap-5 hover:shadow-md transition-shadow group"
             style={{ animation: `slideUp 0.5s ease-out ${idx * 0.1}s backwards` }}
           >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${topic.color} flex items-center justify-center shadow-lg transform group-hover:rotate-3 transition-transform`}>
                {topic.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 text-lg mb-1 leading-tight">{topic.title}</h3>
                <div className="flex items-center text-sanchay-600 text-xs font-bold uppercase tracking-wider gap-1">
                  Read Now <ArrowRight size={12} />
                </div>
              </div>
           </button>
         ))}
       </div>

       {/* Detail Modal */}
       {selectedTopic && (
         <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setSelectedTopic(null)} />
            <div className="bg-white w-full sm:max-w-sm sm:rounded-3xl rounded-t-[2.5rem] p-8 relative z-10 animate-slide-up shadow-2xl">
               <button onClick={() => setSelectedTopic(null)} className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                 <X size={20} />
               </button>
               {(() => {
                 const topic = topics.find(t => t.id === selectedTopic);
                 return topic ? (
                   <>
                     <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${topic.color} flex items-center justify-center shadow-lg mb-6`}>
                        {topic.icon}
                     </div>
                     <h2 className="text-2xl font-bold mb-6 pr-8 text-gray-900 leading-tight">{topic.title}</h2>
                     <div className="bg-gray-50 p-6 rounded-3xl text-gray-700 leading-relaxed whitespace-pre-line border border-gray-100 text-lg">
                       {topic.content}
                     </div>
                     <button onClick={() => setSelectedTopic(null)} className="w-full mt-6 bg-gray-900 text-white p-4 rounded-2xl font-bold">
                       Got it!
                     </button>
                   </>
                 ) : null;
               })()}
            </div>
         </div>
       )}
    </div>
  );
};

// Icon imports that were missing in the context
import { Wallet, AlertCircle, ShieldCheck } from 'lucide-react';

export default Learn;