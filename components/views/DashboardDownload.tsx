import React from 'react';
import { BOOKS } from '../../constants';
import { CheckCircle2, Trash2, Smartphone } from 'lucide-react';
import { Button } from '../Button';

export const DashboardDownload: React.FC = () => {
  // Simulating downloaded books (just taking the first 3)
  const downloadedBooks = BOOKS.slice(0, 3);

  return (
    <div className="flex-1 flex flex-col w-full h-full overflow-y-auto bg-cream-light p-6 md:p-12">
       <div className="flex justify-between items-center mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink">Downloads</h1>
          <div className="hidden md:flex items-center text-xs font-mono text-ink-light">
             <Smartphone size={16} className="mr-2" /> 1.2 GB Available
          </div>
       </div>

       <div className="space-y-4 max-w-3xl">
          {downloadedBooks.map(book => (
             <div key={book.id} className="flex items-center p-4 border border-ink bg-white shadow-sm hover:shadow-md transition-shadow rounded-sm">
                <div className="w-12 h-16 bg-gray-200 border border-ink shrink-0 mr-4">
                   <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 min-w-0 mr-4">
                   <h3 className="font-bold text-ink text-lg truncate">{book.title}</h3>
                   <p className="text-sm text-ink-light">{book.author}</p>
                   <div className="flex items-center mt-1 text-xs text-green-600">
                      <CheckCircle2 size={12} className="mr-1" /> Downloaded
                   </div>
                </div>

                <div className="flex items-center gap-3">
                   <Button variant="ghost" className="!p-2 text-red-500 hover:bg-red-50 hover:border-red-200">
                      <Trash2 size={18} />
                   </Button>
                   <Button variant="outline" className="hidden sm:flex text-xs py-2">Read</Button>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};