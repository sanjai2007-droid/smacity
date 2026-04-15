import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Electricity = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get('/electricity').then(res => setData(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h1>Power Grid Status</h1>
      <div className="glass-panel" style={{ padding: '1rem' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Grid ID</th>
              <th>Area</th>
              <th>Status</th>
              <th>Consumption (MW)</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {data.map(row => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.grid}</td>
                <td>{row.status}</td>
                <td>{row.consumption_mw}</td>
                <td>{new Date(row.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Electricity;
