export const useAuth = () => {
  const router = useRouter()

  const user = useState<{ email?: string; role?: string } | null>('user', () => null)

  const fetchUser = async () => {
    const { data, error } = await useFetch<{ user?: { email?: string; role?: string } }>('/api/me', {
      credentials: 'include',
    })

    user.value = error.value ? null : data.value?.user || null
  }

  const login = async (form: { email: string; password: string }) => {
    const { error } = await useFetch('/api/auth/login', {
      method: 'POST',
      body: form,
      credentials: 'include', // 👈 this sends and stores the JWT cookie
    })

    if (error.value) {
      throw createError({ statusCode: 401, message: 'Login failed' })
    }

    await fetchUser()

    // Optional redirect based on role
    if (user.value?.role) {
      router.push(`/${user.value.role}/dashboard`)
    } else {
      router.push('/')
    }
  }

  const logout = async () => {
  await useFetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include',
  })

  if (user) {
    user.value = null
  }
  // Optional: show success message
  // Add a type assertion to inform TypeScript about $toast.success
    (useNuxtApp().$toast as { success?: (msg: string) => void })?.success?.('Successfully logged out')
  router.push('/login')
}


  return { user, fetchUser, login, logout }
}
