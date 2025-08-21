<template>
  <AppLayout>
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Page header -->
        <div class="flex justify-between items-center mb-8">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Menús Semanales</h1>
            <p class="mt-2 text-gray-600">
              Planifica los menús de tu grupo por semana
            </p>
          </div>
          <router-link
            v-if="groupsStore.myGroup"
            to="/menus/new"
            class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <svg class="h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Nuevo Menú
          </router-link>
        </div>

        <!-- Sin grupo -->
        <div v-if="!groupsStore.myGroup" class="text-center bg-white shadow rounded-lg p-8">
          <div class="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-gray-100">
            <svg class="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 class="mt-4 text-lg font-medium text-gray-900">Necesitas unirte a un grupo</h3>
          <p class="mt-2 text-sm text-gray-500">
            Para crear y ver menús semanales, primero debes ser parte de un grupo
          </p>
          <div class="mt-6">
            <router-link
              to="/groups"
              class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Explorar Grupos
            </router-link>
          </div>
        </div>

        <template v-else>
          <!-- Filters and search -->
          <div class="mb-6 bg-white p-4 rounded-lg shadow-sm">
            <div class="flex flex-col sm:flex-row gap-4">
              <div class="flex space-x-4">
                <div class="flex items-center">
                  <input
                    id="show-all"
                    v-model="showActiveOnly"
                    :value="false"
                    type="radio"
                    name="menu-filter"
                    class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  />
                  <label for="show-all" class="ml-2 text-sm text-gray-700">Todos los menús</label>
                </div>
                <div class="flex items-center">
                  <input
                    id="show-active"
                    v-model="showActiveOnly"
                    :value="true"
                    type="radio"
                    name="menu-filter"
                    class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  />
                  <label for="show-active" class="ml-2 text-sm text-gray-700">Solo activos</label>
                </div>
              </div>
              <div class="flex-1 sm:max-w-xs">
                <select
                  v-model="limitPerPage"
                  @change="changeLimit"
                  class="border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  <option :value="5">5 por página</option>
                  <option :value="10">10 por página</option>
                  <option :value="20">20 por página</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Error messages -->
          <div v-if="menusStore.error" class="mb-6 rounded-md bg-red-50 p-4">
            <div class="text-sm text-red-700">
              {{ menusStore.error }}
            </div>
          </div>

          <!-- Success messages -->
          <div v-if="successMessage" class="mb-6 rounded-md bg-green-50 p-4">
            <div class="text-sm text-green-700">
              {{ successMessage }}
            </div>
          </div>

          <!-- Current active menu highlight -->
          <div v-if="menusStore.activeMenu" class="mb-6 bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <div class="flex items-start">
              <div class="flex-shrink-0">
                <svg class="h-5 w-5 text-indigo-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
              </div>
              <div class="ml-3">
                <h3 class="text-sm font-medium text-indigo-800">
                  Menú Activo Actual
                </h3>
                <div class="mt-2 text-sm text-indigo-700">
                  <p>
                    <span class="font-medium">{{ menusStore.activeMenu.name }}</span> 
                    (desde {{ formatDate(menusStore.activeMenu.startDate) }})
                  </p>
                </div>
                <div class="mt-4">
                  <router-link
                    :to="{ name: 'menu-detail', params: { id: menusStore.activeMenu.id } }"
                    class="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                  >
                    Ver detalles →
                  </router-link>
                </div>
              </div>
            </div>
          </div>

          <!-- Loading state -->
          <div v-if="menusStore.loading && menusStore.menus.length === 0" class="space-y-4">
            <div v-for="i in 3" :key="i" class="bg-white p-6 rounded-lg shadow-sm animate-pulse">
              <div class="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
              <div class="h-3 bg-gray-300 rounded w-1/2 mb-4"></div>
              <div class="flex space-x-4">
                <div class="h-3 bg-gray-300 rounded w-20"></div>
                <div class="h-3 bg-gray-300 rounded w-16"></div>
                <div class="h-3 bg-gray-300 rounded w-24"></div>
              </div>
            </div>
          </div>

          <!-- Menus list -->
          <div v-else-if="menusStore.menus.length > 0" class="space-y-6">
            <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div
                v-for="menu in menusStore.menus"
                :key="menu.id"
                class="bg-white overflow-hidden shadow-sm rounded-lg hover:shadow-md transition-shadow duration-200"
                :class="{ 'ring-2 ring-indigo-500': menu.isActive }"
              >
                <div class="p-6">
                  <div class="flex items-start justify-between">
                    <div class="flex-1">
                      <div class="flex items-center">
                        <h3 class="text-lg font-medium text-gray-900">
                          {{ menu.name }}
                        </h3>
                        <span
                          v-if="menu.isActive"
                          class="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800"
                        >
                          Activo
                        </span>
                      </div>
                      <p class="mt-1 text-sm text-gray-600">
                        Inicia el {{ formatDate(menu.startDate) }}
                      </p>
                      
                      <div class="mt-4 text-sm text-gray-500">
                        <p>Creado {{ formatRelativeDate(menu.createdAt) }}</p>
                      </div>
                    </div>

                    <div class="flex flex-col space-y-2 ml-4">
                      <button
                        @click="toggleActiveStatus(menu)"
                        :disabled="menusStore.loading"
                        :class="[
                          'text-xs font-medium rounded-md px-2 py-1',
                          menu.isActive 
                            ? 'text-red-700 hover:text-red-900 bg-red-100 hover:bg-red-200' 
                            : 'text-green-700 hover:text-green-900 bg-green-100 hover:bg-green-200',
                          'disabled:opacity-50'
                        ]"
                        :title="menu.isActive ? 'Desactivar menú' : 'Activar menú'"
                      >
                        {{ menu.isActive ? 'Desactivar' : 'Activar' }}
                      </button>
                      
                      <button
                        @click="confirmDelete(menu)"
                        class="text-xs text-red-600 hover:text-red-800"
                        title="Eliminar menú"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>

                  <div class="mt-6 flex justify-between items-center">
                    <div class="text-xs text-gray-500">
                      ID: {{ menu.id.substring(0, 8) }}...
                    </div>
                    <router-link
                      :to="{ name: 'menu-detail', params: { id: menu.id } }"
                      class="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Ver Detalles
                    </router-link>
                  </div>
                </div>
              </div>
            </div>

            <!-- Pagination -->
            <div v-if="menusStore.pagination.totalPages > 1" class="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 rounded-lg shadow-sm">
              <div class="flex-1 flex justify-between sm:hidden">
                <button
                  @click="loadMenus(menusStore.pagination.page - 1)"
                  :disabled="menusStore.pagination.page <= 1 || menusStore.loading"
                  class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                <button
                  @click="loadMenus(menusStore.pagination.page + 1)"
                  :disabled="menusStore.pagination.page >= menusStore.pagination.totalPages || menusStore.loading"
                  class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Siguiente
                </button>
              </div>
              <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p class="text-sm text-gray-700">
                    Mostrando {{ ((menusStore.pagination.page - 1) * menusStore.pagination.limit) + 1 }} a 
                    {{ Math.min(menusStore.pagination.page * menusStore.pagination.limit, menusStore.pagination.total) }} 
                    de {{ menusStore.pagination.total }} menús
                  </p>
                </div>
                <div class="flex space-x-2">
                  <button
                    @click="loadMenus(menusStore.pagination.page - 1)"
                    :disabled="menusStore.pagination.page <= 1 || menusStore.loading"
                    class="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Anterior
                  </button>
                  <button
                    @click="loadMenus(menusStore.pagination.page + 1)"
                    :disabled="menusStore.pagination.page >= menusStore.pagination.totalPages || menusStore.loading"
                    class="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty state -->
          <div v-else class="text-center bg-white shadow rounded-lg p-8">
            <div class="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-gray-100">
              <svg class="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 class="mt-4 text-lg font-medium text-gray-900">
              {{ showActiveOnly ? 'No hay menús activos' : 'No hay menús aún' }}
            </h3>
            <p class="mt-2 text-sm text-gray-500">
              {{ showActiveOnly 
                ? 'No tienes ningún menú semanal activo actualmente' 
                : 'Crea tu primer menú semanal para comenzar a planificar' 
              }}
            </p>
            <div class="mt-6">
              <router-link
                to="/menus/new"
                class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <svg class="h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                Crear Menú Semanal
              </router-link>
            </div>
          </div>
        </template>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useMenusStore } from '@/stores/menus'
