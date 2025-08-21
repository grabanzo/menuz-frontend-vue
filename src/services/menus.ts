import apiService from './api'
import type {
  WeeklyMenu,
  CreateWeeklyMenuRequest,
  UpdateMealRequest,
  PaginatedMenusResponse,
  Meal,
} from '@/types/menu'
import type { PaginationParams, ApiResponse } from '@/types/common'

class MenusService {
  async getWeeklyMenus(params?: PaginationParams & { isActive?: boolean }): Promise<PaginatedMenusResponse> {
    return await apiService.get<PaginatedMenusResponse>('/weekly-menus/', params)
  }

  async getCurrentMenu(): Promise<WeeklyMenu | null> {
    try {
      return await apiService.get<WeeklyMenu>('/weekly-menus/current')
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null
      }
      throw error
    }
  }

  async getWeeklyMenu(id: string): Promise<WeeklyMenu> {
    return await apiService.get<WeeklyMenu>(`/weekly-menus/${id}`)
  }

  async createWeeklyMenu(menuData: CreateWeeklyMenuRequest): Promise<WeeklyMenu> {
    return await apiService.post<WeeklyMenu>('/weekly-menus/', menuData)
  }

  async deleteWeeklyMenu(id: string): Promise<void> {
    await apiService.delete<ApiResponse>(`/weekly-menus/${id}`)
  }

  async toggleActiveMenu(id: string): Promise<WeeklyMenu> {
    const response = await apiService.patch<{ weeklyMenu: WeeklyMenu }>(`/weekly-menus/${id}/toggle-active`)
    return response.weeklyMenu
  }

  async updateMeal(
    weeklyMenuId: string,
    dayId: string,
    mealId: string,
    mealData: UpdateMealRequest
  ): Promise<Meal> {
    const response = await apiService.put<{ meal: Meal }>(
      `/weekly-menus/${weeklyMenuId}/days/${dayId}/meals/${mealId}`,
      mealData
    )
    return response.meal
  }
}

export const menusService = new MenusService()
export default menusService
