export default defineNuxtRouteMiddleware((to) => {
    if (to.path.startsWith('/dashboard')) {
        setPageLayout('dashboard')
    } else if (to.path.startsWith('/auth') ||
        to.path === '/login' ||
        to.path === '/signup') {
        setPageLayout('auth')
    } else {
        setPageLayout('default')
    }
})
