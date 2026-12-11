# 🔐 Secure Connect – Communication Platform

A secure backend communication platform built using **Node.js, Express.js, MongoDB, JWT, bcrypt, and Socket.IO**. The project demonstrates secure user authentication, role-based access control, protected APIs, personal notes management, and real-time communication.

## 📌 Project Overview

Secure Connect is designed to provide a secure environment where authenticated users can manage their personal notes and communicate in real time.

It combines RESTful APIs with WebSocket-based communication while implementing essential backend security practices such as password hashing, JWT authentication, and authorization.

## ✨ Features

### 1. User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Token verification through middleware.
- Protected routes for authenticated users.

### 2. Role-Based Access Control (RBAC)
- Supports user and admin roles.
- Restricts admin routes to authorized users.
- Uses middleware to manage access permissions.

### 3. Secure Notes API
- Create personal notes.
- Retrieve saved notes.
- Update existing notes.
- Delete notes.
- Ensures users can access and manage only their own notes.

### 4. Real-Time Communication
- Real-time messaging using Socket.IO.
- Room-based communication.
- JWT authentication for Socket.IO connections.
- Server-side sender identification.
- Message timestamps.

### 5. Event-Driven Architecture
- Uses Node.js EventEmitter.
- Triggers events when a new user registers.
- Triggers events when a chat message is sent.
- Demonstrates event-driven programming.

### 6. Database Integration
- MongoDB for persistent data storage.
- Mongoose for database operations.
- Separate User and Note models.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| bcryptjs | Password hashing |
| JSON Web Token | Authentication |
| Socket.IO | Real-time communication |
| EventEmitter | Event-driven programming |
| dotenv | Environment configuration |
| CORS | Cross-origin resource sharing |

## 📁 Project Structure

```text
SecureConnect-Communication-Platform/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── noteController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   └── Note.js
│
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   └── noteRoutes.js
│
├── sockets/
│   └── chat.js
│
├── utils/
│   └── eventEmitter.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── test-chat.js
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/SecureConnect-Communication-Platform.git
```

### 2. Navigate to the Project Folder

```bash
cd SecureConnect-Communication-Platform
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/secureconnect
JWT_SECRET=your_secret_key
```

Replace the JWT secret with a secure private value.

### 5. Start MongoDB

Ensure your local MongoDB server is running.

### 6. Run the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will run at:

```text
http://localhost:5000
```

## 🔗 API Endpoints

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT |

### User Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users/me` | Access authenticated user profile |
| GET | `/api/users/admin` | Admin-only protected route |

### Secure Notes Routes

All Notes API routes require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Retrieve personal notes |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## 🔑 Authentication

The application uses JWT-based authentication.

1. A user registers with their name, email, and password.
2. The password is hashed using bcrypt before storage.
3. On successful login, the server generates a JWT.
4. The client sends the token in the Authorization header.
5. Authentication middleware verifies the token before granting access to protected routes.

**Authorization Header:**

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## 💬 Real-Time Chat

Socket.IO is used to enable real-time communication between connected clients.

### Supported Events

| Event | Description |
|---|---|
| `connection` | Triggered when a client connects |
| `join-room` | Allows a client to join a chat room |
| `room-joined` | Confirms successful room joining |
| `send-message` | Sends a message to a room |
| `receive-message` | Receives a broadcast message |
| `disconnect` | Triggered when a client disconnects |

Socket connections are authenticated using JWT tokens.

### Test the Chat

Keep the backend server running and open another terminal:

```bash
node test-chat.js
```

Enter a valid JWT login token when prompted.

The test creates two Socket.IO clients, joins them to the same room, and verifies that a message sent by one client is received by the other.

## ⚡ Event-Driven Functionality

Node.js EventEmitter is used to handle application events.

- `userRegistered` – Triggered when a new user registers.
- `messageSent` – Triggered when a chat message is sent.

These events demonstrate how different parts of the application can respond to actions without tightly coupling their logic.

## 🧪 Testing

The project can be tested using Postman and the included Socket.IO test script.

Test the following functionality:

- User registration and login.
- Password hashing.
- Protected route access with and without JWT.
- Role-based route authorization.
- Notes creation, retrieval, updating, and deletion.
- Real-time message exchange between two clients.
- EventEmitter activity in the server terminal.

## 🔒 Security Practices

- Passwords are never stored in plain text.
- JWT tokens are verified before protected operations.
- Role-based middleware restricts admin access.
- Notes are associated with their respective authenticated users.
- Socket.IO connections require valid authentication tokens.
- Environment variables are used for sensitive configuration.

## 🎯 Learning Outcomes

Through this project, I explored and implemented:

- Backend development using Node.js and Express.
- RESTful API design and CRUD operations.
- Password hashing and JWT authentication.
- Middleware-based authorization.
- MongoDB database integration.
- Real-time communication using Socket.IO.
- Event-driven programming with EventEmitter.
- Environment-based configuration.

