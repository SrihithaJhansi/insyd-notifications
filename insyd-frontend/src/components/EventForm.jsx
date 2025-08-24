import React, { useState } from "react";
import axios from "axios";

export default function EventForm() {
  const [formData, setFormData] = useState({
    type: "",
    actor: "user1",
    target: "user2",
    entityId: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/events", formData);
      alert("Event submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error submitting event");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>Simulate Event</h2>
      <input
        type="text"
        name="type"
        placeholder="Event type (like, comment)"
        value={formData.type}
        onChange={handleChange}
      />
      <input
        type="text"
        name="actor"
        placeholder="Actor userId"
        value={formData.actor}
        onChange={handleChange}
      />
      <input
        type="text"
        name="target"
        placeholder="Target userId"
        value={formData.target}
        onChange={handleChange}
      />
      <input
        type="text"
        name="entityId"
        placeholder="Entity ID"
        value={formData.entityId}
        onChange={handleChange}
      />
      <button type="submit">Send Event</button>
    </form>
  );
}
