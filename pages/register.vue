<template>
  <div>
    <h1>Register</h1>
    <form @submit.prevent="handleRegister">
      <input v-model="username" placeholder="Username" required>
      <input v-model="email" type="email" placeholder="Email" required>
      <input v-model="password" type="password" placeholder="Password" required>
      <button type="submit">Register</button>
    </form>
    <NuxtLink to="/login">Already have an account? Login</NuxtLink>
  </div>
</template>

<script setup>
const authStore = useAuthStore()
const username = ref('')
const email = ref('')
const password = ref('')

const handleRegister = async () => {
  try {
    await authStore.register(username.value, email.value, password.value)
    navigateTo('/login')
  } catch (error) {
    alert('Registration failed')
  }
}
</script>