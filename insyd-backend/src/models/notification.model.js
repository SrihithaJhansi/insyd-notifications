// insyd-backend/src/models/notification.model.js
// MASTER_SPEC v1.0 - CommonJS, Mongoose model
// Stores notifications delivered to users

const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true }, // recipient
  type: { type: String, required: true },                // like, comment, follow, new_post
  fromUserId: { type: String, required: true },          // actor
  entityId: { type: String },                            // related entity
  text: { type: String, required: true },                // human readable
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now, index: true },
});

// Compound index to fetch recent notifications for a user fast
NotificationSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', NotificationSchema);
