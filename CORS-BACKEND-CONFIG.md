# Configuración CORS para el Backend

## 📋 Configuración Requerida

Para que el frontend funcione sin proxy, el backend debe permitir peticiones CORS desde:

### 🔧 **En Desarrollo**
- Origin: `http://localhost:5173` (Vite dev server)
- Methods: `GET, POST, PUT, PATCH, DELETE, OPTIONS`
- Headers: `Content-Type, Authorization, X-Requested-With`

### 🚀 **En Producción**  
- Origin: Tu dominio de frontend (ej: `https://tu-frontend.com`)
- Methods: `GET, POST, PUT, PATCH, DELETE, OPTIONS`
- Headers: `Content-Type, Authorization, X-Requested-With`

## 🛠 **Ejemplos de Configuración**

### Express.js con cors middleware
```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:5173', // desarrollo
    'https://tu-frontend.com' // producción
  ],
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
```

### Express.js manual
```javascript
app.use((req, res, next) => {
  const allowedOrigins = [
    'http://localhost:5173',
    'https://tu-frontend.com'
  ];
  
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  res.setHeader('Access-Control-Allow-Credentials', 'false');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});
```

### NestJS
```typescript
import { NestFactory } from '@nestjs/core';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors({
    origin: [
      'http://localhost:5173',
      'https://tu-frontend.com'
    ],
    credentials: false,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
  });
  
  await app.listen(3000);
}
```

### Fastify
```javascript
const fastify = require('fastify')({ logger: true });

// Registrar el plugin de CORS
await fastify.register(require('@fastify/cors'), {
  origin: [
    'http://localhost:5173', // desarrollo
    'https://tu-frontend.com' // producción
  ],
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
});

// Ejemplo de rutas
fastify.post('/api/auth/login', async (request, reply) => {
  // Tu lógica de login
  return { message: 'Login successful' };
});

fastify.post('/api/auth/register', async (request, reply) => {
  // Tu lógica de registro  
  return { message: 'User registered' };
});

// Iniciar servidor
const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
    console.log('🚀 Servidor Fastify corriendo en http://localhost:3000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
```

### Fastify con configuración dinámica por entorno
```javascript
const fastify = require('fastify')({ logger: true });

// Configuración CORS según entorno
const corsOptions = {
  origin: process.env.NODE_ENV === 'development' 
    ? ['http://localhost:5173', 'http://127.0.0.1:5173']
    : ['https://tu-frontend.com'],
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};

await fastify.register(require('@fastify/cors'), corsOptions);

// Estructura modular con plugins
fastify.register(require('./routes/auth'), { prefix: '/api' });
fastify.register(require('./routes/groups'), { prefix: '/api' });
fastify.register(require('./routes/recipes'), { prefix: '/api' });

const start = async () => {
  try {
    const port = process.env.PORT || 3000;
    await fastify.listen({ port, host: '0.0.0.0' });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
```

### FastAPI
```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Configuración CORS
origins = [
    "http://localhost:5173",  # desarrollo
    "https://tu-frontend.com"  # producción
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization", "X-Requested-With"],
)

# Ejemplo de rutas
@app.post("/api/auth/login")
async def login(credentials: dict):
    # Tu lógica de login
    pass

@app.post("/api/auth/register") 
async def register(user_data: dict):
    # Tu lógica de registro
    pass
```

### FastAPI con configuración dinámica por entorno
```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI()

# Configuración CORS según entorno
if os.getenv("ENVIRONMENT") == "development":
    origins = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]
else:
    origins = [
        "https://tu-frontend.com",
        # Agrega otros dominios de producción
    ]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["*"],  # O especifica: ["GET", "POST", "PUT", "DELETE"]
    allow_headers=["*"],  # O especifica headers específicos
)
```

## ⚠️ **Verificación**

Para verificar que CORS funciona:

1. Abre las DevTools del navegador
2. Ve a la pestaña Network
3. Intenta hacer login
4. Si ves errores CORS, ajusta la configuración del backend

## 🔍 **URLs que debe manejar el backend**

- `POST /api/auth/login`
- `POST /api/auth/register`  
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET /api/auth/profile`
- Y todas las demás rutas de la aplicación

## ⚡ **Notas Específicas para Fastify**

### Instalación de dependencias
```bash
npm install fastify @fastify/cors
# O con yarn
yarn add fastify @fastify/cors
```

### Ejecutar servidor Fastify
```bash
# Desarrollo (con nodemon para auto-reload)
npm install -g nodemon
nodemon server.js

# Producción
node server.js
```

### Estructura de rutas recomendada
```javascript
// server.js
const fastify = require('fastify')({ logger: true });

