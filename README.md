# 🚀 Sistema de Gestión de Solicitudes

## 📋 Descripción

Sistema web completo para gestión de solicitudes de soporte con tres roles de usuario: **Cliente**, **Soporte** y **Administrador**.



# 🛠 Tecnologías Utilizadas

### 🧩 Frontend
- React 18 + Vite
- React Router DOM
- Zustand (persistencia)
- Tailwind CSS
- Fetch API

### 🛢 Backend Simulado
- JSON Server
- Base de datos `db.json`



# 🚀 Instalación y Ejecución

Sigue estos pasos para instalar y ejecutar correctamente el proyecto.

## 📌 Prerrequisitos
Antes de comenzar asegúrate de tener instalado:

- **Node.js 16 o superior**
- **npm** o **yarn**
- (Opcional) **Git** para clonar el repositorio

## 📦 1. Clonar el repositorio e instalar dependencias

```bash
git clone https://github.com/Sebastian-Aparicio/sistema-gestion-solicitudes.git
cd sistema-gestion-solicitudes
npm install
```

## 🖥️ 2. Ejecutar el Proyecto (Servidor + Frontend)

Este proyecto utiliza **JSON Server** para simular la API y **Vite** para ejecutar el frontend.  
Ambos deben ejecutarse al mismo tiempo, por eso es necesario usar **dos terminales**.

### 🔹 1. En la primera terminal inicia el servidor (API)

```bash
npm run server
```

Esto iniciará la API en:  
**http://localhost:3001**

> Mantén esta terminal abierta; es necesaria para que la aplicación pueda obtener los datos.

### 🔹 2. En una segunda terminal inicia la aplicación

```bash
npm run dev
```

Esto iniciará la aplicación en:  
**http://localhost:5173**

### ✔️ Resumen rápido

- **Terminal 1:** `npm run server` → inicia la API en el puerto **3001**
- **Terminal 2:** `npm run dev` → inicia el frontend en el puerto **5173**

Ambos procesos deben estar corriendo al mismo tiempo para que el sistema funcione correctamente.



# 🧪 Como Probar La Aplicacion:

## 👥 Usuarios de Prueba
- **🔸 Cliente**: `cliente@test.com` / `123`
- **🔧 Soporte**: `soporte@test.com` / `123`  
- **👑 Administrador**: `admin@test.com` / `123`

## 📝 Pasos para Probar

### 1. Como Cliente

- **Iniciar sesión** con `cliente@test.com`
- **Crear solicitudes**: Usar el formulario "Nueva Solicitud"
- **Ver mis solicitudes**: Consultar estado y respuestas en el listado
- **Solo puede ver** sus propias solicitudes

### 2. Como Soporte  

- **Iniciar sesión** con `soporte@test.com`
- **Ver solicitudes asignadas**: Listado de tickets por atender
- **Cambiar estados**: Pendiente → En Progreso → Resuelto
- **Responder a clientes**: Redactar y enviar respuestas
- **Gestionar usuarios**: Crear nuevos usuarios cliente

### 3. Como Administrador

- **Iniciar sesión** con `admin@test.com`
- **Ver todas las solicitudes**: Acceso completo al sistema
- **Usar filtros avanzados**: Por cliente, estado, fecha
- **Ver estadísticas**: Dashboard con métricas del sistema
- **Gestionar usuarios**: CRUD completo de todos los roles

### 🔄 Flujo Completo Recomendado

1. **Cliente** crea una solicitud
2. **Soporte** la atiende y responde  
3. **Administrador** supervisa todo el proceso
4. **Probar permisos**: Intentar acceder a funciones de otros roles



# 🎯 Funcionalidades Implementadas

## ✅ Requisitos Mínimos (100% completado)

- **Autenticación por roles** (Cliente, Soporte, Administrador)
- **Panel Cliente**: Crear y consultar solicitudes propias
- **Panel Soporte**: Atender solicitudes, cambiar estado y responder
- **Panel Administrador**: Gestión completa de solicitudes con filtros avanzados
- **Estadísticas del sistema** (conteo de solicitudes por estado)

## ⭐ Extras Implementados

- **Arquitectura modular y limpia** con React + Vite
- **Manejo avanzado de estado** usando Zustand (con persistencia)
- **Custom Hooks reutilizables**
- **Diseño moderno y responsivo** con Tailwind CSS
- **Validaciones robustas de formularios**
- **Sistema de notificaciones (toasts)**
- **Servicios API reutilizables**: 
- **Filtros avanzados** en el panel administrador

## 🏆 Plus Extra (no requerido pero implementado)

- **CRUD completo de usuarios**
- **Permisos avanzados por rol**
- **Dashboard administrativo moderno**
- **UX/UI profesional**

## 📋 Qué Quedó Pendiente

- **Dashboard con gráficos (Chart.js, Recharts)**
- **Despliegue en producción**
- **Búsqueda en tiempo real en listados**



# 🖼️ Vista Previa del Sistema

## 🔐 Login

![Login](./screenshots/login.png)

## 📝 Panel Cliente – Crear Solicitud

![Cliente Solicitud](./screenshots/cliente-solicitud.png)

## 🎧 Panel Soporte – Atender Solicitud

![Panel Soporte](./screenshots/panel-soporte.png)

## 🏢 Panel Administrador

![Panel Administrador](./screenshots/panel-administrador.png)

## 👥 Gestión de Usuarios

![Gestión de Usuarios](./screenshots/gestion-usuarios.png)


