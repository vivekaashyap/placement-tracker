# Placement Tracker

A MERN application for managing college placement opportunities and student applications. Students can browse openings and track applications. Administrators can manage companies and update application statuses.

## Features

- Student registration and login with JWT authentication
- Company listings, applications, status tracking, and withdrawal
- Admin-only company management and application status updates
- Duplicate application prevention and application deadline checks
- Authentication rate limiting and password hashing with bcryptjs
- Local Ollama-backed resume skill matching and interview question generation through protected API endpoints

The resume matcher has a React component in frontend/src/ResumeMatcher.jsx. It is not currently linked from the dashboard. The interview coach is available as an API endpoint.

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Local AI | Ollama, qwen3:1.7b |

## Local setup

Requirements include Node.js compatible with the installed Vite version, npm, and a MongoDB database. Ollama is required for the AI endpoints.

1. From the repository root, install backend dependencies.

~~~sh
cd backend
npm ci
~~~

2. Create backend/.env with your own values. Keep this file private.

~~~env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
~~~

3. Start the API from backend/.

~~~sh
node server.js
~~~

4. In a second terminal, start the frontend from the repository root.

~~~sh
cd frontend
npm ci
npm run dev
~~~

Open the Vite URL shown in the terminal. The current frontend expects the API at http://localhost:5000 and the API allows the frontend origin http://localhost:5173.

## Optional local AI setup

Install Ollama, start its local service, and pull the model.

~~~sh
ollama pull qwen3:1.7b
~~~

The backend calls http://localhost:11434/api/chat. AI requests may take several minutes on slower hardware. Use skill-related text and obtain consent for resume matching. The code checks for basic email and phone patterns, but this does not guarantee removal of all personal data.

## API overview

| Method | Endpoint | Access |
| --- | --- | --- |
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/companies | Authenticated |
| POST | /api/companies | Admin |
| PUT / DELETE | /api/companies/:id | Admin |
| POST | /api/applications | Student |
| GET | /api/applications/my | Authenticated |
| GET | /api/applications | Admin |
| PATCH | /api/applications/:id/status | Admin |
| DELETE | /api/applications/:id | Application owner |
| POST | /api/resume/match | Student |
| POST | /api/interview-coach/questions | Student |

Protected routes expect a bearer token in the Authorization header. Resume matching expects resumeText, jobDescription, and consent: true. Interview question generation expects jobRole and a skillGaps array.

## Project structure

~~~text
backend/
  models/       MongoDB schemas
  routes/       REST endpoints
  middleware/   Authentication and authorization
  services/     Skill extraction, matching, and question generation
  utils/        Match scoring
  server.js     API entry point
frontend/
  src/          React screens and styles
~~~

## Current limitations

- AI services depend on a locally running Ollama instance.
- Admin accounts require an authorized role in the database. Public registration creates student accounts.
- API URLs and the allowed frontend origin are currently hard-coded for local development.
- Automated backend tests are not yet configured.

## License

MIT. See [LICENSE](LICENSE).
