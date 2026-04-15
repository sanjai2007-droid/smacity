const db = require('../config/db');

exports.getAllElectricityData = async (req, res) => {
  try {
    res.json([
      { id: 1, grid: 'Downtown', status: 'Optimal', consumption_mw: 450, timestamp: '2026-04-15T08:00:00Z' },
      { id: 2, grid: 'Suburbs', status: 'Overload', consumption_mw: 600, timestamp: '2026-04-15T08:05:00Z' }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addElectricityData = async (req, res) => {
  try {
    res.status(201).json({ message: 'Electricity data added', data: req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
