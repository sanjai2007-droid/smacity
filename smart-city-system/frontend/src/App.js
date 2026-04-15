import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Traffic from './pages/Traffic';
import Water from './pages/Water';
import Electricity from './pages/Electricity';
import Waste from './pages/Waste';
import Login from './pages/Login';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

function App() {
  const token = localStorage.getItem('token');
  const isAuthenticated = !!token;

  return (
    <Router>
      <div className="app-container">
        {isAuthenticated && <Sidebar />}
        <div className="main-content">
          {isAuthenticated && <Navbar />}
          <div className="page-content">
            <Routes>
              <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
              
              <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
              <Route path="/traffic" element={isAuthenticated ? <Traffic /> : <Navigate to="/login" />} />
              <Route path="/water" element={isAuthenticated ? <Water /> : <Navigate to="/login" />} />
              <Route path="/electricity" element={isAuthenticated ? <Electricity /> : <Navigate to="/login" />} />
              <Route path="/waste" element={isAuthenticated ? <Waste /> : <Navigate to="/login" />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
