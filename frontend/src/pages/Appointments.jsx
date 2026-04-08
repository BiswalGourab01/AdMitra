import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, Video, CheckCircle, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const mockAppointments = [
  { time: '10:00 AM', name: 'Neha Gupta', type: 'Virtual Counseling', mode: 'Video', status: 'completed' },
  { time: '11:30 AM', name: 'Rahul Varma', type: 'Campus Tour', mode: 'In-Person', status: 'upcoming' },
];

const Appointments = () => {
  const [appointments, setAppointments] = useState(mockAppointments);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    time: '12:00 PM',
    name: 'Gourab Biswal',
    type: 'General Counseling',
    mode: 'Video'
  });

  const fetchBackendData = () => {
    fetch(`http://${window.location.hostname}:5000/api/appointments`)
      .then(res => res.json())
      .then(data => {
        if (data && Array.isArray(data)) {
          setAppointments(data);
        }
      })
      .catch(err => console.warn('Failed to fetch', err));
  };

  useEffect(() => {
    fetchBackendData();
  }, []);

  const handleBookingSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    
    // Completely un-gated submit to ensure it executes
    try {
      const res = await fetch(`http://${window.location.hostname}:5000/api/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setShowForm(false);
        setFormData({ time: '12:00 PM', name: '', type: 'General Counseling', mode: 'Video' });
        fetchBackendData();
      } else {
        alert("Server failed to save appointment.");
      }
    } catch(err) {
      setAppointments([...appointments, { ...formData, status: 'upcoming' }]);
      setShowForm(false);
      setFormData({ time: '12:00 PM', name: '', type: 'General Counseling', mode: 'Video' });
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '30px', height: '100%' }}>
      
      {/* Calendar Mini View & Form Toggle */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card-3d" style={{ background: 'var(--primary-color)', color: 'white', borderColor: '#C94C4C' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', textShadow: '2px 2px 0 rgba(0,0,0,0.2)' }}>
            <CalendarIcon size={24} /> October 2026
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', marginTop: '24px', textAlign: 'center', fontWeight: '900' }}>
            {['M', 'Tu', 'W', 'Th', 'F', 'Sa', 'Su'].map((d, i) => <div key={i} style={{ color: '#FFB3B3' }}>{d}</div>)}
            {[...Array(31)].map((_, i) => (
              <div key={i+100} style={{ 
                padding: '8px 0', 
                borderRadius: '8px',
                backgroundColor: (i+1) === 24 ? 'var(--accent-color)' : 'transparent',
                color: (i+1) === 24 ? 'var(--text-dark)' : 'white',
                boxShadow: (i+1) === 24 ? '0 4px 0 #D4AE00' : 'none',
                cursor: 'pointer'
              }}>
                {i + 1}
              </div>
            ))}
          </div>
        </motion.div>

        {!showForm && (
          <button className="btn-3d w-full" onClick={() => setShowForm(true)} style={{ backgroundColor: 'var(--accent-color)', color: 'var(--text-dark)', boxShadow: '0 6px 0 #D4AE00' }}>
            <Plus size={20} /> Manual Booking
          </button>
        )}

        {/* BOOKING FORM */}
        <AnimatePresence>
          {showForm && (
            <motion.div initial={{opacity: 0, height: 0}} animate={{opacity: 1, height: 'auto'}} exit={{opacity: 0, height: 0}} className="card-3d" style={{ padding: '24px', background: 'white', overflow: 'hidden' }}>
              <h3 style={{ marginBottom: '16px', color: 'var(--text-dark)' }}>Add Appointment</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input type="text" placeholder="Student Name" className="input-3d" style={{ padding: '12px' }} value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                <input type="text" placeholder="Time (e.g. 05:00 PM)" className="input-3d" style={{ padding: '12px' }} value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
                
                <select className="input-3d" style={{ padding: '12px' }} value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
                  <option value="General Counseling">General Counseling</option>
                  <option value="Campus Tour">Campus Tour</option>
                  <option value="Scholarship Interview">Scholarship Interview</option>
                  <option value="Document Verification">Document Verification</option>
                </select>

                <select className="input-3d" style={{ padding: '12px' }} value={formData.mode} onChange={(e) => setFormData({...formData, mode: e.target.value})}>
                  <option value="Video">Video / Remote</option>
                  <option value="In-Person">In-Person (Campus)</option>
                </select>
                
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <button type="button" onClick={handleBookingSubmit} className="btn-3d w-full" style={{ padding: '10px' }}>Book It</button>
                  <button type="button" onClick={() => setShowForm(false)} className="btn-3d-secondary" style={{ padding: '10px', background: '#E4EBF1', color: 'var(--text-dark)', boxShadow: '0 6px 0 #CBD5E1' }}>Cancel</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Schedule List */}
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card-3d" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ color: 'var(--text-dark)' }}>Schedule for Oct 24</h2>
          <div style={{ background: '#E4EBF1', border: '2px solid #CBD5E1', padding: '8px 16px', borderRadius: '12px', fontWeight: 'bold', fontSize: '0.9rem', color: '#6B7280' }}>
            API: http://{window.location.hostname}:5000/api/appointments
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, overflowY: 'auto', paddingRight: '10px' }}>
          {appointments.map((apt, i) => (
            <motion.div 
              key={i}
              initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}}
              className="card-3d" style={{ padding: '20px', border: apt.status === 'completed' ? '2px dashed #E4EBF1' : '2px solid #E4EBF1', opacity: apt.status === 'completed' ? 0.6 : 1, display: 'flex', alignItems: 'center', gap: '24px' }}
            >
              <div style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--primary-color)', minWidth: '100px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={20} /> {apt.time}
              </div>
              <div style={{ flex: 1, borderLeft: '4px solid var(--accent-color)', paddingLeft: '16px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--text-dark)', marginBottom: '4px' }}>{apt.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', color: '#6B7280', fontWeight: 'bold', fontSize: '0.9rem' }}>
                  <span>{apt.type}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {apt.mode === 'Video' ? <Video size={14} color="var(--secondary-color)"/> : <MapPin size={14} color="var(--primary-color)"/>}
                    {apt.mode}
                  </span>
                </div>
              </div>
              <div>
                 {apt.status === 'completed' ? <CheckCircle color="var(--success)" size={32} /> : <button className="btn-3d-secondary" style={{padding: '8px 16px', fontSize:'0.8rem'}}>Start Now</button>}
              </div>
            </motion.div>
          ))}
          {appointments.length === 0 && (
            <div style={{ textAlign: 'center', color: '#6B7280', padding: '40px', fontWeight: 'bold' }}>No upcoming appointments!</div>
          )}
        </div>
      </motion.div>
      
    </div>
  );
};

export default Appointments;
