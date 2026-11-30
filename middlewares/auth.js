const jwt = require("jsonwebtoken");
const { UnauthorizedError } = require("../errors/responseErrors");

const getJwtSecret = () => {
  const { JWT_SECRET } = process.env;
  if (!JWT_SECRET) {
    throw new Error("Falta la variable de entorno JWT_SECRET");
  }
  return JWT_SECRET;
};
const auth = (req, res, next) => {
  const { authorization } = req.headers;
  if (!authorization || !authorization.startsWith("Bearer ")) {
    return next(new UnauthorizedError());
  }

  const vipToken = authorization.replace("Bearer ", "");
  let payload;
  try {
    payload = jwt.verify(vipToken, getJwtSecret());
  } catch (err) {
    return next(new UnauthorizedError());
  }

  req.user = payload;
  next();
};

module.exports = { auth, getJwtSecret };
