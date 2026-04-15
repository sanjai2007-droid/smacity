import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Waste = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get('/waste').then(res => setData(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h1>Waste Management</h1>
      <div className="glass-panel" style={{ padding: '1rem' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Region</th>
              <th>Fill Level</th>
              <th>Last Collected</th>
            </tr>
          </thead>
          <tbody>
            {data.map(row => (
              <tr key={row.id}>
                <td>{row.region}</td>
                <td>
                  <div style={{ background: '#333', borderRadius: '4px', overflow: 'hidden', width: '100px' }}>
                    <div style={{ height: '8px', width: `${row.fill_level_percentage}%`, background: row.fill_level_percentage > 80 ? 'var(--accent-secondary)' : 'var(--accent-success)' }}></div>
                  </div>
                  {row.fill_level_percentage}%
                </td>
                <td>{new Date(row.last_collected).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Waste;
