# Lumen Libris

Librería independiente colombiana. Proyecto full-stack con catálogo de libros, explorador de la API de Rick & Morty, autenticación JWT y dashboard personal.

🌐 **Demo en vivo:** [lumen-libris.vercel.app](https://lumen-libris.vercel.app)  
📦 **Repositorio:** [github.com/DivadMG/lumen-libris](https://github.com/DivadMG/lumen-libris)

---

## Tecnologías

**Frontend**
- React 18 + Vite
- Material UI (MUI v5)
- React Router DOM v6
- Axios

**Backend**
- Node.js + Express
- MongoDB Atlas (Mongoose)
- bcryptjs para contraseñas
- jsonwebtoken para sesiones JWT

**Deploy**
- Frontend → Vercel
- Backend → Vercel (Serverless Functions)
- Base de datos → MongoDB Atlas

---

## Arquitectura

```
lumen-libris/
├── backend/                  # API Express
│   ├── src/
│   │   ├── Server.js         # Entrada principal
│   │   ├── Db.js             # Conexión MongoDB + seed admin
│   │   ├── middleware/
│   │   │   └── Auth.js       # Verificación JWT
│   │   ├── models/
│   │   │   └── User.js       # Modelo Mongoose
│   │   └── routes/
│   │       ├── Auth.js       # POST /auth/login, /auth/register
│   │       └── Users.js      # GET /users/me, PUT /users/me
│   ├── vercel.json
│   ├── .env
│   └── package.json
│
└── frontend/                 # Aplicación React
    ├── public/
    │   ├── favicon.svg
    │   └── manifest.json
    ├── src/
    │   ├── api/
    │   │   └── components/
    │   │       └── ApiRyC.jsx      # Integración Rick & Morty API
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
    │   │       └── index.jsx
    │   ├── services/
    │   │   └── authApi.jsx         # Axios hacia el backend
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Ejecución local

### Requisitos
- Node.js 18+
- Cuenta en MongoDB Atlas

### Backend

```bash
cd backend
npm install
npm run dev
# Corre en http://localhost:3001
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# Corre en http://localhost:5173
```

> ⚠️ Se necesitan **dos terminales** abiertas simultáneamente.

### Variables de entorno

**`backend/.env`**
```
PORT=3001
MONGODB_URI=mongodb://...  # URI de conexión directa (no SRV)
JWT_SECRET=lumen_secret_2024
```

**`frontend/.env`**
```
VITE_API_URL=http://localhost:3001/api
```

> **Nota:** En Windows con Node.js v24, la URI `mongodb+srv://` puede fallar por un bug de resolución DNS SRV. Usar la URI directa con los hosts explícitos.

---

## Cuenta por defecto

| Campo    | Valor           |
|----------|-----------------|
| Nombre   | David           |
| Rol      | ADM             |
| Email    | david@lumen.com |
| Password | David2024       |

El usuario admin se crea automáticamente al primer arranque del backend si no existe en la base de datos.

---

## Rutas de la aplicación

| Ruta            | Descripción                        |
|-----------------|------------------------------------|
| `/`             | Landing — catálogo y hero          |
| `/rickandmorty` | Explorador de personajes (API R&M) |
| `/cart`         | Carrito de compras                 |
| `/favorites`    | Libros favoritos                   |
| `/login`        | Inicio de sesión                   |
| `/register`     | Registro de nuevo usuario          |
| `/dashboard`    | Panel personal del usuario         |

---

## API endpoints

| Método | Ruta                 | Descripción           | Auth |
|--------|----------------------|-----------------------|------|
| POST   | /api/auth/register   | Registro de usuario   | No   |
| POST   | /api/auth/login      | Inicio de sesión      | No   |
| GET    | /api/users/me        | Ver perfil propio     | Sí   |
| PUT    | /api/users/me        | Actualizar perfil     | Sí   |
| GET    | /api/health          | Estado del servidor   | No   |

---

## Notas

- El registro está limitado a 20 usuarios.
- El token JWT expira en 7 días.
- En producción el backend corre como Serverless Function en Vercel.

---

## Autor

**David Muñoz**  
Institución: SENA  
Materia: React  
Instructor: Carlos  
GitHub: [DivadMG](https://github.com/DivadMG)

---

Proyecto desarrollado como entrega académica para la materia de React · SENA Colombia 2025