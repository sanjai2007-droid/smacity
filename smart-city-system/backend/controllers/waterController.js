const db = require('../config/db');

exports.getAllWaterData = async (req, res) => {
  try {
    res.json([
      { id: 1, zone: 'North Zone', supply_status: 'Active', purity_level: 95, timestamp: '2026-04-15T08:00:00Z' },
      { id: 2, zone: 'South Zone', supply_status: 'Maintenance', purity_level: 80, timestamp: '2026-04-15T08:05:00Z' }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addWaterData = async (req, res) => {
  try {
    res.status(201).json({ message: 'Water data added', data: req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
