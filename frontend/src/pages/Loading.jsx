import React from 'react';
import { motion } from 'framer-motion';

const Loading = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px' }}>
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="deco-box"
        style={{ width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '24px' }}
      >
        <span style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--text-dark)', transform: 'rotate(-15deg)' }}>AI</span>
      </motion.div>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-dark)', marginBottom: '8px' }}>Initializing 3D Workspace</h2>
        <p style={{ color: '#6B7280', fontWeight: '600' }}>Please wait a moment...</p>
      </div>
      <div style={{ width: '250px', height: '12px', background: 'white', borderRadius: '10px', boxShadow: 'inset 0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
          style={{ height: '100%', background: 'var(--primary-color)', borderRadius: '10px' }}
        />
      </div>
    </div>
  );
};

export default Loading;
