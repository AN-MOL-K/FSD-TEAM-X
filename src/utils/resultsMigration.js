// Migration utility to enhance existing results with user information
import { loadResults, saveResults } from './storage'
import { loadUsers } from './userStorage'

export function migrateResultsWithUserInfo() {
    try {
        const results = loadResults()
        const users = loadUsers()

        let migrated = 0
        const enhancedResults = results.map(result => {
            // Skip if result already has userName
            if (result.userName) {
                return result
            }

            // Try to find user by userId
            if (result.userId) {
                const user = users.find(u => u.id === result.userId)
                if (user) {
                    migrated++
                    return {
                        ...result,
                        userName: user.name,
                        userRole: user.role
                    }
                }
            }

            // If no userId or user found, mark as unknown
            migrated++
            return {
                ...result,
                userName: 'Unknown Student',
                userRole: 'student'
            }
        })

        // Save enhanced results
        if (migrated > 0) {
            saveResults(enhancedResults)
            console.log(`Migrated ${migrated} results with user information`)
        }

        return { success: true, migrated }
    } catch (error) {
        console.error('Failed to migrate results:', error)
        return { success: false, error: error.message }
    }
}

// Function to check if migration is needed
export function needsResultsMigration() {
    try {
        const results = loadResults()
        return results.some(result => !result.userName)
    } catch (error) {
        return false
    }
}