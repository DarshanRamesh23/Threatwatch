const axios = require('axios');
const cron = require('node-cron');
const threatModel = require('../models/threatModel');

const GITHUB_API_URL = 'https://api.github.com/advisories?per_page=10&sort=published&direction=desc';

async function fetchGithubAdvisories() {
  try {
    console.log('[GitHub Job] Fetching latest security advisories...');
    const response = await axios.get(GITHUB_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
    });

    const advisories = response.data;
    let newCount = 0;

    for (const advisory of advisories) {
      const source = 'GitHub Security Advisories';
      const title = advisory.summary || advisory.ghsa_id;

      const exists = await threatModel.threatExists(source, title);
      if (exists) continue;

      await threatModel.createThreat({
        source,
        threat_type: advisory.type || 'vulnerability',
        title,
        description: advisory.description || 'No description provided.',
        severity: advisory.severity || 'medium',
        source_url: advisory.html_url,
        detected_at: advisory.published_at,
      });

      newCount++;
    }

    console.log(`[GitHub Job] Done. ${newCount} new advisories added.`);
  } catch (err) {
    console.error('[GitHub Job] Error fetching advisories:', err.message);
  }
}

function startGithubAdvisoryJob() {
  // Run every 30 minutes
  cron.schedule('*/30 * * * *', fetchGithubAdvisories);
  console.log('[GitHub Job] Scheduled to run every 30 minutes.');

  // Also run once immediately on server start
  fetchGithubAdvisories();
}

module.exports = { startGithubAdvisoryJob };