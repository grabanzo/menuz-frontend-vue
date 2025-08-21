<template>
  <AppLayout>
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Loading state -->
        <div v-if="menusStore.loading && !menusStore.currentMenu" class="animate-pulse">
          <div class="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
          <div class="h-4 bg-gray-300 rounded w-1/2 mb-6"></div>
          <div class="grid grid-cols-7 gap-4">
            <div v-for="i in 7" :key="i" class="bg-white shadow rounded-lg p-4">
              <div class="h-4 bg-gray-300 rounded mb-4"></div>
              <div class="space-y-3">
                <div class="h-16 bg-gray-300 rounded"></div>
                <div class="h-16 bg-gray-300 rounded"></div>
                <div class="h-16 bg-gray-300 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Error state -->
        <div v-else-if="menusStore.error" class="text-center py-8">
          <div class="rounded-md bg-red-50 p-4 mb-4">
            <div class="text-sm text-red-700">
              {{ menusStore.error }}
            </div>
          </div>
          <router-link
            to="/menus"
            class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            ← Volver a menús
          </router-link>
        </div>

        <!-- Menu content -->
        <div v-else-if="menusStore.currentMenu" class="space-y-6">
          <!-- Header -->
          <div class="flex justify-between items-start">
            <div class="flex-1">
              <nav class="flex mb-4" aria-label="Breadcrumb">
                <ol class="flex items-center space-x-4">
                  <li>
                    <router-link to="/menus" class="text-gray-400 hover:text-gray-500">
                      <span class="sr-only">Menús</span>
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
                      <router-link to="/menus" class="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700">
                        Menús Semanales
                      </router-link>
                    </div>
                  </li>
                  <li>
                    <div class="flex items-center">
                      <svg class="flex-shrink-0 h-5 w-5 text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
                      </svg>
                      <span class="ml-4 text-sm font-medium text-gray-500" aria-current="page">
                        {{ menusStore.currentMenu.name }}
                      </span>
                    </div>
                  </li>
                </ol>
              </nav>

              <div class="flex items-center space-x-3">
                <h1 class="text-3xl font-bold text-gray-900">
                  {{ menusStore.currentMenu.name }}
                </h1>
                <span
                  v-if="menusStore.currentMenu.isActive"
                  class="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-green-100 text-green-800"
                >
                  Activo
                </span>
              </div>
              
              <div class="flex items-center text-sm text-gray-500 space-x-4 mt-2">
                <span>Desde {{ formatDate(menusStore.currentMenu.startDate) }}</span>
                <span>•</span>
                <span>Grupo: {{ menusStore.currentMenu.group.name }}</span>
                <span>•</span>
                <span>Creado {{ formatDate(menusStore.currentMenu.createdAt) }}</span>
              </div>
            </div>

            <div class="flex space-x-3 ml-6">
              <button
                @click="toggleActiveStatus"
                :disabled="menusStore.loading"
                :class="[
                  'inline-flex items-center px-4 py-2 border shadow-sm text-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50',
                  menusStore.currentMenu.isActive
                    ? 'border-red-300 text-red-700 bg-white hover:bg-red-50 focus:ring-red-500'
                    : 'border-green-300 text-green-700 bg-white hover:bg-green-50 focus:ring-green-500'
                ]"
              >
                {{ menusStore.currentMenu.isActive ? 'Desactivar' : 'Activar' }}
              </button>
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

          <!-- Success messages -->
          <div v-if="successMessage" class="rounded-md bg-green-50 p-4">
            <div class="text-sm text-green-700">
              {{ successMessage }}
            </div>
          </div>

          <!-- Weekly calendar -->
          <div v-if="menusStore.currentMenu.days" class="bg-white shadow rounded-lg overflow-hidden">
            <div class="px-4 py-5 sm:px-6">
              <h3 class="text-lg leading-6 font-medium text-gray-900">
                Planificación Semanal
              </h3>
              <p class="mt-1 max-w-2xl text-sm text-gray-500">
                Haz clic en cualquier comida para asignar o cambiar la receta
              </p>
            </div>
            
            <!-- Desktop view -->
            <div class="hidden lg:block">
              <div class="grid grid-cols-7 gap-px bg-gray-200">
                <div
                  v-for="day in sortedDays"
                  :key="day.id"
                  class="bg-white min-h-96"
                >
                  <!-- Day header -->
                  <div class="px-3 py-2 bg-gray-50 border-b border-gray-200">
                    <div class="text-sm font-medium text-gray-900">
                      {{ getDayName(day.dayOfWeek) }}
                    </div>
                    <div class="text-xs text-gray-500">
                      {{ formatDate(day.date) }}
                    </div>
                  </div>

                  <!-- Meals -->
                  <div class="p-3 space-y-3">
                    <div
                      v-for="meal in day.meals"
                      :key="meal.id"
                      @click="openMealModal(day, meal)"
                      class="cursor-pointer p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors duration-200"
                      :class="{
                        'border-indigo-300 bg-indigo-50': meal.recipe,
                        'border-gray-300 bg-gray-50': !meal.recipe
                      }"
                    >
                      <div class="text-xs font-medium text-gray-600 mb-1">
                        {{ getMealTypeName(meal.mealType) }}
                      </div>
                      
                      <div v-if="meal.recipe" class="text-sm">
                        <div class="font-medium text-gray-900 mb-1">{{ meal.recipe.name }}</div>
                        <div class="text-xs text-gray-500 line-clamp-2">
                          {{ meal.recipe.description || `${meal.recipe.ingredients.length} ingredientes` }}
                        </div>
                      </div>
                      <div v-else class="text-sm text-gray-400 text-center py-2">
                        + Asignar receta
                      </div>
                      
                      <div v-if="meal.notes" class="text-xs text-gray-500 mt-2 italic">
                        "{{ meal.notes }}"
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Mobile view -->
            <div class="lg:hidden">
              <div class="space-y-4 p-4">
                <div
                  v-for="day in sortedDays"
                  :key="day.id"
                  class="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <!-- Day header -->
                  <div class="px-4 py-3 bg-gray-50 border-b border-gray-200">
                    <div class="flex justify-between items-center">
                      <div>
                        <div class="text-sm font-medium text-gray-900">
                          {{ getDayName(day.dayOfWeek) }}
                        </div>
                        <div class="text-xs text-gray-500">
                          {{ formatDate(day.date) }}
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Meals -->
                  <div class="p-4 space-y-3">
                    <div
                      v-for="meal in day.meals"
                      :key="meal.id"
                      @click="openMealModal(day, meal)"
                      class="cursor-pointer p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors duration-200"
                      :class="{
                        'border-indigo-300 bg-indigo-50': meal.recipe,
                        'border-gray-300 bg-gray-50': !meal.recipe
                      }"
                    >
                      <div class="flex items-start justify-between">
                        <div class="flex-1">
                          <div class="text-xs font-medium text-gray-600 mb-1">
                            {{ getMealTypeName(meal.mealType) }}
                          </div>
                          
                          <div v-if="meal.recipe" class="text-sm">
                            <div class="font-medium text-gray-900 mb-1">{{ meal.recipe.name }}</div>
                            <div class="text-xs text-gray-500">
                              {{ meal.recipe.description || `${meal.recipe.ingredients.length} ingredientes` }}
                            </div>
                          </div>
                          <div v-else class="text-sm text-gray-400 text-center py-1">
                            + Asignar receta
                          </div>
                          
                          <div v-if="meal.notes" class="text-xs text-gray-500 mt-2 italic">
                            "{{ meal.notes }}"
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Menu meta info -->
          <div class="bg-white shadow rounded-lg p-6">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Información del menú</h3>
            <dl class="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <dt class="text-sm font-medium text-gray-500">Fecha de inicio</dt>
                <dd class="mt-1 text-sm text-gray-900">{{ formatDate(menusStore.currentMenu.startDate) }}</dd>
              </div>
              <div>
                <dt class="text-sm font-medium text-gray-500">Estado</dt>
                <dd class="mt-1">
                  <span :class="[
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                    menusStore.currentMenu.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  ]">
                    {{ menusStore.currentMenu.isActive ? 'Activo' : 'Inactivo' }}
                  </span>
                </dd>
              </div>
              <div>
                <dt class="text-sm font-medium text-gray-500">Grupo</dt>
                <dd class="mt-1 text-sm text-gray-900">{{ menusStore.currentMenu.group.name }}</dd>
              </div>
            </dl>
          </div>

          <!-- Meal assignment modal -->
          <MealAssignmentModal
            v-if="showMealModal && selectedDay && selectedMeal"
            :day="selectedDay"
            :meal="selectedMeal"
            :menu-id="menusStore.currentMenu.id"
            @close="closeMealModal"
            @updated="handleMealUpdated"
          />
        </div>

        <!-- Not found state -->
        <div v-else class="text-center py-8">
          <div class="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-gray-100">
            <svg class="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 class="mt-4 text-lg font-medium text-gray-900">Menú no encontrado</h3>
          <p class="mt-2 text-sm text-gray-500">
            El menú semanal que buscas no existe o no tienes permisos para verlo
          </p>
          <div class="mt-6">
            <router-link
              to="/menus"
              class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Ver todos los menús
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMenusStore } from '@/stores/menus'
import AppLayout from '@/components/AppLayout.vue'
import MealAssignmentModal from '@/components/menus/MealAssignmentModal.vue'
import dayjs from 'dayjs'
import 'dayjs/locale/es'
import type { MenuDay, Meal } from '@/types/menu'

