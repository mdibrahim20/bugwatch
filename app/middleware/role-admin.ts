export default defineNuxtRouteMiddleware(async (to, from) => {
    const auth = useAuth()

  if (auth.user?.value?.role !== "admin") {
    return navigateTo("/unauthorized");
  }
});
