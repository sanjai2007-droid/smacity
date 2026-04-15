import React, { useEffect, useState } from 'react';
import DashboardCard from '../components/DashboardCard';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import api from '../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const [energy, setEnergy] = useState([]);
  
  useEffect(() => {
    api.get('/electricity').then(res => setEnergy(res.data)).catch(console.error);
  }, []);

  const chartData = {
    labels: energy.map(e => e.grid),
    datasets: [
      {
        label: 'Consumption (MW)',
        data: energy.map(e => e.consumption_mw),
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
      }
    ]
  };

  return (
    <div>
      <h1>City Overview Dashboard</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <DashboardCard title="Active Incidents" value="4" unit="Alerts" icon="🚗" />
        <DashboardCard title="Water Purity" value="95" unit="%" icon="💧" />
        <DashboardCard title="Grid Load" value="1050" unit="MW" icon="⚡" />
        <DashboardCard title="Recycling Rate" value="62" unit="%" icon="♻️" />
      </div>

      <div className="glass-panel" style={{ padding: '2rem', maxWidth: '800px' }}>
        <h3>Energy Consumption by Grid</h3>
        <Bar data={chartData} options={{ maintainAspectRatio: false }} height={300} />
      </div>
    </div>
  );
};

export default Dashboard;
