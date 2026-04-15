const db = require('../config/db');

exports.getAllTrafficData = async (req, res) => {
  try {
    // const result = await db.query('SELECT * FROM traffic');
    // res.json(result.rows);
    res.json([
      { id: 1, location: 'Main Street', traffic_level: 'High', accidents: 2, timestamp: '2026-04-15T08:00:00Z' },
      { id: 2, location: 'Broadway', traffic_level: 'Medium', accidents: 0, timestamp: '2026-04-15T08:05:00Z' }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addTrafficData = async (req, res) => {
  const { location, traffic_level, accidents } = req.body;
  try {
    // await db.query('INSERT INTO traffic (location, traffic_level, accidents) ...')
    res.status(201).json({ message: 'Traffic data added successfully', data: req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
