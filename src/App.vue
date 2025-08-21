<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { onMounted } from 'vue'

const authStore = useAuthStore()

// Inicializar al montar el componente principal
onMounted(() => {
  authStore.initialize()
})
</script>

<template>
  <div id="app">
    <!-- Mostrar spinner mientras se inicializa la autenticación -->
    <div v-if="authStore.loading && !authStore.initialized" class="min-h-screen flex items-center justify-center bg-gray-50">
      <div class="text-center">
        <div class="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600 mx-auto"></div>
        <p class="mt-4 text-lg text-gray-600">Cargando...</p>
      </div>
    </div>
    
    <!-- Contenido principal una vez inicializado -->
    <RouterView v-else />
  </div>
</template>
