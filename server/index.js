require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();

// middleware
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// health check
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    service: 'annotatr-api',
    time: new Date().toISOString(),
  });
});

// default root
app.get('/', (req, res) => {
  res.send('Annotatr API is running');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});