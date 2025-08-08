export default defineNuxtRouteMiddleware((to) => {
    const auth = useAuth()

  if (['/login', '/register'].includes(to.path)) {
    const role = auth.user.value?.role;

    if (role === 'admin') return navigateTo('/admin/dashboard');
    if (role === 'developer') return navigateTo('/developer/dashboard');
    if (role === 'tester') return navigateTo('/tester/dashboard');
  }
});
