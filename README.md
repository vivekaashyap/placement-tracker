# Placement Tracker

A MERN stack application for managing college placement opportunities and student applications.

## Features

### Student
- Registration and login
- Browse company opportunities
- Apply for jobs
- Track application status
- Withdraw applications

### Admin
- Add, edit and delete companies

- View student applications
- Update application status

## Tech Stack

- Frontend: React, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JWT, bcryptjs
- Security: Role-based authorization, rate limiting

## Project Structure

```text
placement-tracker/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
├── frontend/
│   └── src/
└── README.md
```

## Local Setup

### Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret
```

Start the backend:

```bash
node server.js
```

### Frontend

Open another terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Open the URL displayed by Vite.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/companies | List companies |
| POST | /api/companies | Add company |
| PUT | /api/companies/:id | Update company |
| DELETE | /api/companies/:id | Delete company |
| POST | /api/applications | Apply |
| GET | /api/applications/my | My applications |
| GET | /api/applications | Admin application list |
| PATCH | /api/applications/:id/status | Update status |
| DELETE | /api/applications/:id | Withdraw |

## Security

- Password hashing with bcryptjs
- JWT authentication
- Admin role authorization
- Duplicate application prevention
- Authentication rate limiting