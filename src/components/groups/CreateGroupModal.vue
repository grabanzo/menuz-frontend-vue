<template>
  <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeModal">
    <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white" @click.stop>
      <div class="mt-3">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-medium text-gray-900">
            Crear Nuevo Grupo
          </h3>
          <button
            @click="closeModal"
            class="text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <div v-if="groupsStore.error" class="mb-4 rounded-md bg-red-50 p-4">
          <div class="text-sm text-red-700">
            {{ groupsStore.error }}
          </div>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label for="groupName" class="block text-sm font-medium text-gray-700">
              Nombre del Grupo
            </label>
            <input
              id="groupName"
              v-model="form.name"
              type="text"
              required
              maxlength="100"
              class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Ej: Familia García"
            />
          </div>

          <div class="bg-blue-50 p-4 rounded-md">
            <div class="flex">
              <svg class="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
              </svg>
              <div class="ml-3">
                <h3 class="text-sm font-medium text-blue-800">
                  Información importante
                </h3>
                <div class="mt-2 text-sm text-blue-700">
                  <ul class="list-disc list-inside space-y-1">
                    <li>Serás automáticamente agregado al grupo</li>
                    <li>Otros usuarios podrán solicitar unirse</li>
                    <li>Podrás gestionar recetas y menús del grupo</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              :disabled="groupsStore.loading || !isFormValid"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ groupsStore.loading ? 'Creando...' : 'Crear Grupo' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGroupsStore } from '@/stores/groups'

const emit = defineEmits<{
  close: []
  created: [group: any]
}>()

const groupsStore = useGroupsStore()

const form = ref({
  name: ''
})

const isFormValid = computed(() => {
  return form.value.name.trim().length > 0
})

const closeModal = () => {
  groupsStore.clearError()
  emit('close')
}

const handleSubmit = async () => {
  if (!isFormValid.value) return

  try {
    const group = await groupsStore.createGroup({
      name: form.value.name.trim()
    })
    
    emit('created', group)
  } catch (error) {
    console.error('Error al crear grupo:', error)
  }
}
</script>
