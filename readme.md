# News Explorer - Backend API

API RESTful desarrollada con Node.js y Express para **News Explorer**, una aplicación web donde los usuarios pueden buscar noticias recientes, registrarse, iniciar sesión de forma segura y gestionar sus artículos guardados en su perfil personal.

## 🚀 Enlaces del Proyecto Desplegado

- **Frontend (Aplicación Web):** [https://news-explorer-8gqlfx65c-aten7.vercel.app](https://news-explorer-8gqlfx65c-aten7.vercel.app)
- **Backend (API URL):** [https://news-explorer-api-gc3x.onrender.com](https://news-explorer-api-gc3x.onrender.com)

## 🛠️ Tecnologías y Herramientas Utilizadas

- **Entorno y Framework:** Node.js, Express.js
- **Base de Datos:** MongoDB Atlas y Mongoose
- **Autenticación y Seguridad:**
  - JSON Web Tokens (`jsonwebtoken`) para sesiones protegidas
  - `argon2` (Argon2id) para hashing seguro de contraseñas (con soporte de migración desde `bcryptjs`)
  - `helmet` y `cors` para cabeceras HTTP seguras y control de orígenes
  - `express-rate-limit` para protección contra fuerza bruta y abuso de peticiones
- **Validación y Logs:**
  - `celebrate` y `joi` para validación estricta de datos de entrada (`body`, `params`, `query`)
  - `winston` y `express-winston` para registro estructurado de peticiones y errores (con filtrado de cabeceras sensibles)
- **Integraciones Externas:** NewsAPI (consumida a través de endpoint proxy en el servidor)
- **Despliegue:** Render

## ⚙️ Funcionalidades Principales

- **Proxy de Búsqueda de Noticias (`GET /search-news`):** Consulta artículos en español desde NewsAPI validando y sanitizando los parámetros de búsqueda con `URLSearchParams`.
- **Autenticación de Usuarios (`POST /signup`, `POST /signin`):** Registro e inicio de sesión con contraseñas hasheadas con Argon2id y emisión de tokens JWT.
- **Gestión de Perfil (`GET /users/me`):** Consulta de datos del usuario autenticado.
- **Gestión de Artículos Guardados (`GET /articles`, `POST /articles`, `DELETE /articles/:articleId`):** Creación, listado y eliminación de artículos asociados al usuario autenticado, verificando la propiedad del recurso.
- **Manejo Centralizado de Errores:** Respuestas HTTP estandarizadas (`400`, `401`, `403`, `404`, `409`, `500`) y captura de rutas inexistentes.

## 💻 Instalación y Ejecución Local

1. Clona el repositorio e ingresa a la carpeta del proyecto:
   ```bash
   git clone <url-de-tu-repositorio>
   cd news-explorer-backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura tu archivo `.env` con las credenciales necesarias.
4. Inicia el servidor:
   ```bash
   npm run start
   # o en modo desarrollo:
   npm run dev
   ```

## 👨‍💻 Autor

**Danilo Isaac Melgarejo Tustón**

- Desarrollador Web Full Stack