const pool = require('../config/db');

// Insert a new threat
async function createThreat(threat) {
  const { source, threat_type, title, description, severity, source_url, detected_at } = threat;
  const result = await pool.query(
    `INSERT INTO threats (source, threat_type, title, description, severity, source_url, detected_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [source, threat_type, title, description, severity || 'medium', source_url, detected_at || new Date()]
  );
  return result.rows[0];
}

// Get all threats (optionally filter by status/severity later)
async function getAllThreats() {
  const result = await pool.query('SELECT * FROM threats ORDER BY detected_at DESC');
  return result.rows;
}

// Get single threat by id
async function getThreatById(id) {
  const result = await pool.query('SELECT * FROM threats WHERE id = $1', [id]);
  return result.rows[0];
}

// Check if a threat already exists (dedupe by source + title)
async function threatExists(source, title) {
  const result = await pool.query(
    'SELECT id FROM threats WHERE source = $1 AND title = $2',
    [source, title]
  );
  return result.rows.length > 0;
}

// Update status (open/reviewed/resolved)
async function updateThreatStatus(id, status) {
  const result = await pool.query(
    `UPDATE threats SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *`,
    [status, id]
  );
  return result.rows[0];
}

module.exports = {
  createThreat,
  getAllThreats,
  getThreatById,
  threatExists,
  updateThreatStatus,
};