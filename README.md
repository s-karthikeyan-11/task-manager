# Task Management App

A responsive Task Management application built with React and Vite. It includes authentication (UI only), a dashboard with task statistics, task CRUD operations, search, filter, sorting, and localStorage persistence.

## Features

- Login page with email and password validation (UI only)
- Dashboard with:
  - Total Tasks
  - Completed Tasks
  - Pending Tasks
  - High Priority Tasks
  - Completion Progress Ring
- Task Management
  - Add Task
  - Edit Task
  - Delete Task
  - Mark Complete / Pending
- Search tasks by title
- Filter by status and priority
- Sort by title, due date, and priority
- Form validation
- Data persistence using localStorage
- Responsive design for Desktop, Tablet, and Mobile

## Technologies Used

- React
- Vite
- React Router DOM
- Context API
- CSS
- Local Storage

## Installation

```bash
npm install
npm run dev
```

Open:

```
http://localhost:5173
```

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
├── context/
├── pages/
├── utils/
├── App.jsx
├── main.jsx
└── index.css
```

## Login

This project does not use a backend.

Use:
- Any valid email address
- Password with at least 6 characters

The login session is stored in localStorage.

## Author

Karthikeyan