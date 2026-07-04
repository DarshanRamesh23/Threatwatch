const threatModel = require('../models/threatModel');

async function getThreats(req, res) {
  try {
    const threats = await threatModel.getAllThreats();
    res.json(threats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getThreat(req, res) {
  try {
    const threat = await threatModel.getThreatById(req.params.id);
    if (!threat) return res.status(404).json({ error: 'Threat not found' });
    res.json(threat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function createThreat(req, res) {
  try {
    const { source, threat_type, title, description, severity, source_url, detected_at } = req.body;
    if (!source || !threat_type || !title) {
      return res.status(400).json({ error: 'source, threat_type, and title are required' });
    }
    const threat = await threatModel.createThreat({
      source, threat_type, title, description, severity, source_url, detected_at,
    });
    res.status(201).json(threat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateStatus(req, res) {
  try {
    const { status } = req.body;
    if (!['open', 'reviewed', 'resolved'].includes(status)) {
      return res.status(400).json({ error: 'status must be open, reviewed, or resolved' });
    }
    const threat = await threatModel.updateThreatStatus(req.params.id, status);
    if (!threat) return res.status(404).json({ error: 'Threat not found' });
    res.json(threat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getThreats, getThreat, createThreat, updateStatus };