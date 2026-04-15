import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>Smart City</h2>
      <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
        Dashboard
      </NavLink>
      <NavLink to="/traffic" className={({ isActive }) => (isActive ? 'active' : '')}>
       🚗 Traffic
      </NavLink>
      <NavLink to="/water" className={({ isActive }) => (isActive ? 'active' : '')}>
       💧 Water Supply
      </NavLink>
      <NavLink to="/electricity" className={({ isActive }) => (isActive ? 'active' : '')}>
       ⚡ Electricity
      </NavLink>
      <NavLink to="/waste" className={({ isActive }) => (isActive ? 'active' : '')}>
       ♻️ Waste
      </NavLink>
    </div>
  );
};

export default Sidebar;
