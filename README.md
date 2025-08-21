# Menuz - Frontend Vue

Aplicación frontend desarrollada con Vue 3 para el sistema de menús digitales Menuz.

## 🚀 Características

- **Vue 3** con Composition API
- **TypeScript** para tipado estático
- **Tailwind CSS v4** para estilos (sin PostCSS)
- **Vue Router** para navegación con guards de autenticación
- **Pinia** para manejo de estado global
- **Axios** para comunicación con la API
- **Day.js** para manejo de fechas
- **Vite** como build tool

## 📋 Funcionalidades

### Autenticación
- ✅ Registro de usuarios
- ✅ Inicio de sesión
- ✅ Gestión de perfil
- ✅ Refresh automático de tokens JWT
- ✅ Logout seguro

### Gestión de Grupos
- ✅ Crear grupos familiares
- ✅ Unirse a grupos existentes
- ✅ Editar información del grupo
- ✅ Salir/eliminar grupos

### Recetas
- ✅ CRUD completo de recetas
- ✅ Lista con búsqueda y paginación
- ✅ Vista detallada de recetas
- ✅ Ingredientes dinámicos
- ✅ Instrucciones de preparación

### Menús Semanales
- ✅ Crear menús semanales
- ✅ Vista calendario semanal
- ✅ Asignar recetas a comidas
- ✅ Gestión de estados (activo/inactivo)
- ✅ Notas por comida

### Dashboard
- ✅ Resumen general del sistema
- ✅ Estadísticas del grupo
- ✅ Acceso rápido a funciones principales

## 🛠️ Configuración

### Prerrequisitos
- Node.js >= 18
- npm o pnpm

### Instalación
```bash
# Clonar el repositorio
cd menuz-app

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con la URL de tu API backend
```

### Variables de Entorno
```bash
# URL del backend API
VITE_API_URL=http://localhost:3000
```

### Desarrollo
```bash
# Iniciar servidor de desarrollo
npm run dev

# El frontend estará disponible en http://localhost:5173
```

### Producción
```bash
# Construir para producción
npm run build

# Vista previa de la build de producción
npm run preview
```

## 📁 Estructura del Proyecto

```
src/
├── assets/           # Archivos estáticos
├── components/       # Componentes Vue reutilizables
│   ├── auth/        # Componentes de autenticación
│   ├── groups/      # Componentes de grupos
│   ├── menus/       # Componentes de menús
│   ├── recipes/     # Componentes de recetas
│   └── ui/          # Componentes de UI generales
├── composables/     # Composables Vue
├── router/          # Configuración de Vue Router
├── services/        # Servicios de API
├── stores/          # Stores de Pinia
├── types/           # Definiciones de TypeScript
├── utils/           # Utilidades
└── views/           # Vistas/páginas principales
    ├── auth/        # Páginas de autenticación
    ├── dashboard/   # Dashboard
    ├── groups/      # Gestión de grupos
    ├── menus/       # Menús semanales
    └── recipes/     # Gestión de recetas
```

## 🔧 Tecnologías Utilizadas

- **Vue 3** - Framework reactivo
- **TypeScript** - Tipado estático
- **Tailwind CSS v4** - Framework CSS utilitario
- **Vue Router** - Enrutado SPA
- **Pinia** - Gestión de estado
- **Axios** - Cliente HTTP
- **Day.js** - Biblioteca de fechas
- **Vite** - Herramienta de construcción

## 📱 Rutas Principales

### Públicas
- `/login` - Iniciar sesión
- `/register` - Registrarse

### Protegidas (requieren autenticación)
- `/` - Dashboard principal
- `/profile` - Perfil de usuario
- `/groups` - Gestión de grupos
- `/recipes` - Lista de recetas
- `/recipes/new` - Crear receta
- `/recipes/:id` - Ver receta
- `/recipes/:id/edit` - Editar receta
- `/menus` - Menús semanales
- `/menus/new` - Crear menú
- `/menus/:id` - Ver menú semanal

## 🔐 Autenticación

El sistema utiliza JWT tokens con refresh automático:
- `accessToken` - Para autenticación de requests (corta duración)
- `refreshToken` - Para renovar access tokens (larga duración)

Los tokens se almacenan en `localStorage` y se manejan automáticamente mediante interceptores de Axios.

## 🎨 Diseño

La interfaz utiliza Tailwind CSS v4 con un diseño responsivo y moderno:
- **Desktop**: Layout con sidebar y contenido principal
- **Mobile**: Navegación colapsable con menú hamburguesa
- **Colores**: Paleta azul/índigo para elementos principales
- **Componentes**: Sistema de componentes reutilizables

## 📡 Comunicación con API

Todos los servicios se comunican con el backend mediante:
- Base URL configurable via `VITE_API_URL`
- Interceptores automáticos para manejo de tokens
- Tipado completo de requests/responses
- Manejo centralizado de errores

## 🚦 Estados de Carga

La aplicación maneja varios estados:
- **Loading**: Indicadores visuales durante requests
- **Error**: Mensajes de error contextuales
- **Empty**: Estados vacíos con llamadas a la acción
- **Success**: Feedback positivo para acciones exitosas

## 📋 TODO / Mejoras Futuras

- [ ] Tests unitarios con Vitest
- [ ] Tests E2E con Playwright
- [ ] PWA support
- [ ] Internacionalización (i18n)
- [ ] Dark mode
- [ ] Notificaciones push
- [ ] Exportar menús a PDF
- [ ] Compartir recetas
- [ ] Lista de compras automática

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.