export interface MockUser {
    id: string
    name: string
    email: string
    passwordHash: string
}

// In-memory store ( survives only while server is running )
// Seed with a demo user for convenience in development.
let mockUsers: MockUser[] = [
    {
        id: 'demo-user',
        name: 'Demo User',
        email: 'demo@bidmarket.test',
        // Plain text for mock only; in real apps use bcrypt.
        passwordHash: 'demo1234',
    },
]

export function addMockUser(user: MockUser) {
    mockUsers.push(user)
}

export function findMockUserByEmail(email: string): MockUser | undefined {
    return mockUsers.find((u) => u.email === email)
}

export function findMockUserByEmailAndPassword(email: string, password: string): MockUser | undefined {
    const user = findMockUserByEmail(email)
    if (!user) return undefined
    // Very simple mock: compare plain password (no hashing)
    // In real apps you’d use bcrypt here
    return user.passwordHash === password ? user : undefined
}
