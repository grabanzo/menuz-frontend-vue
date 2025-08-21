<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <div class="border-4 border-dashed border-gray-200 rounded-lg p-6">
        <div class="max-w-2xl mx-auto">
          <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900">Mi Perfil</h1>
            <p class="mt-2 text-gray-600">Gestiona tu información personal</p>
          </div>

          <div v-if="authStore.error" class="mb-6 rounded-md bg-red-50 p-4">
            <div class="text-sm text-red-700">
              {{ authStore.error }}
            </div>
          </div>

          <div v-if="successMessage" class="mb-6 rounded-md bg-green-50 p-4">
            <div class="text-sm text-green-700">
              {{ successMessage }}
            </div>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700">
                Nombre
              </label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Tu nombre (opcional)"
              />
            </div>

            <div>
              <label for="email" class="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>

            <div class="pt-4 border-t border-gray-200">
              <div class="flex justify-between items-center">
                <button
                  type="submit"
                  :disabled="authStore.loading || !hasChanges"
                  class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {{ authStore.loading ? 'Guardando...' : 'Guardar Cambios' }}
                </button>

                <button
                  type="button"
                  @click="handleLogout"
                  class="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Cerrar Sesión
                </button>
              </div>
            </div>
          </form>

          <!-- Información del grupo -->
          <div v-if="authStore.user" class="mt-8 pt-8 border-t border-gray-200">
            <h2 class="text-xl font-semibold text-gray-900 mb-4">Grupo</h2>
            <div v-if="groupsStore.myGroup" class="bg-gray-50 p-4 rounded-lg">
              <p class="text-sm text-gray-600">Perteneces al grupo:</p>
              <p class="font-medium text-gray-900">{{ groupsStore.myGroup.name }}</p>
              <div class="mt-4">
                <button
                  @click="handleLeaveGroup"
                  :disabled="authStore.loading"
                  class="inline-flex justify-center py-2 px-4 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
                >
                  Salir del Grupo
                </button>
              </div>
            </div>
            <div v-else class="bg-yellow-50 p-4 rounded-lg">
              <p class="text-sm text-yellow-700">No perteneces a ningún grupo.</p>
              <router-link
                to="/groups"
                class="mt-2 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Explorar Grupos
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useGroupsStore } from '@/stores/groups'

const router = useRouter()
const authStore = useAuthStore()
const groupsStore = useGroupsStore()

const successMessage = ref('')

const form = ref({
  name: '',
  email: ''
})

const hasChanges = computed(() => {
  if (!authStore.user) return false
  return (
    form.value.name !== (authStore.user.name || '') ||
    form.value.email !== authStore.user.email
  )
})

const loadUserData = () => {
  if (authStore.user) {
    form.value.name = authStore.user.name || ''
    form.value.email = authStore.user.email
  }
}

const handleSubmit = async () => {
  if (!hasChanges.value) return

  try {
    await authStore.updateProfile({
      name: form.value.name || undefined,
      email: form.value.email
    })
    successMessage.value = 'Perfil actualizado exitosamente'
    setTimeout(() => {
      successMessage.value = ''
    }, 5000)
  } catch (error) {
    console.error('Error al actualizar perfil:', error)
  }
}

const handleLogout = async () => {
  try {
    await authStore.logout()
    router.push({ name: 'login' })
  } catch (error) {
    console.error('Error al cerrar sesión:', error)
  }
}

const handleLeaveGroup = async () => {
  if (!confirm('¿Estás seguro de que quieres salir del grupo?')) return

  try {
    await authStore.leaveGroup()
    successMessage.value = 'Has salido del grupo exitosamente'
    setTimeout(() => {
      successMessage.value = ''
    }, 5000)
  } catch (error) {
    console.error('Error al salir del grupo:', error)
  }
}

onMounted(async () => {
  loadUserData()
  
  // Cargar información del grupo
  try {
    await groupsStore.fetchMyGroup()
  } catch (error) {
    // Si no hay grupo, no es un error crítico en el perfil
    console.log('Usuario no tiene grupo:', error)
  }
})
</script>
