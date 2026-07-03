import express from "express";
import {
	registerUser,
    getProfile,
    loginUser
} from "../controller/userController.js";
import validateUser from "../middlewares/inputValidator.js";
import authenticate from "../middlewares/auth.js";

const router = express.Router();

// ─── Public Routes ────────────────────────────────────────────────
router.post("/register", validateUser, registerUser);
router.post("/login", loginUser);

// ─── Protected Routes ─────────────────────────────────────────────
router.get("/details", authenticate, getProfile);

export default router;