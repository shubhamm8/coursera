# Coursera API Project

A Node.js/Express API project demonstrating API development, middleware implementation, and error handling.

## Features

- RESTful API endpoints for user management
- Authentication middleware for token validation
- Error handling middleware for centralized error management
- Debugging implementations for production-ready code

## Project Structure

```
coursera/
├── server.js              # Main application file
├── routes/
│   └── api.js             # API routes
├── middleware/
│   ├── auth.js            # Authentication middleware
│   └── errorHandler.js    # Error handling middleware
├── controllers/
│   └── userController.js  # Business logic for users
├── package.json           # Project dependencies
└── README.md              # This file
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/shubhamm8/coursera.git
cd coursera
```

2. Install dependencies:
```bash
npm install
```

## Running the Project

Start the development server:
```bash
npm run dev
```

Or start the production server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Get All Users
- **GET** `/api/users`
- **Headers**: `Authorization: Bearer valid-token`
- **Response**: List of all users

### Get User by ID
- **GET** `/api/users/:id`
- **Headers**: `Authorization: Bearer valid-token`
- **Response**: Single user object

### Create User
- **POST** `/api/users`
- **Headers**: `Authorization: Bearer valid-token`
- **Body**: `{ "name": "John", "email": "john@example.com" }`
- **Response**: Created user object

## Authentication

This project uses token-based authentication. Include the following header with all requests:
```
Authorization: Bearer valid-token
```

## Error Handling

All errors are handled centrally by the error handler middleware and return responses with:
- HTTP status code
- Error message
- Timestamp

## Parts Completed

1. ✅ Writing and Enhancing API Code with Copilot
2. ✅ Debugging API Code with Copilot
3. ✅ Implementing and Managing Middleware with Copilot

## Author

shubhamm8

## License

MIT