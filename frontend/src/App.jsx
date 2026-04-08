import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Login from './pages/Login';
import Loading from './pages/Loading';
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import AIVoiceAgent from './pages/AIVoiceAgent';
import Calls from './pages/Calls';
import KnowledgeBase from './pages/KnowledgeBase';
import FAQ from './pages/FAQ';
import Appointments from './pages/Appointments';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

function App() {
  const [sessionState, setSessionState] = useState('login'); 
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogin = () => {
    setSessionState('loading');
    setTimeout(() => {
      setSessionState('authenticated');
    }, 2000);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'leads': return <Leads />;
      case 'ai_voice': return <AIVoiceAgent />;
      case 'calls': return <Calls />;
      case 'knowledge_base': return <KnowledgeBase />;
      case 'faq': return <FAQ />;
      case 'appointments': return <Appointments />;
      case 'analytics': return <Analytics />;
      case 'settings': return <Settings />;
      default: return <div className="page-container"><h2>Page under construction</h2></div>;
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {sessionState === 'login' && (
          <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="app-layout">
            <Login onLogin={handleLogin} />
          </motion.div>
        )}
        
        {sessionState === 'loading' && (
          <motion.div key="loading" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.2 }} className="app-layout items-center justify-center">
            <Loading />
          </motion.div>
        )}

        {sessionState === 'authenticated' && (
          <motion.div key="app" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="app-layout">
            <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} onLogout={() => setSessionState('login')} />
            <div className="main-content">
              <Header title={currentPage.replace('_', ' ')} />
              <div className="page-container">
                {renderPage()}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
