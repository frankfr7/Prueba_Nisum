# Rick and Morty - CRUD Application

Aplicación web desarrollada con Angular 20 que consume la API pública de Rick and Morty, implementando operaciones CRUD temporales en memoria con arquitectura limpia y patrones de diseño.

![Angular](https://img.shields.io/badge/Angular-20.3.0-red)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue)
![Angular Material](https://img.shields.io/badge/Angular%20Material-20.2.10-purple)

## 🚀 Características

- ✅ **CRUD Completo** - Crear, Leer, Actualizar y Eliminar personajes
- ✅ **Temporal en Memoria** - Los cambios persisten durante la sesión pero se resetean al refrescar
- ✅ **Responsive Design** - Optimizado para desktop, tablet y móvil
- ✅ **Angular Material** - UI moderna y consistente
- ✅ **Arquitectura Limpia** - Separación de capas y responsabilidades
- ✅ **Patrones de Diseño** - Repository, Service, Observable patterns
- ✅ **Server-Side Rendering** - SSR configurado con Angular Universal
- ✅ **TypeScript Estricto** - Type-safety completo
- ✅ **Búsqueda en Tiempo Real** - Filtra personajes por nombre
- ✅ **Paginación** - Navegación eficiente entre páginas

## 📋 Tabla de Contenidos

- [Instalación](#instalación)
- [Uso](#uso)
- [Arquitectura](#arquitectura)
- [Tecnologías](#tecnologías)
- [API](#api)
- [Scripts Disponibles](#scripts-disponibles)

## 🔧 Instalación

### Requisitos Previos

- Node.js (v18 o superior)
- npm (v9 o superior)

### Pasos

```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Navegar al directorio
cd Nisum

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start
```

La aplicación estará disponible en `http://localhost:4200/`

## 📖 Uso

### Funcionalidades Principales

**Ver Personajes**
- La página principal muestra una tabla con personajes de Rick and Morty
- Incluye imagen, nombre, estado, especie, género y ubicación

**Crear Personaje**
- Click en "Crear Personaje"
- Llenar el formulario con los datos
- El nuevo personaje aparecerá con el badge "NUEVO"

**Editar Personaje**
- Click en el ícono de editar (lápiz)
- Modificar los campos deseados
- El personaje editado mostrará el badge "EDITADO"

**Eliminar Personaje**
- Click en el ícono de eliminar (papelera)
- Confirmar la acción
- El personaje desaparece de la tabla

**Buscar Personaje**
- Usar el campo de búsqueda
- Escribir el nombre (ej: "Rick")
- La tabla se filtra en tiempo real

**Refrescar Página**
- Presionar F5 o recargar
- Todos los cambios locales se pierden
- Los datos vuelven al estado original de la API

## 🏗️ Arquitectura

### Estructura del Proyecto

```
src/app/
├── core/                          # Núcleo de la aplicación
│   ├── models/                    # Modelos e interfaces
│   │   └── character.model.ts
│   └── services/                  # Servicios base
│       └── http-base.service.ts
│
├── features/                      # Módulos por funcionalidad
│   └── characters/
│       ├── components/
│       │   ├── character-list.*       # Lista con tabla
│       │   └── character-dialog.*     # Formulario CRUD
│       └── services/
│           └── character.service.ts   # Lógica de negocio
│
└── shared/                        # Componentes compartidos
```

### Patrones de Diseño Implementados

**1. Repository Pattern**
- `HttpBaseService` abstrae el acceso a datos
- Métodos reutilizables (GET, POST, PUT, DELETE)

**2. Service Pattern**
- `CharacterService` encapsula la lógica de negocio
- Manejo centralizado del estado

**3. Observable Pattern (RxJS)**
- Programación reactiva
- Streams de datos con BehaviorSubject

**4. Dependency Injection**
- DI nativo de Angular
- Servicios singleton

**5. Facade Pattern**
- Interfaz simplificada para operaciones complejas

## 🛠️ Tecnologías

| Tecnología | Versión | Uso |
|------------|---------|-----|
| Angular | 20.3.0 | Framework principal |
| TypeScript | 5.9.2 | Lenguaje |
| Angular Material | 20.2.10 | Componentes UI |
| RxJS | 7.8.0 | Programación reactiva |
| Angular SSR | 20.3.7 | Server-Side Rendering |
| Express | 5.1.0 | Servidor HTTP |

## 🌐 API

### Rick and Morty API

**Base URL:** `https://rickandmortyapi.com/api`

**Endpoints Utilizados:**
- `GET /character` - Lista paginada de personajes
- `GET /character/:id` - Personaje específico
- `GET /character?name={name}` - Búsqueda por nombre

**Documentación:** [rickandmortyapi.com/documentation](https://rickandmortyapi.com/documentation)

**Características:**
- API REST pública (sin autenticación)
- Solo lectura (read-only)
- Paginación: 20 resultados por página
- Total: 826 personajes

## 📜 Scripts Disponibles

```bash
# Desarrollo
npm start              # Servidor de desarrollo (http://localhost:4200)

# Producción
npm run build          # Build optimizado para producción
npm run serve:ssr      # Servidor SSR en producción

# Testing
npm test               # Tests unitarios con Karma

# Watch mode
npm run watch          # Build en modo observación
```

## 📱 Responsive Design

La aplicación está optimizada para:

- **Desktop** (> 960px) - Tabla completa con todos los datos
- **Tablet** (600px - 960px) - Tabla con scroll horizontal
- **Mobile** (< 600px) - Diseño adaptado, controles más grandes

## 🎨 Características UI/UX

- **Badges Visuales** - Identifica personajes nuevos y editados
- **Snackbar Notifications** - Mensajes de éxito/error
- **Loading Spinners** - Indicadores de carga
- **Tooltips** - Ayuda contextual en botones
- **Confirmaciones** - Diálogos antes de eliminar
- **Animaciones Suaves** - Transiciones CSS
- **Material Design 3** - Siguiendo las guías de Google

## ⚠️ Consideraciones

### CRUD Temporal
Los cambios (crear, editar, eliminar) se mantienen solo en memoria durante la sesión activa. Al refrescar la página, todos los cambios se pierden y los datos vuelven al estado original de la API.

### Sin LocalStorage
La aplicación NO utiliza localStorage. Todos los datos se mantienen en memoria RAM del navegador.

### API de Solo Lectura
La API de Rick and Morty es de solo lectura. Las operaciones de Create, Update y Delete son simuladas localmente.

## 🚀 Despliegue

Para desplegar en producción:

```bash
# Build de producción
npm run build

# Los archivos se generan en dist/Nisum
# Subir a servidor web o hosting (Vercel, Netlify, etc.)
```

## 👨‍💻 Desarrollo

### Agregar Nueva Feature

1. Crear carpeta en `features/`
2. Implementar componentes
3. Crear servicio si es necesario
4. Agregar rutas en `app.routes.ts`

### Convenciones de Código

- **Componentes:** PascalCase (CharacterListComponent)
- **Archivos:** kebab-case (character-list.component.ts)
- **Variables:** camelCase (totalItems)
- **Constantes:** UPPER_SNAKE_CASE (API_URL)

## 📄 Licencia

Este proyecto es de código abierto con fines educativos.

## 🙏 Agradecimientos

- [Rick and Morty API](https://rickandmortyapi.com/) por la API pública
- [Angular Team](https://angular.dev/) por el framework
- [Material Design](https://material.angular.io/) por los componentes

---

Desarrollado con ❤️ usando Angular
