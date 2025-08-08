import { H3Event, getCookie } from 'h3'
import jwt from 'jsonwebtoken'
import { prisma } from '../lib/prisma'

const { verify } = jwt

export const getUserFromSession = async (event: H3Event) => {
  const token = getCookie(event, 'token')
  if (!token) return null

  try {
    const decoded = verify(token, process.env.JWT_SECRET!) as { userId: string }
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } })
    return user
  } catch (e) {
    return null
  }
}
