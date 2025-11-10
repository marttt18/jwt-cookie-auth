import express from "express";
import verifyToken from "../middleware/authMiddleware.js";
import { registerUser, loginUser, logoutUser, currentUser } from "../controllers/usersController.js";

const router = express.Router();

// @desc register user
// @route /api/users/register
router.post("/register", registerUser);

// @desc login user
// @route /api/users/login
router.post("/login", loginUser);

// @desc logout user
// @route /api/users/logout
router.post("/logout", logoutUser);

// @desc current user
// @route /api/users/current
// @access private
router.get("/current", verifyToken, currentUser);

export default router;