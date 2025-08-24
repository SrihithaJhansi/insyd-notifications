import React from "react";
import EventForm from "./components/EventForm";
import NotificationsList from "./components/NotificationsList";

export default function App() {
  const mockUserId = "user1"; // as per MASTER_SPEC

  return (
    <div style={{ padding: "20px" }}>
      <h1>Insyd Notifications POC</h1>
      <EventForm />
      <NotificationsList userId={mockUserId} />
    </div>
  );
}
