import { NextResponse } from 'next/server'
import { addMockUser, findMockUserByEmail } from '@/lib/mock-users'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, name } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user already exists (mock store)
    const existingUser = findMockUserByEmail(email)

    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      )
    }

    const id =
      (typeof crypto !== 'undefined' && 'randomUUID' in crypto && crypto.randomUUID()) ||
      Math.random().toString(36).slice(2)

    addMockUser({
      id,
      email,
      name: name || email.split('@')[0],
      // For mock purposes only we store plain text password in passwordHash
      passwordHash: password,
    })

    return NextResponse.json(
      {
        user: {
          id,
          email,
          name: name || email.split('@')[0],
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Signup error (mock):', error)
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}
