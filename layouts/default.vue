<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow">
      <div class="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
        <NuxtLink to="/checklists">
          <h1 class="text-2xl font-bold text-primary-600">Todo App</h1>
        </NuxtLink>
        <button
            v-if="authStore.token"
            @click="authStore.logout"
            class="px-4 py-2 bg-danger-500 text-white rounded hover:bg-danger-600 transition"
        >
          Logout
        </button>
      </div>
    </header>

    <main class="mx-auto px-4 py-8">
      <slot />
    </main>
  </div>
</template>

<script setup>
const authStore = useAuthStore()
</script>