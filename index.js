/**
 * Sample application to demonstrate CI/CD checks
 * 
 * This is a minimal Express.js app to show how the security
 * and quality tools work with real code.
 */

const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// Welcome endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the CI/CD Template Demo',
    documentation: 'See README.md for setup instructions',
    endpoints: {
      health: '/health',
      info: '/api/info'
    }
  });
});

// Example API endpoint
app.get('/api/info', (req, res) => {
  res.json({
    name: 'CI/CD Template',
    version: '1.0.0',
    features: [
      'SonarCloud code quality analysis',
      'Snyk dependency scanning',
      'Semgrep security patterns',
      'Dependabot automated updates'
    ]
  });
});

// Start server (only if not in test mode)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop');
  });
}

// Export for testing
module.exports = app;
