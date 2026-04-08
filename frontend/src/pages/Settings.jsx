import React, { useState } from 'react';
import { User, Bell, Shield, Key, Globe, Database, Smartphone, Camera, Trash2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');

  // Committed Profile State (What shows on the card above)
  const [profileData, setProfileData] = useState({
    firstName: 'Gourab',
    lastName: 'Biswal',
    email: 'gourabbiswal0852@gmail.com'
  });

  // Draft Form State (What the user is currently typing)
  const [formData, setFormData] = useState({ ...profileData });

  const handleSave = () => {
    setProfileData({ ...formData });
    
    const formattedName = `${formData.firstName} ${formData.lastName ? formData.lastName.charAt(0) + '.' : ''}`.trim();
    localStorage.setItem('adminName', formattedName);
    window.dispatchEvent(new Event('profileUpdated'));
  };

  const handleDiscard = () => {
    setFormData({ ...profileData });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const tabs = [
    { id: 'profile', icon: User, label: 'Account Profile' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'security', icon: Shield, label: 'Privacy & Security' },
    { id: 'api', icon: Key, label: 'API Keys' },
    { id: 'localization', icon: Globe, label: 'Localization' },
    { id: 'storage', icon: Database, label: 'Storage & Data' },
    { id: 'telephony', icon: Smartphone, label: 'Telephony SIP' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="max-w-6xl mx-auto w-full h-full pb-10"
    >
      <div className="mb-10">
        <h1 className="text-4xl font-black mb-2 text-[var(--text-dark)]" style={{ textShadow: '2px 2px 0 var(--accent-color)' }}>
          Platform Settings
        </h1>
        <p className="text-lg text-gray-500 font-bold">Configure your AI agent preferences, routing rules, and account details.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Settings Navigation Sidebar */}
        <div className="w-full md:w-72 flex flex-col gap-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <motion.button
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all text-left"
                style={{
                  background: isActive ? 'var(--secondary-color)' : 'white',
                  color: isActive ? 'white' : 'var(--text-dark)',
                  boxShadow: isActive ? '0 6px 0 #3BA59D, 0 10px 10px rgba(0,0,0,0.1)' : '0 4px 6px rgba(0,0,0,0.05)',
                  border: isActive ? 'none' : '2px solid #E4EBF1',
                  transform: isActive ? 'translateY(-2px)' : 'none'
                }}
              >
                <Icon className={isActive ? 'text-white' : 'text-gray-400'} size={24} />
                {tab.label}
              </motion.button>
            );
          })}
        </div>

        {/* Selected Settings Pane */}
        <div className="flex-1 w-full">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="card-3d"
            >
              <h2 className="text-2xl font-black mb-8 pb-4" style={{ color: 'var(--text-dark)', borderBottom: '3px dashed #E4EBF1' }}>
                {tabs.find(t => t.id === activeTab)?.label}
              </h2>

              {activeTab === 'profile' ? (
                <div className="space-y-10">
                  {/* Profile Image Section */}
                  <div className="flex flex-col sm:flex-row items-center gap-8 bg-gray-50 p-6 rounded-2xl border-2 border-dashed border-gray-200 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-color)] opacity-20 rounded-full blur-3xl translate-x-10 -translate-y-10"></div>
                    
                    <div className="relative group">
                      <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${profileData.firstName}${profileData.lastName}&backgroundColor=4ECDC4`} alt="User" className="w-full h-full object-cover" />
                      </div>
                      <button className="absolute bottom-0 right-0 bg-[var(--primary-color)] text-white p-3 rounded-full shadow-[0_4px_0_#C94C4C] hover:translate-y-1 transition-transform group-hover:scale-110">
                        <Camera size={20} />
                      </button>
                    </div>
                    
                    <div className="text-center sm:text-left z-10">
                      <h3 className="text-2xl font-bold text-[var(--text-dark)] mb-1">{profileData.firstName} {profileData.lastName}</h3>
                      <p className="text-gray-500 font-semibold mb-4">Administrator • {profileData.email}</p>
                      
                      <div className="flex justify-center sm:justify-start gap-4">
                        <button className="btn-3d-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Upload New</button>
                        <button className="btn-3d" style={{ backgroundColor: 'white', color: '#EF4444', boxShadow: '0 6px 0 #FCA5A5', padding: '8px 16px', fontSize: '0.9rem' }}>
                          <Trash2 size={16} /> Remove
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-sm font-black text-gray-400 uppercase tracking-wider">First Name</label>
                      <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="input-3d" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-black text-gray-400 uppercase tracking-wider">Last Name</label>
                      <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="input-3d" />
                    </div>
                    <div className="space-y-3 md:col-span-2">
                      <label className="text-sm font-black text-gray-400 uppercase tracking-wider">Email Address</label>
                      <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="input-3d" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-black text-gray-400 uppercase tracking-wider">Role</label>
                      <input type="text" className="input-3d" style={{ backgroundColor: '#F3F4F6', color: '#9CA3AF' }} disabled defaultValue="Administrator" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-black text-gray-400 uppercase tracking-wider">Timezone</label>
                      <select className="input-3d cursor-pointer">
                        <option>Asia/Kolkata (IST)</option>
                        <option>America/New_York (EST)</option>
                        <option>Europe/London (GMT)</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-8 border-t-4 border-dashed border-gray-100 flex justify-end gap-4">
                    <button onClick={handleDiscard} className="px-6 py-3 rounded-xl font-bold text-gray-400 hover:text-gray-700 transition-colors">Discard</button>
                    <button onClick={handleSave} className="btn-3d">
                      <CheckCircle size={20} /> Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-20 flex flex-col items-center justify-center text-center opacity-50">
                   <Shield size={64} className="mb-4 text-gray-300" />
                   <h3 className="text-2xl font-bold text-gray-400">Settings module under construction.</h3>
                   <p className="font-semibold text-gray-400 mt-2">Check back later for updates.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
};

export default Settings;
