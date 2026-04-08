import React, { useState } from 'react';
import { Phone, Clock, Play, Download, Search, PhoneOutgoing, PhoneIncoming, Activity, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Calls = () => {
  const [callLogs, setCallLogs] = useState([]);
  const [selectedCall, setSelectedCall] = useState(null);

  React.useEffect(() => {
    fetch(`http://${window.location.hostname}:5000/api/calls/history`)
      .then(res => res.json())
      .then(data => {
         if (data && data.length > 0) {
            setCallLogs(data.reverse());
         } else {
            setCallLogs([
              { id: '1004', name: 'Vikram Mehta', phone: '+91 7712399884', duration: '08:45', sentiment: 'Positive', date: 'Oct 24, 2:30 PM', direction: 'outbound' },
              { id: '1003', name: 'Priya Kapoor', phone: '+91 8823411223', duration: '12:10', sentiment: 'Neutral', date: 'Oct 24, 11:15 AM', direction: 'inbound' }
            ]);
         }
      })
      .catch(console.error);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '85vh' }}>
      
      {/* Top Summary Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div className="card-3d" style={{ background: 'var(--primary-color)', color: 'white', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '16px', background: 'rgba(255,255,255,0.2)', borderRadius: '12px' }}>
            <Phone size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '900', margin: 0 }}>{callLogs.length}</h3>
            <p style={{ opacity: 0.8, margin: 0, fontWeight: 'bold' }}>Total AI Calls</p>
          </div>
        </div>
        <div className="card-3d" style={{ background: 'var(--secondary-color)', color: 'white', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '16px', background: 'rgba(255,255,255,0.2)', borderRadius: '12px' }}>
            <Activity size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '900', margin: 0 }}>{callLogs.filter(c => c.sentiment === 'Positive').length}</h3>
            <p style={{ opacity: 0.8, margin: 0, fontWeight: 'bold' }}>Positive Outcome Calls</p>
          </div>
        </div>
        <div className="card-3d" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '16px', background: '#FEF3C7', color: '#D97706', borderRadius: '12px' }}>
            <Clock size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '900', margin: 0, color: 'var(--text-dark)' }}>02m 45s</h3>
            <p style={{ color: '#6B7280', margin: 0, fontWeight: 'bold' }}>Avg. Talk Time</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '30px', flex: 1, overflow: 'hidden' }}>
      
      {/* Logs Table */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card-3d" style={{ flex: selectedCall ? 1.5 : 1, overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ color: 'var(--text-dark)' }}>AI Call Logs</h2>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '16px', top: '12px', color: '#6B7280' }} />
            <input type="text" placeholder="Search phone or name..." className="input-3d" style={{ padding: '10px 16px 10px 40px', width: '220px', fontSize: '0.9rem' }} />
          </div>
        </div>

        <table className="table-3d">
          <thead>
            <tr>
              <th>Lead</th>
              <th>Date & Time</th>
              <th>Duration</th>
              <th>Sentiment</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {callLogs.map((log) => (
              <tr key={log.id} style={{ cursor: 'pointer' }} onClick={() => setSelectedCall(log)}>
                <td style={{ display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 'bold' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: log.direction === 'inbound' ? '#E0F2FE' : '#FEF3C7', color: log.direction === 'inbound' ? '#0369A1' : '#B45309', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {log.direction === 'inbound' ? <PhoneIncoming size={16} /> : <PhoneOutgoing size={16} />}
                  </div>
                  <div>
                    {log.name || 'Lead ' + (log.student_id||'')} <div style={{ color: '#6B7280', fontSize: '0.8rem' }}>{log.phone}</div>
                  </div>
                </td>
                <td style={{ color: '#4B5563', fontWeight: 'bold' }}>{log.created_at ? new Date(log.created_at).toLocaleString() : log.date}</td>
                <td style={{ color: '#4B5563', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={16}/> {log.duration || '00:00'}</td>
                <td>
                  <span className={`badge-3d ${log.sentiment==='Positive'?'badge-cool':log.sentiment==='Negative'?'badge-hot':'badge-3d'}`} style={{ background: log.sentiment==='Neutral'?'#FEF3C7':'', color: log.sentiment==='Neutral'?'#D97706':'', boxShadow: log.sentiment==='Neutral'?'0 4px 0 #FDE68A':'' }}>
                    {log.status === 'in-progress' ? 'Calling...' : (log.sentiment || 'Ongoing')}
                  </span>
                </td>
                <td>
                  <button className="btn-3d" style={{ padding: '6px 12px', fontSize: '0.8rem', backgroundColor: 'var(--text-dark)', boxShadow: '0 4px 0 #111827' }}>Listen</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* Slide-in Transcript Panel */}
      <AnimatePresence>
        {selectedCall && (
          <motion.div 
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }}
            className="card-3d" style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#F8FAFC' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', borderBottom: '2px solid #E4EBF1', paddingBottom: '20px' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '900', color: 'var(--text-dark)' }}>{selectedCall.name}</h3>
                <p style={{ color: '#6B7280', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={14}/> {selectedCall.phone}</p>
              </div>
              <button className="btn-3d" onClick={() => setSelectedCall(null)} style={{ background: 'white', color: 'var(--text-dark)', boxShadow: '0 4px 0 #E4EBF1', padding: '8px 12px' }}>Close</button>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
               <div style={{ flex: 1, background: 'var(--primary-color)', color: 'white', padding: '16px', borderRadius: '16px', boxShadow: '0 4px 0 #C94C4C' }}>
                 <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.8, fontWeight: 'bold', textTransform: 'uppercase' }}>Transaction / Call ID</p>
                 <p style={{ margin: 0, fontWeight: '900', fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{selectedCall.call_id || selectedCall.id}</p>
               </div>
               <div style={{ flex: 1.2, background: '#E4EBF1', padding: '16px', borderRadius: '16px', border: '2px dashed #CBD5E1', display: 'flex', alignItems: 'center', gap: '12px' }}>
                 <div style={{ background: 'white', padding: '10px', borderRadius: '10px' }}><FileText size={20} color="#6B7280"/></div>
                 <div>
                   <p style={{ margin: 0, fontSize: '0.75rem', color: '#6B7280', fontWeight: 'bold', textTransform: 'uppercase' }}>AI Identified Outcome</p>
                   <p style={{ margin: 0, fontWeight: '900', color: 'var(--text-dark)', fontSize: '1rem' }}>{selectedCall.sentiment === 'Positive' ? 'Booked Visit' : (selectedCall.sentiment || 'Needs Follow-up')}</p>
                 </div>
               </div>
            </div>

            {/* Audio Player Mock */}
            <div style={{ background: 'var(--text-dark)', padding: '16px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', boxShadow: '0 6px 0 #111827' }}>
              <button style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--secondary-color)', border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <Play size={20} />
              </button>
              <div style={{ flex: 1, height: '6px', background: '#374151', borderRadius: '10px', position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '30%', background: 'var(--secondary-color)', borderRadius: '10px' }} />
              </div>
              <button style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}><Download size={20}/></button>
            </div>

            <h4 style={{ marginBottom: '12px', color: 'var(--text-dark)', fontWeight: '900' }}>Live Transcript</h4>
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '10px' }}>
              <div style={{ alignSelf: 'flex-start', background: 'white', padding: '12px 16px', borderRadius: '16px 16px 16px 0', border: '2px solid #E4EBF1', fontWeight: '600' }}>
                <strong style={{color: 'var(--secondary-color)'}}>AI:</strong> Hello am I speaking with {selectedCall.name}?
              </div>
              <div style={{ alignSelf: 'flex-end', background: 'var(--accent-color)', padding: '12px 16px', borderRadius: '16px 16px 0 16px', border: '2px solid #D4AE00', fontWeight: '600', color: 'var(--text-dark)' }}>
                <strong>{selectedCall.name}:</strong> Yes who is this?
              </div>
              <div style={{ alignSelf: 'flex-start', background: 'white', padding: '12px 16px', borderRadius: '16px 16px 16px 0', border: '2px solid #E4EBF1', fontWeight: '600' }}>
                <strong style={{color: 'var(--secondary-color)'}}>AI:</strong> I am calling from AdMitra AI counselor regarding your interest in our programs. Do you have a minute?
              </div>
              <div style={{ alignSelf: 'flex-end', background: 'var(--accent-color)', padding: '12px 16px', borderRadius: '16px 16px 0 16px', border: '2px solid #D4AE00', fontWeight: '600', color: 'var(--text-dark)' }}>
                <strong>{selectedCall.name}:</strong> Sure, I wanted to know the fee structure.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
};

export default Calls;
