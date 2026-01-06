import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

// Generate username from name
function generateUsername(name: string): string {
  const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, '')
  const randomNum = Math.floor(Math.random() * 9999)
  return `${cleanName}${randomNum}`
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, username: requestedUsername, password, confirmPassword } = body

    // Validation
    if (!name || !password || !confirmPassword) {
      return NextResponse.json(
        { error: 'Name, password, and confirm password are required' },
        { status: 400 }
      )
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: 'Passwords do not match' },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      )
    }

    // Generate initial username suggestion from name
    const username = requestedUsername || generateUsername(name)

    // Check if username is unique, if not suggest alternatives
    const existingUser = await prisma.user.findUnique({
      where: { username }
    })

    if (existingUser && !requestedUsername) {
      // If generated username exists, send it as a suggestion for user to modify
      return NextResponse.json(
        {
          usernameTaken: true,
          suggestedUsername: username,
          message: 'Please choose a unique username'
        },
        { status: 409 }
      )
    }

    if (existingUser && requestedUsername) {
      // If user's chosen username is taken
      return NextResponse.json(
        { error: 'Username already taken. Please choose another one.' },
        { status: 409 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create email from username (temporary until email is added to signup form)
    const email = `${username}@travelgram.com`

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        username,
        email,
        password: hashedPassword,
      },
    })

    // Create JWT token
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    )

    // Return success with token
    return NextResponse.json(
      {
        message: 'User created successfully',
        user: {
          id: user.id,
          name: user.name,
          username: user.username,
        },
        token,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}
