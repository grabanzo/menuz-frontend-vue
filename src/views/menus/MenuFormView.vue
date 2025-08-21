<template>
  <AppLayout>
    <div class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <!-- Header -->
        <div class="mb-8">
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
                    Nuevo menú
                  </span>
                </div>
              </li>
            </ol>
          </nav>

          <h1 class="text-3xl font-bold text-gray-900">
            Crear Menú Semanal
          </h1>
          <p class="mt-2 text-gray-600">
            Define un nuevo menú semanal con sus días y comidas
          </p>
        </div>

        <!-- Error messages -->
        <div v-if="menusStore.error" class="mb-6 rounded-md bg-red-50 p-4">
          <div class="text-sm text-red-700">
            {{ menusStore.error }}
          </div>
        </div>

        <!-- Form -->
        <div class="bg-white shadow rounded-lg">
          <form @submit.prevent="handleSubmit" class="space-y-6 p-6">
            <!-- Menu Name -->
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700">
                Nombre del menú *
              </label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                maxlength="200"
                class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Ej: Menú Semanal - Enero 2024"
              />
              <p class="mt-2 text-sm text-gray-500">
                Será fácil identificar este menú en la lista
              </p>
            </div>

            <!-- Start Date -->
            <div>
              <label for="startDate" class="block text-sm font-medium text-gray-700">
                Fecha de inicio *
              </label>
              <input
                id="startDate"
                v-model="form.startDate"
                type="date"
                required
                :min="todayString"
                class="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              <p class="mt-2 text-sm text-gray-500">
                El menú comenzará en esta fecha. Se generarán automáticamente 7 días desde esta fecha.
              </p>
            </div>

            <!-- Preview -->
            <div v-if="form.startDate" class="bg-gray-50 p-4 rounded-lg">
              <h3 class="text-sm font-medium text-gray-700 mb-3">Vista previa del período</h3>
              <div class="grid grid-cols-7 gap-2 text-xs">
                <div
                  v-for="(day, index) in previewDays"
                  :key="index"
                  class="text-center p-2 bg-white rounded border"
                >
                  <div class="font-medium text-gray-900">{{ day.dayName }}</div>
                  <div class="text-gray-500">{{ day.date }}</div>
                </div>
              </div>
            </div>

            <!-- Information about automatic generation -->
            <div class="bg-blue-50 p-4 rounded-md">
              <div class="flex">
                <svg class="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
                </svg>
                <div class="ml-3">
                  <h3 class="text-sm font-medium text-blue-800">
                    ¿Qué se creará automáticamente?
                  </h3>
                  <div class="mt-2 text-sm text-blue-700">
                    <ul class="list-disc list-inside space-y-1">
                      <li>7 días de la semana (Lunes a Domingo)</li>
                      <li>3 comidas por día (Desayuno, Almuerzo, Cena)</li>
                      <li>Total: 21 slots de comida para planificar</li>
                      <li>Podrás asignar recetas a cada comida después de crear el menú</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <!-- Active menu warning -->
            <div v-if="menusStore.activeMenu" class="bg-yellow-50 p-4 rounded-md">
              <div class="flex">
                <svg class="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
                <div class="ml-3">
                  <h3 class="text-sm font-medium text-yellow-800">
                    Ya tienes un menú activo
                  </h3>
                  <div class="mt-2 text-sm text-yellow-700">
                    <p>
                      Actualmente tienes activo: <span class="font-medium">{{ menusStore.activeMenu.name }}</span>
                    </p>
                    <p class="mt-1">
                      El nuevo menú se creará como inactivo. Podrás activarlo cuando lo necesites.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Form actions -->
            <div class="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <router-link
                to="/menus"
                class="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Cancelar
              </router-link>
              <button
                type="submit"
                :disabled="menusStore.loading || !isFormValid"
                class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span v-if="menusStore.loading" class="mr-2">
                  <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
                {{ menusStore.loading ? 'Creando...' : 'Crear Menú Semanal' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useMenusStore } from '@/stores/menus'
import AppLayout from '@/components/AppLayout.vue'
import dayjs from 'dayjs'
import 'dayjs/locale/es'

// Configurar dayjs
dayjs.locale('es')

const router = useRouter()
const menusStore = useMenusStore()

const form = reactive({
  name: '',
  startDate: ''
})

const todayString = computed(() => {
  return dayjs().format('YYYY-MM-DD')
})

const isFormValid = computed(() => {
  return form.name.trim().length > 0 && form.startDate.length > 0
})

const previewDays = computed(() => {
  if (!form.startDate) return []
  
  const startDate = dayjs(form.startDate)
  const days = []
  
  for (let i = 0; i < 7; i++) {
    const date = startDate.add(i, 'day')
    days.push({
      dayName: date.format('dddd').charAt(0).toUpperCase() + date.format('dddd').slice(1),
      date: date.format('DD/MM')
    })
  }
  
  return days
})

const handleSubmit = async () => {
  if (!isFormValid.value) return

  const menuData = {
    name: form.name.trim(),
    startDate: form.startDate
  }

  try {
    const menu = await menusStore.createMenu(menuData)
    router.push({ 
      name: 'menu-detail', 
      params: { id: menu.id },
      query: { success: 'created' }
    })
  } catch (error) {
    console.error('Error al crear menú:', error)
  }
}

onMounted(async () => {
  // Set default name with current week
  const weekStart = dayjs().startOf('week').add(1, 'day') // Monday
  const weekEnd = dayjs().startOf('week').add(7, 'day')   // Sunday
  form.name = `Menú Semanal ${weekStart.format('DD/MM')} - ${weekEnd.format('DD/MM')}`
  
  // Set default start date to next Monday
  form.startDate = weekStart.format('YYYY-MM-DD')
  
  // Load current active menu to show warning if exists
  if (!menusStore.activeMenu) {
    try {
      await menusStore.fetchCurrentMenu()
    } catch (error) {
      // It's okay if there's no active menu
    }
  }
})
</script>
