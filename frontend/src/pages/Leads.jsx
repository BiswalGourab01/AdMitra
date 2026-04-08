import React, { useState, useEffect } from 'react';
import { Plus, Flame, RefreshCcw, Bell, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const mockLeads = [
  { id: 'AS', name: 'Aryan Sharma', phone: '+91 9876543210', course: 'B.Tech AI', status: 'HOT' },
  { id: 'PK', name: 'Priya Kapoor', phone: '+91 8823411223', course: 'MBA Finance', status: 'INTERESTED' }
];

const Leads = () => {
  const [leads, setLeads] = useState(mockLeads);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toast, setToast] = useState(null); // { message, type }

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: '',
    status: 'HOT'
  });

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const generateInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'XX';
  };

  const fetchBackendData = () => {
    setIsRefreshing(true);
    fetch(`http://${window.location.hostname}:5000/api/leads`)
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setLeads(data);
        }
        setIsRefreshing(false);
      })
      .catch(err => {
        showToast('Failed to sync. Using offline local data.', 'warning');
        setIsRefreshing(false);
      });
  };

  useEffect(() => {
    fetchBackendData();
  }, []);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    const newEntry = {
      ...formData,
      id: generateInitials(formData.name)
    };

    try {
      const res = await fetch(`http://${window.location.hostname}:5000/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEntry)
      });
      if (res.ok) {
        fetchBackendData();
        setFormData({ name: '', phone: '', course: '', status: 'HOT' });
        showToast('Lead successfully saved to database!', 'success');
      } else {
        showToast("Backend error while saving lead.", 'error');
      }
    } catch(err) {
      showToast(`Saved locally! (Backend at :5000 unreachable)`, 'warning');
      setLeads([...leads, newEntry]); 
      setFormData({ name: '', phone: '', course: '', status: 'HOT' });
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      
      {/* Toast Notification Container */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            style={{
              position: 'fixed',
              top: '80px',
              left: '50%',
              zIndex: 9999,
              background: toast.type === 'error' ? '#EF4444' : toast.type === 'success' ? '#10B981' : toast.type === 'warning' ? '#F59E0B' : '#3B82F6',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '50px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: 'bold',
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
            }}
          >
            {toast.type === 'error' ? <AlertCircle size={20} /> : toast.type === 'success' ? <CheckCircle2 size={20} /> : <Bell size={20} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '30px' }}>
        
        {/* ADD DATA FORM SECTION */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card-3d" style={{ background: 'var(--header-bg)', color: 'white', borderColor: '#C94C4C' }}>
          <h2 style={{ textShadow: '2px 2px 0 rgba(0,0,0,0.2)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus /> Add New Lead Data
          </h2>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} onSubmit={handleAddSubmit}>
            <input 
              type="text" 
              placeholder="Student Name" 
              className="input-3d" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Phone Number" 
              className="input-3d" 
              required
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Requested Course (e.g. B.Tech)" 
              className="input-3d" 
              required
              value={formData.course}
              onChange={(e) => setFormData({...formData, course: e.target.value})}
            />
            <select 
              className="input-3d" 
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
            >
              <option value="HOT">HOT Lead 🔥</option>
              <option value="INTERESTED">Interested ✨</option>
              <option value="FOLLOW-UP">Needs Follow-Up 📞</option>
            </select>
            <button type="submit" className="btn-3d w-full" style={{ backgroundColor: 'var(--accent-color)', color: 'var(--text-dark)', boxShadow: '0 6px 0 #D4AE00', marginTop: '10px' }}>
              Save to Backend DB
            </button>
          </form>
        </motion.div>

        {/* DATABASE VIEW SECTION */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="card-3d mb-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ color: 'var(--text-dark)' }}>Live Backend Database</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
              <div style={{ background: '#E4EBF1', border: '2px solid #CBD5E1', padding: '8px 16px', borderRadius: '12px', fontWeight: 'bold', fontSize: '0.9rem', color: '#6B7280' }}>
                API: http://{window.location.hostname}:5000/api/leads
              </div>
              <button onClick={fetchBackendData} className="btn-3d w-full" style={{ padding: '8px 16px' }}>
                <motion.div animate={{ rotate: isRefreshing ? 360 : 0 }} transition={{ duration: 1, repeat: isRefreshing ? Infinity : 0 }}>
                  <RefreshCcw size={18} />
                </motion.div>
              </button>
            </div>
          </div>

            <table className="table-3d">
              <thead>
                <tr>
                  <th>Lead Profile</th>
                  <th>Contact</th>
                  <th>Requested Course</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead, i) => (
                  <motion.tr 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <td style={{ display: 'flex', alignItems: 'center', gap: '16px', fontWeight: 'bold' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 0 #D4AE00' }}>
                        {lead.id || generateInitials(lead.name)}
                      </div>
                      {lead.name}
                    </td>
                    <td style={{ fontWeight: '600' }}>{lead.phone}</td>
                    <td style={{ fontWeight: '600', color: 'var(--secondary-color)' }}>{lead.course}</td>
                    <td>
                      <span className={`badge-3d ${lead.status === 'HOT' ? 'badge-hot' : 'badge-cool'}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td>
                      <button 
                         className="btn-3d" 
                         style={{ padding: '6px 12px', fontSize: '0.8rem', backgroundColor: '#3BA59D', boxShadow: '0 4px 0 #2E817A' }}
                         onClick={async () => {
                           try {
                             showToast("Triggering Ringg AI Hook...", 'info');
                             const res = await fetch(`http://${window.location.hostname}:5000/api/ringg/start-call`, {
                               method: 'POST',
                               headers: { 'Content-Type': 'application/json' },
                               body: JSON.stringify({ phone: lead.phone, leadId: lead.id, name: lead.name })
                             });
                             const data = await res.json();
                             if (data.success) {
                               showToast(`Ringg Outbound Hook Triggered! Call ID: ${data.callId}`, 'success');
                             } else {
                               showToast(`Ringg Error: ${data.message || data.error}`, 'error');
                             }
                           } catch(err) {
                             showToast("Connection Refused: Failed to reach backend API.", 'error');
                           }
                         }}
                      >
                        📞 AI Call
                      </button>
                    </td>
                  </motion.tr>
                ))}
              {leads.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', color: '#6B7280', padding: '40px' }}>No data in backend. Add a lead!</td>
                </tr>
              )}
            </tbody>
          </table>
        </motion.div>

      </div>
    </div>
  );
};

export default Leads;
