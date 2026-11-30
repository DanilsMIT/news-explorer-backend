const winston = require("winston");
const expressWinston = require("express-winston");
const isProd = process.env.NODE_ENV === "production";
const transports = (file) =>
  isProd
    ? [new winston.transports.Console()] // Render captura la consola; los archivos se pierden al reiniciar
    : [new winston.transports.File({ filename: file })];

const requestLogger = expressWinston.logger({
  transports: transports("request.log"),
  format: winston.format.json(),
  headerBlacklist: ["authorization", "cookie"],
});

const errorLogger = expressWinston.errorLogger({
  transports: transports("error.log"),
  format: winston.format.json(),
  headerBlacklist: ["authorization", "cookie"],
  blacklistedMetaFields: ["os", "process", "trace", "stack"], // quita rutas de tu disco y memoria
});

module.exports = {
  requestLogger,
  errorLogger,
};
