# SwiftParcel — Courier Booking & Tracking System

ITUE301: Advanced Web Development Frameworks — Open-Book Practical Examination (Set A)  
Student: `24DCE028` | Batch: `A`

## Tech Stack
- **Frontend**: React (Vite), React Router
- **Backend**: Node.js, Express.js, JWT (`jsonwebtoken`), `bcrypt`, `node-cache`, Node.js `EventEmitter`
- **Database**: MongoDB with Mongoose

## Setup & Run Instructions
*(To be updated as backend and frontend tasks are completed)*

## Task 2: Lazy Loading Bundle Size Comparison
| Build | Main JS Bundle | Gzip Size | Separate `AgentPanel` Chunk |
|---|---|---|---|
| Before lazy loading (Task 1) | `264.94 kB` | `84.05 kB` | None (bundled in main) |
| After lazy loading (Task 2) | `270.41 kB` | `85.68 kB` | `AgentPanel-CdRJH57E.js` (`0.30 kB`) |