import { useGroupsStore } from '@/stores/groups'
import AppLayout from '@/components/AppLayout.vue'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/es'
import type { WeeklyMenu } from '@/types/menu'

// Configurar dayjs
dayjs.extend(relativeTime)
dayjs.locale('es')

const router = useRouter()
const authStore = useAuthStore()
const menusStore = useMenusStore()
const groupsStore = useGroupsStore()

const showActiveOnly = ref(false)
const limitPerPage = ref(10)
const successMessage = ref('')

const formatDate = (dateString: string) => {
  return dayjs(dateString).format('DD/MM/YYYY')
}

const formatRelativeDate = (dateString: string) => {
  return dayjs(dateString).fromNow()
}

const loadMenus = async (page: number = 1) => {
  if (!groupsStore.myGroup) return

  try {
    await menusStore.fetchMenus({
      page,
      limit: limitPerPage.value,
      isActive: showActiveOnly.value || undefined
    })
  } catch (error) {
    console.error('Error al cargar menús:', error)
  }
}

const changeLimit = () => {
  loadMenus(1)
}

const confirmDelete = (menu: WeeklyMenu) => {
  if (confirm(`¿Estás seguro de que quieres eliminar el menú "${menu.name}"?`)) {
    deleteMenu(menu.id)
  }
}

