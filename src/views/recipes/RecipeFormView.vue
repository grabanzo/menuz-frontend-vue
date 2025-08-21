<template>
  <AppLayout>
    <div class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Header -->
        <div class="mb-8">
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
                    {{ isEditing ? 'Editar' : 'Nueva receta' }}
                  </span>
                </div>
              </li>
            </ol>
          </nav>

          <h1 class="text-3xl font-bold text-gray-900">
            {{ isEditing ? 'Editar Receta' : 'Nueva Receta' }}
          </h1>
          <p class="mt-2 text-gray-600">
            {{ isEditing ? 'Actualiza la información de tu receta' : 'Crea una nueva receta para tu grupo' }}
          </p>
        </div>

        <!-- Loading state -->
        <div v-if="recipesStore.loading && isEditing && !recipesStore.currentRecipe" class="bg-white shadow rounded-lg p-6">
          <div class="animate-pulse space-y-4">
            <div class="h-4 bg-gray-300 rounded w-3/4"></div>
            <div class="h-4 bg-gray-300 rounded w-1/2"></div>
            <div class="h-20 bg-gray-300 rounded"></div>
            <div class="space-y-2">
              <div class="h-4 bg-gray-300 rounded"></div>
              <div class="h-4 bg-gray-300 rounded w-5/6"></div>
            </div>
          </div>
        </div>

        <!-- Error messages -->
        <div v-if="recipesStore.error" class="mb-6 rounded-md bg-red-50 p-4">
          <div class="text-sm text-red-700">
            {{ recipesStore.error }}
          </div>
        </div>

        <!-- Form -->
        <div v-else class="bg-white shadow rounded-lg">
          <form @submit.prevent="handleSubmit" class="space-y-6 p-6">
            <!-- Recipe Name -->
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700">
                Nombre de la receta *
              </label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                maxlength="200"
                class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Ej: Pasta con salsa de tomate"
              />
            </div>

            <!-- Description -->
            <div>
              <label for="description" class="block text-sm font-medium text-gray-700">
                Descripción
              </label>
              <textarea
                id="description"
                v-model="form.description"
                rows="3"
                maxlength="1000"
                class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Describe brevemente tu receta (opcional)"
              ></textarea>
              <p class="mt-2 text-sm text-gray-500">
                {{ form.description.length }}/1000 caracteres
              </p>
            </div>

            <!-- Ingredients -->
            <div>
              <div class="flex justify-between items-center mb-4">
                <label class="block text-sm font-medium text-gray-700">
                  Ingredientes *
                </label>
                <button
                  type="button"
                  @click="addIngredient"
                  class="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <svg class="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Agregar ingrediente
                </button>
              </div>

              <div class="space-y-4">
                <div
                  v-for="(ingredient, index) in form.ingredients"
                  :key="index"
                  class="grid grid-cols-12 gap-4 items-start p-4 border border-gray-200 rounded-lg"
                >
                  <!-- Name -->
                  <div class="col-span-12 sm:col-span-4">
                    <label :for="`ingredient-name-${index}`" class="block text-xs font-medium text-gray-700 mb-1">
                      Ingrediente
                    </label>
                    <input
                      :id="`ingredient-name-${index}`"
                      v-model="ingredient.name"
                      type="text"
                      required
                      class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="Ej: Pasta"
                    />
                  </div>

                  <!-- Quantity -->
                  <div class="col-span-6 sm:col-span-2">
                    <label :for="`ingredient-quantity-${index}`" class="block text-xs font-medium text-gray-700 mb-1">
                      Cantidad
                    </label>
                    <input
                      :id="`ingredient-quantity-${index}`"
                      v-model="ingredient.quantity"
                      type="text"
                      required
                      class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="200"
                    />
                  </div>

                  <!-- Unit -->
                  <div class="col-span-6 sm:col-span-2">
                    <label :for="`ingredient-unit-${index}`" class="block text-xs font-medium text-gray-700 mb-1">
                      Unidad
                    </label>
                    <input
                      :id="`ingredient-unit-${index}`"
                      v-model="ingredient.unit"
                      type="text"
                      required
                      class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="g"
                    />
                  </div>

                  <!-- Notes -->
                  <div class="col-span-10 sm:col-span-3">
                    <label :for="`ingredient-notes-${index}`" class="block text-xs font-medium text-gray-700 mb-1">
                      Notas (opcional)
                    </label>
                    <input
                      :id="`ingredient-notes-${index}`"
                      v-model="ingredient.notes"
                      type="text"
                      class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      placeholder="al dente, cortado fino..."
                    />
                  </div>

                  <!-- Remove button -->
                  <div class="col-span-2 sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      @click="removeIngredient(index)"
                      :disabled="form.ingredients.length <= 1"
                      class="mt-5 p-2 text-red-600 hover:text-red-800 disabled:text-gray-400 disabled:cursor-not-allowed"
                      title="Eliminar ingrediente"
                    >
                      <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <p class="mt-2 text-sm text-gray-500">
                {{ form.ingredients.length }}/50 ingredientes
              </p>
            </div>

            <!-- Instructions -->
            <div>
              <label for="instructions" class="block text-sm font-medium text-gray-700">
                Instrucciones de preparación
              </label>
              <textarea
                id="instructions"
                v-model="form.instructions"
                rows="8"
                maxlength="5000"
                class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Describe paso a paso cómo preparar la receta..."
              ></textarea>
              <p class="mt-2 text-sm text-gray-500">
                {{ form.instructions.length }}/5000 caracteres
              </p>
            </div>

            <!-- Form actions -->
            <div class="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <router-link
                to="/recipes"
                class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Cancelar
              </router-link>
              <button
                type="submit"
                :disabled="recipesStore.loading || !isFormValid"
                class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span v-if="recipesStore.loading" class="mr-2">
                  <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
                {{ recipesStore.loading 
                  ? (isEditing ? 'Actualizando...' : 'Creando...') 
                  : (isEditing ? 'Actualizar Receta' : 'Crear Receta') 
                }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRecipesStore } from '@/stores/recipes'
