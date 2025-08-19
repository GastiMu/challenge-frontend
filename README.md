# Notes – Frontend (React + TypeScript)

Este proyecto es el frontend de una aplicación minimalista para crear y listar notas (simil “post-it”). Utiliza React, TypeScript, Zustand para estado global, React Query para fetchs al backend y TailwindCSS para estilos.

## Características

- Crear y listar notas con validación de title.
- Estado global con Zustand.
- Sincronización con backend usando React Query.
- Estilos con TailwindCSS.

## Requisitos

- Node.js >= 18
- Backend corriendo en `localhost:3000`

## Instalación y ejecución

```sh
npm install
npm run dev
```

La app estará disponible en [http://localhost:5173](http://localhost:5173).

## Notas

- La comunicación con el backend es vía REST API.