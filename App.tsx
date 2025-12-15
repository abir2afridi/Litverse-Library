import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { AuthView } from './components/views/AuthView';
import { DashboardHome } from './components/views/DashboardHome';
import { DashboardCategory } from './components/views/DashboardCategory';
import { DashboardLibrary } from './components/views/DashboardLibrary';
import { DashboardDownload } from './components/views/DashboardDownload';
import { DashboardSettings } from './components/views/DashboardSettings';
import { DashboardSupport } from './components/views/DashboardSupport';
import { DashboardProfile } from './components/views/DashboardProfile';

function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  // Render the appropriate component based on activeTab
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <DashboardHome />;
      case 'category':
        return <DashboardCategory />;
      case 'library':
        return <DashboardLibrary />;
      case 'download':
        return <DashboardDownload />;
      case 'saved':
        // Reuse Library for Saved for now, or AuthView if we want to show "Logout" state
        return <DashboardLibrary />;
      case 'profile':
        return <DashboardProfile />;
      case 'logout':
        return <AuthView />;
      case 'settings':
        return <DashboardSettings />;
      case 'support':
        return <DashboardSupport />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="fixed inset-0 w-full h-[100dvh] bg-cream bg-noise p-4 pb-[88px] md:p-8 flex items-center justify-center font-sans overflow-hidden">
      {/* Main Card Container */}
      <div className="w-full max-w-[1200px] h-full max-h-[900px] bg-cream-light border-2 border-ink flex shadow-[8px_8px_0px_0px_rgba(26,26,26,1)] md:shadow-[12px_12px_0px_0px_rgba(26,26,26,1)] overflow-hidden rounded-sm relative z-10 transition-all">
        
        {/* Navigation Sidebar (Desktop) */}
        <Sidebar activeId={activeTab} onNavigate={setActiveTab} />

        {/* Content Area */}
        <main className="flex-1 w-full overflow-hidden relative flex flex-col">
          {renderContent()}
        </main>
      </div>
      
      {/* Mobile Navigation (Fixed Bottom) */}
      <MobileNav activeId={activeTab} onNavigate={setActiveTab} />
    </div>
  );
}

export default App;