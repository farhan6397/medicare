# mediCare API

A robust, modular Backend API built with Node.js, Express, and MongoDB (Mongoose) for the mediCare application.

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Scripts](#scripts)

---

## Features

- **Express Framework**: Fast, unopinionated, minimalist web framework for Node.js.
- **Database Integration**: MongoDB object modeling using Mongoose.
- **Security**: 
  - Password hashing with `bcrypt`.
  - Secure HTTP headers with `helmet`.
  - Cross-Origin Resource Sharing enabled via `cors`.
  - JSON Web Tokens (JWT) for authentication.
- **Validation**: Request validation using `express-validator`.
- **Logging**: HTTP request logger middleware using `morgan`.
- **Environment Variables**: Managed using `dotenv`.

---

## Project Structure

```text
mediCare/
│
├── src/
│   ├── config/          # Application configuration (env variables, DB config)
│   ├── controllers/     # Route handlers (business logic)
│   ├── database/        # Database connection setup
│   ├── middleware/      # Custom Express middleware (auth, error handling)
│   ├── models/          # Mongoose schemas/models
│   ├── routes/          # Express route definitions
│   ├── services/        # Reusable database operations / business logic
│   ├── utils/           # Utility functions and helpers
│   ├── validators/      # Request validation schemas
│   ├── app.js           # Express app initialization & configuration
│   └── server.js        # Server entry point (starts listener)
│
├── .env                 # Environment variables
├── .gitignore           # Git ignore list
├── package.json         # Dependencies & scripts
└── README.md            # Project documentation
```

---

## Prerequisites

Before running the application, make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v14+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally or an Atlas connection URI

---

## Getting Started

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd mediCare
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Update the [.env](file:///d:/Farhan/Projects/mediCare/.env) file at the root of the project with your database URI and JWT secret.

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   The server will start on `http://localhost:5000` (or the port specified in your `.env` file).

---

## Scripts

- `npm start`: Starts the production server using Node.js.
- `npm run dev`: Starts the development server with `nodemon` for automatic restarts on file changes.
