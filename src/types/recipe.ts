export interface Ingredient {
  name: string
  quantity: string
  unit: string
  notes?: string
}

export interface Recipe {
  id: string
  name: string
  description: string | null
  instructions: string | null
  ingredients: Ingredient[]
  createdAt: string
  updatedAt: string
  group: {
    id: string
    name: string
  }
}

export interface CreateRecipeRequest {
  name: string
  description?: string
  instructions?: string
  ingredients: Ingredient[]
}

export interface UpdateRecipeRequest {
  name?: string
  description?: string
  instructions?: string
  ingredients?: Ingredient[]
}

export interface PaginatedRecipesResponse {
  data: Recipe[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
