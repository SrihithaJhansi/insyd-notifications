// insyd-backend/src/models/event.model.js
// MASTER_SPEC v1.0 - CommonJS, Mongoose model
// Stores incoming events (likes, comments, follows, new_post...)

const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  type: { type: String, required: true },      // like, comment, follow, new_post
  actor: { type: String, required: true },     // userId who performed the action
  target: { type: String, required: true },    // userId who should receive notification (e.g., post owner)
  entityId: { type: String },                  // id of post/comment/etc.
  data: { type: mongoose.Schema.Types.Mixed }, // optional extra data
  createdAt: { type: Date, default: Date.now },
});

// index to query recent events if needed
EventSchema.index({ target: 1, createdAt: -1 });

module.exports = mongoose.model('Event', EventSchema);
