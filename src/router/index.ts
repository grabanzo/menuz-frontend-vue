import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Rutas públicas
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/auth/LoginView.vue'),
      meta: { guest: true }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/auth/RegisterView.vue'),
      meta: { guest: true }
    },
    
    // Rutas protegidas
    {
      path: '/',
      name: 'dashboard',
      component: () => import('@/views/dashboard/DashboardView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('@/views/auth/ProfileView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/groups',
      name: 'groups',
      component: () => import('@/views/groups/GroupsView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/recipes',
      name: 'recipes',
      component: () => import('@/views/recipes/RecipesView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/recipes/new',
      name: 'recipe-create',
      component: () => import('@/views/recipes/RecipeFormView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/recipes/:id',
      name: 'recipe-detail',
      component: () => import('@/views/recipes/RecipeDetailView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/recipes/:id/edit',
      name: 'recipe-edit',
      component: () => import('@/views/recipes/RecipeFormView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/menus',
      name: 'menus',
      component: () => import('@/views/menus/MenusView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/menus/new',
      name: 'menu-create',
      component: () => import('@/views/menus/MenuFormView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/menus/:id',
      name: 'menu-detail',
      component: () => import('@/views/menus/MenuDetailView.vue'),
      meta: { requiresAuth: true }
    },
    
    // Ruta 404
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue')
    }
  ],
})

// Guards de navegación
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  // Esperar a que termine la inicialización si aún no ha terminado
  if (!authStore.initialized) {
    try {
      await authStore.initialize()
    } catch (error) {
      console.error('Error en inicialización durante navegación:', error)
    }
  }
  
  // Verificar si la ruta requiere autenticación
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!authStore.isAuthenticated) {
      // Redirigir al login si no está autenticado
      next({ name: 'login', query: { redirect: to.fullPath } })
      return
    }
  }
  
  // Verificar si es una ruta solo para invitados (login/register)
  if (to.matched.some(record => record.meta.guest)) {
    if (authStore.isAuthenticated) {
      // Redirigir al dashboard si ya está autenticado
      next({ name: 'dashboard' })
      return
    }
  }
  
  next()
})

export default router
