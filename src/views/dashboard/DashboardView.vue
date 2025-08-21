<template>
  <AppLayout>
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <!-- Page header -->
      <div class="px-4 py-6 sm:px-0">
        <div class="mb-8">
          <h1 class="text-3xl font-bold text-gray-900">
            ¡Bienvenido, {{ userName }}!
          </h1>
          <p class="mt-2 text-gray-600">
            Gestiona tus recetas y menús semanales
          </p>
        </div>

        <!-- Alertas de estado -->
        <div v-if="!groupsStore.myGroup" class="mb-8 rounded-md bg-yellow-50 p-4">
          <div class="flex">
            <div class="flex-shrink-0">
              <svg class="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
              </svg>
            </div>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-yellow-800">
                No perteneces a ningún grupo
              </h3>
              <div class="mt-2 text-sm text-yellow-700">
                <p>Para crear recetas y menús, necesitas ser parte de un grupo.</p>
              </div>
              <div class="mt-4">
                <div class="-mx-2 -my-1.5 flex">
                  <router-link
                    to="/groups"
                    class="bg-yellow-50 px-2 py-1.5 rounded-md text-sm font-medium text-yellow-800 hover:bg-yellow-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-yellow-50 focus:ring-yellow-600"
                  >
                    Explorar Grupos
                  </router-link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats cards -->
        <div v-if="groupsStore.myGroup" class="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <svg class="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">
                      Recetas Totales
                    </dt>
                    <dd class="text-lg font-medium text-gray-900">
                      {{ recipesStore.pagination.total || 0 }}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <svg class="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">
                      Menús Semanales
                    </dt>
                    <dd class="text-lg font-medium text-gray-900">
                      {{ menusStore.pagination.total || 0 }}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="p-5">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <svg class="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div class="ml-5 w-0 flex-1">
                  <dl>
                    <dt class="text-sm font-medium text-gray-500 truncate">
                      Miembros del Grupo
                    </dt>
                    <dd class="text-lg font-medium text-gray-900">
                      {{ groupsStore.myGroup?._count.users || 0 }}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Current menu section -->
        <div v-if="groupsStore.myGroup" class="mb-8">
          <div class="bg-white shadow overflow-hidden sm:rounded-md">
            <div class="px-4 py-5 sm:px-6 flex items-center justify-between">
              <div>
                <h3 class="text-lg leading-6 font-medium text-gray-900">
                  Menú Semanal Actual
                </h3>
                <p class="mt-1 max-w-2xl text-sm text-gray-500">
                  El menú activo para esta semana
                </p>
              </div>
              <router-link
                to="/menus"
                class="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Ver todos
              </router-link>
            </div>

            <div v-if="menusStore.loading" class="px-4 py-5 sm:px-6">
              <div class="animate-pulse">
                <div class="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                <div class="h-4 bg-gray-300 rounded w-1/2"></div>
              </div>
            </div>

            <div v-else-if="menusStore.activeMenu" class="px-4 py-5 sm:px-6">
              <div class="mb-4">
                <h4 class="font-medium text-gray-900">{{ menusStore.activeMenu.name }}</h4>
                <p class="text-sm text-gray-500">
                  Desde: {{ formatDate(menusStore.activeMenu.startDate) }}
                </p>
              </div>
              <router-link
                :to="{ name: 'menu-detail', params: { id: menusStore.activeMenu.id } }"
                class="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
              >
                Ver detalles →
              </router-link>
            </div>

            <div v-else class="px-4 py-5 sm:px-6">
              <p class="text-gray-500 text-center py-8">
                No hay menú semanal activo
              </p>
              <div class="text-center">
                <router-link
                  to="/menus/new"
                  class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Crear Menú Semanal
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick actions -->
        <div v-if="groupsStore.myGroup" class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="px-4 py-5 sm:p-6">
              <h3 class="text-lg font-medium text-gray-900 mb-3">
                Recetas Recientes
              </h3>
              <div v-if="recipesStore.loading" class="space-y-3">
                <div v-for="i in 3" :key="i" class="animate-pulse">
                  <div class="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                  <div class="h-3 bg-gray-300 rounded w-1/2"></div>
                </div>
              </div>
              <div v-else-if="recipesStore.recipes.length > 0" class="space-y-3">
                <div
                  v-for="recipe in recipesStore.recipes.slice(0, 3)"
                  :key="recipe.id"
                  class="flex items-center justify-between"
                >
                  <div>
                    <p class="text-sm font-medium text-gray-900">{{ recipe.name }}</p>
                    <p class="text-sm text-gray-500">{{ recipe.ingredients.length }} ingredientes</p>
                  </div>
                  <router-link
                    :to="{ name: 'recipe-detail', params: { id: recipe.id } }"
                    class="text-indigo-600 hover:text-indigo-900 text-sm"
                  >
                    Ver
                  </router-link>
                </div>
              </div>
              <div v-else class="text-center py-4">
                <p class="text-gray-500 text-sm">No hay recetas aún</p>
              </div>
              <div class="mt-4">
                <router-link
                  to="/recipes/new"
                  class="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Nueva Receta
                </router-link>
              </div>
            </div>
          </div>

          <div class="bg-white overflow-hidden shadow rounded-lg">
            <div class="px-4 py-5 sm:p-6">
              <h3 class="text-lg font-medium text-gray-900 mb-3">
                Mi Grupo: {{ groupsStore.myGroup.name }}
              </h3>
              <div v-if="groupsStore.loading" class="space-y-3">
                <div class="animate-pulse">
                  <div class="h-4 bg-gray-300 rounded w-full mb-2"></div>
                  <div class="h-3 bg-gray-300 rounded w-2/3"></div>
                </div>
              </div>
              <div v-else-if="groupsStore.myGroup" class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-500">Miembros:</span>
                  <span class="font-medium">{{ groupsStore.myGroup._count.users }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-500">Recetas:</span>
                  <span class="font-medium">{{ groupsStore.myGroup._count.recipes }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-sm text-gray-500">Menús:</span>
                  <span class="font-medium">{{ groupsStore.myGroup._count.weeklyMenus }}</span>
                </div>
              </div>
              <div class="mt-4">
                <router-link
                  to="/groups"
                  class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Gestionar Grupo
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRecipesStore } from '@/stores/recipes'
import { useMenusStore } from '@/stores/menus'
import { useGroupsStore } from '@/stores/groups'
import AppLayout from '@/components/AppLayout.vue'
import dayjs from 'dayjs'

const authStore = useAuthStore()
const recipesStore = useRecipesStore()
const menusStore = useMenusStore()
const groupsStore = useGroupsStore()

const userName = computed(() => {
  return authStore.user?.name || authStore.user?.email || 'Usuario'
})

const formatDate = (dateString: string) => {
  return dayjs(dateString).format('DD/MM/YYYY')
}

onMounted(async () => {
  // Primero cargar el grupo
  try {
    await groupsStore.fetchMyGroup()
  } catch (error: any) {
    // Si no hay grupo, no cargar el resto de datos
    return
  }
  
  // Solo si tenemos grupo, cargar el resto de datos
  if (groupsStore.myGroup) {
    try {
      // Cargar datos iniciales para el dashboard
      await Promise.all([
        recipesStore.fetchRecipes({ limit: 5 }),
        menusStore.fetchCurrentMenu(),
        menusStore.fetchMenus({ limit: 5 })
      ])
    } catch (error) {
      console.error('Error al cargar datos del dashboard:', error)
    }
  }
})
</script>
