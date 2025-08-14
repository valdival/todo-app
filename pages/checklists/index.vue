<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">My Checklists</h1>
      <button
          @click="showCreateModal = true"
          class="px-4 py-2 bg-secondary-500 text-white rounded hover:bg-secondary-600 transition"
      >
        Create New Checklist
      </button>
    </div>

    <div v-if="checklists.length === 0" class="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
      <p class="text-yellow-700">You don't have any checklists yet. Create one to get started!</p>
    </div>

    <div class="grid gap-4 grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      <div
          v-for="checklist in checklists"
          :key="checklist.id"
          class="self-start bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition"
      >
        <div class="flex justify-between items-start gap-3 pb-2 border-b border-gray-100">
          <div class="flex items-center gap-3">
            <NuxtLink
                :to="`/checklists/${checklist.id}`"
                class="text-lg font-medium text-primary-600 hover:underline break-words"
            >
              {{ checklist.name }}
            </NuxtLink>
            <span
                v-if="checklist.checklistCompletionStatus !== undefined"
                class="text-xs px-2 py-0.5 rounded-full"
                :class="checklist.checklistCompletionStatus ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'"
            >
              {{ checklist.checklistCompletionStatus ? 'All done' : 'In progress' }}
            </span>
          </div>
          <button
              @click="deleteChecklist(checklist.id)"
              class="text-danger-500 hover:text-danger-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
          </button>
        </div>
        <div class="mt-3">
          <NuxtLink
              :to="`/checklists/${checklist.id}`"
          >
            <div v-if="checklist.items && checklist.items.length" class="space-y-2">
              <div
                  v-for="item in checklist.items"
                  :key="item.id"
                  class="flex w-full items-center justify-between gap-3 rounded-md border border-gray-200 bg-white hover:bg-gray-50 transition-colors px-3 py-2"
              >
                <div class="flex items-center gap-2 min-w-0">
                <span
                    class="h-2.5 w-2.5 rounded-full flex-shrink-0"
                    :class="item.itemCompletionStatus ? 'bg-green-500' : 'bg-gray-300'"
                ></span>
                  <span
                      class="truncate"
                      :class="item.itemCompletionStatus ? 'text-gray-500 line-through' : 'text-gray-800'"
                  >
                  {{ item.name }}
                </span>
                </div>
                <span
                    class="text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap"
                    :class="item.itemCompletionStatus ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'"
                >
                {{ item.itemCompletionStatus ? 'Completed' : 'Pending' }}
              </span>
              </div>
            </div>
            <div v-else class="text-sm text-gray-500 italic bg-gray-50 border border-dashed border-gray-200 rounded-md px-3 py-2">No items yet</div>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Create Checklist Modal -->
    <div
        v-if="showCreateModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 class="text-xl font-bold mb-4">Create New Checklist</h2>
        <input
            v-model="newChecklistName"
            placeholder="Checklist name"
            class="w-full px-3 py-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
        <div class="flex justify-end space-x-2">
          <button
              @click="showCreateModal = false"
              class="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
              @click="createChecklist"
              class="px-4 py-2 bg-primary-500 text-white rounded hover:bg-primary-600 transition"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const authStore = useAuthStore()
const checklists = ref([])
const showCreateModal = ref(false)
const newChecklistName = ref('')

const fetchChecklists = async () => {
  const res = await $fetch('/checklist', {
    baseURL: useRuntimeConfig().public.apiBaseUrl,
    headers: {
      Authorization: `Bearer ${authStore.token}`
    }
  })
  // Assuming API returns { data: [...] }
  checklists.value = res?.data || []
}

const createChecklist = async () => {
  await $fetch('/checklist', {
    baseURL: useRuntimeConfig().public.apiBaseUrl,
    method: 'POST',
    headers: {
      Authorization: `Bearer ${authStore.token}`
    },
    body: { name: newChecklistName.value }
  })
  showCreateModal.value = false
  newChecklistName.value = ''
  await fetchChecklists()
}

const deleteChecklist = async (id) => {
  if (confirm('Are you sure you want to delete this checklist?')) {
    await $fetch(`/checklist/${id}`, {
      baseURL: useRuntimeConfig().public.apiBaseUrl,
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${authStore.token}`
      }
    })
    await fetchChecklists()
  }
}

onMounted(() => {
  fetchChecklists()
})
</script>