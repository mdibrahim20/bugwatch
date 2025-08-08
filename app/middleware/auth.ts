export default defineNuxtRouteMiddleware((to) => {
  const user = useAuth()

  if (!user.user.value || !user.user.value.email) {
    return navigateTo('/login');
  }

  const path = to.path;

  if (user.user.value.role === "admin" && !path.startsWith("/admin")) {
    return navigateTo("/admin/dashboard");
  } else if (user.user.value.role === "developer" && !path.startsWith("/developer")) {
    return navigateTo("/developer/dashboard");
  } else if (user.user.value.role === "tester" && !path.startsWith("/tester")) {
    return navigateTo("/tester/dashboard");
  }
});
