# Meetups API

API de eventos para una plataforma de meetups. Como en Backend 1: hay modelo, hay rutas, y la ruta valida, consulta y responde.

## Requisitos

- Node.js 18 o superior
- MongoDB local o Atlas

## Instalación

```bash
npm install
copy .env.example .env
npm run dev
```

En macOS o Linux: `cp .env.example .env`.

El servidor queda en `http://localhost:8080`.

## Rutas

| Método | Ruta | Qué hace |
| --- | --- | --- |
| GET | `/api/events` | Devuelve los eventos |
| POST | `/api/events` | Crea un evento |

Body del POST: `title`, `date`, `capacity`. `description` es opcional. El cupo tiene que ser un entero mayor a 0.

## Scripts

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Levanta el servidor y recarga al guardar |
| `npm start` | Levanta el servidor |
