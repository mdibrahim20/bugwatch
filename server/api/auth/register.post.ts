import { prisma } from '../../lib/prisma'

import { hash } from "bcryptjs"

// const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { username, email, password, role } = body

  if (!username || !email || !password || !role) {
    throw createError({
      statusCode: 400,
      statusMessage: "All fields are required",
    })
  }

  if (!["admin", "developer", "tester"].includes(role)) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid role",
    })
  }

  try {
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
      throw createError({
        statusCode: 400,
        statusMessage: "Email already exists",
      })
    }

    const hashedPassword = await hash(password, 10)

    const user = await prisma.user.create({
      data: {
        name: username,
        email,
        password: hashedPassword,
        role,
      },
    })

    return {
      status: "success",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    }
  } catch (error: any) {
    console.error("Registration error:", error)

    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
    })
  }
})
