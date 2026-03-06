import { Router } from "express";
import { registerUser, loginUser, getMe, logoutUser } from "../controllers/auth.controller.js";
import authUser from "../middlewares/auth.middleware.js";

/**
 * @description This file contains the routes for authentication
 * @author Uday Vaidya
 * @version 1.0.0
 * @since 2026-02-29
 */

const authRouter = Router();

/**
 * @Route /api/auth/register
 * @method POST
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register", registerUser);

/**
 * @Route /api/auth/login
 * @method POST
 * @description Login a user
 * @access Public
 */
authRouter.post("/login", loginUser);

/**
 * @Route /api/auth/get-me
 * @method GET
 * @description Get current user
 * @access Private
 */
authRouter.get("/get-me", authUser, getMe);

/**
 * @Route /api/auth/logout
 * @method POST
 * @description Logout a user
 * @access Private
 */
authRouter.post("/logout", authUser, logoutUser);

export default authRouter;