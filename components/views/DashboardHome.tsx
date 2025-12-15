import React, { useState } from 'react';
import { BOOKS } from '../../constants';
import { PlayCircle, Award, TrendingUp, X, Sparkles } from 'lucide-react';
import { Button } from '../Button';

export const DashboardHome: React.FC = () => {
  const currentBook = BOOKS[0];
  const trendingBooks = BOOKS.slice(1, 4);
  const [showAd, setShowAd] = useState(true);

  return (
    <div className="flex-1 flex flex-col w-full h-full overflow-y-auto bg-cream-light p-6 md:p-12 scrollbar-hide">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 gap-4">
        <div>
           <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink">Good Morning, Alex</h1>
           <p className="text-ink-light mt-1 font-sans text-sm">You've read for 45 minutes today. Keep it up!</p>
        </div>
        <div className="hidden md:block">
           <span className="inline-flex items-center px-3 py-1 bg-ink text-cream text-xs font-mono rounded-full">
             <Award size={14} className="mr-2" /> Level 5 Reader
           </span>
        </div>
      </div>

      {/* Advertisement Banner */}
      {showAd && (
        <div className="relative w-full bg-accent-orange text-cream p-6 mb-10 border border-ink shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] flex flex-col md:flex-row items-center justify-between gap-4 animate-fade-in">
            <button 
                onClick={() => setShowAd(false)}
                className="absolute top-2 right-2 p-1 hover:bg-black/10 rounded-full transition-colors text-cream"
                aria-label="Close Ad"
            >
                <X size={16} />
            </button>
            
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 border border-white/30 rounded-full flex items-center justify-center shrink-0">
                    <Sparkles size={24} className="text-white" />
                </div>
                <div>
                    <h3 className="font-serif text-xl font-bold leading-tight">Go Premium Today!</h3>
                    <p className="text-sm text-cream/90 font-sans mt-1">Unlock offline reading and unlimited audiobooks.</p>
                </div>
            </div>
            <button className="px-6 py-2 bg-white text-accent-orange font-bold text-sm border-2 border-transparent hover:border-ink hover:bg-cream transition-all shadow-sm whitespace-nowrap">
                Get 50% Off
            </button>
        </div>
      )}

      {/* Hero: Current Reading */}
      <div className="w-full bg-cream border border-ink p-5 md:p-6 mb-10 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] rounded-sm flex flex-col md:flex-row gap-6 relative overflow-hidden group">
         {/* Noise overlay */}
         <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none"></div>

         {/* Image Container - Adjusted Height for Mobile */}
         <div className="w-full md:w-48 h-48 md:h-64 shrink-0 bg-ink-light relative shadow-md border border-ink">
            <img src={currentBook.cover} alt={currentBook.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/10"></div>
         </div>
         
         <div className="flex-1 flex flex-col justify-center z-10 min-w-0">
            <div className="flex justify-between items-start">
                <span className="text-accent-orange font-bold text-xs uppercase tracking-widest mb-2 block">Continue Reading</span>
                {/* Mobile Badge */}
                <span className="md:hidden inline-flex items-center px-2 py-0.5 bg-ink text-cream text-[10px] font-mono rounded-full mb-2">
                    <Award size={10} className="mr-1" /> Lvl 5
                </span>
            </div>
            
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-ink mb-1 truncate">{currentBook.title}</h2>
            <p className="text-ink-light text-sm mb-6 truncate">by {currentBook.author}</p>
            
            <div className="w-full bg-ink/10 h-2 rounded-full mb-2 overflow-hidden border border-ink/20">
               <div className="bg-accent-orange h-full rounded-full" style={{ width: `${currentBook.progress}%` }}></div>
            </div>
            <p className="text-xs text-ink-light mb-6 font-mono text-right">{currentBook.progress}% Complete</p>

            <div className="flex flex-wrap gap-3 md:gap-4">
               <Button variant="primary" icon={<PlayCircle size={18} />}>Resume</Button>
               <Button variant="outline">View Details</Button>
            </div>
         </div>
      </div>

      {/* Trending Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
           <h3 className="font-serif text-2xl font-bold text-ink flex items-center gap-2">
             <TrendingUp size={20} /> Trending Now
           </h3>
           <button className="text-xs font-bold text-ink-light hover:text-accent-orange underline">View All</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {trendingBooks.map(book => (
             <div key={book.id} className="group cursor-pointer">
                <div className="w-full aspect-[2/3] bg-white border border-ink shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] mb-3 overflow-hidden relative">
                   <img src={book.cover} alt={book.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                   <div className="absolute inset-0 bg-accent-orange/0 group-hover:bg-accent-orange/10 transition-colors"></div>
                </div>
                <h4 className="font-bold text-ink text-lg leading-tight group-hover:text-accent-orange transition-colors">{book.title}</h4>
                <p className="text-sm text-ink-light">{book.author}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};