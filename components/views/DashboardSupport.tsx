import React from 'react';
import { Button } from '../Button';
import { Input } from '../Input';
import { Search, HelpCircle, MessageSquare, FileText } from 'lucide-react';

export const DashboardSupport: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col w-full h-full overflow-y-auto bg-cream-light p-6 md:p-12">
       <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink mb-6">Support Center</h1>

       {/* Search Hero */}
       <div className="bg-ink text-cream p-8 mb-10 rounded-sm relative overflow-hidden shadow-[4px_4px_0px_0px_rgba(200,200,200,0.5)]">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-2xl font-bold mb-4 font-serif">How can we help you today?</h2>
            <div className="relative">
               <input 
                  type="text" 
                  placeholder="Search for articles, guides, or troubleshooting..." 
                  className="w-full bg-white text-ink px-4 py-3 pl-10 border-2 border-transparent focus:border-accent-orange outline-none font-sans"
               />
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-light" size={18} />
            </div>
          </div>
          <HelpCircle className="absolute -right-6 -bottom-10 text-white/5 w-48 h-48 rotate-12" />
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-12">
          {/* FAQ */}
          <div>
             <h3 className="font-serif text-2xl font-bold text-ink mb-6 flex items-center gap-2">
                <FileText size={24} className="text-accent-orange" /> Common Questions
             </h3>
             <div className="space-y-4">
                {[
                  "How do I reset my password?",
                  "Can I share books with friends?",
                  "How does the 'Offline Mode' work?",
                  "Billing and Subscription inquiries",
                  "How to customize reading fonts?"
                ].map((q, i) => (
                   <div key={i} className="border border-ink p-4 bg-white hover:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] hover:translate-x-1 transition-all cursor-pointer group">
                      <div className="flex justify-between items-center">
                         <span className="font-medium text-ink group-hover:text-accent-orange text-sm md:text-base">{q}</span>
                         <span className="text-xl leading-none text-ink-light group-hover:text-ink">+</span>
                      </div>
                   </div>
                ))}
             </div>
          </div>

          {/* Contact Form */}
          <div>
             <h3 className="font-serif text-2xl font-bold text-ink mb-6 flex items-center gap-2">
                <MessageSquare size={24} className="text-accent-orange" /> Contact Us
             </h3>
             <form className="space-y-4 bg-white p-6 border border-ink shadow-sm relative">
                <div className="absolute top-2 right-2 w-3 h-3 rounded-full border border-ink bg-red-400"></div>
                <div className="absolute top-2 right-6 w-3 h-3 rounded-full border border-ink bg-yellow-400"></div>
                
                <div className="pt-2">
                  <Input label="Subject" placeholder="e.g. Technical Issue" />
                </div>
                
                <div className="flex flex-col space-y-1">
                   <label className="text-xs text-ink-lighter font-bold uppercase tracking-wider ml-1">Message</label>
                   <textarea 
                     className="w-full bg-transparent border border-ink/40 px-4 py-3 text-ink outline-none focus:border-ink transition-colors placeholder-transparent min-h-[150px] resize-none"
                     placeholder="Describe your issue..."
                   ></textarea>
                </div>
                
                <Button fullWidth>Send Message</Button>
             </form>
          </div>
       </div>
    </div>
  );
};