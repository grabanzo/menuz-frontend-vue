import { defineStore } from 'pinia'
import { ref } from 'vue'
import menusService from '@/services/menus'
import type { WeeklyMenu, CreateWeeklyMenuRequest, UpdateMealRequest, PaginatedMenusResponse, Meal } from '@/types/menu'
import type { PaginationParams } from '@/types/common'

export const useMenusStore = defineStore('menus', () => {
  // State
  const menus = ref<WeeklyMenu[]>([])
  const currentMenu = ref<WeeklyMenu | null>(null)
  const activeMenu = ref<WeeklyMenu | null>(null)
  const pagination = ref({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  })
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Actions
  async function fetchMenus(params?: PaginationParams & { isActive?: boolean }) {
    loading.value = true
    error.value = null
    
    try {
      const response = await menusService.getWeeklyMenus(params)
      menus.value = response.data
      pagination.value = response.pagination
      return response
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al obtener menús'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchCurrentMenu() {
    loading.value = true
    error.value = null
    
    try {
      const menu = await menusService.getCurrentMenu()
      activeMenu.value = menu
      return menu
    } catch (err: any) {
      if (err.response?.status === 404) {
        activeMenu.value = null
      } else {
        error.value = err.response?.data?.message || 'Error al obtener menú actual'
        throw err
      }
    } finally {
      loading.value = false
    }
  }

  async function fetchMenu(id: string) {
    loading.value = true
    error.value = null
    
    try {
      const menu = await menusService.getWeeklyMenu(id)
      currentMenu.value = menu
      return menu
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al obtener menú'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function createMenu(menuData: CreateWeeklyMenuRequest) {
    loading.value = true
    error.value = null
    
    try {
      const menu = await menusService.createWeeklyMenu(menuData)
      menus.value.unshift(menu)
      return menu
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al crear menú'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function deleteMenu(id: string) {
    loading.value = true
    error.value = null
    
    try {
      await menusService.deleteWeeklyMenu(id)
      
      // Remover de la lista
      menus.value = menus.value.filter(m => m.id !== id)
      
      // Limpiar menús actuales si es el mismo
      if (currentMenu.value?.id === id) {
        currentMenu.value = null
      }
      if (activeMenu.value?.id === id) {
        activeMenu.value = null
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al eliminar menú'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function toggleActiveMenu(id: string) {
    loading.value = true
    error.value = null
    
    try {
      const menu = await menusService.toggleActiveMenu(id)
      
      // Actualizar en la lista
      const index = menus.value.findIndex(m => m.id === id)
      if (index !== -1) {
        menus.value[index] = menu
      }
      
      // Actualizar menú activo
      if (menu.isActive) {
        activeMenu.value = menu
        // Desactivar otros menús en la lista
        menus.value.forEach(m => {
          if (m.id !== id) {
            m.isActive = false
          }
        })
      } else {
        activeMenu.value = null
      }
      
      return menu
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al cambiar estado del menú'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateMeal(
    weeklyMenuId: string,
    dayId: string,
    mealId: string,
    mealData: UpdateMealRequest
  ) {
    loading.value = true
    error.value = null
    
    try {
      const meal = await menusService.updateMeal(weeklyMenuId, dayId, mealId, mealData)
      
      // Actualizar en el menú actual
      if (currentMenu.value?.id === weeklyMenuId) {
        const day = currentMenu.value.days?.find(d => d.id === dayId)
        if (day) {
          const mealIndex = day.meals.findIndex(m => m.id === mealId)
          if (mealIndex !== -1) {
            day.meals[mealIndex] = meal
          }
        }
      }
      
      // Actualizar en el menú activo
      if (activeMenu.value?.id === weeklyMenuId) {
        const day = activeMenu.value.days?.find(d => d.id === dayId)
        if (day) {
          const mealIndex = day.meals.findIndex(m => m.id === mealId)
          if (mealIndex !== -1) {
            day.meals[mealIndex] = meal
          }
        }
      }
      
      return meal
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al actualizar comida'
      throw err
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  function resetState() {
    menus.value = []
    currentMenu.value = null
    activeMenu.value = null
    pagination.value = {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 0,
    }
    error.value = null
  }

  function setCurrentMenu(menu: WeeklyMenu | null) {
    currentMenu.value = menu
  }

  return {
    // State
    menus,
    currentMenu,
    activeMenu,
    pagination,
    loading,
    error,
    
    // Actions
    fetchMenus,
    fetchCurrentMenu,
    fetchMenu,
    createMenu,
    deleteMenu,
    toggleActiveMenu,
    updateMeal,
    clearError,
    resetState,
    setCurrentMenu,
  }
})
