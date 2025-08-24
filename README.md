# Insyd Notifications POC

## Project Overview
**Insyd Notifications** is a proof-of-concept (POC) notification system designed for **Insyd**, a next-gen social platform for the Architecture industry.  

The system demonstrates **in-app notifications** for user activities such as:
- Likes
- Comments
- Follows
- New posts

This POC is designed for **100 Daily Active Users (DAUs)**, with notes and architecture for scaling up to **1 million DAUs**.

---

## Project Structure

insyd-notifications/
├─ insyd-backend/ # Node.js + Express backend
│ ├─ src/
│ │ ├─ models/
│ │ │ ├─ user.model.js
│ │ │ ├─ event.model.js
│ │ │ └─ notification.model.js
│ │ ├─ routes/
│ │ │ ├─ events.route.js
│ │ │ └─ notifications.route.js
│ │ ├─ workers/
│ │ │ └─ processor.js
│ │ └─ server.js
│ └─ package.json
├─ insyd-frontend/ # React.js frontend
│ ├─ src/
│ │ ├─ components/
│ │ │ ├─ EventForm.jsx
│ │ │ └─ NotificationsList.jsx
│ │ └─ App.jsx
│ └─ package.json
└─ README.md

yaml
Copy
Edit

---

## Features

- Event posting (`POST /events`)
- Real-time notifications (via polling every 3 seconds)
- Notifications storage in MongoDB
- Notification format: `{fromUserId} {verb} your {entityType (post/comment)}`

**What’s omitted in this POC:**
- Authentication
- Email or push notifications
- Caching
- Advanced rate-limiting
- Responsive UI

---

## Technology Stack

**Backend:**
- Node.js (LTS)
- Express
- MongoDB with Mongoose
- Optional: Socket.io for real-time updates
- In-memory queue for event processing

**Frontend:**
- React.js (create-react-app)
- Axios for API calls

---



**Flow of Execution:**
1. User performs an action (like, comment, follow) via **EventForm**.
2. Event is sent to backend `POST /events` and pushed to an **in-memory queue**.
3. **Worker** polls the queue every 500ms and generates notifications.
4. Notifications are stored in MongoDB.
5. Frontend polls `GET /notifications/:userId` every 3s to display notifications.

---

## Installation

### Backend
```bash
cd insyd-backend
npm install
Frontend
bash
Copy
Edit
cd insyd-frontend
npm install
Running Locally
Start Backend
bash
Copy
Edit
cd insyd-backend
node src/server.js
Backend runs on: http://localhost:4000

Start Frontend
bash
Copy
Edit
cd insyd-frontend
npm start
Frontend runs on: http://localhost:3000 (proxy to backend)

Deployment
Recommended approach for POC:

Frontend: Vercel

Backend: Render / Railway

Environment Variables:

Backend .env:

ini
Copy
Edit
PORT=4000
MONGO_URI=<your-mongodb-uri>
Frontend .env:

ini
Copy
Edit
REACT_APP_API_URL=<deployed-backend-url>
Usage
Open frontend URL.

Use EventForm to simulate events (type, actor, target, entityId).

View notifications updating every 3 seconds in NotificationsList.

Scaling Considerations
For 100 DAUs, a single server with MongoDB is sufficient.

For 1M DAUs:

Use message queues (Kafka or Redis + Bull)

Shard MongoDB for performance

Implement caching & rate-limiting

Use WebSockets for real-time notifications

