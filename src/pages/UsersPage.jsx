import React, { useState } from 'react'
import UserForm from '../components/UserForm'
import UserList from '../components/UserList'

export default function UsersPage() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleUserCreated = (newUser) => {
    // Trigger a refresh of the user list when a new user is created
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          User Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Add new users and view all registered users in the system.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Form Section */}
        <div>
          <UserForm onUserCreated={handleUserCreated} />
        </div>

        {/* User List Section */}
        <div className="lg:col-span-1">
          <UserList refreshTrigger={refreshTrigger} />
        </div>
      </div>

      {/* Full Width User List for larger screens */}
      <div className="mt-8 lg:hidden">
        <UserList refreshTrigger={refreshTrigger} />
      </div>
    </div>
  )
}