// Configurar dayjs
dayjs.locale('es')

const route = useRoute()
const router = useRouter()
const menusStore = useMenusStore()

const menuId = route.params.id as string
const successMessage = ref('')
const showMealModal = ref(false)
const selectedDay = ref<MenuDay | null>(null)
const selectedMeal = ref<Meal | null>(null)

const dayOrder = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']

const sortedDays = computed(() => {
  if (!menusStore.currentMenu?.days) return []
  
  return [...menusStore.currentMenu.days].sort((a, b) => {
    return dayOrder.indexOf(a.dayOfWeek) - dayOrder.indexOf(b.dayOfWeek)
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

const openMealModal = (day: MenuDay, meal: Meal) => {
  selectedDay.value = day
  selectedMeal.value = meal
  showMealModal.value = true
}

const closeMealModal = () => {
  showMealModal.value = false
  selectedDay.value = null
  selectedMeal.value = null
}

const handleMealUpdated = (message: string) => {
  successMessage.value = message
  setTimeout(() => {
    successMessage.value = ''
  }, 5000)
  closeMealModal()
}

const confirmDelete = () => {
  if (!menusStore.currentMenu) return
  
  if (confirm(`¿Estás seguro de que quieres eliminar el menú "${menusStore.currentMenu.name}"?`)) {
    deleteMenu()
  }
}

const deleteMenu = async () => {
  if (!menusStore.currentMenu) return

  try {
    await menusStore.deleteMenu(menusStore.currentMenu.id)
    router.push({ name: 'menus', query: { success: 'deleted' } })
  } catch (error) {
    console.error('Error al eliminar menú:', error)
  }
}

const toggleActiveStatus = async () => {
  if (!menusStore.currentMenu) return

  const action = menusStore.currentMenu.isActive ? 'desactivar' : 'activar'
  if (confirm(`¿Estás seguro de que quieres ${action} este menú?`)) {
    try {
      await menusStore.toggleActiveMenu(menusStore.currentMenu.id)
      successMessage.value = `Menú ${action === 'activar' ? 'activado' : 'desactivado'} exitosamente`
      setTimeout(() => {
        successMessage.value = ''
      }, 5000)
    } catch (error) {
      console.error('Error al cambiar estado del menú:', error)
    }
  }
}

onMounted(async () => {
  if (menuId) {
    try {
      await menusStore.fetchMenu(menuId)
    } catch (error) {
      console.error('Error al cargar menú:', error)
    }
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

onUnmounted(() => {
  // Limpiar el menú actual cuando salgamos de la vista
  menusStore.setCurrentMenu(null)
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
