const db = require('../config/db');

exports.getAllWasteData = async (req, res) => {
  try {
    res.json([
      { id: 1, region: 'Sector A', fill_level_percentage: 85, last_collected: '2026-04-14T10:00:00Z' },
      { id: 2, region: 'Sector B', fill_level_percentage: 40, last_collected: '2026-04-15T07:00:00Z' }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addWasteData = async (req, res) => {
  try {
    res.status(201).json({ message: 'Waste data added', data: req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
