import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Traffic = () => {
  const [data, setData] = useState([]);
  const [addForm, setAddForm] = useState({ location: '', traffic_level: 'Low', accidents: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get('/traffic');
      setData(res.data);
    } catch (err) { console.error(err); }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post('/traffic', addForm);
      fetchData();
      setAddForm({ location: '', traffic_level: 'Low', accidents: 0 });
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <h1>Traffic Management</h1>
      
      <form className="add-form" onSubmit={handleAdd}>
        <input placeholder="Location" value={addForm.location} onChange={e => setAddForm({...addForm, location: e.target.value})} required />
        <select value={addForm.traffic_level} onChange={e => setAddForm({...addForm, traffic_level: e.target.value})} style={{padding:'0.8rem', borderRadius:'8px', background:'rgba(255,255,255,0.05)', color:'white'}}>
           <option value="Low" style={{color:'black'}}>Low</option>
           <option value="Medium" style={{color:'black'}}>Medium</option>
           <option value="High" style={{color:'black'}}>High</option>
        </select>
        <input type="number" placeholder="Accidents" value={addForm.accidents} onChange={e => setAddForm({...addForm, accidents: e.target.value})} required />
        <button type="submit">Add Log</button>
      </form>

      <div className="glass-panel" style={{ padding: '1rem' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Location</th>
              <th>Traffic Level</th>
              <th>Accidents</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {data.map(row => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.location}</td>
                <td><span style={{ color: row.traffic_level === 'High' ? 'var(--accent-secondary)' : 'var(--accent-success)' }}>{row.traffic_level}</span></td>
                <td>{row.accidents}</td>
                <td>{new Date(row.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Traffic;
