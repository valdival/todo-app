<template>
  <div class="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
    <h1 class="text-2xl font-bold text-center mb-6 text-primary-600">Login</h1>
    <form @submit.prevent="handleLogin" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Username</label>
        <input
            v-model="username"
            placeholder="Username"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
        <input
            v-model="password"
            type="password"
            placeholder="Password"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
      </div>

      <button
          type="submit"
          class="w-full py-2 px-4 bg-primary-500 text-white rounded hover:bg-primary-600 transition"
      >
        Login
      </button>

      <div class="text-center">
        <NuxtLink
            to="/register"
            class="text-sm text-primary-600 hover:underline"
        >
          Don't have an account? Register
        </NuxtLink>
      </div>
    </form>
  </div>
</template>

<script setup>
const authStore = useAuthStore()
const username = ref('')
const password = ref('')

const handleLogin = async () => {
  try {
    await authStore.login(username.value, password.value)
    navigateTo('/checklists')
  } catch (error) {
    alert('Login failed')
  }
}
</script>