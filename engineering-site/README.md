# Proyecto: Portal de Trabajos - Ingeniería de Sistemas

Estructura:
- front/  -> Frontend (Vite + React + TypeScript)
- back/   -> Backend (Express + TypeScript)

## Requisitos
Node >= 18 recomendado.

## Instrucciones (rápidas)
1. Abrir terminal para el backend:
   cd back
   npm install
   npm run dev

2. Abrir otra terminal para el frontend:
   cd front
   npm install
   npm run dev

El frontend asume que el backend está en http://localhost:3000. Si necesitas cambiar esto, edita `VITE_API_BASE` en `.env` o modifica src/api.ts.

Login estático:
- usuario: admin
- contraseña: Pass123

API:
- POST /api/login  => { username, password }  => { token }
- GET /api/projects
- GET /api/projects/:id
- POST /api/projects   (Authorization: Bearer static-token)
- PUT /api/projects/:id (Authorization)
- DELETE /api/projects/:id (Authorization)

Características implementadas:
- React + TypeScript + React Router
- Bootstrap (plantilla, menú, header, footer, slider/hero)
- Formulario con fecha
- Manejo básico de excepciones en backend y frontend (try/catch, middleware)
- Concurrencia en backend mediante Mutex (operaciones atómicas)
- Operaciones HTTP GET, POST, PUT, DELETE
- Páginas adicionales y líneas de profundización para Ingeniería de Sistemas

Este proyecto es un ejemplo educativo; no usar en producción sin mejoras de seguridad.
