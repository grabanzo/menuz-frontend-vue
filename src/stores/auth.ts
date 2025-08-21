import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import authService from '@/services/auth'
import type { User, LoginRequest, RegisterRequest } from '@/types/auth'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const initialized = ref(false)

  // Getters
  const isAuthenticated = computed(() => !!user.value)
  const userGroup = computed(() => user.value?.group || null)

  // Actions
  async function login(credentials: LoginRequest) {
    loading.value = true
    error.value = null
    
    try {
      const response = await authService.login(credentials)
      user.value = response.user
      return response
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al iniciar sesión'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function register(userData: RegisterRequest) {
    loading.value = true
    error.value = null
    
    try {
      const response = await authService.register(userData)
      user.value = response.user
      return response
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al registrarse'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    loading.value = true
    error.value = null
    
    try {
      await authService.logout()
    } catch (err: any) {
      console.error('Error durante logout:', err)
    } finally {
      user.value = null
      loading.value = false
    }
  }

  async function fetchProfile() {
    if (!authService.isAuthenticated()) {
      return
    }

    loading.value = true
    error.value = null
    
    try {
      const userData = await authService.getProfile()
      user.value = userData
      return userData
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al obtener perfil'
      // Si hay error 401, el interceptor debería manejar el refresh
      if (err.response?.status === 401) {
        user.value = null
      }
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateProfile(userData: { email?: string; name?: string }) {
    loading.value = true
    error.value = null
    
    try {
      const updatedUser = await authService.updateProfile(userData)
      user.value = updatedUser
      return updatedUser
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al actualizar perfil'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function joinGroup(groupId: string) {
    loading.value = true
    error.value = null
    
    try {
      const updatedUser = await authService.joinGroup(groupId)
      user.value = updatedUser
      return updatedUser
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al unirse al grupo'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function leaveGroup() {
    loading.value = true
    error.value = null
    
    try {
      const updatedUser = await authService.leaveGroup()
      user.value = updatedUser
      return updatedUser
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al salir del grupo'
      throw err
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    error.value = null
  }

  // Inicializar el estado si hay token guardado
  async function initialize() {
    if (initialized.value) {
      return // Ya inicializado
    }
    
    loading.value = true
    
    if (authService.isAuthenticated()) {
      try {
        await fetchProfile()
      } catch (error) {
        console.error('Error al inicializar perfil:', error)
        // Si falla la carga del perfil, limpiar tokens
        await authService.logout()
        user.value = null
      }
    }
    
    initialized.value = true
    loading.value = false
  }

  return {
    // State
    user,
    loading,
    error,
    initialized,
    
    // Getters
    isAuthenticated,
    userGroup,
    
    // Actions
    login,
    register,
    logout,
    fetchProfile,
    updateProfile,
    joinGroup,
    leaveGroup,
    clearError,
    initialize,
  }
})
