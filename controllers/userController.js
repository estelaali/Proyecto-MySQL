import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password?.trim()) {
      return res.status(400).json({ message: "Todos los campos son obligatorios" });
    }
    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(400).json({ message: "El correo ya está registrado" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });

    return res.status(201).json({ message: "Usuario creado", id: user.id });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: "Credenciales inválidas" });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    return res.json({ message: "Login exitoso", token });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, { attributes: ["id", "name", "email"] });
    return res.json(user);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    await User.update({ name, email }, { where: { id: req.user.id } });
    return res.json({ message: "Usuario actualizado" });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await User.destroy({ where: { id: req.user.id } });
    return res.json({ message: "Usuario eliminado" });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};