# Hotel Frontend

> Aplicación web para sistema de reservas de hotel construida con React y Tailwind CSS.

---

## Tecnologías

- React 19
- Vite
- Tailwind CSS
- Axios
- React Router v7
- Context API (autenticación)

---

## Características

- Registro e inicio de sesión con JWT
- Refresh Token automático
- Interceptor Axios que agrega el token en cada petición
- Rutas protegidas por autenticación y rol
- Catálogo de habitaciones con fotos
- Detalle de habitación con amenidades
- Selector de fechas para check-in y check-out
- Verificación de disponibilidad en tiempo real
- Checkout con resumen de reserva
- Integración con Stripe para pagos
- Mis reservas con opción de cancelar
- Perfil de usuario con foto
- Panel admin para gestionar habitaciones y reservas
- Diseño responsive con Tailwind CSS

---

## Instalación local

**Requisitos:**
- Node.js 18+
- Backend corriendo en localhost:8080

**Pasos:**

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/hotel-frontend.git
cd hotel-frontend

# 2. Instalar dependencias
npm install

# 3. Correr el proyecto
npm run dev
```

Abrir en `http://localhost:5173`

---

## Páginas

| Ruta | Descripción | Auth |
|------|-------------|------|
| / | Landing page | No |
| /login | Inicio de sesión | No |
| /register | Registro de usuario | No |
| /habitaciones | Catálogo de habitaciones | No |
| /habitaciones/:id | Detalle y reserva | No |
| /checkout | Resumen y pago | Sí |
| /mis-reservas | Reservas del usuario | Sí |
| /perfil | Perfil y foto | Sí |
| /admin | Dashboard admin | ADMIN |
| /admin/habitaciones | Gestionar habitaciones | ADMIN |
| /admin/reservas | Gestionar reservas | ADMIN |

---

## Estructura del proyecto

```
src/
├── components/
│   ├── Navbar.jsx
│   └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Home.jsx
│   ├── Habitaciones.jsx
│   ├── HabitacionDetalle.jsx
│   ├── Checkout.jsx
│   ├── MisReservas.jsx
│   ├── Perfil.jsx
│   └── admin/
│       ├── Dashboard.jsx
│       ├── Habitaciones.jsx
│       └── Reservas.jsx
├── services/
│   └── api.js
└── App.jsx
```

---

## Variables de entorno

El `baseURL` del API se configura en `src/services/api.js`:

```js
const api = axios.create({
    baseURL: 'http://localhost:8080',
});
```

Para producción cambia el `baseURL` a la URL de tu backend en Railway.

---

## Backend relacionado

[hotel-backend](https://github.com/tu-usuario/hotel-backend)

---

## Autor

Ricardo Ramos Puga — [GitHub](https://github.com/Chiripi0rca)