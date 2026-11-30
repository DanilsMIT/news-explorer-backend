require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { celebrate, Joi, errors } = require("celebrate");
const helmet = require("helmet");

// Middleware Registros de actividad (logs)
const { requestLogger, errorLogger } = require("./middlewares/logger");
// Middleware Auth y registro/login de usuario, y limiter
const { auth } = require("./middlewares/auth");
const { authLimiter, searchLimiter } = require("./middlewares/limiter");
const { createUser, loginUser } = require("./controllers/users");
// Rutas protegidas
const usersRoutes = require("./routes/users");
const articlesRoutes = require("./routes/articles");
//Entorno
const {
  PORT = 3000,
  MONGO_URL = "mongodb://localhost:27017/newsExplorer",
  FRONT_END = "http://localhost:3001",
} = process.env;

//Iniciando
const app = express();
app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: FRONT_END.split(",") }));
app.use(express.json());
mongoose.connect(MONGO_URL);

//Registro solicitudes
app.use(requestLogger);
// Rutas públicas
app.get("/", (req, res) => {
  res.status(200).send({ status: "ok", message: "News Explorer API activa" });
});
//Get Noticias
app.get(
  "/search-news",
  searchLimiter,
  celebrate({
    query: Joi.object().keys({
      q: Joi.string().trim().min(1).max(100).required(),
    }),
  }),
  async (req, res, next) => {
    try {
      const { q } = req.query;
      const apiKey = process.env.NEWS_API_KEY;

      const params = new URLSearchParams({
        q,
        apikey: apiKey,
        lang: "es",
        max: "10",
      });

      const targetUrl = `https://gnews.io/api/v4/search?${params.toString()}`;
      const response = await fetch(targetUrl);

      if (!response.ok) {
        throw new Error(`Error de GNews: ${response.status}`);
      }

      const data = await response.json();
      res.send(data);
    } catch (err) {
      return next(err);
    }
  },
);
//Registrarse
app.post(
  "/signup",
  authLimiter,
  celebrate({
    body: Joi.object().keys({
      email: Joi.string().email().required(),
      password: Joi.string().required().min(8),
      name: Joi.string().min(2).max(30).required(),
    }),
  }),
  createUser,
);
//Login
app.post(
  "/signin",
  authLimiter,
  celebrate({
    body: Joi.object().keys({
      email: Joi.string().email().required(),
      password: Joi.string().required().min(8),
    }),
  }),
  loginUser,
);

// Auth
app.use(auth);
// Rutas privadas
app.use("/users", usersRoutes);
app.use("/articles", articlesRoutes);

// Registro de errores Servidor y celebrate
app.use(errorLogger);
app.use(errors());

// Manejo Rutas inexistentes
app.use((req, res) => {
  res.status(404).send({ message: "Recurso no encontrado" });
});

// Manejo Errores del servidor
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).send({
    message:
      statusCode === 500 ? "Ha ocurrido un error en el servidor" : err.message,
  });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor activo en el puerto ${PORT}`);
});
