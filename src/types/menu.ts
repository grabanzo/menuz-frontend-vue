export interface WeeklyMenu {
  id: string
  name: string
  startDate: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  group: {
    id: string
    name: string
  }
  days?: MenuDay[]
}

export interface MenuDay {
  id: string
  dayOfWeek: 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'
  date: string
  createdAt: string
  updatedAt: string
  meals: Meal[]
}

export interface Meal {
  id: string
  mealType: 'BREAKFAST' | 'LUNCH' | 'DINNER'
  notes: string | null
  createdAt: string
  updatedAt: string
  recipe: {
    id: string
    name: string
    description: string | null
    ingredients: any[]
  } | null
}

export interface CreateWeeklyMenuRequest {
  name: string
  startDate: string
}

export interface UpdateMealRequest {
  recipeId?: string | null
  notes?: string
}

export interface PaginatedMenusResponse {
  data: WeeklyMenu[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
