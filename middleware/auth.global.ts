export default defineNuxtRouteMiddleware((to) => {
    const authStore = useAuthStore()

    // Jika mencoba mengakses halaman yang membutuhkan auth tanpa login
    if (to.path !== '/login' && to.path !== '/register' && !authStore.token) {
        return navigateTo('/login')
    }

    // Jika sudah login tapi mencoba mengakses halaman login/register
    if ((to.path === '/login' || to.path === '/register') && authStore.token) {
        return navigateTo('/checklists')
    }
})