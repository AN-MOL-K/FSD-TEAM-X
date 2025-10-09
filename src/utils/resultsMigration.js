// Migration utility to enhance existing results with user information
import { loadResults, saveResults } from './storage'
import { loadUsers } from './userStorage'

export function migrateResultsWithUserInfo() {
    try {
        const results = loadResults()
        const users = loadUsers()

        console.log('Migration check: Found', results.length, 'results and', users.length, 'users')

        let migrated = 0
        const enhancedResults = results.map(result => {
            // Skip if result already has userName and it's not "Unknown Student"
            if (result.userName && result.userName !== 'Unknown Student') {
                return result
            }

            // Try to find user by userId
            if (result.userId) {
                const user = users.find(u => u.id === result.userId)
                if (user) {
                    migrated++
                    console.log(`Migrating result ${result.id} for user ${user.name}`)
                    return {
                        ...result,
                        userName: user.name,
                        userRole: user.role
                    }
                }
            }

            // If no userId or user found, mark as unknown
            migrated++
            console.log(`Marking result ${result.id} as unknown student`)
            return {
                ...result,
                userName: 'Unknown Student',
                userRole: 'student'
            }
        })

        // Save enhanced results
        if (migrated > 0) {
            saveResults(enhancedResults)
            console.log(`Successfully migrated ${migrated} results with user information`)
        } else {
            console.log('No results needed migration')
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
        // Check if any results are missing userName or have "Unknown Student" as userName
        const needsMigration = results.some(result => 
            !result.userName || 
            result.userName === 'Unknown Student' ||
            !result.userRole
        )
        console.log('Migration check:', needsMigration ? 'Migration needed' : 'No migration needed')
        return needsMigration
    } catch (error) {
        console.error('Error checking migration status:', error)
        return false
    }
}

// Function to force migration (useful for debugging)
export function forceMigration() {
    console.log('Forcing migration of all results...')
    return migrateResultsWithUserInfo()
}