const Stat = require("../models/statModel");

// POST /stats → AI sends stats
const createStat = async (req, res) => {
  try {
    const stat = await Stat.create(req.body);
    res.status(201).json(stat);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /stats → frontend fetch stats
const fetchStats = async (req, res) => {
  try {
    const stats = await Stat.find().sort({ timestamp: -1 });
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createStat,
  fetchStats
};