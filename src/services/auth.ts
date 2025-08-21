import apiService from './api'
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  RefreshTokenRequest,
  RefreshTokenResponse,
  User,
} from '@/types/auth'
import type { ApiResponse } from '@/types/common'

class AuthService {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/auth/login', credentials)
    
    // Guardar tokens en localStorage
    if (response.tokens) {
      localStorage.setItem('accessToken', response.tokens.accessToken)
      localStorage.setItem('refreshToken', response.tokens.refreshToken)
    }
    
    return response
  }

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/auth/register', userData)
    
    // Guardar tokens en localStorage
    if (response.tokens) {
      localStorage.setItem('accessToken', response.tokens.accessToken)
      localStorage.setItem('refreshToken', response.tokens.refreshToken)
    }
    
    return response
  }

  async refreshToken(refreshToken: string): Promise<RefreshTokenResponse> {
    const response = await apiService.post<RefreshTokenResponse>('/auth/refresh', {
      refreshToken,
    })
    
    // Actualizar accessToken
    localStorage.setItem('accessToken', response.accessToken)
    
    return response
  }

  async logout(): Promise<void> {
    try {
      await apiService.post<ApiResponse>('/auth/logout')
    } finally {
      // Limpiar tokens independientemente del resultado
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
    }
  }

  async getProfile(): Promise<User> {
    const response = await apiService.get<{ user: User }>('/auth/profile')
    return response.user
  }

  async updateProfile(userData: { email?: string; name?: string }): Promise<User> {
    return await apiService.put<User>('/users/me', userData)
  }

  async joinGroup(groupId: string): Promise<User> {
    const response = await apiService.post<{ user: User }>('/users/join-group', {
      groupId,
    })
    return response.user
  }

  async leaveGroup(): Promise<User> {
    const response = await apiService.post<{ user: User }>('/users/leave-group')
    return response.user
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('accessToken')
    return !!token
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken')
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken')
  }
}

export const authService = new AuthService()
export default authService
