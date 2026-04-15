import React from 'react';

const DashboardCard = ({ title, value, unit, icon }) => {
  return (
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <div style={{ fontSize: '2rem' }}>{icon}</div>
      <h3 style={{ margin: 0, color: 'var(--text-muted)', fontSize: '1rem' }}>{title}</h3>
      <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>
        {value} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>{unit}</span>
      </div>
    </div>
  );
};

export default DashboardCard;
