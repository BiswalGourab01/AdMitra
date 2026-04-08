import React from 'react';
import { Users, PhoneCall, Flame, History, BellRing, Target, TrendingUp } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

const conversionData = [
  { name: 'Mon', qualified: 40, converted: 24, total: 64 },
  { name: 'Tue', qualified: 30, converted: 13, total: 43 },
  { name: 'Wed', qualified: 20, converted: 98, total: 118 },
  { name: 'Thu', qualified: 27, converted: 39, total: 66 },
  { name: 'Fri', qualified: 18, converted: 48, total: 66 },
  { name: 'Sat', qualified: 23, converted: 38, total: 61 },
  { name: 'Sun', qualified: 34, converted: 43, total: 77 },
];

const courseData = [
  { course: 'B.Tech AI', inquiries: 420 },
  { course: 'MBA Fin', inquiries: 280 },
  { course: 'Design', inquiries: 150 },
  { course: 'Data Sci', inquiries: 310 },
  { course: 'BCA', inquiries: 195 },
];

const activities = [
  { time: 'Just now', user: 'Aryan S.', action: 'Scheduled an interview', type: 'success' },
  { time: '10 mins ago', user: 'Priya K.', action: 'Requested scholarship info', type: 'warning' },
  { time: '1 hour ago', user: 'Vikram M.', action: 'AI Agent completed call (10m 12s)', type: 'info' },
  { time: '2 hours ago', user: 'Sneha R.', action: 'Lead marked as HOT', type: 'primary' },
];

const Dashboard = () => {
  const [stats, setStats] = React.useState({
    totalCalls: 4208,
    hotLeads: 854,
    warmLeads: 0,
    coldLeads: 0,
    totalStudents: 12842
  });

  React.useEffect(() => {
    fetch(`http://${window.location.hostname}:5000/api/dashboard/stats`)
      .then(res => res.json())
      .then(data => {
        if (data && data.totalStudents !== undefined) {
          setStats({
             totalStudents: data.totalStudents || 0,
             totalCalls: data.totalCalls || 0,
             hotLeads: data.hotLeads || 0,
             warmLeads: data.warmLeads || 0,
             coldLeads: data.coldLeads || 0
          });
        }
      })
      .catch(console.error);
  }, []);

  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div style={{ paddingBottom: '40px' }}>
      <motion.div variants={containerVars} initial="hidden" animate="show" className="dashboard-grid">
        <motion.div variants={itemVars} className="card-3d kpi-card">
          <Users className="kpi-icon" style={{ color: 'var(--primary-color)' }} />
          <h3 className="kpi-title">Total Leads</h3>
          <div className="kpi-value">{stats.totalStudents}</div>
          <div style={{ color: 'var(--success)', fontWeight: 'bold', fontSize: '0.9rem', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={16} /> +12.5% this week
          </div>
        </motion.div>
        <motion.div variants={itemVars} className="card-3d kpi-card">
          <PhoneCall className="kpi-icon" style={{ color: 'var(--secondary-color)' }} />
          <h3 className="kpi-title">Ringg AI Calls</h3>
          <div className="kpi-value" style={{ color: 'var(--secondary-color)' }}>{stats.totalCalls}</div>
          <div style={{ color: 'var(--success)', fontWeight: 'bold', fontSize: '0.9rem', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={16} /> Webhook synced
          </div>
        </motion.div>
        <motion.div variants={itemVars} className="card-3d kpi-card">
          <Flame className="kpi-icon" style={{ color: 'var(--accent-color)' }} />
          <h3 className="kpi-title">Hot Conversions</h3>
          <div className="kpi-value" style={{ color: '#D4AE00', textShadow: '2px 2px 0 var(--text-light)' }}>{stats.hotLeads}</div>
          <div style={{ color: 'var(--text-secondary)', fontWeight: 'bold', fontSize: '0.9rem', marginTop: '8px' }}>
            Ready for enrollment
          </div>
        </motion.div>
        <motion.div variants={itemVars} className="card-3d kpi-card">
          <Target className="kpi-icon" style={{ color: '#9CA3AF' }} />
          <h3 className="kpi-title">Avg. Call Score</h3>
          <div className="kpi-value" style={{ color: '#2B3674', textShadow: '2px 2px 0 #E4EBF1' }}>9.2<span style={{fontSize: '1rem'}}>/10</span></div>
          <div style={{ color: 'var(--success)', fontWeight: 'bold', fontSize: '0.9rem', marginTop: '8px' }}>
            Exceptional AI behavior
          </div>
        </motion.div>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginBottom: '30px' }}>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="card-3d" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>Weekly Conversion Trend</h2>
          <div style={{ flex: 1 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4EBF1" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontWeight: 'bold', fill: '#6B7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontWeight: 'bold', fill: '#6B7280'}} />
                <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{ borderRadius: '16px', border: '2px solid #E4EBF1', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', fontWeight: 'bold' }} />
                <Area type="monotone" dataKey="qualified" stackId="1" stroke="var(--accent-color)" strokeWidth={4} fill="var(--accent-color)" fillOpacity={0.8} />
                <Area type="monotone" dataKey="converted" stackId="2" stroke="var(--secondary-color)" strokeWidth={4} fill="var(--secondary-color)" fillOpacity={0.8} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="card-3d" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>Live Activities</h2>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto', paddingRight: '10px' }}>
            {activities.map((act, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + (i * 0.1) }}
                style={{ background: '#F8FAFC', padding: '16px', borderRadius: '16px', borderLeft: `6px solid var(--${act.type === 'info' ? 'secondary-color' : act.type === 'success' ? 'success' : act.type === 'primary' ? 'primary-color' : 'accent-color'})` }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontWeight: '800', color: 'var(--text-dark)' }}>{act.user}</span>
                  <span style={{ fontSize: '0.8rem', color: '#6B7280', fontWeight: 'bold' }}>{act.time}</span>
                </div>
                <div style={{ color: '#4B5563', fontSize: '0.9rem', fontWeight: '600' }}>{act.action}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="card-3d" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
        <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>Course Inquiry Distribution</h2>
        <div style={{ flex: 1 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={courseData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4EBF1" />
              <XAxis dataKey="course" axisLine={false} tickLine={false} tick={{fontWeight: 'bold', fill: '#6B7280'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fontWeight: 'bold', fill: '#6B7280'}} />
              <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{ borderRadius: '16px', border: '2px solid #E4EBF1', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', fontWeight: 'bold' }} />
              <Bar dataKey="inquiries" fill="var(--primary-color)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
