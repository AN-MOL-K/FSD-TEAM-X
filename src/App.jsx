import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import CreateQuiz from './pages/CreateQuiz'
import EditQuiz from './pages/EditQuiz'
import TakeQuiz from './pages/TakeQuiz'
import Results from './pages/Results'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import UserManagement from './pages/UserManagement'
import Profile from './pages/Profile'
import UsersPage from './pages/UsersPage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './contexts/AuthContext'

export default function App() {
  const { isLoggedIn } = useAuth()

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="/" element={<Home />} />
          <Route path="/create" element={
            <ProtectedRoute requiredPermission="create_quiz">
              <CreateQuiz />
            </ProtectedRoute>
          } />
          <Route path="/edit/:quizId" element={
            <ProtectedRoute requiredPermission="create_quiz">
              <EditQuiz />
            </ProtectedRoute>
          } />
          <Route path="/take/:quizId" element={
            <ProtectedRoute requiredPermission="take_quiz">
              <TakeQuiz />
            </ProtectedRoute>
          } />
          <Route path="/results/:resultId" element={
            <ProtectedRoute requiredPermission="view_results">
              <Results />
            </ProtectedRoute>
          } />
          <Route path="/results" element={
            <ProtectedRoute requiredPermission="view_results">
              <Results />
            </ProtectedRoute>
          } />
          <Route path="/users" element={
            <ProtectedRoute requiredPermission="manage_users">
              <UserManagement />
            </ProtectedRoute>
          } />
          <Route path="/users-demo" element={<UsersPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
