// insyd-backend/src/routes/notifications.route.js
// MASTER_SPEC v1.0 - CommonJS version

const express = require("express");
const Event = require("../models/event.model"); // use Event collection

const router = express.Router();

/**
 * @route   GET /notifications/:userId
 * @desc    Get notifications for a specific user (based on Event.target)
 */
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    // fetch all events where this user is the target
    const events = await Event.find({ target: userId }).sort({ createdAt: -1 }).limit(50);

    if (!events || events.length === 0) {
      return res.json([]); // return empty array instead of null
    }

    // map events into notification format
    const notifications = events.map((event) => ({
      id: event._id,
      type: event.type,
      fromUserId: event.actor,
      entityId: event.entityId,
      text: `${event.actor} ${event.type} your item`, // simple text format
      createdAt: event.createdAt,
    }));

    res.json(notifications);
  } catch (err) {
    console.error("Error fetching notifications:", err);
    res.status(500).json({ message: "Failed to fetch notifications" });
  }
});

module.exports = router;