const deleteMenu = async (id: string) => {
  try {
    await menusStore.deleteMenu(id)
    successMessage.value = 'Menú eliminado exitosamente'
    setTimeout(() => {
      successMessage.value = ''
    }, 5000)
  } catch (error) {
    console.error('Error al eliminar menú:', error)
  }
}

const toggleActiveStatus = async (menu: WeeklyMenu) => {
  const action = menu.isActive ? 'desactivar' : 'activar'
  if (confirm(`¿Estás seguro de que quieres ${action} el menú "${menu.name}"?`)) {
    try {
      await menusStore.toggleActiveMenu(menu.id)
      successMessage.value = `Menú ${action === 'activar' ? 'activado' : 'desactivado'} exitosamente`
      setTimeout(() => {
        successMessage.value = ''
      }, 5000)
    } catch (error) {
      console.error('Error al cambiar estado del menú:', error)
    }
  }
}

// Watch for filter changes
watch(showActiveOnly, () => {
  loadMenus(1)
})

// Check for success message from router
onMounted(async () => {
  // Primero cargar el grupo
  try {
    await groupsStore.fetchMyGroup()
  } catch (error: any) {
    // Si no hay grupo, no cargar menús
    if (error.response?.status === 403 || error.response?.status === 404) {
      return
    }
  }

  if (groupsStore.myGroup) {
    // Cargar menú activo y lista de menús
    await Promise.all([
      menusStore.fetchCurrentMenu(),
      loadMenus()
    ])
  }
  
  // Check for success message from navigation state
  const state = router.currentRoute.value.query
  if (state.success === 'created') {
    successMessage.value = 'Menú semanal creado exitosamente'
    // Clean up the URL
    router.replace({ query: {} })
    setTimeout(() => {
      successMessage.value = ''
    }, 5000)
  }
})
</script>
