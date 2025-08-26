import { Router } from "express";
import { register, login, getProfile, updateUser, deleteUser } from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getProfile);
router.put("/update", protect, updateUser);
router.delete("/delete", protect, deleteUser);

export default router;