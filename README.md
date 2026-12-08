# SwiftParcel — Courier Booking & Tracking System

ITUE301: Advanced Web Development Frameworks — Open-Book Practical Examination (Set A)  
Student: `24DCE028` | Batch: `A`

## Tech Stack
- **Frontend**: React (Vite), React Router
- **Backend**: Node.js, Express.js, JWT (`jsonwebtoken`), `bcrypt`, `node-cache`, Node.js `EventEmitter`
- **Database**: MongoDB with Mongoose

## Setup & Run Instructions

### Prerequisites
- Node.js (v18+) and npm
- MongoDB running locally on `mongodb://127.0.0.1:27017/swiftparcel` (or MongoDB Atlas URI in `backend/.env`)

### Backend
```bash
cd backend
npm install
# Create .env using root .env.example (PORT, MONGO_URI, JWT_SECRET)
npm start   # or: node server.js
```

### Frontend
```bash
cd frontend
npm install
# Create .env with VITE_API_URL=http://localhost:5000
npm run dev
```

## Task 3: Richardson Maturity Model
Our API reaches **Level 2 (HTTP Verbs & Status Codes)** of the Richardson Maturity Model. It models distinct domain resources (`/api/v1/auth`, `/api/v1/hubs`, `/api/v1/parcels`), uses appropriate HTTP methods (`GET`, `POST`, `PATCH`), and returns semantic HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without HATEOAS hypermedia links (Level 3).

## Task 5: Caching & Scaling Analysis

### Cache Response-Time Comparison (`GET /api/v1/hubs`)
| Run | Cache Status | Response Time (ms) |
|---|---|---|
| 1 | `MISS` (MongoDB) | `58.72 ms` |
| 2 | `HIT` (`node-cache`) | `13.76 ms` |
| 3 | `HIT` (`node-cache`) | `13.26 ms` |
| 4 | `HIT` (`node-cache`) | `13.44 ms` |

**Interpretation**: Serving hubs from `node-cache` (`13.49 ms` average HIT) is over **4× faster** than querying MongoDB (`58.72 ms` MISS) because it eliminates database round-trips and serialization overhead.

### Scaling Analysis (3 Instances Behind a Load Balancer)
With 3 backend instances behind a load balancer, `node-cache` breaks **stateless service design** because each instance maintains its own isolated in-memory cache—when an agent invalidates the cache on Instance A (`PATCH /hubs/:id`), Instances B and C continue serving stale hub data until their 60s TTL expires. Similarly, an in-process `EventEmitter` only notifies listeners within the same Node.js process, so if an instance crashes or scales down mid-notification, the event is lost. To keep the API truly stateless, replace `node-cache` with a shared **Redis** cache and replace the in-process `EventEmitter` with an external **message broker/queue** (e.g., RabbitMQ, BullMQ/Redis, or Kafka).

## Task 2: Lazy Loading Bundle Size Comparison
| Build | Main JS Bundle | Gzip Size | Separate `AgentPanel` Chunk |
|---|---|---|---|
| Before lazy loading (Task 1) | `264.94 kB` | `84.05 kB` | None (bundled in main) |
| After lazy loading (Task 2) | `270.41 kB` | `85.68 kB` | `AgentPanel-CdRJH57E.js` (`0.30 kB`) |

