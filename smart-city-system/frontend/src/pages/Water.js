import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Water = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get('/water').then(res => setData(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h1>Water Supply Network</h1>
      <div className="glass-panel" style={{ padding: '1rem' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Zone</th>
              <th>Status</th>
              <th>Purity (%)</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.map(row => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.zone}</td>
                <td>{row.supply_status}</td>
                <td>{row.purity_level}</td>
                <td>{new Date(row.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Water;
