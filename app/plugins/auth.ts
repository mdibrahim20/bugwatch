// plugins/auth.ts
export default defineNuxtPlugin(async () => {
  const auth = useAuth()

  // Restore user from JWT on initial load
  if (!auth.user.value?.email) {
    try {
      await auth.fetchUser()
    } catch (error) {
      console.warn('Auth init: Not logged in or token invalid')
    }
  }
})
