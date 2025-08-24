// insyd-backend/src/workers/processor.js
// MASTER_SPEC v1.0 - In-memory worker processor
// - Polls eventQueue every 500ms
// - Processes events into notifications

const Event = require("../models/event.model");
const Notification = require("../models/notification.model");

// Simple in-memory event queue
const eventQueue = [];

// Helper: push new event into queue (called from /events route)
function enqueueEvent(event) {
  eventQueue.push(event);
}

// Helper: map event.type -> verb + entityType for notification text
function buildNotificationText(event) {
  switch (event.type) {
    case "like":
      return `${event.actor} liked your post`;
    case "comment":
      return `${event.actor} commented on your post`;
    case "follow":
      return `${event.actor} started following you`;
    case "new_post":
      return `${event.actor} published a new post`;
    default:
      return `${event.actor} did something`;
  }
}

// Poll loop
async function processQueue() {
  if (eventQueue.length === 0) return;

  const event = eventQueue.shift(); // remove one event
  try {
    // Save Notification
    const notification = new Notification({
      userId: event.target,
      type: event.type,
      fromUserId: event.actor,
      entityId: event.entityId,
      text: buildNotificationText(event),
    });

    await notification.save();
    console.log(`📩 Notification created for user ${event.target}: ${notification.text}`);
  } catch (err) {
    console.error("❌ Failed to process event:", err);
  }
}

// Start processor loop
function startProcessor() {
  setInterval(processQueue, 500);
  console.log("🔁 Processor polling every 500ms");
}

module.exports = { enqueueEvent, startProcessor };
