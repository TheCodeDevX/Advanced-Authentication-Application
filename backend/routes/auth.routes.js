import express from "express";
import { checkAuth, forgotPassword, login, logout, resetPassword, signup, verifyEmail } from "../controllers/auth.controller.js";
import {protect} from '../middlewares/auth.middlewares.js'

 const router = express.Router();
 router.post("/signup", signup)
 router.post("/verify-email", verifyEmail)
 router.post("/login", login)
 router.post("/logout", logout)
 router.post("/forgot-password", forgotPassword)
 router.put("/reset-password/:token", resetPassword)
 router.get("/check",protect, checkAuth)
 


 export default router;
