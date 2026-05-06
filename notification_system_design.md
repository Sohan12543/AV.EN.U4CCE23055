# Notification System Design

## Architecture

The system follows a client-server architecture.

Frontend:
- Next.js frontend application
- Displays notifications
- Filters notifications by type
- Sorts notifications based on priority

Backend:
- Express.js backend server
- Fetches notifications from protected API
- Sends data to frontend

Logging Middleware:
- Centralized reusable logging utility
- Sends logs to logging API
- Handles info and error logs

## Notification Priority

Priority order:
1. Placement
2. Result
3. Event

If priorities are same:
- Latest timestamp shown first

## Technologies Used

- Next.js
- React
- Express.js
- Axios
- Node.js

## Features

- Protected API integration
- Logging middleware integration
- Notification filtering
- Priority sorting
- Responsive UI
- Error handling