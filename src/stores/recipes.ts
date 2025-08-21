import { defineStore } from 'pinia'
import { ref } from 'vue'
import recipesService from '@/services/recipes'
import type { Recipe, CreateRecipeRequest, UpdateRecipeRequest, PaginatedRecipesResponse } from '@/types/recipe'
import type { PaginationParams } from '@/types/common'

export const useRecipesStore = defineStore('recipes', () => {
  // State
  const recipes = ref<Recipe[]>([])
  const currentRecipe = ref<Recipe | null>(null)
  const pagination = ref({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  })
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Actions
  async function fetchRecipes(params?: PaginationParams) {
    loading.value = true
    error.value = null
    
    try {
      const response = await recipesService.getRecipes(params)
      recipes.value = response.data
      pagination.value = response.pagination
      return response
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al obtener recetas'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function fetchRecipe(id: string) {
    loading.value = true
    error.value = null
    
    try {
      const recipe = await recipesService.getRecipe(id)
      currentRecipe.value = recipe
      return recipe
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al obtener receta'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function createRecipe(recipeData: CreateRecipeRequest) {
    loading.value = true
    error.value = null
    
    try {
      const recipe = await recipesService.createRecipe(recipeData)
      recipes.value.unshift(recipe)
      return recipe
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al crear receta'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateRecipe(id: string, recipeData: UpdateRecipeRequest) {
    loading.value = true
    error.value = null
    
    try {
      const recipe = await recipesService.updateRecipe(id, recipeData)
      
      // Actualizar en la lista
      const index = recipes.value.findIndex(r => r.id === id)
      if (index !== -1) {
        recipes.value[index] = recipe
      }
      
      // Actualizar receta actual si es la misma
      if (currentRecipe.value?.id === id) {
        currentRecipe.value = recipe
      }
      
      return recipe
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al actualizar receta'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function deleteRecipe(id: string) {
    loading.value = true
    error.value = null
    
    try {
      await recipesService.deleteRecipe(id)
      
      // Remover de la lista
      recipes.value = recipes.value.filter(r => r.id !== id)
      
      // Limpiar receta actual si es la misma
      if (currentRecipe.value?.id === id) {
        currentRecipe.value = null
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al eliminar receta'
      throw err
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  function resetState() {
    recipes.value = []
    currentRecipe.value = null
    pagination.value = {
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 0,
    }
    error.value = null
  }

  function setCurrentRecipe(recipe: Recipe | null) {
    currentRecipe.value = recipe
  }

  return {
    // State
    recipes,
    currentRecipe,
    pagination,
    loading,
    error,
    
    // Actions
    fetchRecipes,
    fetchRecipe,
    createRecipe,
    updateRecipe,
    deleteRecipe,
    clearError,
    resetState,
    setCurrentRecipe,
  }
})
