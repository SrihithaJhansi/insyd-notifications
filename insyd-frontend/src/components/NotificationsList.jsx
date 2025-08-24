import React, { useEffect, useState } from "react";
import axios from "axios";

export default function NotificationsList({ userId }) {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        console.log("Fetching notifications for user:", userId);
        const res = await axios.get(`http://localhost:4000/notifications/${userId}`);
        setNotifications(res.data || []);
      } catch (err) {
        console.error("Error fetching notifications:", err);
      }
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 3000);

    return () => clearInterval(interval);
  }, [userId]);

  return (
    <div>
      <h2>Notifications</h2>
      <ul>
        {notifications.length === 0 && <li>No notifications yet</li>}
        {notifications.map((n) => (
          <li key={n.id}>
            {n.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
