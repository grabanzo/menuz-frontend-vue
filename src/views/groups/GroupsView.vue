<template>
  <AppLayout>
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Page header -->
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">Grupos</h1>
          <p class="mt-2 text-gray-600">
            Gestiona tu grupo o explora grupos disponibles
          </p>
        </div>

        <!-- Error messages -->
        <div v-if="groupsStore.error || authStore.error" class="mb-6 rounded-md bg-red-50 p-4">
          <div class="text-sm text-red-700">
            {{ groupsStore.error || authStore.error }}
          </div>
        </div>

        <!-- Success messages -->
        <div v-if="successMessage" class="mb-6 rounded-md bg-green-50 p-4">
          <div class="text-sm text-green-700">
            {{ successMessage }}
          </div>
        </div>

        <!-- Mi grupo actual -->
        <div v-if="groupsStore.myGroup" class="mb-8">
          <div class="bg-white shadow overflow-hidden sm:rounded-lg">
            <div class="px-4 py-5 sm:px-6 flex items-center justify-between">
              <div>
                <h3 class="text-lg leading-6 font-medium text-gray-900">
                  Mi Grupo
                </h3>
                <p class="mt-1 max-w-2xl text-sm text-gray-500">
                  Información de tu grupo actual
                </p>
              </div>
              <div class="flex space-x-3">
                <button
                  @click="showEditGroupModal = true"
                  class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Editar
                </button>
                <button
                  @click="confirmDeleteGroup"
                  class="inline-flex items-center px-3 py-2 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Eliminar
                </button>
              </div>
            </div>

            <div v-if="groupsStore.loading && !groupsStore.myGroup" class="px-4 py-5 sm:px-6">
              <div class="animate-pulse">
                <div class="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
                <div class="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
                <div class="h-4 bg-gray-300 rounded w-2/3"></div>
              </div>
            </div>

            <div v-else-if="groupsStore.myGroup" class="px-4 py-5 sm:px-6">
              <dl class="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                <div>
                  <dt class="text-sm font-medium text-gray-500">Nombre del grupo</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ groupsStore.myGroup.name }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Miembros</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ groupsStore.myGroup._count.users }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Recetas</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ groupsStore.myGroup._count.recipes }}</dd>
                </div>
                <div>
                  <dt class="text-sm font-medium text-gray-500">Menús semanales</dt>
                  <dd class="mt-1 text-sm text-gray-900">{{ groupsStore.myGroup._count.weeklyMenus }}</dd>
                </div>
              </dl>

              <!-- Lista de miembros -->
              <div v-if="groupsStore.myGroup.users && groupsStore.myGroup.users.length > 0" class="mt-6">
                <h4 class="text-sm font-medium text-gray-500 mb-3">Miembros del grupo</h4>
                <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div
                    v-for="user in groupsStore.myGroup.users"
                    :key="user.id"
                    class="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div class="flex-shrink-0">
                      <div class="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center">
                        <span class="text-sm font-medium text-white">
                          {{ getUserInitial(user) }}
                        </span>
                      </div>
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-medium text-gray-900 truncate">
                        {{ user.name || 'Sin nombre' }}
                      </p>
                      <p class="text-sm text-gray-500 truncate">
                        {{ user.email }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Cargando grupo -->
        <div v-else-if="groupsStore.loading" class="mb-8">
          <div class="bg-white shadow rounded-lg p-8">
            <div class="animate-pulse">
              <div class="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
              <div class="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
              <div class="h-4 bg-gray-300 rounded w-2/3"></div>
            </div>
          </div>
        </div>

        <!-- Sin grupo -->
        <div v-else-if="!groupsStore.myGroup && !groupsStore.loading" class="mb-8">
          <div class="text-center bg-white shadow rounded-lg p-8">
            <div class="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-gray-100">
              <svg class="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 class="mt-4 text-lg font-medium text-gray-900">No perteneces a ningún grupo</h3>
            <p class="mt-2 text-sm text-gray-500">
              Crea un nuevo grupo o únete a uno existente para comenzar
            </p>
            <div class="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                @click="showCreateGroupModal = true"
                class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Crear Grupo
              </button>
              <button
                @click="() => loadAvailableGroups()"
                class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Explorar Grupos
              </button>
            </div>
          </div>
        </div>

        <!-- Grupos disponibles (cuando no tienes grupo) -->
        <div v-if="!groupsStore.myGroup && groupsStore.availableGroups.length > 0" class="mb-8">
          <div class="bg-white shadow overflow-hidden sm:rounded-md">
            <div class="px-4 py-5 sm:px-6">
              <h3 class="text-lg leading-6 font-medium text-gray-900">
                Grupos Disponibles
              </h3>
              <p class="mt-1 max-w-2xl text-sm text-gray-500">
                Explora y únete a grupos existentes
              </p>
            </div>
            <ul class="divide-y divide-gray-200">
              <li
                v-for="group in groupsStore.availableGroups"
                :key="group.id"
                class="px-4 py-4 flex items-center justify-between hover:bg-gray-50"
              >
                <div class="flex-1">
                  <div class="flex items-center">
                    <p class="text-sm font-medium text-gray-900">{{ group.name }}</p>
                    <div class="ml-4 flex space-x-4 text-sm text-gray-500">
                      <span>{{ group._count.users }} miembros</span>
                      <span>{{ group._count.recipes }} recetas</span>
                      <span>{{ group._count.weeklyMenus }} menús</span>
                    </div>
                  </div>
                  <p class="text-sm text-gray-500">
                    Creado {{ formatDate(group.createdAt) }}
                  </p>
                </div>
                <button
                  @click="confirmJoinGroup(group)"
                  :disabled="groupsStore.loading"
                  class="ml-4 inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                >
                  Unirse
                </button>
              </li>
            </ul>

            <!-- Paginación -->
            <div v-if="groupsStore.pagination.totalPages > 1" class="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
              <div class="flex justify-between items-center">
                <div class="text-sm text-gray-700">
                  Mostrando {{ ((groupsStore.pagination.page - 1) * groupsStore.pagination.limit) + 1 }} a 
                  {{ Math.min(groupsStore.pagination.page * groupsStore.pagination.limit, groupsStore.pagination.total) }} 
                  de {{ groupsStore.pagination.total }} grupos
                </div>
                <div class="flex space-x-2">
                                <button
                @click="() => loadAvailableGroups(groupsStore.pagination.page - 1)"
                :disabled="groupsStore.pagination.page <= 1 || groupsStore.loading"
                class="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              <button
                @click="() => loadAvailableGroups(groupsStore.pagination.page + 1)"
                :disabled="groupsStore.pagination.page >= groupsStore.pagination.totalPages || groupsStore.loading"
                class="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Siguiente
              </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal crear grupo -->
        <CreateGroupModal
          v-if="showCreateGroupModal"
          @close="showCreateGroupModal = false"
          @created="handleGroupCreated"
        />

        <!-- Modal editar grupo -->
        <EditGroupModal
          v-if="showEditGroupModal && groupsStore.myGroup"
          :group="groupsStore.myGroup"
          @close="showEditGroupModal = false"
          @updated="handleGroupUpdated"
        />
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useGroupsStore } from '@/stores/groups'
import AppLayout from '@/components/AppLayout.vue'
import CreateGroupModal from '@/components/groups/CreateGroupModal.vue'
import EditGroupModal from '@/components/groups/EditGroupModal.vue'
import { formatDate } from '@/utils/formatters'
import type { GroupDetails, GroupUser } from '@/types/group'

