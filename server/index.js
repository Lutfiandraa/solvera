import express from 'express';
import cors from 'cors';
import { createServer } from 'http';

const app = express();
const DEFAULT_PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Jobs API endpoint - fetch from dummyjson.com
app.get('/api/jobs', async (req, res) => {
  try {
    const { search, limit = 10, skip = 0 } = req.query;

    // Build query parameters for dummyjson API
    const queryParams = new URLSearchParams({
      limit: limit.toString(),
      skip: skip.toString(),
    });

    // dummyjson.com uses 'q' parameter for search
    if (search && search.trim()) {
      queryParams.append('q', search.trim());
    }

    // Fetch from dummyjson.com
    const response = await fetch(
      `https://dummyjson.com/jobs?${queryParams.toString()}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Return data to frontend
    res.json(data);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({
      error: 'Failed to fetch jobs',
      message: error.message,
    });
  }
});

// Function to check if port is available
function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on('error', () => resolve(false));
  });
}

// Function to find available port (shuffle)
async function findAvailablePort(startPort, maxAttempts = 10) {
  for (let i = 0; i < maxAttempts; i++) {
    const port = startPort + i;
    const available = await isPortAvailable(port);
    if (available) {
      return port;
    }
  }
  return null;
}

// Start server with port shuffle
async function startServer() {
  let port = DEFAULT_PORT;
  
  // Check if default port is available
  const defaultPortAvailable = await isPortAvailable(port);
  
  if (!defaultPortAvailable) {
    console.log(`⚠️  Port ${port} is already in use, searching for available port...`);
    const availablePort = await findAvailablePort(port);
    
    if (!availablePort) {
      console.error(`\n❌ Could not find available port starting from ${port}`);
      console.error(`💡 Please free up some ports or kill node processes:\n   Get-Process node | Stop-Process -Force\n`);
      process.exit(1);
    }
    
    port = availablePort;
    console.log(`✅ Found available port: ${port}`);
  }

  const server = app.listen(port, () => {
    console.log(`✅ Server running on http://localhost:${port}`);
    if (port !== DEFAULT_PORT) {
      console.log(`💡 Note: Using port ${port} instead of ${DEFAULT_PORT}`);
    }
  }).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n❌ Port ${port} became unavailable during startup!`);
      console.error(`💡 Please check for other processes using this port.\n`);
    } else {
      console.error('❌ Server error:', err);
    }
    process.exit(1);
  });

  return server;
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
