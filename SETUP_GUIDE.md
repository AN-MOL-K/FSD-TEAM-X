# React + MongoDB Full Stack Setup Guide

This guide will help you set up and run the complete full-stack application with React frontend and Node.js/Express backend connected to MongoDB.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

1. **Node.js** (v16 or higher) - [Download from nodejs.org](https://nodejs.org/)
2. **MongoDB** - Choose one of the following options:
   - **Local MongoDB**: [Download from mongodb.com](https://www.mongodb.com/try/download/community)
   - **MongoDB Atlas** (Cloud): [Create free account at mongodb.com/atlas](https://www.mongodb.com/atlas)
3. **Git** (optional, for version control)

## 🚀 Quick Start

### Step 1: Install Backend Dependencies

1. Open a terminal and navigate to the server directory:
   ```bash
   cd server
   ```

2. Install the required packages:
   ```bash
   npm install
   ```

### Step 2: Configure Environment Variables

1. In the `server` directory, update the `.env` file with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/quiz-app
   NODE_ENV=development
   ```

   **For MongoDB Atlas (Cloud):**
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/quiz-app?retryWrites=true&w=majority
   NODE_ENV=development
   ```

### Step 3: Install Frontend Dependencies

1. Open a new terminal and navigate to the root directory:
   ```bash
   cd ..
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

### Step 4: Start the Applications

1. **Start the Backend Server** (in the server directory):
   ```bash
   cd server
   npm run dev
   ```
   
   The server will start on `http://localhost:5000`

2. **Start the Frontend** (in a new terminal, from the root directory):
   ```bash
   npm run dev
   ```
   
   The React app will start on `http://localhost:5173`

## 🧪 Testing the Connection

1. Open your browser and go to `http://localhost:5173`
2. Log in to the application
3. Navigate to "Users Demo" in the navigation bar
4. Try adding a new user using the form
5. Verify that the user appears in the user list

## 📁 Project Structure

```
FSD-TEAM-X/
├── server/                 # Backend (Node.js/Express)
│   ├── config/
│   │   └── database.js    # MongoDB connection
│   ├── models/
│   │   └── User.js        # User schema/model
│   ├── routes/
│   │   └── users.js       # User API routes
│   ├── .env              # Environment variables
│   ├── package.json      # Backend dependencies
│   └── server.js         # Main server file
├── src/                   # Frontend (React)
│   ├── components/
│   │   ├── UserForm.jsx  # User creation form
│   │   └── UserList.jsx  # User display component
│   ├── pages/
│   │   └── UsersPage.jsx # Main users page
│   ├── services/
│   │   └── api.js        # API service functions
│   └── App.jsx           # Main React component
└── package.json          # Frontend dependencies
```

## 🔧 Available Scripts

### Backend (server directory)
- `npm start` - Start the server in production mode
- `npm run dev` - Start the server with nodemon (auto-restart on changes)

### Frontend (root directory)
- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🌐 API Endpoints

### Users API (`/api/users`)

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| GET | `/api/users` | Get all users | - |
| GET | `/api/users/:id` | Get user by ID | - |
| POST | `/api/users` | Create new user | `{name, email, password}` |
| PUT | `/api/users/:id` | Update user | `{name?, email?}` |
| DELETE | `/api/users/:id` | Delete user | - |

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |

## 📱 Features

### Frontend Features
- ✅ Responsive React user interface
- ✅ User creation form with validation
- ✅ Real-time user list display
- ✅ Dark/light theme support
- ✅ Mobile-responsive design
- ✅ Error handling and loading states

### Backend Features
- ✅ RESTful API with Express.js
- ✅ MongoDB integration with Mongoose
- ✅ Password hashing with bcrypt
- ✅ CORS configuration for cross-origin requests
- ✅ Input validation and error handling
- ✅ Structured error responses

## 🔒 Security Features

- **Password Hashing**: Passwords are hashed using bcrypt before storage
- **Input Validation**: Server-side validation for all user inputs
- **CORS Protection**: Configured to allow requests only from the frontend URL
- **Error Handling**: Secure error messages that don't expose sensitive information

## 🛠️ Troubleshooting

### Common Issues

1. **"Cannot connect to MongoDB"**
   - Ensure MongoDB is running locally, or check your Atlas connection string
   - Verify the `MONGODB_URI` in your `.env` file

2. **"CORS error"**
   - Make sure the backend server is running on port 5000
   - Check that the frontend is running on port 5173

3. **"Port already in use"**
   - Change the PORT in the `.env` file or stop other applications using the same port

4. **"Module not found"**
   - Run `npm install` in both the root directory and server directory

### Debug Steps

1. Check if both servers are running:
   - Backend: `http://localhost:5000/api/health`
   - Frontend: `http://localhost:5173`

2. Check browser console for JavaScript errors
3. Check server terminal for backend errors
4. Verify MongoDB connection in server logs

## 🌟 Next Steps

To extend this application, you could add:

- User authentication with JWT tokens
- User roles and permissions
- User profile editing
- Email verification
- Password reset functionality
- File upload capabilities
- Pagination for large user lists
- Search and filtering
- User activity logs

## 📄 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Backend server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/quiz-app` |
| `NODE_ENV` | Environment mode | `development` |

## 📞 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Verify all dependencies are installed correctly
3. Ensure MongoDB is running and accessible
4. Check that both frontend and backend servers are running

---

**Happy Coding! 🚀**