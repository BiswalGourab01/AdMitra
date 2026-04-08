import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Edit2, Check } from 'lucide-react';

const Header = ({ title }) => {
  const [name, setName] = useState('Alex R.');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem('adminName');
    if (savedName) setName(savedName);

    const handleProfileUpdate = () => {
      const updatedName = localStorage.getItem('adminName');
      if (updatedName) setName(updatedName);
    };

    window.addEventListener('profileUpdated', handleProfileUpdate);
    return () => window.removeEventListener('profileUpdated', handleProfileUpdate);
  }, []);

  const handleSaveName = () => {
    localStorage.setItem('adminName', name);
    setIsEditing(false);
  };

  return (
    <header className="header">
      <h1 style={{textTransform: 'capitalize'}}>{title}</h1>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ position: 'relative' }}>
          <Search size={20} style={{ position: 'absolute', left: '16px', top: '14px', color: '#6B7280' }} />
          <input 
            type="text" 
            placeholder="Search..." 
            className="input-3d" 
            style={{ width: '300px', padding: '12px 16px 12px 48px', borderRadius: '12px' }} 
          />
        </div>

        <button style={{ background: 'white', border: 'none', borderRadius: '12px', padding: '12px', cursor: 'pointer', boxShadow: '0 4px 0 #E4EBF1', color: 'var(--primary-color)' }}>
          <Bell size={20} />
        </button>

        <div style={{ position: 'relative' }}>
          <div 
            style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'white', padding: '8px 16px', borderRadius: '16px', boxShadow: '0 6px 0 #E4EBF1', color: 'var(--text-dark)', fontWeight: 'bold' }}
          >
            {isEditing ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input 
                  autoFocus
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                  style={{ width: '100px', padding: '4px 8px', border: '2px solid #E4EBF1', borderRadius: '8px', fontWeight: 'bold', outline: 'none' }}
                />
                <button onClick={handleSaveName} style={{ background: 'var(--success)', border: 'none', borderRadius: '6px', padding: '6px', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Check size={16} />
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setIsEditing(true)}>
                <span>{name}</span>
                <Edit2 size={12} color="#9CA3AF" />
              </div>
            )}
            
            <div style={{ background: 'var(--accent-color)', color: 'var(--text-dark)', padding: '6px', borderRadius: '8px' }}>
              <User size={20} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
