import { prisma } from '../../lib/prisma'
import { setCookie } from 'h3'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs' // <--- Make sure this is installed

const { sign } = jwt

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const user = await prisma.user.findUnique({
    where: { email: body.email },
  })

  if (!user) {
    throw createError({ statusCode: 401, message: 'Invalid credentials' })
  }

  const isValidPassword = await bcrypt.compare(body.password, user.password)

  if (!isValidPassword) {
    throw createError({ statusCode: 401, message: 'Invalid credentials' })
  }

  const token = sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: '7d' }
  )

  setCookie(event, 'token', token, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  })

return {
  message: 'Logged in',
  user: {
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name ?? '',
  }
}

})
