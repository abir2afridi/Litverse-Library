import React, { useState } from 'react';
import { Button } from '../Button';
import { Input } from '../Input';
import { User, Bell, Smartphone, Moon } from 'lucide-react';

export const DashboardSettings: React.FC = () => {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="flex-1 flex flex-col w-full h-full overflow-y-auto bg-cream-light p-6 md:p-12">
      <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink mb-8">Settings</h1>

      <div className="max-w-2xl space-y-12 pb-12">
        {/* Profile Section */}
        <section>
          <div className="flex items-center gap-2 mb-6 border-b border-ink/10 pb-2">
            <User className="text-accent-orange" size={20} />
            <h2 className="font-bold text-lg text-ink">Account Profile</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 border border-ink shadow-sm">
            <Input label="Display Name" defaultValue="Alex Reader" />
            <Input label="Email Address" defaultValue="alex@litverse.com" />
            <div className="md:col-span-2">
               <Button variant="outline">Update Profile</Button>
            </div>
          </div>
        </section>

        {/* Notifications Section */}
        <section>
          <div className="flex items-center gap-2 mb-6 border-b border-ink/10 pb-2">
            <Bell className="text-accent-orange" size={20} />
            <h2 className="font-bold text-lg text-ink">Notifications</h2>
          </div>
          <div className="space-y-4">
             {/* Custom Retro Toggle Row */}
             <div className="flex items-center justify-between p-4 border border-ink bg-white">
                <div>
                   <h3 className="font-bold text-ink">Email Digest</h3>
                   <p className="text-xs text-ink-light">Weekly summary of reading stats.</p>
                </div>
                <button 
                  onClick={() => setEmailNotifs(!emailNotifs)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors border border-ink flex items-center ${emailNotifs ? 'bg-accent-orange justify-end' : 'bg-gray-200 justify-start'}`}
                >
                  <div className="w-4 h-4 rounded-full bg-white border border-ink shadow-sm"></div>
                </button>
             </div>

             <div className="flex items-center justify-between p-4 border border-ink bg-white">
                <div>
                   <h3 className="font-bold text-ink">Push Notifications</h3>
                   <p className="text-xs text-ink-light">New book releases and friend updates.</p>
                </div>
                <button 
                  onClick={() => setPushNotifs(!pushNotifs)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors border border-ink flex items-center ${pushNotifs ? 'bg-accent-orange justify-end' : 'bg-gray-200 justify-start'}`}
                >
                  <div className="w-4 h-4 rounded-full bg-white border border-ink shadow-sm"></div>
                </button>
             </div>
          </div>
        </section>

        {/* Preferences */}
        <section>
          <div className="flex items-center gap-2 mb-6 border-b border-ink/10 pb-2">
            <Smartphone className="text-accent-orange" size={20} />
            <h2 className="font-bold text-lg text-ink">Reading Preferences</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-4 border border-ink bg-white hover:bg-cream text-center active:translate-y-1 transition-all group">
                  <span className="font-serif text-2xl block mb-2 group-hover:text-accent-orange">Aa</span>
                  <p className="text-xs font-mono">Serif</p>
              </button>
              <button className="p-4 border border-ink bg-white hover:bg-cream text-center active:translate-y-1 transition-all group">
                  <span className="font-sans text-2xl font-bold block mb-2 group-hover:text-accent-orange">Aa</span>
                  <p className="text-xs font-mono">Sans</p>
              </button>
              <button className="p-4 border border-ink bg-white hover:bg-cream text-center active:translate-y-1 transition-all group">
                  <span className="font-mono text-xl block mb-2 mt-1 group-hover:text-accent-orange">Aa</span>
                  <p className="text-xs font-mono">Mono</p>
              </button>
          </div>
          
          <div className="mt-4 flex items-center justify-between p-4 border border-ink bg-white">
              <div className="flex items-center gap-3">
                  <Moon size={18} />
                  <div>
                    <h3 className="font-bold text-ink">Dark Mode</h3>
                    <p className="text-xs text-ink-light">Easier on the eyes at night.</p>
                  </div>
              </div>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 rounded-full p-1 transition-colors border border-ink flex items-center ${darkMode ? 'bg-accent-orange justify-end' : 'bg-gray-200 justify-start'}`}
              >
                <div className="w-4 h-4 rounded-full bg-white border border-ink shadow-sm"></div>
              </button>
           </div>
        </section>
      </div>
    </div>
  );
};