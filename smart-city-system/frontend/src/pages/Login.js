import React, { useState } from 'react';
import api from '../services/api';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/login', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      window.location.href = '/';
    } catch (err) {
      alert('Login Failed. Please use admin / admin123');
    }
  };

  return (
    <div className="login-container">
      <div className="glass-panel login-box">
        <h2 style={{ marginBottom: '2rem' }}>Smart City Auth</h2>
        <form onSubmit={handleLogin}>
          <input 
            type="text" 
            placeholder="Username (admin)" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
          />
          <input 
            type="password" 
            placeholder="Password (admin123)" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          />
          <button type="submit">Access System</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
