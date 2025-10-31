const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/surveys', require('./routes/surveys'));
app.use('/api/responses', require('./routes/responses'));

// Health check
app.get('/health', (req, res) => res.json({ ok: true }));

// Serve client build in production (or when build exists)
const clientBuildPath = path.join(__dirname, '..', 'client', 'build');
const clientIndex = path.join(clientBuildPath, 'index.html');
try {
  const fs = require('fs');
  if (fs.existsSync(clientIndex)) {
    app.use(express.static(clientBuildPath));
    app.get('*', (req, res) => res.sendFile(clientIndex));
    console.log('Serving client from', clientBuildPath);
  }
} catch (err) {
  // ignore
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
