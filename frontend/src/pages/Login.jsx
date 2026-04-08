import React, { useState } from 'react';
import { Mail, Lock } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Bypassing all backend logic to guarantee it works instantly
    onLogin({ name: 'Admin', email: email || 'admin@admitra.ai' });
  };

  return (
    <div style={{ display: 'flex', width: '100%', height: '100vh', backgroundColor: 'var(--sidebar-bg)' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', padding: '40px' }}>
        <div className="floating" style={{ textAlign: 'center' }}>
          <div className="deco-box" style={{ margin: '0 auto 20px', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: '900' }}>AI</div>
          <h1 style={{ fontSize: '4rem', fontWeight: '900', textShadow: '4px 4px 0 rgba(0,0,0,0.2)' }}>AdMitra</h1>
          <p style={{ fontSize: '1.5rem', fontWeight: '700', marginTop: '10px' }}>Smarter outreach. Faster counselling.</p>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-color)', borderLeft: '4px solid #C94C4C', boxShadow: '-10px 0 20px rgba(0,0,0,0.1)' }}>
        <div className="card-3d" style={{ width: '400px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '24px', textAlign: 'center' }}>Welcome Back! ✨</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ position: 'relative' }}>
              <Mail size={20} style={{ position: 'absolute', left: '16px', top: '16px', color: '#6B7280' }} />
              <input 
                type="email" 
                placeholder="Email address"
                className="input-3d"
                style={{ paddingLeft: '48px' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={20} style={{ position: 'absolute', left: '16px', top: '16px', color: '#6B7280' }} />
              <input 
                type="password" 
                placeholder="Password"
                className="input-3d"
                style={{ paddingLeft: '48px' }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-3d w-full" style={{ marginTop: '10px' }}>
              Login to Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
