# Task Manager

A simple task management application for tracking work items.

## Features

### Task Management
- Create new tasks with title, description, priority, and due date
- View all tasks in a list with filtering capabilities
- View task details
- Edit existing tasks
- Delete tasks

### Task Properties
- **Title**: Required. The name of the task.
- **Description**: Optional. Additional details about the task.
- **Status**: The current state of the task.
  - Pending: Task has not been started
  - In Progress: Task is currently being worked on
  - Completed: Task has been finished
- **Priority**: The importance level of the task.
  - Low
  - Medium (default)
  - High
- **Due Date**: Optional. The target completion date.

### Filtering and Search
- Filter tasks by status
- Search tasks by title or description

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm

### Installation

```bash
npm install
```

### Running the Application

```bash
npm run dev
```

The application will be available at http://localhost:3000

### Running Tests

```bash
npm test
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks?status={status} | Filter tasks by status |
| GET | /api/tasks?search={query} | Search tasks |
| GET | /api/tasks/{id} | Get a specific task |
| POST | /api/tasks | Create a new task |
| PUT | /api/tasks/{id} | Update a task |
| DELETE | /api/tasks/{id} | Delete a task |

## Known Limitations

- Data is stored in memory and will be lost when the server restarts
- No user authentication
- Single user only (no multi-user support)
- No pagination for task lists

## Business Rules

1. Tasks must have a title
2. New tasks default to "Pending" status and "Medium" priority
3. All task fields except title are optional
4. Deleting a task is permanent and cannot be undone

---

*This application is intended for QA assessment purposes.*
