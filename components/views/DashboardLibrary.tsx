import React, { useState } from 'react';
import { BOOKS } from '../../constants';
import { MoreHorizontal } from 'lucide-react';

export const DashboardLibrary: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'reading' | 'finished'>('all');

  // Simple filter logic for demo
  const filteredBooks = BOOKS.filter(book => {
    if (filter === 'reading') return book.progress > 0 && book.progress < 100;
    if (filter === 'finished') return book.progress === 100;
    return true;
  });

  return (
    <div className="flex-1 flex flex-col w-full h-full overflow-y-auto bg-cream-light p-6 md:p-12">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink">My Library</h1>
        
        {/* Filter Tabs */}
        <div className="flex space-x-1 border border-ink p-1 bg-cream rounded-full">
           {['all', 'reading', 'finished'].map((f) => (
             <button
               key={f}
               onClick={() => setFilter(f as any)}
               className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full transition-colors ${
                 filter === f ? 'bg-ink text-white' : 'text-ink-light hover:bg-ink/5'
               }`}
             >
               {f}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10">
        {filteredBooks.map(book => (
          <div key={book.id} className="group relative">
             <div className="w-full aspect-[2/3] bg-white border border-ink shadow-sm group-hover:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] transition-all duration-300 mb-3 overflow-hidden rounded-[2px] relative">
                <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                
                {/* Progress Overlay */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-ink/20">
                   <div className="h-full bg-accent-orange" style={{ width: `${book.progress}%` }}></div>
                </div>
                
                {/* Quick Action */}
                <button className="absolute top-2 right-2 p-1.5 bg-cream border border-ink rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                   <MoreHorizontal size={14} />
                </button>
             </div>
             <h4 className="font-bold text-ink text-sm leading-tight mb-1 truncate">{book.title}</h4>
             <p className="text-xs text-ink-light truncate">{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};