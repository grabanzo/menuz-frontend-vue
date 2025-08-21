import apiService from './api'
import type {
  Recipe,
  CreateRecipeRequest,
  UpdateRecipeRequest,
  PaginatedRecipesResponse,
} from '@/types/recipe'
import type { PaginationParams, ApiResponse } from '@/types/common'

class RecipesService {
  async getRecipes(params?: PaginationParams): Promise<PaginatedRecipesResponse> {
    return await apiService.get<PaginatedRecipesResponse>('/recipes/', params)
  }

  async getRecipe(id: string): Promise<Recipe> {
    return await apiService.get<Recipe>(`/recipes/${id}`)
  }

  async createRecipe(recipeData: CreateRecipeRequest): Promise<Recipe> {
    return await apiService.post<Recipe>('/recipes/', recipeData)
  }

  async updateRecipe(id: string, recipeData: UpdateRecipeRequest): Promise<Recipe> {
    return await apiService.put<Recipe>(`/recipes/${id}`, recipeData)
  }

  async deleteRecipe(id: string): Promise<void> {
    await apiService.delete<ApiResponse>(`/recipes/${id}`)
  }
}

export const recipesService = new RecipesService()
export default recipesService
