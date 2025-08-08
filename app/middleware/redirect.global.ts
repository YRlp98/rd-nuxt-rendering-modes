export default defineNuxtRouteMiddleware((to) => {
    if (to.path === '/auth/login') {
        return navigateTo('/login')
    }
    if (to.path === '/auth/signup') {
        return navigateTo('/signup')
    }
})
