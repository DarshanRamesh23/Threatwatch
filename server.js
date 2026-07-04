// server.js

// 1. Load environment variables from .env into process.env
require('dotenv').config();

// 2. Import Express
const express = require('express');

// 3. Create the app instance
const app = express();

// 4. Middleware: lets Express parse incoming JSON request bodies
app.use(express.json());

// 5. A simple test route — visiting /health should confirm the server is alive
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 6. Start the server on the port defined in .env
const PORT = process.env.PORT || 5000;
const { startGithubAdvisoryJob } = require('./src/jobs/githubAdvisoryJob');
startGithubAdvisoryJob();
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const pool = require('./src/config/db');

const threatRoutes = require('./src/routes/threatRoutes');
const authRoutes = require('./src/routes/authRoutes');
app.use('/auth', authRoutes);
app.use('/threats', threatRoutes);

app.get('/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ dbTime: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});