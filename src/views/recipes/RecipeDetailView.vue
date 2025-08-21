<template>
  <AppLayout>
    <div class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Loading state -->
        <div v-if="recipesStore.loading && !recipesStore.currentRecipe" class="animate-pulse">
          <div class="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
          <div class="h-4 bg-gray-300 rounded w-1/2 mb-6"></div>
          <div class="bg-white shadow rounded-lg p-6">
            <div class="space-y-3">
              <div class="h-4 bg-gray-300 rounded w-full"></div>
              <div class="h-4 bg-gray-300 rounded w-5/6"></div>
              <div class="h-4 bg-gray-300 rounded w-4/6"></div>
            </div>
          </div>
        </div>

        <!-- Error state -->
        <div v-else-if="recipesStore.error" class="text-center py-8">
          <div class="rounded-md bg-red-50 p-4 mb-4">
            <div class="text-sm text-red-700">
              {{ recipesStore.error }}
            </div>
          </div>
          <router-link
            to="/recipes"
            class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            ← Volver a recetas
          </router-link>
        </div>

        <!-- Recipe content -->
        <div v-else-if="recipesStore.currentRecipe" class="space-y-6">
          <!-- Header -->
          <div class="flex justify-between items-start">
            <div class="flex-1">
              <nav class="flex mb-4" aria-label="Breadcrumb">
                <ol class="flex items-center space-x-4">
                  <li>
                    <router-link to="/recipes" class="text-gray-400 hover:text-gray-500">
                      <span class="sr-only">Recetas</span>
                      <svg class="flex-shrink-0 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L9 5.414V17a1 1 0 102 0V5.414l5.293 5.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                    </router-link>
                  </li>
                  <li>
                    <div class="flex items-center">
                      <svg class="flex-shrink-0 h-5 w-5 text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
                      </svg>
                      <router-link to="/recipes" class="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700">
                        Recetas
                      </router-link>
                    </div>
                  </li>
                  <li>
                    <div class="flex items-center">
                      <svg class="flex-shrink-0 h-5 w-5 text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
                      </svg>
                      <span class="ml-4 text-sm font-medium text-gray-500" aria-current="page">
                        {{ recipesStore.currentRecipe.name }}
                      </span>
                    </div>
                  </li>
                </ol>
              </nav>

              <h1 class="text-3xl font-bold text-gray-900 mb-2">
                {{ recipesStore.currentRecipe.name }}
              </h1>
              
              <div class="flex items-center text-sm text-gray-500 space-x-4">
                <span>{{ recipesStore.currentRecipe.ingredients.length }} ingredientes</span>
                <span>•</span>
                <span>Grupo: {{ recipesStore.currentRecipe.group.name }}</span>
                <span>•</span>
                <span>Creado {{ formatDate(recipesStore.currentRecipe.createdAt) }}</span>
              </div>
            </div>

            <div class="flex space-x-3 ml-6">
              <router-link
                :to="{ name: 'recipe-edit', params: { id: recipesStore.currentRecipe.id } }"
                class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <svg class="h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Editar
              </router-link>
              <button
                @click="confirmDelete"
                class="inline-flex items-center px-4 py-2 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <svg class="h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Eliminar
              </button>
            </div>
          </div>

          <!-- Description -->
          <div v-if="recipesStore.currentRecipe.description" class="bg-white shadow rounded-lg p-6">
            <h2 class="text-lg font-medium text-gray-900 mb-3">Descripción</h2>
            <p class="text-gray-700 leading-relaxed">
              {{ recipesStore.currentRecipe.description }}
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Ingredients -->
            <div class="bg-white shadow rounded-lg p-6">
              <h2 class="text-lg font-medium text-gray-900 mb-4">
                Ingredientes ({{ recipesStore.currentRecipe.ingredients.length }})
              </h2>
              <ul class="space-y-3">
                <li
                  v-for="(ingredient, index) in recipesStore.currentRecipe.ingredients"
                  :key="index"
                  class="flex items-start"
                >
                  <div class="flex-shrink-0 h-5 w-5 rounded-full bg-indigo-100 flex items-center justify-center mt-0.5">
                    <span class="text-xs font-medium text-indigo-600">{{ index + 1 }}</span>
                  </div>
                  <div class="ml-3 flex-1">
                    <div class="text-sm">
                      <span class="font-medium text-gray-900">{{ ingredient.quantity }}</span>
                      <span class="text-gray-600 ml-1">{{ ingredient.unit }}</span>
                      <span class="text-gray-900 ml-2">{{ ingredient.name }}</span>
                    </div>
                    <div v-if="ingredient.notes" class="text-xs text-gray-500 mt-1">
                      {{ ingredient.notes }}
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <!-- Instructions -->
            <div v-if="recipesStore.currentRecipe.instructions" class="bg-white shadow rounded-lg p-6">
              <h2 class="text-lg font-medium text-gray-900 mb-4">Instrucciones</h2>
              <div class="prose prose-sm max-w-none">
                <div class="whitespace-pre-wrap text-gray-700 leading-relaxed">{{ recipesStore.currentRecipe.instructions }}</div>
              </div>
            </div>

            <!-- Recipe info card when no instructions -->
            <div v-else class="bg-gray-50 rounded-lg p-6 flex items-center justify-center">
              <div class="text-center">
                <svg class="mx-auto h-12 w-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 class="mt-2 text-sm font-medium text-gray-900">Sin instrucciones</h3>
                <p class="mt-1 text-sm text-gray-500">
                  Esta receta no tiene instrucciones detalladas
                </p>
                <div class="mt-6">
                  <router-link
                    :to="{ name: 'recipe-edit', params: { id: recipesStore.currentRecipe.id } }"
                    class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                  >
                    Agregar instrucciones
                  </router-link>
                </div>
              </div>
            </div>
          </div>

          <!-- Recipe meta info -->
          <div class="bg-white shadow rounded-lg p-6">
            <h2 class="text-lg font-medium text-gray-900 mb-4">Información adicional</h2>
            <dl class="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <dt class="text-sm font-medium text-gray-500">Fecha de creación</dt>
                <dd class="mt-1 text-sm text-gray-900">{{ formatDate(recipesStore.currentRecipe.createdAt) }}</dd>
              </div>
              <div>
                <dt class="text-sm font-medium text-gray-500">Última actualización</dt>
                <dd class="mt-1 text-sm text-gray-900">{{ formatDate(recipesStore.currentRecipe.updatedAt) }}</dd>
              </div>
              <div>
                <dt class="text-sm font-medium text-gray-500">Grupo</dt>
                <dd class="mt-1 text-sm text-gray-900">{{ recipesStore.currentRecipe.group.name }}</dd>
              </div>
            </dl>
          </div>
        </div>

        <!-- Not found state -->
        <div v-else class="text-center py-8">
          <div class="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-gray-100">
            <svg class="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 class="mt-4 text-lg font-medium text-gray-900">Receta no encontrada</h3>
          <p class="mt-2 text-sm text-gray-500">
            La receta que buscas no existe o no tienes permisos para verla
          </p>
          <div class="mt-6">
            <router-link
              to="/recipes"
              class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Ver todas las recetas
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRecipesStore } from '@/stores/recipes'
import AppLayout from '@/components/AppLayout.vue'
import dayjs from 'dayjs'

const route = useRoute()
const router = useRouter()
const recipesStore = useRecipesStore()

const recipeId = route.params.id as string

const formatDate = (dateString: string) => {
  return dayjs(dateString).format('DD/MM/YYYY [a las] HH:mm')
}

const confirmDelete = () => {
  if (!recipesStore.currentRecipe) return
  
  if (confirm(`¿Estás seguro de que quieres eliminar la receta "${recipesStore.currentRecipe.name}"?`)) {
    deleteRecipe()
  }
}

const deleteRecipe = async () => {
  if (!recipesStore.currentRecipe) return

  try {
    await recipesStore.deleteRecipe(recipesStore.currentRecipe.id)
    router.push({ name: 'recipes', query: { success: 'deleted' } })
  } catch (error) {
    console.error('Error al eliminar receta:', error)
  }
}

onMounted(async () => {
  if (recipeId) {
    try {
      await recipesStore.fetchRecipe(recipeId)
    } catch (error) {
      console.error('Error al cargar receta:', error)
    }
  }
})

onUnmounted(() => {
  // Limpiar la receta actual cuando salgamos de la vista
  recipesStore.setCurrentRecipe(null)
})
</script>
