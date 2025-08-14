import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        token: null as string | null,
        user: null as { username: string } | null
    }),
    actions: {
        async login(username: string, password: string) {
            const { data } = await useFetch('/login', {
                baseURL: useRuntimeConfig().public.apiBaseUrl,
                method: 'POST',
                body: { username, password }
            })

            if (data.value) {
                this.token = data.value.data.token
                this.user = { username }
                localStorage.setItem('token', this.token)
            }
        },
        async register(username: string, email: string, password: string) {
            await useFetch('/register', {
                baseURL: useRuntimeConfig().public.apiBaseUrl,
                method: 'POST',
                body: { username, email, password }
            })
        },
        logout() {
            this.token = null
            this.user = null
            localStorage.removeItem('token')
            navigateTo('/login')
        }
    }
})