// CORS
await fastify.register(require('@fastify/cors'), {
  origin: ['http://localhost:5173'],
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
});

// Registrar rutas
fastify.register(require('./routes/auth'), { prefix: '/api' });
fastify.register(require('./routes/groups'), { prefix: '/api' });

const start = async () => {
  await fastify.listen({ port: 3000, host: '0.0.0.0' });
};
start();
```

```javascript
// routes/auth.js
async function authRoutes(fastify, options) {
  fastify.post('/auth/login', async (request, reply) => {
    const { email, password } = request.body;
    // Tu lógica de autenticación
    return { 
      user: { id: 1, email },
      tokens: { accessToken: 'jwt-token', refreshToken: 'refresh-token' },
      message: 'Login successful' 
    };
  });

  fastify.post('/auth/register', async (request, reply) => {
    const { email, password, name } = request.body;
    // Tu lógica de registro
    return { 
      user: { id: 1, email, name },
      message: 'User registered successfully' 
    };
  });

  fastify.get('/auth/profile', {
    preHandler: async (request, reply) => {
      // Middleware de autenticación
      const token = request.headers.authorization?.replace('Bearer ', '');
      if (!token) {
        reply.code(401).send({ error: 'Token requerido' });
      }
      // Verificar token...
    }
  }, async (request, reply) => {
    return { user: { id: 1, email: 'user@example.com' } };
  });
}

module.exports = authRoutes;
```

### Troubleshooting Fastify + CORS

#### ❌ Error común: "Access to XMLHttpRequest has been blocked by CORS policy"
```javascript
// ✅ Solución: Registrar CORS ANTES que las rutas
await fastify.register(require('@fastify/cors'), { /* options */ }); // Debe ir aquí

fastify.get('/', async (request, reply) => { // Las rutas van después
  return { message: 'Hello World' };
});
```

#### ❌ Error: "Method not allowed" en OPTIONS requests
```javascript
// ✅ Solución: Incluir OPTIONS en los métodos permitidos
await fastify.register(require('@fastify/cors'), {
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'] // Incluir OPTIONS
});
```

#### ❌ Error: Puerto ocupado o no accesible
```bash
# ✅ Verificar que Fastify esté en el puerto 3000
netstat -tulpn | grep :3000

# ✅ Asegurar host 0.0.0.0 para acceso externo
await fastify.listen({ port: 3000, host: '0.0.0.0' });
```

#### ⚡ Rendimiento: Fastify vs Express
```javascript
// Fastify es ~65% más rápido que Express
// Configuración optimizada para producción:
const fastify = require('fastify')({
  logger: process.env.NODE_ENV === 'production' ? true : {
    level: 'info',
    prettyPrint: true
  }
});

// Plugin de compresión para mejor rendimiento
await fastify.register(require('@fastify/compress'));
```

## 🐍 **Notas Específicas para FastAPI**

### Instalación de dependencias
```bash
pip install fastapi uvicorn python-multipart
```

### Ejecutar servidor FastAPI
```bash
# Desarrollo (con auto-reload)
uvicorn main:app --reload --host 0.0.0.0 --port 3000

# Producción
uvicorn main:app --host 0.0.0.0 --port 3000
```

### Estructura de rutas recomendada
```python
# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import auth

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir routers
app.include_router(auth.router, prefix="/api")
```

```python
# routers/auth.py
from fastapi import APIRouter

router = APIRouter()

@router.post("/auth/login")
async def login(credentials: dict):
    return {"message": "Login successful"}

@router.post("/auth/register")
async def register(user_data: dict):
    return {"message": "User registered"}
```

### Troubleshooting FastAPI + CORS

#### ❌ Error común: "Access to XMLHttpRequest has been blocked by CORS policy"
```python
# ✅ Solución: Asegúrate de que el middleware CORS esté ANTES que las rutas
app.add_middleware(CORSMiddleware, ...)  # Debe ir aquí

@app.get("/")  # Las rutas van después
async def root():
    return {"message": "Hello World"}
```

#### ❌ Error: "Method not allowed" en OPTIONS requests
```python
# ✅ Solución: Incluir OPTIONS en los métodos permitidos
app.add_middleware(
    CORSMiddleware,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],  # Incluir OPTIONS
)
```

#### ❌ Error: Puerto equivocado
```bash
# ✅ Asegúrate de que FastAPI esté en el puerto 3000
uvicorn main:app --reload --port 3000
```

## 📝 **Variables de Entorno**

Opcional: Puedes crear un archivo `.env` con:
```bash
VITE_API_URL=http://localhost:3000
```

Para cambiar la URL del backend si usa un puerto diferente.
