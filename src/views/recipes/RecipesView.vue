<template>
  <AppLayout>
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Page header -->
        <div class="flex justify-between items-center mb-8">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Recetas</h1>
            <p class="mt-2 text-gray-600">
              Gestiona las recetas de tu grupo
            </p>
          </div>
          <router-link
            v-if="groupsStore.myGroup"
            to="/recipes/new"
            class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <svg class="h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Nueva Receta
          </router-link>
        </div>

        <!-- Sin grupo -->
        <div v-if="!groupsStore.myGroup" class="text-center bg-white shadow rounded-lg p-8">
          <div class="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-gray-100">
            <svg class="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 class="mt-4 text-lg font-medium text-gray-900">Necesitas unirte a un grupo</h3>
          <p class="mt-2 text-sm text-gray-500">
            Para crear y ver recetas, primero debes ser parte de un grupo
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
          <!-- Search and filters -->
          <div class="mb-6 bg-white p-4 rounded-lg shadow-sm">
            <div class="flex flex-col sm:flex-row gap-4">
              <div class="flex-1">
                <input
                  v-model="searchQuery"
                  @input="debouncedSearch"
                  type="text"
                  placeholder="Buscar recetas..."
                  class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
              <div class="flex space-x-2">
                <select
                  v-model="limitPerPage"
                  @change="changeLimit"
                  class="border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                >
                  <option :value="10">10 por página</option>
                  <option :value="20">20 por página</option>
                  <option :value="50">50 por página</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Error messages -->
          <div v-if="recipesStore.error" class="mb-6 rounded-md bg-red-50 p-4">
            <div class="text-sm text-red-700">
              {{ recipesStore.error }}
            </div>
          </div>

          <!-- Success messages -->
          <div v-if="successMessage" class="mb-6 rounded-md bg-green-50 p-4">
            <div class="text-sm text-green-700">
              {{ successMessage }}
            </div>
          </div>

          <!-- Loading state -->
          <div v-if="recipesStore.loading && recipesStore.recipes.length === 0" class="space-y-4">
            <div v-for="i in 6" :key="i" class="bg-white p-6 rounded-lg shadow-sm animate-pulse">
              <div class="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
              <div class="h-3 bg-gray-300 rounded w-1/2 mb-4"></div>
              <div class="space-y-2">
                <div class="h-3 bg-gray-300 rounded w-full"></div>
                <div class="h-3 bg-gray-300 rounded w-5/6"></div>
              </div>
            </div>
          </div>

          <!-- Recipes grid -->
          <div v-else-if="recipesStore.recipes.length > 0" class="space-y-6">
            <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div
                v-for="recipe in recipesStore.recipes"
                :key="recipe.id"
                class="bg-white overflow-hidden shadow-sm rounded-lg hover:shadow-md transition-shadow duration-200"
              >
                <div class="p-6">
                  <div class="flex items-start justify-between">
                    <div class="flex-1">
                      <h3 class="text-lg font-medium text-gray-900 mb-2">
                        {{ recipe.name }}
                      </h3>
                      <p v-if="recipe.description" class="text-sm text-gray-600 mb-3 line-clamp-2">
                        {{ recipe.description }}
                      </p>
                      <div class="flex items-center text-sm text-gray-500 mb-4">
                        <svg class="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                        {{ recipe.ingredients.length }} ingredientes
                      </div>
                    </div>
                    <div class="flex flex-col space-y-2 ml-4">
                      <button
                        @click="confirmDelete(recipe)"
                        class="text-red-600 hover:text-red-800 text-sm"
                        title="Eliminar receta"
                      >
                        <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  
                  <div class="flex justify-between items-center">
                    <span class="text-xs text-gray-500">
                      {{ formatDate(recipe.createdAt) }}
                    </span>
                    <div class="flex space-x-2">
                      <router-link
                        :to="{ name: 'recipe-edit', params: { id: recipe.id } }"
                        class="inline-flex items-center px-2.5 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        Editar
                      </router-link>
                      <router-link
                        :to="{ name: 'recipe-detail', params: { id: recipe.id } }"
                        class="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                      >
                        Ver detalles
                      </router-link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Pagination -->
            <div v-if="recipesStore.pagination.totalPages > 1" class="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 rounded-lg shadow-sm">
              <div class="flex-1 flex justify-between sm:hidden">
                <button
                  @click="() => loadRecipes(recipesStore.pagination.page - 1)"
                  :disabled="recipesStore.pagination.page <= 1 || recipesStore.loading"
                  class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                <button
                  @click="() => loadRecipes(recipesStore.pagination.page + 1)"
                  :disabled="recipesStore.pagination.page >= recipesStore.pagination.totalPages || recipesStore.loading"
                  class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Siguiente
                </button>
              </div>
              <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p class="text-sm text-gray-700">
                    Mostrando {{ ((recipesStore.pagination.page - 1) * recipesStore.pagination.limit) + 1 }} a 
                    {{ Math.min(recipesStore.pagination.page * recipesStore.pagination.limit, recipesStore.pagination.total) }} 
                    de {{ recipesStore.pagination.total }} recetas
                  </p>
                </div>
                <div>
                  <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <button
                      @click="() => loadRecipes(recipesStore.pagination.page - 1)"
                      :disabled="recipesStore.pagination.page <= 1 || recipesStore.loading"
                      class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd" />
                      </svg>
                    </button>
                    
                    <!-- Page numbers -->
                    <template v-for="page in getVisiblePages()" :key="page">
                      <button
                        v-if="page !== '...'"
                        @click="() => loadRecipes(page as number)"
                        :class="[
                          'relative inline-flex items-center px-4 py-2 border text-sm font-medium',
                          page === recipesStore.pagination.page
                            ? 'z-10 bg-indigo-50 border-indigo-500 text-indigo-600'
                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                        ]"
                      >
                        {{ page }}
                      </button>
                      <span
                        v-else
                        class="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700"
                      >
                        ...
                      </span>
                    </template>
                    
                    <button
                      @click="() => loadRecipes(recipesStore.pagination.page + 1)"
                      :disabled="recipesStore.pagination.page >= recipesStore.pagination.totalPages || recipesStore.loading"
                      class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                      </svg>
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty state -->
          <div v-else class="text-center bg-white shadow rounded-lg p-8">
            <div class="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-gray-100">
              <svg class="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 class="mt-4 text-lg font-medium text-gray-900">
              {{ searchQuery ? 'No se encontraron recetas' : 'No hay recetas aún' }}
            </h3>
            <p class="mt-2 text-sm text-gray-500">
              {{ searchQuery ? 'Intenta con otros términos de búsqueda' : 'Crea tu primera receta para comenzar' }}
            </p>
            <div class="mt-6">
              <router-link
                v-if="!searchQuery"
                to="/recipes/new"
                class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <svg class="h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                Nueva Receta
              </router-link>
              <button
                v-else
                @click="clearSearch"
                class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Limpiar búsqueda
              </button>
            </div>
          </div>
        </template>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useRecipesStore } from '@/stores/recipes'