import AppLayout from '@/components/AppLayout.vue'
import type { Ingredient } from '@/types/recipe'

const route = useRoute()
const router = useRouter()
const recipesStore = useRecipesStore()

const recipeId = route.params.id as string
const isEditing = computed(() => !!recipeId)

const form = reactive({
  name: '',
  description: '',
  instructions: '',
  ingredients: [
    { name: '', quantity: '', unit: '', notes: '' }
  ] as Ingredient[]
})

const isFormValid = computed(() => {
  const hasName = form.name.trim().length > 0
  const hasValidIngredients = form.ingredients.length > 0 && 
    form.ingredients.every(ingredient => 
      ingredient.name.trim() && 
      ingredient.quantity.trim() && 
      ingredient.unit.trim()
    )
  
  return hasName && hasValidIngredients
})

const addIngredient = () => {
  if (form.ingredients.length < 50) {
    form.ingredients.push({ name: '', quantity: '', unit: '', notes: '' })
  }
}

const removeIngredient = (index: number) => {
  if (form.ingredients.length > 1) {
    form.ingredients.splice(index, 1)
  }
}

const loadRecipeData = () => {
  if (recipesStore.currentRecipe) {
    form.name = recipesStore.currentRecipe.name
    form.description = recipesStore.currentRecipe.description || ''
    form.instructions = recipesStore.currentRecipe.instructions || ''
    form.ingredients = recipesStore.currentRecipe.ingredients.map(ingredient => ({ ...ingredient }))
  }
}

const handleSubmit = async () => {
  if (!isFormValid.value) return

  const recipeData = {
    name: form.name.trim(),
    description: form.description.trim() || undefined,
    instructions: form.instructions.trim() || undefined,
    ingredients: form.ingredients.map(ingredient => ({
      name: ingredient.name.trim(),
      quantity: ingredient.quantity.trim(),
      unit: ingredient.unit.trim(),
      notes: ingredient.notes?.trim() || undefined
    }))
  }

  try {
    if (isEditing.value) {
      await recipesStore.updateRecipe(recipeId, recipeData)
      router.push({ 
        name: 'recipe-detail', 
        params: { id: recipeId },
        query: { success: 'updated' }
      })
    } else {
      const recipe = await recipesStore.createRecipe(recipeData)
      router.push({ 
        name: 'recipe-detail', 
        params: { id: recipe.id },
        query: { success: 'created' }
      })
    }
  } catch (error) {
    console.error('Error al guardar receta:', error)
  }
}

onMounted(async () => {
  if (isEditing.value) {
    try {
      await recipesStore.fetchRecipe(recipeId)
      loadRecipeData()
    } catch (error) {
      console.error('Error al cargar receta:', error)
      router.push({ name: 'recipes' })
    }
  }
})

onUnmounted(() => {
  if (isEditing.value) {
    recipesStore.setCurrentRecipe(null)
  }
})
</script>
