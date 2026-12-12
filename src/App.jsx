import React from 'react';
import { useApp } from './components/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PublicPages, { MrTourChatbot } from './pages/PublicPages';
import UserPanel from './pages/UserPanel';
import AdminPanel from './pages/AdminPanel';

function App() {
  const { currentTab } = useApp();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      
      {/* Dynamic Main view switcher */}
      <main style={{ flexGrow: 1 }}>
        {['home', 'packages', 'itinerary', 'vip-request', 'gallery', 'testimonials', 'about', 'contact'].includes(currentTab) && (
          <PublicPages />
        )}
        
        {currentTab === 'user-panel' && (
          <UserPanel />
        )}
        
        {currentTab === 'admin-panel' && (
          <AdminPanel />
        )}
      </main>

      {/* Floating Chatbot - Mr. Tour */}
      <MrTourChatbot />
      
      <Footer />
    </div>
  );
}

export default App;
