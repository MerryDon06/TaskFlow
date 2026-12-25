# TaskFlow - MERN Task Management Application

## Live Demo

- **Frontend:** https://task-flow-green-two.vercel.app
- **Backend API:** https://taskflow-api-sp7k.onrender.com
- **GitHub Repository:** https://github.com/MerryDon06/TaskFlow

## Project Overview

TaskFlow is a full-stack task management application developed using the MERN stack. It allows users to securely manage their daily tasks, monitor progress, and organize work based on priority and status.

## Features

- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Create, view, update, and delete tasks.
- Task priorities: Low, Medium, and High.
- Task statuses: Pending, In Progress, and Completed.
- Due dates and task descriptions.
- Search and filter functionality.
- Dashboard statistics and progress tracking.
- User-specific task management.
- Input validation using Zod.
- API security using Helmet, CORS, and rate limiting.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| Security | Helmet, CORS, express-rate-limit |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

## Application Architecture

The application follows a client-server architecture.

1. The React frontend provides the user interface.
2. Axios sends HTTP requests to the Express REST API.
3. Express routes and controllers process requests.
4. JWT middleware protects authenticated routes.
5. Mongoose communicates with MongoDB Atlas.
6. The API returns responses to the frontend.

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### Clone the repository

```bash
git clone https://github.com/MerryDon06/TaskFlow.git
cd TaskFlow
```

### Backend setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### Frontend setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

**Important:** Never commit `.env` files or expose database credentials or JWT secrets.

## API Health Check

```http
GET /api/health
```

The endpoint confirms that the backend API is running.

## Testing

The application was manually tested for:

- User registration and login.
- Task creation.
- Task status updates.
- Task deletion.
- Search and filtering.
- Dashboard statistics.
- Data persistence after logging out and logging back in.
- Live frontend and backend connectivity.

## AI Development Assistance

Code0 was used during development as an AI-assisted coding tool. AI-generated suggestions were reviewed, tested, and verified independently.

Add 3–5 actual examples of your Code0 usage here, describing the task, the suggestion received, and how you independently verified the result.

## Future Enhancements

- Task reminders and notifications.
- Task categories and labels.
- Calendar-based task view.
- Improved reporting and analytics.

## Author

**Merry Don**

MCA Student | CHRIST (Deemed to be University), Bengaluru

## License

This project was developed for academic and learning purposes.