import { useGroupsStore } from '@/stores/groups'
import AppLayout from '@/components/AppLayout.vue'
import dayjs from 'dayjs'
import type { Recipe } from '@/types/recipe'

const router = useRouter()
const authStore = useAuthStore()
const recipesStore = useRecipesStore()
const groupsStore = useGroupsStore()

const searchQuery = ref('')
const limitPerPage = ref(20)
const successMessage = ref('')

// Debounced search
let searchTimeout: number | null = null
const debouncedSearch = () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
  searchTimeout = setTimeout(() => {
    loadRecipes(1)
  }, 500)
}

const formatDate = (dateString: string) => {
  return dayjs(dateString).format('DD/MM/YYYY')
}

const loadRecipes = async (page: number = 1) => {
  if (!groupsStore.myGroup) return

  try {
    await recipesStore.fetchRecipes({
      page,
      limit: limitPerPage.value,
      search: searchQuery.value.trim() || undefined
    })
  } catch (error) {
    console.error('Error al cargar recetas:', error)
  }
}

const changeLimit = () => {
  loadRecipes(1)
}

const clearSearch = () => {
  searchQuery.value = ''
  loadRecipes(1)
}

const confirmDelete = (recipe: Recipe) => {
  if (confirm(`¿Estás seguro de que quieres eliminar la receta "${recipe.name}"?`)) {
    deleteRecipe(recipe.id)
  }
}

const deleteRecipe = async (id: string) => {
  try {
    await recipesStore.deleteRecipe(id)
    successMessage.value = 'Receta eliminada exitosamente'
    setTimeout(() => {
      successMessage.value = ''
    }, 5000)
  } catch (error) {
    console.error('Error al eliminar receta:', error)
  }
}

const getVisiblePages = () => {
  const current = recipesStore.pagination.page
  const total = recipesStore.pagination.totalPages
  const pages = []
  
  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    if (current <= 4) {
      for (let i = 1; i <= 5; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(total)
    } else if (current >= total - 3) {
      pages.push(1)
      pages.push('...')
      for (let i = total - 4; i <= total; i++) {
        pages.push(i)
      }
    } else {
      pages.push(1)
      pages.push('...')
      for (let i = current - 1; i <= current + 1; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(total)
    }
  }
  
  return pages
}

// Check for success message from router
onMounted(async () => {
  // Primero cargar el grupo
  try {
    await groupsStore.fetchMyGroup()
  } catch (error: any) {
    // Si no hay grupo, no cargar recetas
    if (error.response?.status === 403 || error.response?.status === 404) {
      return
    }
  }

  if (groupsStore.myGroup) {
    await loadRecipes()
  }
  
  // Check for success message from navigation state
  const state = router.currentRoute.value.query
  if (state.success === 'created') {
    successMessage.value = 'Receta creada exitosamente'
    // Clean up the URL
    router.replace({ query: {} })
    setTimeout(() => {
      successMessage.value = ''
    }, 5000)
  } else if (state.success === 'updated') {
    successMessage.value = 'Receta actualizada exitosamente'
    router.replace({ query: {} })
    setTimeout(() => {
      successMessage.value = ''
    }, 5000)
  }
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
