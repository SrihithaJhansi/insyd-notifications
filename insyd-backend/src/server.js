

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/insyd_notifications_poc';

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => res.json({ ok: true, ts: new Date().toISOString() }));

// Routes (per MASTER_SPEC filenames)
const eventsRouter = require('./routes/events.route');
const notificationsRouter = require('./routes/notifications.route');

app.use('/events', eventsRouter);
app.use('/notifications', notificationsRouter);

// Connect to MongoDB and start server
async function start() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    // Start processor (in-memory queue worker)
    // processor.js exports startProcessor() which polls the queue
    try {
      const processor = require('./workers/processor');
      if (processor && typeof processor.startProcessor === 'function') {
        processor.startProcessor();
        console.log('🔁 Processor worker started');
      } else {
        console.warn('⚠️ Processor module found but startProcessor() not exported');
      }
    } catch (err) {
      console.error('Processor worker failed to start (module error):', err);
    }

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
}

start();
