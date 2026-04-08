import React from 'react';
import { LayoutDashboard, Users, Mic2, PhoneCall, BookOpen, HelpCircle, Calendar, BarChart3, Settings, LogOut, Plus } from 'lucide-react';

const Sidebar = ({ currentPage, setCurrentPage, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'leads', label: 'Leads', icon: Users },
    { id: 'ai_voice', label: 'AI Voice', icon: Mic2 },
    { id: 'calls', label: 'Calls Logs', icon: PhoneCall },
    { id: 'knowledge_base', label: 'Knowledge Base', icon: BookOpen },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-logo floating">
        <div className="deco-box" style={{width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px'}}>AI</div>
        AdMitra
      </div>

      <div style={{flex: 1}}>
        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button 
              key={item.id} 
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              <Icon size={20} />
              {item.label}
            </button>
          )
        })}
      </div>

      <div>
        <button className="btn-3d w-full mb-4" style={{ backgroundColor: 'var(--accent-color)', color: 'var(--text-dark)', boxShadow: '0 6px 0 #D4AE00, 0 10px 10px rgba(0,0,0,0.1)' }}>
          <Plus size={20} /> New Agent
        </button>
        <button onClick={onLogout} className="nav-item w-full" style={{ color: '#FFE66D' }}>
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
