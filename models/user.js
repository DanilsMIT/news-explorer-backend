const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    unique: true,
    required: true,
    validate: { validator: (v) => validator.isEmail(v) },
  },
  password: { type: String, minlength: 8, required: true, select: false },
  name: {
    type: String,
    minlength: 2,
    maxlength: 30,
    default: "User",
    required: true,
  },
});

//metodos
const argon2 = require("argon2");
const bcrypt = require("bcryptjs");

// Hash con Argon2
const ARGON_OPTS = { memoryCost: 19456, timeCost: 2, parallelism: 1 };
userSchema.statics.hashPassword = (password) =>
  argon2.hash(password, ARGON_OPTS);

//Validación de Login  usuario
userSchema.statics.findUserByCredentials = async function (email, password) {
  const user = await this.findOne({ email }).select("+password");
  if (!user) throw new Error("Correo o contraseña inválidos");

  const isLegacy = user.password.startsWith("$2");
  const match = isLegacy
    ? await bcrypt.compare(password, user.password)
    : await argon2.verify(user.password, password);
  if (!match) throw new Error("Correo o contraseña inválidos");

  if (isLegacy) {
    const newHash = await argon2.hash(password, ARGON_OPTS);
    await this.updateOne({ _id: user._id }, { password: newHash });
  }
  return user;
};

module.exports = mongoose.model("user", userSchema);
