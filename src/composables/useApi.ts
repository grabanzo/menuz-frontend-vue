import { ref } from 'vue'

/**
 * Composable para manejar estados comunes de peticiones API
 */
export function useApi<T>() {
  const data = ref<T | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const execute = async (apiCall: () => Promise<T>) => {
    loading.value = true
    error.value = null
    
    try {
      data.value = await apiCall()
      return data.value
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message || 'Error desconocido'
      throw err
    } finally {
      loading.value = false
    }
  }

  const reset = () => {
    data.value = null
    error.value = null
    loading.value = false
  }

  return {
    data,
    loading,
    error,
    execute,
    reset
  }
}