const authStore = useAuthStore()
const groupsStore = useGroupsStore()

const showCreateGroupModal = ref(false)
const showEditGroupModal = ref(false)
const successMessage = ref('')

const getUserInitial = (user: GroupUser) => {
  if (user.name) {
    return user.name.charAt(0).toUpperCase()
  }
  return user.email.charAt(0).toUpperCase()
}



const loadAvailableGroups = async (page: number = 1) => {
  try {
    await groupsStore.fetchAvailableGroups({
      page,
      limit: 10
    })
  } catch (error) {
    console.error('Error al cargar grupos disponibles:', error)
  }
}

const confirmJoinGroup = (group: GroupDetails) => {
  if (confirm(`¿Quieres unirte al grupo "${group.name}"?`)) {
    joinGroup(group.id)
  }
}

const joinGroup = async (groupId: string) => {
  try {
    await authStore.joinGroup(groupId)
    successMessage.value = 'Te has unido al grupo exitosamente'
    
    // Limpiar lista de grupos disponibles
    groupsStore.availableGroups = []
    
    // Cargar información del nuevo grupo
    await groupsStore.fetchMyGroup()
    
    setTimeout(() => {
      successMessage.value = ''
    }, 5000)
  } catch (error) {
    console.error('Error al unirse al grupo:', error)
  }
}

const confirmDeleteGroup = () => {
  if (confirm('¿Estás seguro de que quieres eliminar este grupo? Esta acción no se puede deshacer.')) {
    deleteGroup()
  }
}

const deleteGroup = async () => {
  try {
    await groupsStore.deleteMyGroup()
    successMessage.value = 'Grupo eliminado exitosamente'
    
    // Actualizar usuario para reflejar que ya no tiene grupo
    await authStore.fetchProfile()
    
    setTimeout(() => {
      successMessage.value = ''
    }, 5000)
  } catch (error) {
    console.error('Error al eliminar grupo:', error)
  }
}

const handleGroupCreated = async () => {
  showCreateGroupModal.value = false
  successMessage.value = 'Grupo creado exitosamente'
  
  // Actualizar perfil del usuario
  await authStore.fetchProfile()
  
  setTimeout(() => {
    successMessage.value = ''
  }, 5000)
}

const handleGroupUpdated = () => {
  showEditGroupModal.value = false
  successMessage.value = 'Grupo actualizado exitosamente'
  
  setTimeout(() => {
    successMessage.value = ''
  }, 5000)
}

onMounted(async () => {
  // Intentar cargar mi grupo primero
  try {
    await groupsStore.fetchMyGroup()
    
    // Opcional: Actualizar perfil para mantener sincronizado authStore (pero no es crítico)
    try {
      await authStore.fetchProfile()
    } catch (profileError) {
      console.warn('No se pudo actualizar el perfil, pero el grupo se cargó correctamente:', profileError)
    }
    
  } catch (error: any) {
    console.error('Error al cargar mi grupo:', error)
    
    // Si obtenemos 403/404, significa que el usuario no tiene grupo
    if (error.response?.status === 403 || error.response?.status === 404) {
      loadAvailableGroups()
    }
    // Para otros errores (500, network, etc.), solo mostrar el error
  }
})
</script>
