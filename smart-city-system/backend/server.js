const express = require('express');
const cors = require('cors');
require('dotenv').config();

const trafficRoutes = require('./routes/trafficRoutes');
const waterRoutes = require('./routes/waterRoutes');
const electricityRoutes = require('./routes/electricityRoutes');
const wasteRoutes = require('./routes/wasteRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/traffic', trafficRoutes);
app.use('/api/water', waterRoutes);
app.use('/api/electricity', electricityRoutes);
app.use('/api/waste', wasteRoutes);

// Auth dummy endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin123') {
    res.json({ token: 'fake-jwt-token-admin', role: 'admin' });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.get('/', (req, res) => {
  res.send('Smart City Backend is Running!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
