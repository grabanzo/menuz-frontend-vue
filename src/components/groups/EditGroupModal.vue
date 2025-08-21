<template>
  <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeModal">
    <div class="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white" @click.stop>
      <div class="mt-3">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-medium text-gray-900">
            Editar Grupo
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

          <div class="bg-gray-50 p-4 rounded-md">
            <h4 class="text-sm font-medium text-gray-700 mb-2">Información del grupo</h4>
            <div class="text-sm text-gray-600 space-y-1">
              <p><span class="font-medium">Miembros:</span> {{ group._count.users }}</p>
              <p><span class="font-medium">Recetas:</span> {{ group._count.recipes }}</p>
              <p><span class="font-medium">Menús:</span> {{ group._count.weeklyMenus }}</p>
              <p><span class="font-medium">Creado:</span> {{ formatDate(group.createdAt) }}</p>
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
              :disabled="groupsStore.loading || !hasChanges"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ groupsStore.loading ? 'Guardando...' : 'Guardar Cambios' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useGroupsStore } from '@/stores/groups'
import type { GroupDetails } from '@/types/group'
import dayjs from 'dayjs'

const props = defineProps<{
  group: GroupDetails
}>()

const emit = defineEmits<{
  close: []
  updated: [group: any]
}>()

const groupsStore = useGroupsStore()

const form = ref({
  name: ''
})

const hasChanges = computed(() => {
  return form.value.name.trim() !== props.group.name
})

const formatDate = (dateString: string) => {
  return dayjs(dateString).format('DD/MM/YYYY')
}

const closeModal = () => {
  groupsStore.clearError()
  emit('close')
}

const handleSubmit = async () => {
  if (!hasChanges.value) return

  try {
    const group = await groupsStore.updateMyGroup({
      name: form.value.name.trim()
    })
    
    emit('updated', group)
  } catch (error) {
    console.error('Error al actualizar grupo:', error)
  }
}

onMounted(() => {
  form.value.name = props.group.name
})
</script>
