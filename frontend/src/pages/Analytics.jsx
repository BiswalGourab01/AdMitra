import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';

const callVolumeData = [
  { name: 'Mon', calls: 120 }, { name: 'Tue', calls: 250 },
  { name: 'Wed', calls: 300 }, { name: 'Thu', calls: 280 },
  { name: 'Fri', calls: 450 }, { name: 'Sat', calls: 100 },
];

const sentimentData = [
  { name: 'Positive', value: 65, color: '#05CD99' },
  { name: 'Neutral', value: 25, color: '#FFCE20' },
  { name: 'Negative', value: 10, color: '#EE5D50' },
];

const Analytics = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Top Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
        <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} transition={{delay: 0.1}} className="card-3d" style={{ background: 'var(--primary-color)', color: 'white', borderColor: '#C94C4C' }}>
          <h3 style={{ fontSize: '1.2rem', textShadow: '2px 2px 0 rgba(0,0,0,0.2)' }}>Engagement Rate</h3>
          <p style={{ fontSize: '3rem', fontWeight: '900', textShadow: '4px 4px 0 rgba(0,0,0,0.2)' }}>78.4%</p>
        </motion.div>
        
        <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} transition={{delay: 0.2}} className="card-3d" style={{ background: 'var(--secondary-color)', color: 'white', borderColor: '#3BA59D' }}>
          <h3 style={{ fontSize: '1.2rem', textShadow: '2px 2px 0 rgba(0,0,0,0.2)' }}>Minutes Saved</h3>
          <p style={{ fontSize: '3rem', fontWeight: '900', textShadow: '4px 4px 0 rgba(0,0,0,0.2)' }}>450h</p>
        </motion.div>
        
        <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} transition={{delay: 0.3}} className="card-3d" style={{ background: 'var(--accent-color)', color: 'var(--text-dark)', borderColor: '#D4AE00' }}>
          <h3 style={{ fontSize: '1.2rem'}}>Average Call Cost</h3>
          <p style={{ fontSize: '3rem', fontWeight: '900', textShadow: '4px 4px 0 white' }}>$0.04</p>
        </motion.div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.4}} className="card-3d" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ marginBottom: '20px', color: 'var(--text-dark)' }}>AI Call Volume</h2>
          <div style={{ flex: 1 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={callVolumeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4EBF1" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontWeight: 'bold', fill: '#6B7280'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontWeight: 'bold', fill: '#6B7280'}} />
                <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{ borderRadius: '16px', border: '2px solid #E4EBF1', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', fontWeight: 'bold' }} />
                <Line type="monotone" dataKey="calls" stroke="var(--primary-color)" strokeWidth={6} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay: 0.5}} className="card-3d" style={{ height: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{ marginBottom: '10px', color: 'var(--text-dark)', width: '100%' }}>Sentiment Analysis</h2>
          <div style={{ flex: 1, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={sentimentData} innerRadius={70} outerRadius={110} paddingAngle={5} dataKey="value" stroke="none">
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '16px', border: '2px solid #E4EBF1', fontWeight: 'bold' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', gap: '16px', width: '100%', justifyContent: 'center' }}>
            {sentimentData.map(s => (
              <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold', fontSize: '0.9rem' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '4px', background: s.color }} />
                {s.name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;
