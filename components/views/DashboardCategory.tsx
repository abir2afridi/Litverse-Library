import React, { useState } from 'react';
import { CATEGORIES, BOOKS } from '../../constants';
import { Search, BookOpen } from 'lucide-react';

export const DashboardCategory: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = CATEGORIES.filter(cat => 
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBooks = BOOKS.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const hasSearch = searchQuery.length > 0;

  return (
    <div className="flex-1 flex flex-col w-full h-full overflow-y-auto bg-cream-light p-6 md:p-12">
      
      <div className="mb-8 max-w-xl">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink mb-6">Explore Genres</h1>
        
        {/* Search Bar */}
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search for genres, authors, or titles..." 
            className="w-full bg-cream border border-ink px-4 py-3 pl-10 text-ink outline-none focus:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] transition-shadow"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-light" size={18} />
        </div>
      </div>

      <div className="space-y-10">
        {/* Categories Section */}
        {(filteredCategories.length > 0 || !hasSearch) && (
          <div>
            {hasSearch && <h2 className="font-bold text-ink mb-4 text-lg">Matching Categories</h2>}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {filteredCategories.map((cat) => (
                <div 
                  key={cat.id} 
                  className={`${cat.color} border border-ink p-6 md:p-8 aspect-square flex flex-col justify-between hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] transition-all cursor-pointer rounded-sm`}
                >
                  <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-white border border-ink flex items-center justify-center font-bold text-ink">
                     {cat.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl font-bold text-ink leading-none mb-2">{cat.name}</h3>
                    <p className="text-xs font-mono text-ink/70">{cat.count} Books</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Books Results Section - Only show when searching */}
        {hasSearch && filteredBooks.length > 0 && (
          <div>
            <h2 className="font-bold text-ink mb-4 text-lg">Matching Books & Authors</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredBooks.map((book) => (
                <div key={book.id} className="flex items-center p-3 border border-ink bg-white hover:shadow-md transition-shadow cursor-pointer">
                   <div className="w-12 h-16 bg-gray-200 border border-ink shrink-0 mr-4">
                      <img src={book.cover} alt={book.title} className="w-full h-full object-cover" />
                   </div>
                   <div>
                      <h4 className="font-bold text-ink">{book.title}</h4>
                      <p className="text-sm text-ink-light">{book.author}</p>
                      <span className="text-xs text-accent-orange mt-1 inline-block bg-accent-orange/10 px-2 py-0.5 rounded-full">{book.category}</span>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {hasSearch && filteredCategories.length === 0 && filteredBooks.length === 0 && (
           <div className="text-center py-12 text-ink-light flex flex-col items-center">
              <BookOpen size={48} className="mb-4 opacity-20" />
              <p className="font-serif text-xl">No results found</p>
              <p className="text-sm">We couldn't find any genres, authors, or titles matching "{searchQuery}"</p>
           </div>
        )}
      </div>
    </div>
  );
};