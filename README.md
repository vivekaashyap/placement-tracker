# AI Placement Intelligence Platform

A full-stack MERN platform for managing college placements and off-campus job applications. It integrates local AI for resume matching, interview preparation, answer feedback, and personalized learning plans.

## Features

### Student Module
- Registration and login using JWT authentication
- Browse available companies and job opportunities
- Apply for jobs and withdraw applications
- Track application status and interview rounds
- View interview results and feedback
- AI-powered resume–job description matching
- AI-generated technical and HR interview questions
- AI feedback on interview answers
- Personalized preparation plans with task completion tracking

### Admin Module
- Secure admin access
- Add, edit, and delete companies
- Manage student application statuses
- Add and update interview rounds
- View placement analytics
- Monitor company-wise applications and selection rates
- Analyze interview round performance

### AI Integration
- Local AI using Ollama and `qwen3:1.7b`
- Resume skill extraction and matching
- Missing skill identification
- Personalized interview questions
- Answer evaluation and improvement suggestions
- AI-generated study tasks
- Structured AI response validation

### Security and Testing
- Password hashing using bcryptjs
- JWT authentication
- Role-based access control
- Application ownership checks
- Authentication rate limiting
- Automated API security tests using Supertest
- GitHub Actions for continuous integration

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| AI | Ollama, Qwen3 1.7B |
| Testing | Node.js Test Runner, Supertest |
| CI/CD | GitHub Actions |
| Version Control | Git, GitHub |

## System Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[Express REST API]
    B --> C[Authentication and Role Middleware]
    C --> D[Application Services]
    D --> E[MongoDB]
    D --> F[Local Ollama AI]
```

## Project Structure

```text
ai-placement-intelligence-platform/
│
├── .github/
│   └── workflows/
│       └── backend-tests.yml
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── tests/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── LICENSE
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js 24
- npm
- MongoDB or MongoDB Atlas
- Ollama
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/vivekaashyap/ai-placement-intelligence-platform.git
cd ai-placement-intelligence-platform
```

### 2. Install Backend Dependencies

```bash
cd backend
npm ci
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Keep your `.env` file private. Never commit database credentials or JWT secrets to GitHub.

### 4. Set Up Local AI

Install Ollama and download the model.

```bash
ollama pull qwen3:1.7b
```

Start Ollama if it is not already running.

```bash
ollama serve
```

Verify the model.

```bash
ollama list
```

The backend uses the local Ollama API at `http://127.0.0.1:11434`.

### 5. Start the Backend

From the `backend` directory.

```bash
node server.js
```

Expected output.

```text
MongoDB connected
Server running on port 5000
```

### 6. Start the Frontend

Open another terminal from the project root.

```bash
cd frontend
npm ci
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |

### Company Management

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/companies` | Authenticated |
| POST | `/api/companies` | Admin |
| PUT | `/api/companies/:id` | Admin |
| DELETE | `/api/companies/:id` | Admin |

### Application Management

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/applications` | Student |
| GET | `/api/applications/my` | Authenticated |
| GET | `/api/applications` | Admin |
| PATCH | `/api/applications/:id/status` | Admin |
| DELETE | `/api/applications/:id` | Application owner |

### Interview Round Tracking

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/applications/:id/rounds` | Admin |
| PATCH | `/api/applications/:id/rounds/:roundId` | Admin |

### AI Features

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/resume/match` | Student |
| POST | `/api/interview-coach/questions` | Student |
| POST | `/api/answer-feedback` | Student |

### Preparation Plans

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/preparation-plan` | Student |
| GET | `/api/preparation-plan` | Student |
| PATCH | `/api/preparation-plan/tasks/:taskId` | Student |

### Analytics

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/analytics` | Admin |

Protected endpoints require a JWT in the Authorization header.

```http
Authorization: Bearer <token>
```

## How AI Resume Matching Works

1. Student enters resume text and a job description.
2. Student provides consent for local AI processing.
3. Backend removes basic email and phone patterns.
4. Ollama extracts technical skills.
5. The matching service compares extracted skills.
6. The platform returns a match score, matching skills, and missing skills with supporting text.

### Match Score Calculation

```text
Match Score = (Matched Skills / Required Skills) × 100
```

## Placement Analytics

The admin dashboard displays

- Total applications
- Application status distribution
- Selected and rejected applications
- Selection rate
- Company-wise statistics
- Monthly application counts
- Interview round pass rates

### Selection Rate

```text
Selection Rate = (Selected Applications / Total Applications) × 100
```

### Round Pass Rate

```text
Pass Rate = (Passed Rounds / (Passed Rounds + Failed Rounds)) × 100
```

Pending rounds are excluded from the pass rate calculation.

## Automated Testing

From the backend directory.

```bash
npm test
```

Current automated tests cover

- Missing JWT rejection
- Invalid JWT rejection
- Student access restrictions for admin analytics
- Application withdrawal ownership checks using a mocked database method

## GitHub Actions

The backend security workflow runs automatically on pushes and pull requests.

The workflow

1. Checks out the repository.
2. Sets up Node.js.
3. Installs backend dependencies.
4. Runs automated tests.

## Security Considerations

- Passwords are hashed before storage.
- Protected routes require JWT authentication.
- Admin operations use role checks.
- Application withdrawal checks ownership.
- Resume matching requires consent.
- AI responses are validated before use.

## Current Limitations

- AI features require a locally running Ollama instance.
- AI-generated feedback can be inaccurate and should be reviewed.
- Basic personal-data removal cannot guarantee complete anonymization.
- Backend API URLs and CORS settings currently target local development.
- Automated tests use mocks for ownership checks. Real database integration tests can extend coverage.
- Preparation plans currently support one saved plan per student.

## Future Improvements

- PDF resume parsing
- More comprehensive integration tests
- Interactive analytics charts
- Configurable API URLs
- Improved AI response quality evaluation
- Additional preparation plan management options

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Author

**Vivek Kashyap**

B.Tech Computer Science and Engineering  
GLA University, Mathura

GitHub — [vivekaashyap](https://github.com/vivekaashyap)