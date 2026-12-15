# Programación Backend II — Comisión 95290

Curso de diseño y arquitectura backend. El proyecto es una **API de plataforma de eventos e inscripciones**. Cada estudiante elige la temática (meetups, recitales, workshops, cursos, conferencias, torneos o ferias); la estructura técnica es la misma.

El temario sale de `program-summary-4.pdf`. Cada clase vive en su carpeta `Clase-N/`.

## Clases

### Clase 1 — Introducción y repaso arquitectónico

Base de Node.js y Express, organizada por capas, para el proyecto de eventos.

- De una API básica a una API profesional
- Repaso arquitectónico: estructura inicial del backend
- Práctica: refactor del sistema de reservas
- Proyecto final: plataforma de eventos e inscripciones
- **Pre-entrega 1:** refactor arquitectónico inicial

### Clase 2 — Usuarios, registro y seguridad inicial

Registro de usuarios con contraseñas hasheadas.

- Modelo de usuario y datos sensibles
- Registro y validaciones iniciales
- Hash de contraseñas con bcrypt
- Práctica: registro seguro de usuarios
- **Pre-entrega 2:** registro seguro de usuarios

### Clase 3 — Login, JWT y sesión del usuario

Autenticación stateless con JSON Web Tokens y cookies.

- Fundamentos de JWT y autenticación stateless
- Login y generación del token
- Cookie de autenticación y ruta `current`
- Práctica: middleware JWT
- **Pre-entrega 3:** autenticación con JWT y cookies

### Clase 4 — Passport y estrategias avanzadas

Passport.js para centralizar las estrategias de autenticación.

- Qué es Passport.js y por qué usarlo
- Estrategias locales de registro y login
- Estrategia `current` y proveedores externos
- Laboratorio: consolidación de estrategias
- **Pre-entrega 4:** autenticación centralizada con Passport.js

### Clase 5 — Roles y autorización profesional

Control de acceso por roles (RBAC).

- Autenticación y autorización como responsabilidades distintas
- Roles del sistema y matriz de permisos (`admin`, `organizer`, `user`)
- Middlewares de autorización
- Práctica: motor de autorización
- **Pre-entrega 5:** roles y autorización

### Clase 6 — Entidad eventos y lógica de negocio

Gestión de eventos: filtros, estados y reglas de negocio.

- Modelo `Event`
- Consultas y filtros avanzados
- Validaciones temporales, estados y reglas de negocio
- Lógica de negocio y eventos de dominio
- **Pre-entrega 6:** entidad events y lógica de negocio

### Clase 7 — Tickets, inscripciones y relaciones

Inscripción de un usuario a un evento, con control de cupos.

- Modelo `Ticket` y su relación con `User` y `Event`
- Flujo de inscripción, cupos y confirmación por email
- Cancelaciones, estados y notificaciones
- Práctica: flujo de inscripciones y cupos
- **Pre-entrega 7:** tickets, inscripciones y control de cupos

### Clase 8 — Arquitectura profesional: DAO, DTO y repository

Capas para separar persistencia, negocio y lo que sale en la respuesta.

- Separación de responsabilidades
- DAO y Repository
- DTO: respuestas sin datos sensibles
- Consolidación de la arquitectura
- **Pre-entrega 8:** arquitectura con DAO, Repository y DTO

### Clase 9 — Proyecto final

Cierre: la API completa, documentada y lista para entregar.

- De una API funcional a una API profesional
- Proyecto final y entrega capstone
- **Entrega final:** API de plataforma de eventos

La entrega final no es un proyecto nuevo. Integra las pre-entregas: registro, login, usuario actual, roles, eventos, tickets, cupos y la arquitectura por capas.
