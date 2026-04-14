# Lumen Libris

Librería independiente colombiana. Proyecto full-stack con catálogo de libros, explorador de la API de Rick & Morty, autenticación de usuarios y dashboard personal.

---

## Tecnologías

**Frontend**
- React 18 + Vite
- Material UI (MUI v5)
- React Router DOM v6
- Axios

**Backend**
- Node.js + Express
- JSON file como base de datos (sin dependencias externas)
- bcryptjs para contraseñas
- jsonwebtoken para sesiones

---

## Arquitectura

```
lumen-libris/
├── backend/                  # API Express
│   ├── src/
│   │   ├── server.js         # Entrada principal
│   │   ├── db.js             # Lectura/escritura del JSON
│   │   ├── middleware/
│   │   │   └── auth.js       # Verificación JWT
│   │   └── routes/
│   │       ├── auth.js       # POST /auth/login, /auth/register
│   │       └── users.js      # GET /users/me, PUT /users/me
│   ├── data/                 # db.json (se crea automáticamente)
│   ├── .env.example
│   └── package.json
│
└── frontend/                 # Aplicación React
    ├── public/
    │   ├── favicon.svg
    │   └── manifest.json     # PWA
    ├── src/
    │   ├── api/
    │   │   └── components/
    │   │       └── ApiRyC.jsx     # Integración Rick & Morty API
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   └── BookCard.jsx
    │   ├── hooks/
    │   │   └── useCart.js
    │   ├── Pages/
    │   │   ├── Landing.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Cart.jsx
    │   │   ├── Favorites.jsx
    │   │   └── Dashboard/
    │   │       └── index.jsx   # Panel de usuario con sidebar
    │   ├── services/
    │   │   └── authApi.jsx     # Axios hacia el backend
    │   ├── utils/
    │   │   └── authStorage.js  # localStorage: sesión y usuarios
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Instalación y ejecución

### Requisitos
- Node.js 18+

### Frontend

```bash
# Desde la raíz del proyecto
npm install
npm run dev
# Corre en http://localhost:5173
```

### Backend

```bash
cd backend
npm install
npm run dev
# Corre en http://localhost:3001
```

### Variables de entorno

**Frontend** — archivo `.env` en la raíz:
```
VITE_API_URL=http://localhost:3001/api
```

**Backend** — archivo `.env` en `/backend`:
```
PORT=3001
JWT_SECRET=lumen_secret_2024
```

---

## Cuenta por defecto

| Campo    | Valor              |
|----------|--------------------|
| Nombre   | David              |
| Rol      | ADM                |
| Email    | david@lumen.com    |
| Password | David2024          |

El usuario David se crea automáticamente al primer arranque del backend (o al primer arranque del frontend si se usa solo localStorage).

---

## Rutas de la aplicación

| Ruta           | Descripción                        |
|----------------|------------------------------------|
| `/`            | Landing — catálogo y hero          |
| `/rickandmorty`| Explorador de personajes (API R&M) |
| `/cart`        | Carrito de compras                 |
| `/favorites`   | Libros favoritos                   |
| `/login`       | Inicio de sesión                   |
| `/register`    | Registro de nuevo usuario          |
| `/dashboard`   | Panel personal del usuario         |

---

## API endpoints

| Método | Ruta                | Descripción             | Auth |
|--------|---------------------|-------------------------|------|
| POST   | /api/auth/register  | Registro de usuario     | No   |
| POST   | /api/auth/login     | Inicio de sesión        | No   |
| GET    | /api/users/me       | Ver perfil propio       | Sí   |
| PUT    | /api/users/me       | Actualizar perfil       | Sí   |
| GET    | /api/health         | Estado del servidor     | No   |

---

## Notas

- El registro está limitado a 20 usuarios.
- No se permite eliminar cuentas, solo desactivarlas.
- Si el backend no está corriendo, el frontend funciona igual usando localStorage.
- Los `console.log` se eliminan automáticamente en `npm run build`.

---

## Autor

Proyecto construido con React + Vite + Express · Colombia 2025