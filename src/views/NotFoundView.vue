<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 text-center">
      <div>
        <h1 class="text-9xl font-bold text-indigo-600">404</h1>
        <h2 class="mt-4 text-3xl font-bold text-gray-900">
          Página no encontrada
        </h2>
        <p class="mt-2 text-gray-600">
          Lo sentimos, la página que buscas no existe.
        </p>
      </div>

      <div class="mt-8">
        <router-link
          to="/"
          class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Volver al inicio
        </router-link>
      </div>
    </div>
  </div>
</template>
