import React, { useState } from 'react';
import { BOOKS, CATEGORIES } from '../../constants';
import { generateReadingPersona } from '../../services/geminiService';
import { Button } from '../Button';
import { Input } from '../Input';
import { 
  Edit2, 
  Save, 
  Clock, 
  Flame, 
  Calendar,
  Heart,
  Trophy,
  Sparkles,
  RefreshCw,
  PieChart,
  ArrowDown,
  ArrowUp
} from 'lucide-react';

export const DashboardProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    name: "Alex Reader",
    handle: "@alexreads",
    bio: "Sci-fi enthusiast and weekend writer.",
    avatar: "https://picsum.photos/id/64/200/200"
  });

  // Persona State
  const [persona, setPersona] = useState({
    title: "The Explorer",
    description: "You gravitate towards Science Fiction and Biography. You enjoy diving into new worlds but appreciate real human stories."
  });
  const [isGeneratingPersona, setIsGeneratingPersona] = useState(false);
  
  // Reading Goal State
  const [yearlyGoal, setYearlyGoal] = useState(50);
  const booksRead = 42; 
  const progressPercentage = Math.min((booksRead / yearlyGoal) * 100, 100);
  
  // Pace Calculation (Mock logic)
  const getPaceMessage = () => {
    const percentage = (booksRead / yearlyGoal) * 100;
    if (percentage >= 100) return "🎉 You've reached your goal!";
    if (percentage > 80) return "🔥 You're crushing it! Almost there.";
    if (percentage > 50) return "👍 Great pace! Keep it up.";
    return "📚 Every page counts. You got this!";
  };

  // Stats Visualization Data
  const weeklyActivity = [true, true, true, false, true, true, true]; // Last 7 days representation
  const genreDistribution = [
    { name: 'Sci-Fi', percentage: 35, color: 'bg-purple-300' },
    { name: 'Mystery', percentage: 25, color: 'bg-blue-300' },
    { name: 'Others', percentage: 40, color: 'bg-gray-200' },
  ];
  
  const readingHistory = [
    { ...BOOKS[2], finishedDate: "Oct 12, 2023" },
    { ...BOOKS[4], finishedDate: "Sep 28, 2023" },
  ];
  
  const wishlist = BOOKS.filter(b => b.progress === 0);

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleGeneratePersona = async () => {
    setIsGeneratingPersona(true);
    const genres = CATEGORIES.slice(0, 3).map(c => c.name);
    const recent = readingHistory.map(b => b.title);
    
    try {
      const result = await generateReadingPersona(genres, recent);
      setPersona(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingPersona(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col w-full h-full overflow-y-auto bg-cream-light p-6 md:p-12">
      
      {/* Header / Profile Card */}
      <div className="bg-white border border-ink p-6 md:p-8 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] mb-10 rounded-sm">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
          {/* Avatar */}
          <div className="shrink-0 relative group">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-ink overflow-hidden bg-gray-200">
               <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
            {isEditing && (
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center cursor-pointer text-white text-xs font-bold uppercase tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                Change
              </div>
            )}
          </div>

          {/* User Details */}
          <div className="flex-1 text-center md:text-left w-full">
            <div className="flex flex-col md:flex-row justify-between items-center mb-4">
              <div className="w-full max-w-md">
                {isEditing ? (
                  <div className="space-y-3 mb-2">
                    <Input 
                      label="Display Name" 
                      value={user.name} 
                      onChange={(e) => setUser({...user, name: e.target.value})}
                    />
                    <Input 
                      label="Handle" 
                      value={user.handle} 
                      onChange={(e) => setUser({...user, handle: e.target.value})}
                    />
                  </div>
                ) : (
                  <div>
                    <h1 className="font-serif text-3xl font-bold text-ink">{user.name}</h1>
                    <p className="text-ink-light font-mono text-sm">{user.handle}</p>
                  </div>
                )}
              </div>
              
              <div className="mt-4 md:mt-0">
                <Button 
                  variant={isEditing ? 'primary' : 'outline'}
                  onClick={isEditing ? handleSave : () => setIsEditing(true)}
                  icon={isEditing ? <Save size={16} /> : <Edit2 size={16} />}
                >
                  {isEditing ? 'Save Changes' : 'Edit Profile'}
                </Button>
              </div>
            </div>
            
            {isEditing ? (
              <div className="mt-4">
                 <label className="text-xs text-ink-lighter font-bold uppercase tracking-wider ml-1 mb-1 block">Bio</label>
                 <textarea 
                    className="w-full bg-transparent border border-ink/40 px-4 py-3 text-ink outline-none focus:border-ink transition-colors placeholder-transparent min-h-[80px] resize-none"
                    value={user.bio}
                    onChange={(e) => setUser({...user, bio: e.target.value})}
                 />
              </div>
            ) : (
              <p className="text-ink leading-relaxed max-w-2xl">{user.bio}</p>
            )}
          </div>
        </div>
      </div>

      {/* Reading Stats & Goal Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        
        {/* Yearly Goal Card */}
        <div className="bg-cream border border-ink p-5 shadow-sm hover:translate-y-[-2px] transition-transform relative group flex flex-col justify-between sm:col-span-2 lg:col-span-1">
           <div>
              <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 border border-ink flex items-center justify-center text-ink shrink-0">
                      <Trophy size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-ink-light">Yearly Goal</p>
                      {isEditing ? (
                          <div className="flex items-center gap-2 mt-0.5">
                            <input 
                              type="number" 
                              value={yearlyGoal} 
                              onChange={(e) => setYearlyGoal(Math.max(1, parseInt(e.target.value) || 0))}
                              className="w-16 bg-white border border-ink px-1 py-0.5 text-lg font-serif font-bold text-ink outline-none focus:ring-1 focus:ring-accent-orange"
                            />
                          </div>
                      ) : (
                          <div className="flex items-baseline gap-1">
                            <span className="font-serif text-2xl font-bold text-ink">{booksRead}</span>
                            <span className="text-xs font-mono text-ink-light">/ {yearlyGoal}</span>
                          </div>
                      )}
                  </div>
              </div>
              
              <div className="w-full h-2 bg-white border border-ink rounded-full overflow-hidden relative mb-2">
                  <div 
                    className="h-full bg-accent-orange transition-all duration-1000 ease-out" 
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
              </div>
              <div className="flex justify-between items-center">
                 <span className="text-[10px] text-ink-light font-mono">{Math.round(progressPercentage)}%</span>
                 <span className="text-[10px] font-bold text-accent-orange animate-pulse truncate ml-2">{getPaceMessage()}</span>
              </div>
           </div>
        </div>
        
        {/* Time Stats */}
        <div className="bg-cream border border-ink p-5 flex flex-col justify-between shadow-sm hover:translate-y-[-2px] transition-transform group">
           <div className="flex justify-between items-start mb-4">
               <div className="w-10 h-10 rounded-full bg-green-100 border border-ink flex items-center justify-center text-ink shrink-0 group-hover:bg-green-200 transition-colors">
                  <Clock size={20} />
               </div>
               <span className="text-[10px] font-mono bg-white px-1.5 py-0.5 border border-ink/20 rounded text-ink flex items-center gap-1 shadow-sm">
                 <ArrowUp size={10} className="text-green-600" /> 
                 <span className="text-green-600 font-bold">12%</span>
               </span>
           </div>
           <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-light mb-1">Avg Reading Time</p>
              <div className="flex items-baseline gap-2">
                 <p className="font-serif text-2xl font-bold text-ink">4.5h</p>
                 <span className="text-xs font-mono text-ink-light">/ book</span>
              </div>
              <p className="text-[10px] text-ink-light mt-1">Total: 128 hours this year</p>
           </div>
        </div>

        {/* Streak Stats */}
        <div className="bg-cream border border-ink p-5 flex flex-col justify-between shadow-sm hover:translate-y-[-2px] transition-transform group">
           <div className="flex justify-between items-start mb-4">
               <div className="w-10 h-10 rounded-full bg-orange-100 border border-ink flex items-center justify-center text-ink shrink-0 group-hover:bg-orange-200 transition-colors">
                  <Flame size={20} />
               </div>
           </div>
           <div>
              <div className="flex justify-between items-end mb-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-light">Active Streak</p>
                  <span className="text-[10px] font-mono text-ink-lighter">Best: 24</span>
              </div>
              <div className="flex items-baseline gap-2 mb-2">
                 <p className="font-serif text-2xl font-bold text-ink">12</p>
                 <span className="text-xs font-mono text-ink-light">days</span>
              </div>
              
              {/* Visual Heatmap */}
              <div className="flex gap-1">
                {weeklyActivity.map((active, i) => (
                    <div 
                        key={i} 
                        className={`h-1.5 flex-1 rounded-full border border-ink/10 ${active ? 'bg-accent-orange' : 'bg-ink/10'}`}
                        title={active ? "Read" : "Skipped"}
                    ></div>
                ))}
              </div>
           </div>
        </div>

        {/* Top Genre Stats */}
        <div className="bg-cream border border-ink p-5 flex flex-col justify-between shadow-sm hover:translate-y-[-2px] transition-transform group">
           <div className="flex justify-between items-start mb-4">
               <div className="w-10 h-10 rounded-full bg-purple-100 border border-ink flex items-center justify-center text-ink shrink-0 group-hover:bg-purple-200 transition-colors">
                  <PieChart size={20} />
               </div>
           </div>
           <div>
              <p className="text-xs font-bold uppercase tracking-wider text-ink-light mb-1">Top Genre</p>
              <div className="flex items-baseline gap-2 mb-2">
                  <p className="font-serif text-2xl font-bold text-ink truncate" title="Science Fiction">Sci-Fi</p>
                  <span className="text-xs font-mono text-ink-light">35%</span>
              </div>
              
              {/* Distribution Bar */}
              <div className="flex w-full h-1.5 rounded-full overflow-hidden border border-ink/10">
                  {genreDistribution.map((g, i) => (
                      <div key={i} className={`${g.color}`} style={{ width: `${g.percentage}%` }} title={g.name}></div>
                  ))}
              </div>
              <div className="flex gap-2 mt-1">
                  {genreDistribution.slice(0, 2).map((g, i) => (
                     <div key={i} className="flex items-center gap-1">
                        <div className={`w-1.5 h-1.5 rounded-full ${g.color}`}></div>
                        <span className="text-[9px] text-ink-light">{g.name}</span>
                     </div>
                  ))}
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-10">
           
           {/* Reading History */}
           <section>
              <h2 className="font-serif text-2xl font-bold text-ink mb-4 flex items-center gap-2">
                 <Calendar size={20} className="text-accent-orange" /> Reading History
              </h2>
              <div className="space-y-4">
                 {readingHistory.map(book => (
                   <div key={book.id} className="bg-white border border-ink p-4 flex items-center hover:shadow-md transition-all">
                      <img src={book.cover} alt={book.title} className="w-12 h-16 object-cover border border-ink mr-4 shadow-sm" />
                      <div className="flex-1">
                         <h3 className="font-bold text-ink">{book.title}</h3>
                         <p className="text-sm text-ink-light">{book.author}</p>
                      </div>
                      <div className="text-right">
                         <span className="text-xs font-mono text-ink-light block">Finished</span>
                         <span className="text-sm font-bold text-ink">{book.finishedDate}</span>
                      </div>
                   </div>
                 ))}
                 <button className="w-full py-3 text-center text-sm font-bold text-ink-light hover:text-accent-orange border border-dashed border-ink/30 hover:border-ink/60 transition-colors">
                    View Full History
                 </button>
              </div>
           </section>

           {/* Wishlist */}
           <section>
              <h2 className="font-serif text-2xl font-bold text-ink mb-4 flex items-center gap-2">
                 <Heart size={20} className="text-accent-orange" /> Wishlist
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                 {wishlist.length > 0 ? wishlist.map(book => (
                    <div key={book.id} className="relative group cursor-pointer">
                       <div className="w-full aspect-[2/3] border border-ink bg-gray-100 mb-2 overflow-hidden">
                          <img src={book.cover} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                       </div>
                       <h4 className="font-bold text-sm text-ink truncate">{book.title}</h4>
                       <p className="text-xs text-ink-light truncate">{book.author}</p>
                    </div>
                 )) : (
                    <div className="col-span-full py-8 text-center text-ink-light border border-dashed border-ink/30">
                       No books in wishlist yet.
                    </div>
                 )}
                 {/* Add new placeholder */}
                 <div className="w-full aspect-[2/3] border border-dashed border-ink/40 flex flex-col items-center justify-center text-ink-light hover:text-accent-orange hover:border-accent-orange cursor-pointer transition-colors bg-cream/50">
                    <span className="text-4xl mb-2 font-light">+</span>
                    <span className="text-xs font-bold uppercase">Add Book</span>
                 </div>
              </div>
           </section>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
           {/* Favorite Genres */}
           <section className="bg-white border border-ink p-6 rounded-sm">
              <h2 className="font-bold text-lg text-ink mb-4">Favorite Genres</h2>
              <div className="flex flex-wrap gap-2">
                 {CATEGORIES.slice(0, 5).map(cat => (
                    <span 
                      key={cat.id} 
                      className={`${cat.color} text-ink text-xs font-bold px-3 py-1.5 rounded-full border border-ink cursor-default hover:opacity-80 transition-opacity`}
                    >
                       {cat.name}
                    </span>
                 ))}
                 <button className="text-xs font-bold px-3 py-1.5 rounded-full border border-dashed border-ink text-ink-light hover:text-ink hover:border-solid transition-all">
                    + Add
                 </button>
              </div>
           </section>

           {/* Reading Persona */}
           <section className="bg-ink text-cream p-6 rounded-sm relative overflow-hidden group">
              <div className="relative z-10">
                 <div className="flex justify-between items-start mb-2">
                    <h2 className="font-bold text-lg text-cream flex items-center gap-2">
                      <Sparkles size={16} className="text-accent-orange" />
                      Reading Persona
                    </h2>
                    <button 
                       onClick={handleGeneratePersona}
                       disabled={isGeneratingPersona}
                       className="p-1 hover:bg-white/10 rounded-full transition-colors text-cream/70 hover:text-cream"
                       title="Refresh Persona with AI"
                    >
                       <RefreshCw size={14} className={isGeneratingPersona ? "animate-spin" : ""} />
                    </button>
                 </div>
                 
                 <div className="min-h-[120px]">
                    {isGeneratingPersona ? (
                        <div className="flex flex-col items-center justify-center h-[120px] text-cream/50">
                           <RefreshCw className="animate-spin mb-2" size={24} />
                           <span className="text-xs animate-pulse">Analyzing reading habits...</span>
                        </div>
                    ) : (
                        <>
                           <div className="text-2xl font-serif text-accent-orange mb-3 animate-fade-in">
                              {persona.title}
                           </div>
                           <p className="text-sm text-gray-300 leading-relaxed animate-fade-in">
                              {persona.description}
                           </p>
                        </>
                    )}
                 </div>
              </div>
              <div className="absolute -bottom-4 -right-4 text-white/5 group-hover:text-white/10 transition-colors duration-500">
                 <Flame size={100} />
              </div>
           </section>
        </div>
      </div>
    </div>
  );
};