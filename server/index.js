require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const basicAuth = require('express-basic-auth');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Allow YouTube iframes & scripts (needed for music player)
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy',
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' https://www.youtube.com https://www.googleapis.com https://s.ytimg.com; " +
    "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com; " +
    "media-src 'self' blob:; " +
    "img-src 'self' data: https://i.ytimg.com https://img.youtube.com; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "font-src 'self' https://fonts.gstatic.com; " +
    "connect-src 'self' https://www.youtube.com https://www.googleapis.com;"
  );
  next();
});

app.use(express.static(path.join(__dirname, '../public')));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/proposal';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.log('⚠️  MongoDB not connected (responses will not be saved):', err.message));

// Response Schema
const responseSchema = new mongoose.Schema({
  name: { type: String, default: 'Anonymous' },
  answer: { type: String, enum: ['Yes', 'Need Some Time'], required: true },
  timestamp: { type: Date, default: Date.now },
  message: { type: String, default: '' }
});

const Response = mongoose.model('Response', responseSchema);

// API Routes

// Save a response
app.post('/api/response', async (req, res) => {
  try {
    const { name, answer, message } = req.body;

    if (!answer || !['Yes', 'Need Some Time'].includes(answer)) {
      return res.status(400).json({ success: false, error: 'Invalid answer' });
    }

    const newResponse = new Response({ name, answer, message });
    await newResponse.save();

    res.json({ success: true, message: 'Response saved successfully ❤️' });
  } catch (err) {
    console.error('Error saving response:', err);
    // Still return success so UX is not broken if DB is down
    res.json({ success: true, message: 'Response noted (offline mode)' });
  }
});

// Admin page — password protected
app.get('/admin', basicAuth({
  users: { admin: process.env.ADMIN_PASSWORD || 'mySecret123' },
  challenge: true,
  realm: 'Proposal Admin'
}), (req, res) => {
  res.sendFile(path.join(__dirname, '../public/admin.html'));
});

// Admin API to get responses
app.get('/api/responses', basicAuth({
  users: { admin: process.env.ADMIN_PASSWORD || 'mySecret123' },
  challenge: true,
  realm: 'Proposal Admin'
}), async (req, res) => {
  try {
    const responses = await Response.find().sort({ timestamp: -1 });
    res.json({ success: true, responses });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Could not fetch responses' });
  }
});

// Fallback to index
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`💌 Proposal website running at http://localhost:${PORT}`);
  console.log(`🔐 Admin panel at http://localhost:${PORT}/admin`);
});
