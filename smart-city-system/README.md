# Smart City Data Management System

This project is a fully structured, full-stack DBMS web application tailored for managing urban data.

## Features
- **Frontend**: Built with React.js. Incorporates responsive glassmorphism UI, a dashboard with dynamic React-Chartjs-2 graphs, and role-based access control.
- **Backend**: Built with Node.js and Express. Exposes modular RESTful APIs for CRUD operations.
- **Database**: Relational Database structure provided in `database/schema.sql` utilizing mock responses until configured.
- **Authentication**: JWT mock setup for secure login and protected route handling.

## Installation & Running

### Requirements
- Node.js (v18+)
- PostgreSQL (optional: for full DB connectivity)

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm start` (Runs on `http://localhost:3000`)

### Backend Setup
1. `cd backend`
2. `npm install`
3. `npm start` (Runs on `http://localhost:5000`)

## Default Credentials
**Username:** `admin`
**Password:** `admin123`

## Project Structure
Adheres perfectly to the proposed module-separated architecture, ensuring maintainability, separation of concerns, and industry-standard practices.
