<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Items</h1>
      <div class="flex justify-between items-center gap-4">
        <button
            @click="navigateTo('/checklists')"
            class="px-4 py-2 bg-primary-500 text-white rounded hover:bg-secondary-600 transition"
        >
          Go Back
        </button>
        <button
            @click="showCreateItemModal = true"
            class="px-4 py-2 bg-secondary-500 text-white rounded hover:bg-secondary-600 transition"
        >
          Add Item
        </button>
      </div>

    </div>

    <div v-if="items.length === 0" class="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
      <p class="text-yellow-700">This checklist is empty. Add some items to get started!</p>
    </div>

    <div class="space-y-2">
      <div
          v-for="item in items"
          :key="item.id"
          class="bg-white p-4 rounded-lg shadow hover:shadow-md transition"
      >
        <div class="flex items-center space-x-3">
          <input
              type="checkbox"
              :checked="item.itemCompletionStatus"
              @change="toggleItemStatus(item.id)"
              class="h-5 w-5 text-primary-600 rounded focus:ring-primary-500"
          >
          <span :class="{'line-through text-gray-500': item.itemCompletionStatus}">{{ item.name }}</span>
          <div class="flex space-x-2 ml-auto">
            <button
                @click="editItem(item)"
                class="text-gray-500 hover:text-primary-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
            <button
                @click="deleteItem(item.id)"
                class="text-gray-500 hover:text-danger-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Item Modal -->
    <div
        v-if="showCreateItemModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 class="text-xl font-bold mb-4">Add New Item</h2>
        <input
            v-model="newItemName"
            placeholder="Item name"
            class="w-full px-3 py-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
        <div class="flex justify-end space-x-2">
          <button
              @click="showCreateItemModal = false"
              class="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
              @click="createItem"
              class="px-4 py-2 bg-primary-500 text-white rounded hover:bg-primary-600 transition"
          >
            Add
          </button>
        </div>
      </div>
    </div>

    <!-- Edit Item Modal -->
    <div
        v-if="showEditItemModal"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
    >
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 class="text-xl font-bold mb-4">Edit Item</h2>
        <input
            v-model="editingItem.name"
            placeholder="Item name"
            class="w-full px-3 py-2 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
        <div class="flex justify-end space-x-2">
          <button
              @click="showEditItemModal = false"
              class="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
              @click="updateItem"
              class="px-4 py-2 bg-primary-500 text-white rounded hover:bg-primary-600 transition"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const authStore = useAuthStore()
const checklist = ref({})
const items = ref([])
const showCreateItemModal = ref(false)
const showEditItemModal = ref(false)
const newItemName = ref('')
const editingItem = ref({ id: null, name: '' })

// const fetchChecklist = async () => {
//   const { data } = await useFetch(`/checklist/${route.params.id}`, {
//     baseURL: useRuntimeConfig().public.apiBaseUrl,
//     headers: {
//       Authorization: `Bearer ${authStore.token}`
//     }
//   })
//   checklist.value = data.value
// }

const fetchItems = async () => {
  const res = await $fetch(`/checklist/${route.params.id}/item`, {
    baseURL: useRuntimeConfig().public.apiBaseUrl,
    headers: {
      Authorization: `Bearer ${authStore.token}`
    }
  })
  items.value = res?.data || []
}

const createItem = async () => {
  await $fetch(`/checklist/${route.params.id}/item`, {
    baseURL: useRuntimeConfig().public.apiBaseUrl,
    method: 'POST',
    headers: {
      Authorization: `Bearer ${authStore.token}`
    },
    body: { itemName: newItemName.value }
  })
  showCreateItemModal.value = false
  newItemName.value = ''
  await fetchItems()
}

const toggleItemStatus = async (itemId) => {
  await $fetch(`/checklist/${route.params.id}/item/${itemId}`, {
    baseURL: useRuntimeConfig().public.apiBaseUrl,
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${authStore.token}`
    }
  })
  await fetchItems()
}

const editItem = (item) => {
  editingItem.value = { ...item }
  showEditItemModal.value = true
}

const updateItem = async () => {
  await $fetch(`/checklist/${route.params.id}/item/rename/${editingItem.value.id}`, {
    baseURL: useRuntimeConfig().public.apiBaseUrl,
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${authStore.token}`
    },
    body: { itemName: editingItem.value.name }
  })
  showEditItemModal.value = false
  await fetchItems()
}

const deleteItem = async (itemId) => {
  if (confirm('Are you sure you want to delete this item?')) {
    await $fetch(`/checklist/${route.params.id}/item/${itemId}`, {
      baseURL: useRuntimeConfig().public.apiBaseUrl,
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${authStore.token}`
      }
    })
    await fetchItems()
  }
}

onMounted(() => {
  // fetchChecklist()
  fetchItems()
})
</script>