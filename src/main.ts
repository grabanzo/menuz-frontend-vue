import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// Montar la aplicación directamente
// La inicialización de auth se maneja automáticamente en los router guards
app.mount('#app')
