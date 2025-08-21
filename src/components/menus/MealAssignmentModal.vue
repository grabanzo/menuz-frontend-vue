<template>
  <div class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4" @click="closeModal">
    <div class="relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
      <div class="p-6">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <div>
            <h3 class="text-lg font-medium text-gray-900">
              {{ getMealTypeName(meal.mealType) }} - {{ getDayName(day.dayOfWeek) }}
            </h3>
            <p class="text-sm text-gray-500">
              {{ formatDate(day.date) }}
            </p>
          </div>
          <button
            @click="closeModal"
            class="text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Error messages -->
        <div v-if="menusStore.error" class="mb-4 rounded-md bg-red-50 p-4">
          <div class="text-sm text-red-700">
            {{ menusStore.error }}
          </div>
        </div>

        <!-- Current assignment -->
        <div v-if="meal.recipe" class="mb-6 p-4 bg-blue-50 rounded-lg">
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <h4 class="text-sm font-medium text-blue-900">Receta actual</h4>
              <div class="mt-2">
                <p class="text-sm font-medium text-gray-900">{{ meal.recipe.name }}</p>
                <p class="text-xs text-gray-600 mt-1">
                  {{ meal.recipe.description || `${meal.recipe.ingredients.length} ingredientes` }}
                </p>
              </div>
            </div>
            <button
              @click="removeRecipe"
              :disabled="menusStore.loading"
              class="ml-3 text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
            >
              Quitar receta
            </button>
          </div>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Recipe selection -->
          <div>
            <label for="recipe" class="block text-sm font-medium text-gray-700 mb-2">
              {{ meal.recipe ? 'Cambiar receta' : 'Seleccionar receta' }}
            </label>
            
            <!-- Search recipes -->
            <div class="mb-4">
              <input
                v-model="searchQuery"
                @input="searchRecipes"
                type="text"
                placeholder="Buscar recetas..."
                class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>

            <!-- Loading recipes -->
            <div v-if="recipesStore.loading" class="space-y-2">
              <div v-for="i in 3" :key="i" class="animate-pulse">
                <div class="h-16 bg-gray-300 rounded border"></div>
              </div>
            </div>

            <!-- Recipe list -->
            <div v-else-if="availableRecipes.length > 0" class="space-y-2 max-h-60 overflow-y-auto border border-gray-200 rounded-md">
              <div
                v-for="recipe in availableRecipes"
                :key="recipe.id"
                @click="selectRecipe(recipe)"
                :class="[
                  'cursor-pointer p-3 hover:bg-gray-50 border-b border-gray-200 last:border-b-0',
                  form.recipeId === recipe.id ? 'bg-indigo-50 border-indigo-200' : ''
                ]"
              >
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <p class="text-sm font-medium text-gray-900">{{ recipe.name }}</p>
                    <p class="text-xs text-gray-600 mt-1">
                      {{ recipe.description || `${recipe.ingredients.length} ingredientes` }}
                    </p>
                  </div>
                  <div v-if="form.recipeId === recipe.id" class="ml-3">
                    <svg class="h-5 w-5 text-indigo-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <!-- No recipes -->
            <div v-else class="text-center py-8 border border-gray-200 rounded-md">
              <div class="text-sm text-gray-500">
                {{ searchQuery ? 'No se encontraron recetas con esa búsqueda' : 'No hay recetas disponibles' }}
              </div>
              <div class="mt-4">
                <router-link
                  to="/recipes/new"
                  target="_blank"
                  class="text-indigo-600 hover:text-indigo-500 text-sm font-medium"
                >
                  Crear nueva receta →
                </router-link>
              </div>
            </div>
          </div>

          <!-- Notes -->
          <div>
            <label for="notes" class="block text-sm font-medium text-gray-700">
              Notas adicionales (opcional)
            </label>
            <textarea
              id="notes"
              v-model="form.notes"
              rows="2"
              maxlength="500"
              class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Ej: Preparar la noche anterior, servir caliente..."
            ></textarea>
            <p class="mt-2 text-sm text-gray-500">
              {{ form.notes.length }}/500 caracteres
            </p>
          </div>

          <!-- Actions -->
          <div class="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              :disabled="menusStore.loading"
              class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ menusStore.loading ? 'Guardando...' : 'Guardar' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useMenusStore } from '@/stores/menus'
import { useRecipesStore } from '@/stores/recipes'
import dayjs from 'dayjs'
import 'dayjs/locale/es'
import type { MenuDay, Meal } from '@/types/menu'
import type { Recipe } from '@/types/recipe'

// Configurar dayjs
dayjs.locale('es')

const props = defineProps<{
  day: MenuDay
  meal: Meal
  menuId: string
}>()

const emit = defineEmits<{
  close: []
  updated: [message: string]
}>()

const menusStore = useMenusStore()
const recipesStore = useRecipesStore()

const searchQuery = ref('')
let searchTimeout: number | null = null

const form = reactive({
  recipeId: props.meal.recipe?.id || null,
  notes: props.meal.notes || ''
})

const availableRecipes = computed(() => {
  return recipesStore.recipes.filter(recipe => {
    if (!searchQuery.value) return true
    return recipe.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
           recipe.description?.toLowerCase().includes(searchQuery.value.toLowerCase())
  })
})

const formatDate = (dateString: string) => {
  return dayjs(dateString).format('DD/MM/YYYY')
}

const getDayName = (dayOfWeek: string) => {
  const dayNames = {
    MONDAY: 'Lunes',
    TUESDAY: 'Martes', 
    WEDNESDAY: 'Miércoles',
    THURSDAY: 'Jueves',
    FRIDAY: 'Viernes',
    SATURDAY: 'Sábado',
    SUNDAY: 'Domingo'
  }
  return dayNames[dayOfWeek as keyof typeof dayNames] || dayOfWeek
}

const getMealTypeName = (mealType: string) => {
  const mealNames = {
    BREAKFAST: 'Desayuno',
    LUNCH: 'Almuerzo',
    DINNER: 'Cena'
  }
  return mealNames[mealType as keyof typeof mealNames] || mealType
}

const closeModal = () => {
  menusStore.clearError()
  emit('close')
}

const selectRecipe = (recipe: Recipe) => {
  form.recipeId = form.recipeId === recipe.id ? null : recipe.id
}

const removeRecipe = async () => {
  if (!confirm('¿Estás seguro de que quieres quitar la receta de esta comida?')) return

  try {
    await menusStore.updateMeal(props.menuId, props.day.id, props.meal.id, {
      recipeId: null,
      notes: form.notes || undefined
    })
    
    emit('updated', 'Receta removida exitosamente')
  } catch (error) {
    console.error('Error al quitar receta:', error)
  }
}

const handleSubmit = async () => {
  try {
    await menusStore.updateMeal(props.menuId, props.day.id, props.meal.id, {
      recipeId: form.recipeId,
      notes: form.notes || undefined
    })
    
    const action = form.recipeId ? 'asignada' : 'actualizada'
    emit('updated', `Comida ${action} exitosamente`)
  } catch (error) {
    console.error('Error al actualizar comida:', error)
  }
}

const searchRecipes = () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
  searchTimeout = setTimeout(() => {
    // The search is reactive through computed property
  }, 300)
}

onMounted(async () => {
  // Load available recipes if not loaded
  if (recipesStore.recipes.length === 0) {
    try {
      await recipesStore.fetchRecipes({ limit: 100 })
    } catch (error) {
      console.error('Error al cargar recetas:', error)
    }
  }
})
</script>
